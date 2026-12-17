/* Share cards: the ayah or hadith drawn on the app's own background so it can be
   sent as a picture instead of plain text. Everything is drawn on a canvas at
   the size people actually post (1080×1350), with the text wrapped by measuring
   the words, and the source line under it. */

/* The part of a hadith people actually quote: the text after "صلى الله عليه
   وسلم" up to the end. The chain of narrators stays on the screen, and the card
   keeps the reference either way so nothing loses its source. */
const HARAKAT = /[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g;

export function matnOf(text: string): string {
    const marker = 'صلى الله عليه وسلم';
    // the source writes the blessing with its harakat, so compare without them
    // and keep a map back to the original positions
    let plain = '';
    const where: number[] = [];
    for (let index = 0; index < text.length; index += 1) {
        if (!HARAKAT.test(text[index])) {
            plain += text[index];
            where.push(index);
        }
        HARAKAT.lastIndex = 0;
    }
    const at = plain.lastIndexOf(marker);
    if (at > 0 && at < plain.length * 0.9) {
        const cut = where[at + marker.length];
        let rest = cut === undefined ? '' : text.slice(cut);
        // drop the leftover "يقول:" / "قال:" and any quote marks around the text
        for (let pass = 0; pass < 3; pass += 1) {
            rest = rest.replace(/^[\s:،.»«"\n]+/, '');
            rest = rest.replace(/^(يَقُولُ|يَقُولُ:|قَالَ|قَالَ:|قَالَتْ|أَنَّ|أَنَّهُ|أَنَّهَا|أَنَّ رَسُولَ)\s*:?\s*/, '');
        }
        rest = rest.replace(/[\s:،.»«"\n]+$/, '').trim();
        if (rest.length > 40) return rest;
    }
    return text;
}

export type CardInput = {
    text: string;
    ref: string;
    kicker?: string;
};

const W = 1080;
const H = 1350;

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
    const words = text.split(/\s+/).filter(Boolean);
    const lines: string[] = [];
    let line = '';
    for (const word of words) {
        const next = line ? `${line} ${word}` : word;
        if (ctx.measureText(next).width > maxWidth && line) {
            lines.push(line);
            line = word;
        } else {
            line = next;
        }
    }
    if (line) lines.push(line);
    return lines;
}

async function drawCard({ text, ref, kicker }: CardInput): Promise<Blob> {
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

    // size the text so a long hadith still fits the card
    let size = 62;
    let lines: string[] = [];
    for (; size >= 30; size -= 2) {
        ctx.font = `600 ${size}px "Amiri Quran", "Noto Naskh Arabic", serif`;
        lines = wrap(ctx, text, W - 220);
        const height = lines.length * size * 1.9;
        if (height <= H - 520) break;
    }
    const lineHeight = size * 1.9;
    const blockHeight = lines.length * lineHeight;
    let y = H / 2 - blockHeight / 2 + size;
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
export async function shareCard(input: CardInput): Promise<'shared' | 'downloaded' | 'failed'> {
    // test hook: lets the checks compare the text on the card with the text on screen
    (window as unknown as { __lastCard?: CardInput }).__lastCard = input;
    try {
        const blob = await drawCard(input);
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
    return await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.readAsDataURL(blob);
    });
}
