// Coordinates from Google Maps geocoding, checked 10 Dec 2026.
export type City = { id: string; name: string; lat: number; lng: number; tz: string };

const EG = 'Africa/Cairo';

export const CITIES: City[] = [
    { id: 'matareya', name: 'المطرية، دكرنس', lat: 31.1796, lng: 32.0212, tz: EG },
    { id: 'mansoura', name: 'المنصورة', lat: 31.0409, lng: 31.3785, tz: EG },
    { id: 'cairo', name: 'القاهرة', lat: 30.0444, lng: 31.2357, tz: EG },
    { id: 'giza', name: 'الجيزة', lat: 30.0131, lng: 31.2089, tz: EG },
    { id: 'alexandria', name: 'الإسكندرية', lat: 31.2001, lng: 29.9187, tz: EG },
    { id: 'tanta', name: 'طنطا', lat: 30.7865, lng: 31.0004, tz: EG },
    { id: 'zagazig', name: 'الزقازيق', lat: 30.5765, lng: 31.5041, tz: EG },
    { id: 'banha', name: 'بنها', lat: 30.466, lng: 31.1848, tz: EG },
    { id: 'kafrelsheikh', name: 'كفر الشيخ', lat: 31.1091, lng: 30.9426, tz: EG },
    { id: 'damietta', name: 'دمياط', lat: 31.4175, lng: 31.8144, tz: EG },
    { id: 'portsaid', name: 'بورسعيد', lat: 31.2653, lng: 32.3019, tz: EG },
    { id: 'ismailia', name: 'الإسماعيلية', lat: 30.5965, lng: 32.2715, tz: EG },
    { id: 'suez', name: 'السويس', lat: 29.9668, lng: 32.5498, tz: EG },
    { id: 'damanhour', name: 'دمنهور', lat: 31.0425, lng: 30.4728, tz: EG },
    { id: 'faiyum', name: 'الفيوم', lat: 29.3084, lng: 30.8428, tz: EG },
    { id: 'benisuef', name: 'بني سويف', lat: 29.0661, lng: 31.0994, tz: EG },
    { id: 'minya', name: 'المنيا', lat: 28.0871, lng: 30.7618, tz: EG },
    { id: 'asyut', name: 'أسيوط', lat: 27.1783, lng: 31.1859, tz: EG },
    { id: 'sohag', name: 'سوهاج', lat: 26.5591, lng: 31.6957, tz: EG },
    { id: 'qena', name: 'قنا', lat: 26.1551, lng: 32.716, tz: EG },
    { id: 'luxor', name: 'الأقصر', lat: 25.6872, lng: 32.6396, tz: EG },
    { id: 'aswan', name: 'أسوان', lat: 24.0889, lng: 32.8998, tz: EG },
    { id: 'hurghada', name: 'الغردقة', lat: 27.2579, lng: 33.8116, tz: EG },
    { id: 'matrouh', name: 'مرسى مطروح', lat: 31.3543, lng: 27.2373, tz: EG },
    { id: 'arish', name: 'العريش', lat: 31.1321, lng: 33.8033, tz: EG },
    { id: 'sharm', name: 'شرم الشيخ', lat: 27.9654, lng: 34.3618, tz: EG },
    { id: 'kharga', name: 'الخارجة', lat: 25.439, lng: 30.5586, tz: EG },
];

export const DEFAULT_CITY = CITIES[0];
