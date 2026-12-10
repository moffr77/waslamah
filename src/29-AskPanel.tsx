import { useRef, useState } from 'react';
import type { FavoritesApi } from './favorites';
import { TextField } from '@instinct/files';
import { searchCorpus, directAyah, type Hit, type SearchResult } from './search';
import { tafsirAt, loadTafsir } from './corpus';
import { askGemini, askWorker, type GeminiSource } from './gemini';
import { surahName } from './corpus';

const SUGGESTIONS = [
    'إيه حكم صلاة الجماعة؟',
    'حديث عن بر الوالدين',
    'تفسير آية الكرسي',
    'الوضوء وشروطه',
    'فضل قيام الليل',
];

type Mode = 'sources' | 'ai';

function SourceCard({ hit, index, fav }: { hit: Hit; index?: number; fav: FavoritesApi }) {
    const [open, setOpen] = useState(false);
    const id = hit.kind === 'hadith' ? `hadith:${hit.book}:${hit.number}` : `${hit.kind}:${hit.surah}:${hit.ayah}`;
    const short = hit.text.length > 320 ? `${hit.text.slice(0, 320).trim()}…` : hit.text;
    return (
        <article className="src-card">
            <div className="src-head">
                {index ? <span className="src-badge">{index}</span> : null}
                <span className="src-ref">{hit.ref}</span>
                <span className="src-kind">
                    {hit.kind === 'hadith' ? 'حديث' : hit.kind === 'tafsir' ? 'تفسير' : 'آية'}
                </span>
            </div>
            <p className={`src-text${open ? ' is-open' : ''}`}>{open ? hit.text : short}</p>
            {hit.text.length > 320 ? (
                <button type="button" className="src-more" onClick={() => setOpen(!open)}>
                    {open ? 'اقصر' : 'اقرأ كامل'}
                </button>
            ) : null}
            <button type="button" className="src-more" aria-pressed={fav.has(id)} onClick={() => fav.toggle({id,kind:hit.kind,ref:hit.ref,text:hit.text,note:hit.note,url:hit.url})}>{fav.has(id) ? '★ محفوظ' : '☆ احفظ'}</button>
            <p className="src-note">{hit.note}</p>
            {hit.url ? (
                <a className="src-link" href={hit.url} target="_blank" rel="noreferrer">
                    افتح الآية على quran.com
                </a>
            ) : null}
        </article>
    );
}

export function AskPanel({ apiKey, workerUrl, fav }: { apiKey: string; workerUrl: string; fav: FavoritesApi }) {
    const [question, setQuestion] = useState('');
    const [asked, setAsked] = useState('');
    const [mode, setMode] = useState<Mode>('sources');
    const [stage, setStage] = useState('');
    const [result, setResult] = useState<SearchResult | null>(null);
    const [answer, setAnswer] = useState('');
    const [answerModel, setAnswerModel] = useState('');
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    const [direct, setDirect] = useState<{ ref: string; ayah: string; tafsir: string } | null>(null);
    const hasWorker = workerUrl.trim().startsWith('https://');
    const hasKey = apiKey.trim().length > 12 || hasWorker;
    const boxRef = useRef<HTMLDivElement | null>(null);

    const [answerSources, setAnswerSources] = useState<GeminiSource[]>([]);

    const run = async (text: string) => {
        const trimmed = text.trim();
        if (!trimmed || busy) return;
        setBusy(true);
        setError('');
        setAnswer('');
        setAnswerSources([]);
        setAnswerModel('');
        setResult(null);
        setDirect(null);
        setAsked(trimmed);
        try {
            const found = await searchCorpus(trimmed, setStage);
            setResult(found);
            const pointer = directAyah(trimmed);
            if (pointer) {
                const list = await loadTafsir();
                setDirect({
                    ref: `${surahName(pointer.surah)}: ${pointer.ayah}`,
                    ayah: '',
                    tafsir: tafsirAt(list, pointer.surah, pointer.ayah),
                });
            }
            setStage('');
            if (hasKey && mode === 'ai') {
                const picks = [
                    ...found.tafsir.slice(0, 3),
                    ...found.ayat.slice(0, 2),
                    ...found.hadith.slice(0, 3),
                ];
                const context: GeminiSource[] = [];
                let left = 6500;
                for (const hit of picks) {
                    const ref = `${hit.ref} (${hit.note})`;
                    if (ref.length + hit.text.length + 16 > left) continue;
                    context.push({ ref, text: hit.text });
                    left -= ref.length + hit.text.length + 16;
                }
                if (context.length === 0) {
                    setError('مفيش نصوص قريبة من سؤالك في المصادر المرفقة، فمش هسأل الموديل من غير مصدر.');
                } else {
                    setStage(hasWorker ? 'بيسأل السيرفر…' : 'بيسأل Gemini…');
                    const reply = hasWorker
                        ? await askWorker(workerUrl.trim(), trimmed, context)
                        : await askGemini(apiKey.trim(), trimmed, context);
                    setAnswer(reply.text);
                    setAnswerModel(reply.model);
                    setAnswerSources(context);
                }
            }
        } catch (problem) {
            setError(problem instanceof Error ? problem.message : 'حصلت مشكلة.');
        } finally {
            setStage('');
            setBusy(false);
        }
    };

    const total = result ? result.corpus.ayahs + result.corpus.hadith : 0;

    return (
        <div className="screen">
            <header className="screen-head">
                <h2 className="screen-title">اسأل واسلاماه</h2>
                <p className="screen-sub">سؤال بالعامية، والإجابة من تفسير الميسر والأحاديث المرفقة مع المصدر</p>
            </header>

            <section className="sheet ask-shell">
                <TextField label="اكتب سؤالك" value={question} onChange={setQuestion} />
                <div className="ask-actions">
                    <button type="button" className="btn" disabled={busy} onClick={() => void run(question)}>
                        {busy ? 'بيدوّر…' : 'اسأل'}
                    </button>
                    {hasKey ? (
                        <div className="switch-row">
                            <button
                                type="button"
                                className={`switch${mode === 'ai' ? ' is-on' : ''}`}
                                aria-pressed={mode === 'ai'}
                                onClick={() => setMode('ai')}
                            >
                                إجابة أونلاين
                            </button>
                            <button
                                type="button"
                                className={`switch${mode === 'sources' ? ' is-on' : ''}`}
                                aria-pressed={mode === 'sources'}
                                onClick={() => setMode('sources')}
                            >
                                نصوص بس
                            </button>
                        </div>
                    ) : null}
                </div>

                {mode === 'ai' ? <p className="note">لو دوست اسأل، السؤال والنصوص المختارة هيروحوا لخدمة الإجابة اللي في الإعدادات. دي إجابة آلية، مش فتوى.</p> : null}

                {!asked ? (
                    <div className="ask-suggest">
                        {SUGGESTIONS.map((item) => (
                            <button
                                key={item}
                                type="button"
                                className="chip"
                                onClick={() => {
                                    setQuestion(item);
                                    void run(item);
                                }}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                ) : null}

                {stage ? <p className="note is-live">{stage}</p> : null}
                {error ? <p className="ask-error">{error}</p> : null}

                <div ref={boxRef} />

                {answer ? (
                    <article className="answer-card">
                        <p className="answer-label">الإجابة</p>
                        <p className="answer-text">{answer}</p>
                        <p className="src-note">
                            الموديل: <bdi>{answerModel}</bdi> · راجع المصادر المرقمة؛ الإجابة آلية وممكن تغلط.
                        </p>
                        <ol className="plain-list">{answerSources.map((source, i) => <li key={i}><details><summary>{source.ref}</summary><p>{source.text}</p></details></li>)}</ol>
                    </article>
                ) : null}

                {direct ? (
                    <article className="src-card is-direct">
                        <div className="src-head">
                            <span className="src-ref">{direct.ref}</span>
                            <span className="src-kind">تفسير</span>
                        </div>
                        <p className="src-text is-open">{direct.tafsir}</p>
                        <p className="src-note">تفسير الميسر — مجمع الملك فهد</p>
                    </article>
                ) : null}

                {result && result.ayat.length > 0 ? (
                    <>
                        <p className="block-label">آيات قريبة من سؤالك</p>
                        {result.ayat.slice(0, 3).map((hit) => (
                            <SourceCard fav={fav} key={`a-${hit.ref}`} hit={hit} />
                        ))}
                    </>
                ) : null}

                {result && result.tafsir.length > 0 ? (
                    <>
                        <p className="block-label">التفسير</p>
                        {result.tafsir.map((hit) => (
                            <SourceCard fav={fav} key={`t-${hit.ref}`} hit={hit} />
                        ))}
                    </>
                ) : null}

                {result && result.hadith.length > 0 ? (
                    <>
                        <p className="block-label">أحاديث</p>
                        {result.hadith.map((hit, index) => (
                            <SourceCard fav={fav} key={`h-${hit.book}-${hit.number}`} hit={hit} index={index + 1} />
                        ))}
                    </>
                ) : null}

                {result && result.ayat.length === 0 && result.tafsir.length === 0 && result.hadith.length === 0 ? (
                    <p className="note ask-empty">
                        مفيش نص قريب من السؤال ده في المصادر المرفقة. جرّب كلمات تانية، أو كلمة زي «صلاة» أو «صبر» أو اسم سورة.
                    </p>
                ) : null}

                <p className="note">
                    البحث بيشتغل على الجهاز من غير نت: <bdi>{total ? total.toLocaleString('en-US') : '١٠٠٠٠+'}</bdi> نص من تفسير
                    الميسر (٦٢٣٦ آية) وصحيح البخاري وصحيح مسلم ورياض الصالحين والأربعين النووية. الإجابة المولّدة اختيارية. لو اخترتها، سؤالك والمصادر بيروحوا لخدمة Gemini أو عنوان الخادم اللي اخترته في الإعدادات. مفتاح Gemini بيتخزن على الجهاز وبيتستخدم مع Google فقط.
                </p>
            </section>
        </div>
    );
}
