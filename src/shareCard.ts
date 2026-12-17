/* Share cards: the ayah or hadith drawn on the app's own background so it can be
   sent as a picture instead of plain text. Everything is drawn on a canvas at
   the size people actually post (1080×1350), with the text wrapped by measuring
   the words, and the source line under it. */

export type CardInput = {
    text: string;
    ref: string;
    kicker?: string;
};

const W = 1080;
const H = 1350;
/* The card never cuts a hadith and never shrinks below a readable size. If the
   text does not fit at MIN_SIZE, there is no card: shareCard says so and the
   screen offers the text instead. 4,486 characters (the longest matn in the
   corpus) would need about 12px on a 1080×1350 card, which is not readable. */
const MIN_SIZE = 26;
const MAX_SIZE = 96;

export type CardLayout = { size: number; lines: string[]; height: number; fits: boolean };

/** The card's text decision, with the measuring handed in so it can be tested. */
export function layoutCard(
    text: string,
    measure: (text: string, size: number) => number,
    maxWidth = W - 220,
    region = H - 300 - 280,
): CardLayout {
    for (let size = MAX_SIZE; size >= MIN_SIZE; size -= 2) {
        const lines = wrapWith(measure, text, maxWidth, size);
        const height = (lines.length - 1) * size * 1.9 + size;
        if (height <= region) return { size, lines, height, fits: true };
    }
    const lines = wrapWith(measure, text, maxWidth, MIN_SIZE);
    return { size: MIN_SIZE, lines, height: (lines.length - 1) * MIN_SIZE * 1.9 + MIN_SIZE, fits: false };
}

/** Split on spaces only: the words and their order are never touched. */
function wrapWith(measure: (text: string, size: number) => number, text: string, maxWidth: number, size: number): string[] {
    const words = text.split(/\s+/).filter(Boolean);
    const lines: string[] = [];
    let line = '';
    for (const word of words) {
        const next = line ? `${line} ${word}` : word;
        if (measure(next, size) > maxWidth && line) {
            lines.push(line);
            line = word;
        } else {
            line = next;
        }
    }
    if (line) lines.push(line);
    return lines;
}

async function drawCard({ text, ref, kicker }: CardInput): Promise<Blob | null> {
    // Wait for the Qur'an face so the card matches what the app shows.
    try {
        await document.fonts.load('600 56px "Amiri Quran"');
    } catch {
        // the system font is a fine fallback
    }

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('canvas is not available');

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#0b3a2a');
    bg.addColorStop(1, '#04211a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // the same eight-point lattice the screens use, drawn faintly
    ctx.strokeStyle = 'rgba(214, 178, 92, 0.10)';
    ctx.lineWidth = 2;
    for (let x = -H; x < W + H; x += 90) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + H, H);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x - H, H);
        ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(214, 178, 92, 0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(40, 40, W - 80, H - 80);

    ctx.textAlign = 'center';
    ctx.direction = 'rtl';

    if (kicker) {
        ctx.fillStyle = 'rgba(214, 178, 92, 0.95)';
        ctx.font = '600 34px "Amiri Quran", "Noto Naskh Arabic", serif';
        ctx.fillText(kicker, W / 2, 190);
    }

    // The text sits in the space between the kicker and the reference, centred on
    // the ink itself (measured, not estimated) so the card stays balanced whatever
    // the length of the matn and however tall the harakat are.
    const top = kicker ? 280 : 220;
    const bottom = H - 300;
    const inkOf = (lines: string[], size: number): { height: number; firstAscent: number; lastDescent: number } => {
        const first = ctx.measureText(lines[0] ?? '');
        const last = ctx.measureText(lines[lines.length - 1] ?? '');
        const firstAscent = first.actualBoundingBoxAscent || size * 0.78;
        const lastDescent = last.actualBoundingBoxDescent || size * 0.22;
        const lineHeight = size * 1.9;
        return { height: (lines.length - 1) * lineHeight + firstAscent + lastDescent, firstAscent, lastDescent };
    };
    // size the text so a long hadith still fits the card; short text gets a larger face.
    // When it cannot fit at a readable size the card is refused, never cut.
    const layout = layoutCard(
        text,
        (sample, size) => {
            ctx.font = `600 ${size}px "Amiri Quran", "Noto Naskh Arabic", serif`;
            return ctx.measureText(sample).width;
        },
        W - 220,
        bottom - top,
    );
    if (!layout.fits) {
        (window as unknown as { __lastCardFits?: boolean }).__lastCardFits = false;
        return null;
    }
    const size = layout.size;
    const lines = layout.lines;
    ctx.font = `600 ${size}px "Amiri Quran", "Noto Naskh Arabic", serif`;
    const ink = inkOf(lines, size);
    const lineHeight = size * 1.9;
    const centre = (top + bottom) / 2;
    let y = centre - (ink.height - ink.firstAscent - ink.lastDescent) / 2 + ink.firstAscent;
    ctx.fillStyle = '#f4f8f5';
    for (const line of lines) {
        ctx.fillText(line, W / 2, y);
        y += lineHeight;
    }

    ctx.fillStyle = 'rgba(214, 178, 92, 0.95)';
    ctx.font = '600 32px "Amiri Quran", "Noto Naskh Arabic", serif';
    ctx.fillText(ref, W / 2, H - 200);

    ctx.fillStyle = 'rgba(244, 248, 245, 0.62)';
    ctx.font = '500 28px "Noto Naskh Arabic", "Segoe UI", sans-serif';
    ctx.fillText('واسلاماه · دينك.. حياتك.. نجاتك', W / 2, H - 120);

    return await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('could not draw the card'))), 'image/png');
    });
}

/** Share the card as a picture; falls back to downloading it. */
export type CardOutcome = 'shared' | 'downloaded' | 'failed' | 'too-long';

export async function shareCard(input: CardInput): Promise<CardOutcome> {
    // test hooks: let the checks compare the text on the card with the text on screen
    (window as unknown as { __lastCard?: CardInput }).__lastCard = input;
    (window as unknown as { __lastCardFits?: boolean }).__lastCardFits = undefined;
    try {
        const blob = await drawCard(input);
        if (!blob) return 'too-long';
        const file = new File([blob], 'waslamah-card.png', { type: 'image/png' });
        const nav = navigator as Navigator & { canShare?: (data: ShareData) => boolean };
        if (nav.share && nav.canShare?.({ files: [file] })) {
            await nav.share({ files: [file], title: input.ref, text: input.ref });
            return 'shared';
        }
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'waslamah-card.png';
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 4000);
        return 'downloaded';
    } catch {
        return 'failed';
    }
}

/** Used by the tests and the preview: the card as a data URL. */
export async function cardDataUrl(input: CardInput): Promise<string> {
    const blob = await drawCard(input);
    if (!blob) throw new Error('the text does not fit a readable card');
    return await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.readAsDataURL(blob);
    });
}
