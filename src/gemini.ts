// Optional richer answers with a Gemini key the reader enters in Settings.
// The key never ships with the app: it lives only in this phone's storage and
// is sent straight to Google. Answers are grounded in the passages the app
// already retrieved, and are asked to cite them by number.

import { readJson } from './net';

const BASE = 'https://generativelanguage.googleapis.com/v1beta';

// Ask for UTF-8 by name, and take the body as bytes so nothing in between can
// decode it with the wrong charset.
const ASK_HEADERS = {
    'Content-Type': 'application/json; charset=utf-8',
    Accept: 'application/json',
    'Accept-Charset': 'utf-8',
    'Accept-Encoding': 'gzip',
};

export type GeminiSource = { ref: string; text: string };

let chosenModel: string | null = null;

export function forgetModel() {
    chosenModel = null;
}

type ModelInfo = { name?: string; supportedGenerationMethods?: string[] };

async function pickModel(key: string): Promise<string> {
    if (chosenModel) return chosenModel;
    const response = await fetch(`${BASE}/models`, { headers: { 'x-goog-api-key': key } });
    if (response.status === 400 || response.status === 403) throw new Error('المفتاح غير مقبول. تأكّد من أنه مفتاح Gemini صحيح.');
    if (!response.ok) throw new Error(`جوجل رد بخطأ ${response.status}.`);
    const json = await readJson<{ models?: ModelInfo[] }>(response);
    const usable = (json.models ?? []).filter((model) => (model.supportedGenerationMethods ?? []).includes('generateContent'));
    if (usable.length === 0) throw new Error('لا يُظهر هذا المفتاح أي نموذج متاح.');
    const flash =
        usable.find((model) => /flash/i.test(model.name ?? '') && !/lite|thinking|exp/i.test(model.name ?? '')) ??
        usable.find((model) => /flash/i.test(model.name ?? '')) ??
        usable[0];
    chosenModel = (flash.name ?? '').replace(/^models\//, '');
    return chosenModel;
}

const INSTRUCTIONS = `انت مساعد لمسلم مصري بيسأل عن دينه. اتكلم بالعامية المصرية، ببساطة وبدون حشو.
جاوب من النصوص اللي تحت بس. لو الإجابة مش موجودة فيها، قول: «ملقيتش ده في المصادر اللي عندي» واقترح يسأل شيخ أو دار إفتاء.
ماتألّفش حديث ولا آية وماتنسبش كلام لرسول الله ﷺ من غير نص تحت.
كل معلومة تجيبها حط بعدها رقم المصدر بين قوسين مربعة زي [1] أو [2][3].
خلي الإجابة قصيرة: 3 إلى 6 سطور.`;

export type GeminiAnswer = { text: string; model: string };

export async function askGemini(key: string, question: string, sources: GeminiSource[]): Promise<GeminiAnswer> {
    const model = await pickModel(key);
    const context = sources
        .map((source, index) => `[${index + 1}] ${source.ref}\n${source.text}`)
        .join('\n\n');
    const body = {
        contents: [
            {
                role: 'user',
                parts: [{ text: `${INSTRUCTIONS}\n\nالسؤال: ${question}\n\nالنصوص:\n${context}` }],
            },
        ],
        generationConfig: { temperature: 0.2, maxOutputTokens: 900 },
    };
    const response = await fetch(`${BASE}/models/${model}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify(body),
    });
    if (response.status === 400 || response.status === 403) throw new Error('جوجل رفض المفتاح. اتأكد إن المفتاح شغال ومسموح له.');
    if (response.status === 429) throw new Error('انتهى الحد المسموح للمفتاح الآن. أعد المحاولة بعد قليل أو استخدم البحث من المصادر.');
    if (!response.ok) throw new Error(`جوجل رد بخطأ ${response.status}.`);
    const json = await readJson<{
        candidates?: { content?: { parts?: { text?: string }[] }; finishReason?: string }[];
        promptFeedback?: { blockReason?: string };
    }>(response);
    if (json.promptFeedback?.blockReason) throw new Error('جوجل رفض السؤال ده.');
    const text = (json.candidates?.[0]?.content?.parts ?? [])
        .map((part) => part.text ?? '')
        .join('')
        .trim();
    if (!text) throw new Error('جوجل مارجّعش إجابة. جرّب تسأل بطريقة تانية.');
    return { text, model };
}

export const DEFAULT_WORKER = 'https://waslamah-ai.moffr77.workers.dev';

/** An explicit online answer. Only the question and the selected sources leave the device. */
export async function askWorker(url: string, question: string, sources: GeminiSource[]): Promise<GeminiAnswer> {
    const endpoint = new URL(url);
    if (endpoint.protocol !== 'https:' || endpoint.username || endpoint.password) throw new Error('عنوان السيرفر لازم يكون HTTPS.');
    const context = `${INSTRUCTIONS}\n\n${sources.map((source, i) => `[${i + 1}] ${source.ref}\n${source.text}`).join('\n\n')}`.slice(0, 7900);
    const response = await fetch(endpoint.href, {
        method: 'POST',
        headers: ASK_HEADERS,
        body: JSON.stringify({ question: question.slice(0, 4000), context }),
    });
    if (response.status === 429) throw new Error('الطلبات كثيرة الآن. أعد المحاولة بعد قليل، والمصادر أدناه تعمل.');
    if (!response.ok) throw new Error(`أعاد الخادم خطأ ${response.status}. المصادر المرفقة متاحة.`);
    const json = await readJson<{ ok?: boolean; answer?: string; provider?: string; model?: string }>(response);
    const answer = typeof json.answer === 'string' ? json.answer.trim() : '';
    if (!json.ok || !answer) throw new Error('السيرفر مارجّعش إجابة.');
    return { text: answer, model: [json.provider, json.model].filter(Boolean).join(' · ') || 'Cloudflare Worker' };
}
