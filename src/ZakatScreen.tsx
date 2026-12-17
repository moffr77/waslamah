import { useMemo, useState } from 'react';
import { Closing } from '@instinct/files';
import { arDigits } from './prayer';
import { useStored } from './storage';

/* A calculator, not a fatwa: it takes the numbers the person enters, shows the
   nisab it used and where that nisab came from, and leaves the ruling to the
   people of knowledge. The gram price is entered by the user — a hard-coded price
   would make the nisab wrong the day after it was written. */
type Basis = 'gold' | 'silver';
type Saved = { basis: Basis; gramPrice: string; priceDate: string };

const GOLD_NISAB = 85;
const SILVER_NISAB = 595;
const RATE = 0.025;

/* الأرقام في الواجهة هندية، والمستخدم ممكن يكتب لاتيني — بنحوّل وقت الكتابة */
const toArabic = (text: string): string => text.replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

const money = (value: number): string =>
    arDigits(
        value.toLocaleString('en-EG', { maximumFractionDigits: 2, minimumFractionDigits: 0 }).replace(/,/g, '٬'),
    );

export function ZakatScreen() {
    const [saved, setSaved] = useStored<Saved>('deen.zakat.v1', { basis: 'gold', gramPrice: '', priceDate: '' });
    const [cash, setCash] = useStored<string>('deen.zakat.cash.v1', '');
    const [goldValue, setGoldValue] = useStored<string>('deen.zakat.gold.v1', '');
    const [silverValue, setSilverValue] = useStored<string>('deen.zakat.silver.v1', '');
    const [trade, setTrade] = useStored<string>('deen.zakat.trade.v1', '');
    const [debts, setDebts] = useStored<string>('deen.zakat.debts.v1', '');

    const num = (text: string): number => {
        const value = Number(String(text).replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[^\d.]/g, ''));
        return Number.isFinite(value) ? value : 0;
    };

    const result = useMemo(() => {
        const grams = saved.basis === 'gold' ? GOLD_NISAB : SILVER_NISAB;
        const price = num(saved.gramPrice);
        const nisab = grams * price;
        const wealth = num(cash) + num(goldValue) + num(silverValue) + num(trade) - num(debts);
        const due = wealth >= nisab && nisab > 0 ? wealth * RATE : 0;
        return { grams, price, nisab, wealth, due, ready: price > 0 };
    }, [saved, cash, goldValue, silverValue, trade, debts]);

    /* الصفر لوحده بيتكتب «صفر» بدل النقطة، والحقل الفاضي بيفضل فاضي
       مع تلميح رمادي واضح بدل ما يبان كأن فيه عيب. */
    const [focusKey, setFocusKey] = useState<string | null>(null);
    const isZero = (text: string): boolean => /^[٠0]+$/.test(text.trim());
    const shown = (key: string, value: string): string => {
        if (focusKey === key) return value;
        return isZero(value) ? 'صفر' : value;
    };

    const field = (
        key: string,
        label: string,
        value: string,
        set: (next: string) => void,
        placeholder: string,
        hint?: string,
    ) => (
        <label className="zakat-field">
            <span className="zakat-label">{label}</span>
            <input
                className="zakat-input"
                dir="rtl"
                inputMode="decimal"
                value={shown(key, value)}
                placeholder={placeholder}
                onFocus={() => setFocusKey(key)}
                onBlur={() => setFocusKey(null)}
                onChange={(event) => set(toArabic(event.target.value))}
            />
            {hint ? <span className="src-note">{hint}</span> : null}
        </label>
    );

    return (
        <div className="screen">
            <header className="screen-head">
                <h2 className="screen-title">حاسبة الزكاة</h2>
                <p className="screen-sub">أرقام وحساب — والفتوى يُسأل عنها أهل العلم</p>
            </header>
            <section className="sheet">
                <p className="block-label">أساس النصاب</p>
                <article className="frame src-card">
                    <div className="zakat-basis">
                        <button
                            type="button"
                            className={`zakat-choice${saved.basis === 'gold' ? ' is-on' : ''}`}
                            onClick={() => setSaved({ ...saved, basis: 'gold' })}
                        >
                            ذهب — {arDigits(GOLD_NISAB)} جم
                        </button>
                        <button
                            type="button"
                            className={`zakat-choice${saved.basis === 'silver' ? ' is-on' : ''}`}
                            onClick={() => setSaved({ ...saved, basis: 'silver' })}
                        >
                            فضة — {arDigits(SILVER_NISAB)} جم
                        </button>
                    </div>
                    <label className="zakat-field">
                        <span className="zakat-label">
                            سعر جرام {saved.basis === 'gold' ? 'الذهب' : 'الفضة'} بالجنيه
                        </span>
                        <input
                            className="zakat-input"
                            dir="rtl"
                            inputMode="decimal"
                            value={shown('price', saved.gramPrice)}
                            placeholder="اكتب سعر الجرام"
                            onFocus={() => setFocusKey('price')}
                            onBlur={() => setFocusKey(null)}
                            onChange={(event) => setSaved({ ...saved, gramPrice: toArabic(event.target.value) })}
                        />
                        <span className="src-note">
                            إنت اللي بتكتب السعر — التطبيق مش بيجيب أسعار، وسعر قديم معناه نصاب غلط.
                        </span>
                    </label>
                    <label className="zakat-field">
                        <span className="zakat-label">تاريخ السعر</span>
                        <input
                            className="zakat-input"
                            dir="rtl"
                            value={saved.priceDate}
                            placeholder="مثال: ١٧ ديسمبر ٢٠٢٦"
                            onChange={(event) => setSaved({ ...saved, priceDate: toArabic(event.target.value) })}
                        />
                    </label>
                </article>

                <p className="block-label">المال الزكوي</p>
                <article className="frame src-card">
                    {field('cash', 'النقد والحسابات البنكية', cash, setCash, 'اكتب المبلغ')}
                    {field('gold', 'قيمة الذهب اللي عندك (مش للزينة)', goldValue, setGoldValue, 'اكتب القيمة')}
                    {field('silver', 'قيمة الفضة', silverValue, setSilverValue, 'اكتب القيمة')}
                    {field('trade', 'عروض التجارة', trade, setTrade, 'اكتب المبلغ')}
                    {field('debts', 'ديون عليك (بتتخصم)', debts, setDebts, 'اكتب المبلغ')}
                </article>

                <p className="block-label">النتيجة</p>
                <article className="frame src-card">
                    {result.ready ? (
                        <>
                            <p className="src-text is-open">
                                النصاب: {arDigits(result.grams)} جم × {money(result.price)} جنيه = <b>{money(result.nisab)} جنيه</b>
                                {saved.priceDate ? ` (بسعر ${saved.priceDate})` : ''}
                            </p>
                            <p className="src-text is-open">المال الزكوي: <b>{money(result.wealth)} جنيه</b></p>
                            <p className="src-text is-open">
                                {result.due > 0
                                    ? <>الزكاة الواجبة (٢٫٥٪): <b>{money(result.due)} جنيه</b></>
                                    : <>المال أقل من النصاب، فمفيش زكاة. الفرق للنصاب: <b>{money(Math.max(0, result.nisab - result.wealth))} جنيه</b></>}
                            </p>
                        </>
                    ) : (
                        <p className="src-text is-open">اكتب سعر جرام {saved.basis === 'gold' ? 'الذهب' : 'الفضة'} فوق عشان يتحسب النصاب.</p>
                    )}
                    <p className="src-note">
                        الحساب ده على أساس {saved.basis === 'gold' ? `نصاب الذهب (${arDigits(GOLD_NISAB)} جم)` : `نصاب الفضة (${arDigits(SILVER_NISAB)} جم)`}،
                        والنسبة ٢٫٥٪ بعد مرور الحول. تفاصيل الحول والديون وأحكام الزكاة يُسأل عنها أهل العلم.
                    </p>
                </article>

                <Closing>واسلاماه — رفيقك في طريق الإيمان.</Closing>
            </section>
        </div>
    );
}
