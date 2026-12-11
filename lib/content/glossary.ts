import type { Locale } from "@/lib/site";

export type GlossaryCategoryId = "burial" | "architecture" | "ritual" | "places" | "scholarship";

export const glossaryCategoryIds: GlossaryCategoryId[] = ["burial", "architecture", "ritual", "places", "scholarship"];

export const glossaryCategoryLabels: Record<Locale, Record<GlossaryCategoryId, string>> = {
  ar: { burial: "الدفن والقبر", architecture: "العمارة", ritual: "الزيارة والشعائر", places: "الأماكن", scholarship: "العلم والمؤسسات" },
  en: { burial: "Burial & grave", architecture: "Architecture", ritual: "Visitation & rites", places: "Places", scholarship: "Learning & institutions" },
};

export type GlossaryTerm = {
  id: string;
  arabic: string;
  translit: string;
  english: string;
  category: GlossaryCategoryId;
  ar: string;
  en: string;
};

export const glossaryTerms: GlossaryTerm[] = [
  { id: "sardab", arabic: "السرداب", translit: "sardāb", english: "Underground crypt", category: "architecture", ar: "غرفة تحت الأرض يُنزل إليها بدرج أو فتحة، في جدرانها كوى تُدفن فيها العائلة جيلًا بعد جيل.", en: "A room below ground reached by a stair or hatch, with niches where a family is buried generation after generation." },
  { id: "hosh", arabic: "الحوش", translit: "ḥawsh", english: "Family enclosure", category: "architecture", ar: "ساحة مسوّرة لعائلة واحدة، لها باب ومفتاح، وفي داخلها قبور وأحيانًا غرفة صغيرة.", en: "A walled court belonging to one family, with a door and key, containing graves and sometimes a small room." },
  { id: "qubba", arabic: "القبة", translit: "qubba", english: "Dome", category: "architecture", ar: "غرفة تعلوها قبة من الطابوق، قد تُكسى بالكاشي، تعلو مقامًا أو قبر عالم أو مدفن عائلة.", en: "A chamber crowned by a brick dome, sometimes tiled, over a maqam, a scholar’s grave, or a family tomb." },
  { id: "iwan", arabic: "الإيوان", translit: "īwān", english: "Iwan (vaulted hall)", category: "architecture", ar: "قاعة مسقوفة بعقد مفتوحة من جهة واحدة، من عناصر عمارة العتبات والمدارس.", en: "A vaulted hall open on one side, a standard element of shrine and school architecture." },
  { id: "kashi", arabic: "الكاشي", translit: "kāshī", english: "Glazed tile", category: "architecture", ar: "البلاط المزجج الملوّن، ويغلب عليه الفيروزي واللازوردي على القباب والمقامات.", en: "Coloured glazed tile, mostly turquoise and cobalt, on domes and maqams." },
  { id: "tabuq", arabic: "الطابوق", translit: "ṭābūq", english: "Fired brick", category: "architecture", ar: "الآجر المفخور، المادة الغالبة في الأقسام القديمة من المقبرة مع الجص والطين.", en: "Fired brick, the main material of the older quarters together with gypsum and earth." },
  { id: "qabr", arabic: "القبر", translit: "qabr", english: "Grave", category: "burial", ar: "موضع دفن الميت. والقبر الظاهر ما عليه شاهد أو بناء مرتفع.", en: "The place where the dead are buried; a visible grave carries a marker or a raised structure." },
  { id: "lahd", arabic: "اللحد", translit: "laḥd", english: "Side niche in the grave", category: "burial", ar: "الشق في جانب القبر جهة القبلة يوضع فيه الميت على جنبه الأيمن.", en: "The niche cut in the qibla side of the grave where the body is laid on its right side." },
  { id: "shahid", arabic: "الشاهد", translit: "shāhid", english: "Gravestone", category: "burial", ar: "الحجر أو اللوح الذي يحمل اسم المتوفى وتاريخ وفاته وآية أو دعاء.", en: "The stone or plaque bearing the name, date of death, and a verse or prayer." },
  { id: "sanduq", arabic: "الصندوق", translit: "ṣandūq", english: "Cenotaph / tomb chest", category: "burial", ar: "صندوق من خشب أو معدن أو بناء يوضع فوق القبر، ويُطلق خاصة على ما فوق قبور الأئمة والأولياء داخل الشباك.", en: "A chest of wood, metal, or masonry placed over a grave, especially over the tombs of Imams and saints inside the grille." },
  { id: "janaza", arabic: "الجنازة", translit: "janāza", english: "Funeral / bier", category: "burial", ar: "الميت على النعش، ويُطلق على موكب التشييع كله.", en: "The deceased on the bier; also the whole funeral procession." },
  { id: "kafan", arabic: "الكفن", translit: "kafan", english: "Shroud", category: "burial", ar: "القماش الأبيض الذي يُلفّ به الميت بعد غسله.", en: "The white cloth in which the body is wrapped after washing." },
  { id: "dafan", arabic: "الدفّان", translit: "daffān", english: "Grave-keeper / gravedigger", category: "burial", ar: "من يتولى حفر القبور والدفن ورعاية القطع، وكثير منهم يحتفظ بسجلات لما دفن.", en: "The person who digs graves, carries out burials, and tends plots; many keep records of burials." },
  { id: "talqin", arabic: "التلقين", translit: "talqīn", english: "Graveside instruction", category: "ritual", ar: "كلمات يُذكَّر بها الميت بأصول العقيدة عند وضعه في القبر.", en: "Words reminding the deceased of the foundations of faith, recited as the body is laid in the grave." },
  { id: "tatwaf", arabic: "التطواف", translit: "taṭwāf", english: "Circling with the bier", category: "ritual", ar: "الطواف بالجنازة في العتبة العلوية قبل الخروج إلى المقبرة، بحسب تنظيم العتبة.", en: "Carrying the bier around the Imam Ali Shrine before going out to the cemetery, as the shrine arranges." },
  { id: "tashyi", arabic: "التشييع", translit: "tashyīʿ", english: "Funeral procession", category: "ritual", ar: "مرافقة الجنازة من بيت الميت أو المغتسل إلى العتبة ثم إلى القبر.", en: "Accompanying the funeral from the home or washing house to the shrine and then to the grave." },
  { id: "fatiha", arabic: "الفاتحة", translit: "al-fātiḥa", english: "Al-Fatiha / mourning gathering", category: "ritual", ar: "سورة الفاتحة تُقرأ على أرواح الموتى، ويُسمّى بها مجلس العزاء أيضًا.", en: "The opening surah, recited for the dead; the word also names the mourning gathering." },
  { id: "ziyara", arabic: "الزيارة", translit: "ziyāra", english: "Visitation", category: "ritual", ar: "زيارة القبور أو المراقد، وتُطلق أيضًا على النص المقروء عند المرقد.", en: "Visiting graves or shrines; also the text recited at a shrine." },
  { id: "wahsha", arabic: "صلاة الوحشة", translit: "ṣalāt al-waḥsha", english: "Prayer of the first night", category: "ritual", ar: "صلاة تُصلّى ليلة الدفن هديةً للميت، وتُعرف بصلاة ليلة الدفن.", en: "A prayer offered on the night of burial as a gift to the deceased." },
  { id: "maqam", arabic: "المقام", translit: "maqām", english: "Station / place of presence", category: "places", ar: "موضع يُروى أن شخصًا مقدسًا وقف فيه أو صلّى، وليس قبرًا بالضرورة.", en: "A place where a holy person is reported to have stood or prayed — not necessarily a grave." },
  { id: "marqad", arabic: "المرقد", translit: "marqad", english: "Tomb / resting place", category: "places", ar: "موضع دفن شخص معظَّم، كمرقد الإمام علي.", en: "The burial place of a revered person, such as the tomb of Imam Ali." },
  { id: "ataba", arabic: "العتبة", translit: "al-ʿataba", english: "Holy shrine", category: "places", ar: "المرقد الكبير بصحنه وأروقته، كالعتبة العلوية المقدسة في النجف.", en: "A major shrine with its courtyard and porticoes, such as the Imam Ali Holy Shrine in Najaf." },
  { id: "sahn", arabic: "الصحن", translit: "ṣaḥn", english: "Shrine courtyard", category: "places", ar: "الساحة المحيطة بالمرقد داخل أسوار العتبة، ودُفن فيها كثير من العلماء.", en: "The courtyard around the tomb within the shrine walls, where many scholars are buried." },
  { id: "najaf", arabic: "النجف الأشرف", translit: "al-najaf al-ashraf", english: "Najaf the Noble", category: "places", ar: "المدينة التي فيها مرقد الإمام علي، والنجف في اللغة الأرض المرتفعة المستطيلة التي لا يعلوها الماء.", en: "The city of Imam Ali’s shrine; najaf in Arabic means raised, elongated ground that water does not cover." },
  { id: "ghari", arabic: "الغريّ", translit: "al-gharī", english: "Al-Ghari (old name)", category: "places", ar: "من الأسماء القديمة للنجف، ويرد كثيرًا في الشعر وكتب الزيارة.", en: "An old name for Najaf, frequent in poetry and books of visitation." },
  { id: "sadana", arabic: "السدانة", translit: "sadāna", english: "Custodianship", category: "scholarship", ar: "خدمة المرقد ورعايته، والسادن هو القائم على خدمة العتبة.", en: "The service and custodianship of a shrine; the sadin is its custodian." },
  { id: "hawza", arabic: "الحوزة", translit: "al-ḥawza", english: "Seminary", category: "scholarship", ar: "المؤسسة العلمية الدينية في النجف، بدأت مرحلتها المستمرة مع الشيخ الطوسي في القرن الخامس الهجري.", en: "The religious seminary of Najaf, whose continuous era began with al-Shaykh al-Tusi in the fifth century AH." },
  { id: "marja", arabic: "المرجع", translit: "marjaʿ", english: "Senior religious authority", category: "scholarship", ar: "الفقيه الذي يرجع إليه الناس في التقليد والفتوى.", en: "The jurist whom believers follow for religious rulings." },
  { id: "waqf", arabic: "الوقف", translit: "waqf", english: "Endowment", category: "scholarship", ar: "حبس المال أو الأرض لمنفعة دينية أو عامة؛ ويذكر ملف اليونسكو قانون الأوقاف رقم ٦٤ لسنة ١٩٦٦ للحماية.", en: "Property dedicated to religious or public benefit; the UNESCO file cites Endowment Act No. 64 of 1966 for protection." },
];
