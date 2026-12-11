import type { Locale } from "@/lib/site";

export type EraId = "early" | "abbasid" | "ilkhanid" | "ottoman" | "modern" | "unesco" | "today";

export const eraIds: EraId[] = ["early", "abbasid", "ilkhanid", "ottoman", "modern", "unesco", "today"];

export const eraLabels: Record<Locale, Record<EraId, string>> = {
  ar: {
    early: "النجف المبكرة",
    abbasid: "العباسيون والبويهيون",
    ilkhanid: "الإيلخانيون والصفويون",
    ottoman: "العصر العثماني",
    modern: "العصر الحديث",
    unesco: "ملف اليونسكو",
    today: "الحفظ اليوم",
  },
  en: {
    early: "Early Islamic Najaf",
    abbasid: "Abbasids & Buyids",
    ilkhanid: "Ilkhanids & Safavids",
    ottoman: "Ottoman era",
    modern: "Modern Najaf",
    unesco: "UNESCO file",
    today: "Preservation today",
  },
};

type Text = { date: string; title: string; body: string };
export type TimelineEvent = { id: string; era: EraId; ar: Text; en: Text };

export const timelineEvents: TimelineEvent[] = [
  {
    id: "pre-islam",
    era: "early",
    ar: { date: "قبل الإسلام", title: "أرض على أفق الحيرة", body: "ينسب ملف اليونسكو دفن ملوك الحيرة وأمرائها في العصر الساساني إلى هذه الهضبة. وهذا قول الدولة في الملف، وهو أوسع مما تثبته الشواهد المقروءة اليوم." },
    en: { date: "Before Islam", title: "Ground on the horizon of al-Hira", body: "The UNESCO file attributes burials of al-Hira’s kings and leaders in the Sasanian period to this plateau. That is the State Party’s account, broader than what readable stones show today." },
  },
  {
    id: "imam-ali",
    era: "early",
    ar: { date: "٤٠ هـ / ٦٦١ م", title: "دفن الإمام علي عليه السلام", body: "استُشهد الإمام علي في الكوفة ودُفن في النجف. وتروي المصادر أن موضع القبر أُخفي عن العامة زمنًا وبقي معروفًا لأهل بيته." },
    en: { date: "40 AH / 661 CE", title: "The burial of Imam Ali", body: "Imam Ali was killed in Kufa and buried at Najaf. Sources report that the grave was kept hidden from the public for a time while remaining known to his family." },
  },
  {
    id: "sadiq-visits",
    era: "early",
    ar: { date: "القرن الثاني الهجري", title: "زيارات الإمام الصادق", body: "تروي المصادر الإمامية أن الإمام جعفر الصادق زار قبر جده وصلّى قربه، ويُنسب إليه الموضع المعروف اليوم بمقام الإمام الصادق في وادي السلام." },
    en: { date: "2nd century AH", title: "Imam al-Sadiq’s visits", body: "Imami sources report that Imam Ja'far al-Sadiq visited his forefather’s grave and prayed near it; the place now known as the maqam of Imam al-Sadiq in Wadi Al-Salam is associated with him." },
  },
  {
    id: "harun",
    era: "abbasid",
    ar: { date: "أواخر القرن الثاني الهجري", title: "أول بناء على القبر", body: "تروي المصادر التاريخية أن الخليفة العباسي هارون الرشيد أمر ببناء أول عمارة معروفة على القبر بعد ظهور موضعه. ومن هنا بدأ الناس يطلبون الدفن بجواره." },
    en: { date: "Late 2nd century AH", title: "The first building over the grave", body: "Historical sources report that the Abbasid caliph Harun al-Rashid ordered the first known structure over the grave once its location became public. From then on people sought burial nearby." },
  },
  {
    id: "adud",
    era: "abbasid",
    ar: { date: "نحو ٣٦٩ هـ / ٩٧٩ م", title: "عمارة عضد الدولة البويهي", body: "شيّد الأمير البويهي عضد الدولة عمارة كبيرة على المرقد، فصارت النجف مدينة زيارة واضحة المعالم. وتذكر المصادر أنه دُفن هو نفسه في جوار المرقد." },
    en: { date: "c. 369 AH / 979 CE", title: "The building of Adud al-Dawla", body: "The Buyid ruler Adud al-Dawla raised a major building over the shrine, making Najaf a recognisable city of pilgrimage. Sources record that he himself was buried beside it." },
  },
  {
    id: "tusi",
    era: "abbasid",
    ar: { date: "نحو ٤٤٨ هـ / ١٠٥٦ م", title: "الشيخ الطوسي ينتقل إلى النجف", body: "بعد اضطرابات بغداد انتقل الشيخ الطوسي إلى النجف ودرّس فيها حتى وفاته سنة ٤٦٠ هـ. يعدّ كثيرون ذلك بداية الحوزة العلمية في النجف." },
    en: { date: "c. 448 AH / 1056 CE", title: "Al-Shaykh al-Tusi moves to Najaf", body: "After the disorders in Baghdad, al-Tusi moved to Najaf and taught there until his death in 460 AH. Many regard this as the beginning of the Najaf hawza." },
  },
  {
    id: "oljeitu",
    era: "ilkhanid",
    ar: { date: "نحو ٧٠٩ هـ / ١٣١٠ م", title: "التشيّع في البلاط الإيلخاني", body: "اعتنق السلطان الإيلخاني أولجايتو المذهب الإمامي في بلاط كان للعلامة الحلي فيه حضور، فاتسعت رعاية المراقد في العراق." },
    en: { date: "c. 709 AH / 1310 CE", title: "Shi'ism at the Ilkhanid court", body: "The Ilkhanid sultan Öljeitü adopted Twelver Shi'ism at a court where al-Allama al-Hilli was active, widening patronage of the shrines of Iraq." },
  },
  {
    id: "hilli",
    era: "ilkhanid",
    ar: { date: "٧٢٦ هـ / ١٣٢٥ م", title: "دفن العلامة الحلي", body: "توفي العلامة الحلي في الحلة ونُقل جثمانه إلى النجف ودُفن في العتبة العلوية، في مثال مبكر على نقل جنائز العلماء إليها." },
    en: { date: "726 AH / 1325 CE", title: "The burial of al-Allama al-Hilli", body: "Al-Allama al-Hilli died in al-Hilla and his body was carried to Najaf and buried in the Imam Ali Shrine — an early example of scholars’ funerals brought to the city." },
  },
  {
    id: "ardabili",
    era: "ilkhanid",
    ar: { date: "٩٩٣ هـ / ١٥٨٥ م", title: "المقدّس الأردبيلي", body: "توفي الفقيه الزاهد أحمد الأردبيلي في النجف ودُفن في العتبة العلوية، وكان من أعلام الحوزة في العصر الصفوي." },
    en: { date: "993 AH / 1585 CE", title: "Al-Muqaddas al-Ardabili", body: "The ascetic jurist Ahmad al-Ardabili died in Najaf and was buried in the Imam Ali Shrine; he was a leading figure of the hawza in the Safavid era." },
  },
  {
    id: "safavid",
    era: "ilkhanid",
    ar: { date: "القرن الحادي عشر الهجري", title: "الرعاية الصفوية", body: "رعى الشاهات الصفويون أعمال عمارة وتجديد في العتبة العلوية، وازداد تدفق الزائرين والجنائز من إيران إلى النجف." },
    en: { date: "11th century AH", title: "Safavid patronage", body: "The Safavid shahs sponsored building and renovation at the Imam Ali Shrine, and the flow of pilgrims and funerals from Iran to Najaf increased." },
  },
  {
    id: "nader",
    era: "ottoman",
    ar: { date: "١١٥٦ هـ / ١٧٤٣ م", title: "تذهيب القبة", body: "في عهد نادر شاه ذُهّبت قبة العتبة العلوية ومآذنها، وهي القبة الذهبية التي يراها الزائر اليوم من أطراف وادي السلام." },
    en: { date: "1156 AH / 1743 CE", title: "The gilding of the dome", body: "Under Nader Shah the dome and minarets of the Imam Ali Shrine were gilded — the golden dome a visitor sees today from the edges of Wadi Al-Salam." },
  },
  {
    id: "bahr",
    era: "ottoman",
    ar: { date: "القرن الثاني عشر الهجري", title: "عصر بحر العلوم", body: "جدّد السيد محمد مهدي بحر العلوم (ت ١٢١٢ هـ) الحياة العلمية في النجف، ويُنسب إلى عصره أول بناء معروف على مقام هود وصالح." },
    en: { date: "12th century AH", title: "The era of Bahr al-Ulum", body: "Sayyid Muhammad Mahdi Bahr al-Ulum (d. 1212 AH) renewed scholarly life in Najaf; the first well-known building at the maqam of Hud and Salih is associated with his era." },
  },
  {
    id: "ansari",
    era: "ottoman",
    ar: { date: "١٢٨١ هـ / ١٨٦٤ م", title: "وفاة الشيخ الأنصاري", body: "توفي الشيخ مرتضى الأنصاري، الذي صارت كتبه أساس الدرس الحوزوي، وشهدت النجف في عصره توافد الطلاب من بلدان كثيرة." },
    en: { date: "1281 AH / 1864 CE", title: "Death of al-Shaykh al-Ansari", body: "Al-Shaykh Murtada al-Ansari, whose books became the backbone of hawza study, died; in his era students came to Najaf from many lands." },
  },
  {
    id: "constitution",
    era: "modern",
    ar: { date: "١٩٠٦–١٩١١ م", title: "النجف والحركة الدستورية", body: "أيّد علماء من النجف، في مقدمتهم الآخوند الخراساني، الحركة الدستورية في إيران، وكتب الميرزا النائيني رسالته في الحكم الدستوري." },
    en: { date: "1906–1911 CE", title: "Najaf and the constitutional movement", body: "Najaf scholars, led by al-Akhund al-Khurasani, supported Iran’s Constitutional Revolution, and Mirza al-Na'ini wrote his treatise on constitutional government." },
  },
  {
    id: "maqam-1917",
    era: "modern",
    ar: { date: "١٩١٧ م", title: "ضرر وترميم في مقام هود وصالح", body: "تضرر مقام هود وصالح خلال الوجود البريطاني، ورُمّم في السنتين التاليتين، وأُعيد بناء قبته سنة ١٣٣٧ هـ." },
    en: { date: "1917 CE", title: "Damage and repair at Hud and Salih", body: "The maqam of Hud and Salih was damaged during the British presence and repaired over the next two years; its dome was rebuilt in 1337 AH." },
  },
  {
    id: "roads",
    era: "modern",
    ar: { date: "القرن العشرون", title: "الطرق والامتداد شمالًا", body: "شُقّت طرق بين القبور ودخلتها السيارات، وامتد الدفن نحو الشمال والشمال الغربي، وانضم الرخام والخرسانة إلى الطابوق القديم." },
    en: { date: "20th century", title: "Roads and a northern extension", body: "Roads were cut between the graves and cars entered; burial spread north and north-west, and marble and concrete joined the old brick." },
  },
  {
    id: "sadr",
    era: "modern",
    ar: { date: "١٩٨٠ و١٩٩٩ م", title: "قبرا الصدرين في الوادي", body: "دُفن السيد محمد باقر الصدر في وادي السلام بعد إعدامه سنة ١٩٨٠، ودُفن السيد محمد محمد صادق الصدر فيه بعد اغتياله سنة ١٩٩٩." },
    en: { date: "1980 and 1999 CE", title: "The graves of the two al-Sadrs", body: "Sayyid Muhammad Baqir al-Sadr was buried in Wadi Al-Salam after his execution in 1980, and Sayyid Muhammad Muhammad Sadiq al-Sadr after his assassination in 1999." },
  },
  {
    id: "2004",
    era: "modern",
    ar: { date: "آب ٢٠٠٤ م", title: "أضرار القتال في النجف", body: "تضررت أجزاء من المقبرة خلال القتال في النجف، وأعادت الأسر بناء ما أصيب لاحقًا." },
    en: { date: "August 2004", title: "Damage in the fighting in Najaf", body: "Parts of the cemetery were damaged during the fighting in Najaf; families later rebuilt what had been hit." },
  },
  {
    id: "unesco",
    era: "unesco",
    ar: { date: "٢٤ كانون الثاني ٢٠١١", title: "القائمة التمهيدية لليونسكو (5578)", body: "قدّم الوفد الدائم للعراق المقبرة إلى القائمة التمهيدية للتراث العالمي بالرقم 5578، تحت المعايير (iii) و(v) و(vi)، بمساحة ٩١٧ هكتارًا في الملف. وهذا ليس تسجيلًا في قائمة التراث العالمي." },
    en: { date: "24 January 2011", title: "UNESCO Tentative List (5578)", body: "Iraq’s Permanent Delegation submitted the cemetery to the World Heritage Tentative List as reference 5578, under criteria (iii), (v), and (vi), with 917 hectares in the file. This is not World Heritage inscription." },
  },
  {
    id: "hud-2018",
    era: "today",
    ar: { date: "٢٠١٨ م", title: "حجر أساس لإعمار مقام هود وصالح", body: "وُضع حجر الأساس لإعادة إعمار أوسع لمقام هود وصالح تحت إشراف الوقف الشيعي." },
    en: { date: "2018 CE", title: "Foundation for rebuilding Hud and Salih", body: "A foundation stone was laid for a larger reconstruction of the maqam of Hud and Salih under the Shi'i Endowment." },
  },
  {
    id: "today",
    era: "today",
    ar: { date: "اليوم", title: "مقبرة حية تنتظر التوثيق", body: "يستمر الدفن يوميًا، ولا يوجد تعداد كامل للمدفونين ولا سجل مركزي قديم. المساحة بحسب رسم الحد من ٦ إلى ١٠ كم²، والتوثيق يبدأ من الأسر نفسها." },
    en: { date: "Today", title: "A living cemetery awaiting documentation", body: "Burial continues daily, with no complete burial census and no old central register. The area runs from 6 to 10 km² depending on the boundary, and documentation starts with families themselves." },
  },
];
