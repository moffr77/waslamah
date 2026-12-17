import { useRef, useState } from 'react';
import { Closing } from '@instinct/files';
import { arDigits } from './prayer';
import { backupKeys, clearEverything, collectBackup, restoreBackup, saveBackup } from './backup';

/* Everything the app knows about a person is on their phone. This screen is where
   they can see that plainly, take a copy with them, put it back, or delete it. */
export function BackupScreen() {
    const [note, setNote] = useState('');
    const [busy, setBusy] = useState(false);
    const [confirmClear, setConfirmClear] = useState(false);
    const file = useRef<HTMLInputElement | null>(null);
    const saved = backupKeys().length;

    const take = async () => {
        if (busy) return;
        setBusy(true);
        setNote('');
        const outcome = await saveBackup();
        setNote(
            outcome === 'shared'
                ? 'النسخة جاهزة في المشاركة — اختار فين تحفظها.'
                : outcome === 'downloaded'
                  ? 'تم تنزيل النسخة على جهازك.'
                  : 'تعذّر إنشاء النسخة. جرّب تاني.',
        );
        setBusy(false);
    };

    const put = async (picked: File | null) => {
        if (!picked || busy) return;
        setBusy(true);
        setNote('');
        try {
            const text = await picked.text();
            const result = restoreBackup(text);
            setNote(result.message);
        } catch {
            setNote('تعذّر قراءة الملف.');
        }
        setBusy(false);
        if (file.current) file.current.value = '';
    };

    return (
        <div className="screen">
            <header className="screen-head">
                <h2 className="screen-title">النسخ الاحتياطي</h2>
                <p className="screen-sub">بياناتك على جهازك، والنسخة في إيدك، والخصوصية واضحة</p>
            </header>
            <section className="sheet">
                <article className="frame src-card">
                    <p className="src-text is-open">
                        كل حاجة بتتحفظ على جهازك أنت: <b>سجل الصلاة</b>، <b>المفضلة</b>، <b>الإعدادات والمواقيت</b>،
                        <b> الختمة</b>، <b>الصيام</b>، <b>الأذكار والعداد</b>، و<b>آخر موضع في المصحف</b>. التطبيق مش بيعمل
                        حساب، ومفيش سيرفر بيحتفظ ببياناتك.
                    </p>
                    <p className="src-note">
                        المحفوظ على الجهاز الآن: {saved === 1 ? 'عنصر واحد' : `${arDigits(saved)} عناصر`}.
                    </p>
                </article>

                <p className="block-label">نسخة احتياطية</p>
                <article className="frame src-card">
                    <p className="src-text is-open">
                        النسخة ملف صغير فيه كل اللي فوق. احفظه في أي مكان تحبه، وعلى أي جهاز تاني استرجعه وترجع زي ما
                        كانت.
                    </p>
                    <div className="src-actions">
                        <button type="button" className="src-more is-action" disabled={busy} onClick={() => void take()}>
                            احفظ نسخة
                        </button>
                        <button
                            type="button"
                            className="src-more is-action"
                            disabled={busy}
                            onClick={() => file.current?.click()}
                        >
                            استرجع من نسخة
                        </button>
                        <input
                            ref={file}
                            type="file"
                            accept="application/json,.json"
                            aria-label="ملف النسخة الاحتياطية"
                            style={{ display: 'none' }}
                            onChange={(event) => void put(event.target.files?.[0] ?? null)}
                        />
                    </div>
                    {note ? <p className="src-note">{note}</p> : null}
                </article>

                <p className="block-label">الخصوصية</p>
                <article className="frame src-card">
                    <p className="src-text is-open">
                        <b>الموقع</b> بيُطلب لما تختار «موقعي الحالي» عشان المواقيت والقبلة، ومش بيتخزن ولا بيتبعت.
                        <br />
                        <b>الإشعارات</b> عشان الأذان والتذكيرات، وبتتوقف من الإعدادات في أي وقت.
                        <br />
                        <b>سؤال وجواب:</b> البحث كله على جهازك. الإجابة اللي بتتولّد بيتبعت معاها سؤالك والمقاطع
                        المختارة من المصادر لسيرفر خاص بنا، من غير أي بيانات عنك ومن غير حساب.
                        <br />
                        مفيش تتبّع، ومفيش إعلانات، ومفيش مشاركة لأي بيانات مع أي جهة.
                    </p>
                </article>

                <p className="block-label">مسح البيانات</p>
                <article className="frame src-card">
                    <p className="src-text is-open">بيمسح كل اللي التطبيق حافظه على الجهاز. مفيش رجوع بعد كده إلا من نسخة.</p>
                    <div className="src-actions">
                        <button
                            type="button"
                            className="src-more is-action"
                            disabled={busy}
                            onClick={() => {
                                if (!confirmClear) {
                                    setConfirmClear(true);
                                    setNote('اضغط تاني للتأكيد — كل حاجة هتتمسح.');
                                    return;
                                }
                                const removed = clearEverything();
                                setConfirmClear(false);
                                setNote(`تم مسح ${removed === 1 ? 'عنصر واحد' : `${arDigits(removed)} عناصر`}. اقفل التطبيق وافتحه تاني.`);
                            }}
                        >
                            {confirmClear ? 'أكّد المسح' : 'امسح البيانات'}
                        </button>
                    </div>
                </article>

                <Closing>واسلاماه — رفيقك في طريق الإيمان.</Closing>
            </section>
        </div>
    );
}
