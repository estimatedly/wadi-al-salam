import type { ArticleSource } from "./types";

export const part3: ArticleSource[] = [
  {
    slug: "najaf-burial-and-funeral-traditions",
    category: "traditions",
    publishedDate: "2026-12-11",
    coverImage: "cityEdge",
    related: ["thursday-nights-and-major-visitations", "locating-and-recording-family-graves", "visitor-guide-from-abroad"],
    ar: {
      title: "تقاليد التشييع والدفن في النجف خطوة بخطوة",
      subtitle: "من الغسل إلى مجلس الفاتحة",
      summary:
        "الجنازة في النجف رحلة لها محطات معروفة: التغسيل والتكفين، والتشييع إلى العتبة العلوية، والطواف بالجنازة، وصلاة الميت، ثم الدفن في وادي السلام والتلقين، ثم مجالس العزاء. هذا وصف عام لعادة حيّة، لا فتوى.",
      sections: [
        {
          id: "before",
          heading: "قبل الوصول إلى النجف",
          paragraphs: [
            "جرت العادة أن يُدفن الميت في يوم وفاته أو في أقرب وقت ممكن. فإذا مات في مدينة أخرى من العراق نُقل جثمانه بسيارة الجنائز إلى النجف، وكثير من الجنائز تمر في طريقها بمرقد آخر كالكاظمية أو كربلاء.",
            "ومن مات خارج العراق وأوصى بالدفن في النجف تحتاج أسرته إلى أوراق رسمية: شهادة وفاة، وتصريح بنقل الجثمان، ومعاملات القنصلية وشركة الطيران. هذه الإجراءات تتغير بين بلد وآخر، والمرجع فيها الجهات الرسمية ومكاتب الدفن.",
          ],
        },
        {
          id: "washing",
          heading: "التغسيل والتكفين",
          paragraphs: [
            "يُغسَّل الميت غسله الشرعي في مغتسل، وتوجد مغتسلات قرب المقبرة وفي المدينة. ثم يُكفَّن بالكفن الأبيض، ويضع بعض الناس معه تربة حسينية أو يكتبون على الكفن أدعية وآيات بحسب العادة.",
            "ويشيع أن يتولى الأقارب من الرجال مرافقة الجثمان في هذه المرحلة، ويتولى أهل الخبرة تفاصيل الغسل والتكفين.",
          ],
        },
        {
          id: "procession",
          heading: "التشييع إلى العتبة والطواف بالجنازة",
          paragraphs: [
            "يُحمل النعش إلى العتبة العلوية المقدسة، وهي محطة أساسية في جنائز النجف. وتُدخل الجنازة إلى الصحن ويُطاف بها حول الضريح أو في محيطه بحسب تنظيم العتبة، وهي عادة يسمّيها الناس «التطواف» أو «الطواف بالجنازة».",
            "ثم تُصلّى على الميت صلاة الميت، وهي عند الإمامية خمس تكبيرات يتخللها الدعاء. وقد تُصلّى في العتبة أو عند القبر.",
            "تتغير تفاصيل الدخول والمسارات بحسب تنظيمات العتبة والمواسم، والمرشد في ذلك الخدم والمسؤولون هناك.",
          ],
        },
        {
          id: "burial",
          heading: "الدفن في الوادي والتلقين",
          paragraphs: [
            "تخرج الجنازة إلى وادي السلام، حيث تكون الأسرة قد اتفقت مع الدفّان أو مكتب الدفن على القطعة: قبر جديد، أو حوش العائلة، أو سرداب الأسرة. ويوضع الميت في اللحد على جنبه الأيمن مستقبلًا القبلة.",
            "ثم يُلقَّن الميت التلقين، وهو كلمات تذكّره بأصول العقيدة، يقرؤها أحد الحاضرين. ثم يُسدّ اللحد ويُهال التراب، ويرش بعضهم الماء على القبر، ويقرأ الحاضرون الفاتحة وسورة القدر.",
            "وفي الليلة الأولى يصلّي أقارب الميت صلاة تُعرف بصلاة ليلة الدفن أو صلاة الوحشة، هدية له.",
          ],
        },
        {
          id: "mourning",
          heading: "بعد الدفن: مجالس العزاء والذكرى",
          paragraphs: [
            "تقام «الفاتحة» أو مجلس العزاء عادة ثلاثة أيام، يستقبل فيها أهل الميت المعزّين ويُقرأ القرآن. ثم تُستعاد الذكرى في اليوم السابع، والأربعين، والذكرى السنوية.",
            "وتزور الأسر القبر ليالي الجمعة وفي الأعياد، فتقرأ الفاتحة وتنظف الشاهد وتسقي التراب. هذه الزيارات هي ما يجعل وادي السلام مقبرة حية لا أثرًا صامتًا.",
          ],
        },
      ],
      takeaways: [
        "الدفن في اليوم نفسه أو بأسرع ما يمكن هو العادة.",
        "المحطة المركزية: التشييع إلى العتبة العلوية والطواف بالجنازة ثم صلاة الميت.",
        "يوضع الميت في اللحد على جنبه الأيمن مستقبل القبلة، ثم يُلقَّن.",
        "مجلس العزاء ثلاثة أيام، ثم السابع والأربعين والذكرى السنوية.",
      ],
    },
    en: {
      title: "Najaf Funeral and Burial Traditions Step by Step",
      subtitle: "From the washing to the mourning gathering",
      summary:
        "A Najaf funeral is a journey with well-known stations: washing and shrouding, the procession to the Imam Ali Shrine and the circling with the bier, the funeral prayer, burial in Wadi Al-Salam with the talqin, and the mourning gatherings. This describes a living custom; it is not a religious ruling.",
      sections: [
        {
          id: "before",
          heading: "Before reaching Najaf",
          paragraphs: [
            "The custom is to bury the dead on the day of death or as soon as possible. When someone dies in another Iraqi city, the body is brought to Najaf by funeral car, and many funerals stop at another shrine such as Kadhimiya or Karbala on the way.",
            "When someone who asked to be buried in Najaf dies outside Iraq, the family needs official papers: a death certificate, a permit to transport the body, consular paperwork, and airline arrangements. These procedures vary by country; the authority on them is the official bodies and the burial offices.",
          ],
        },
        {
          id: "washing",
          heading: "Washing and shrouding",
          paragraphs: [
            "The body is given the ritual washing (ghusl) in a washing house; there are such facilities near the cemetery and in the city. It is then wrapped in a white shroud (kafan). Some families place a piece of turba (Husayni clay) with the body or write prayers and verses on the shroud, according to custom.",
            "Male relatives usually accompany the body at this stage, while experienced attendants handle the details of washing and shrouding.",
          ],
        },
        {
          id: "procession",
          heading: "The procession to the shrine and the circling",
          paragraphs: [
            "The bier is carried to the Imam Ali Holy Shrine, a central station of Najaf funerals. The funeral enters the courtyard and is carried around the tomb or its precinct according to the shrine’s arrangements — a custom people call tatwaf, the circling with the bier.",
            "The funeral prayer (salat al-mayyit) is then performed; in Imami practice it consists of five takbirs with supplications between them. It may be prayed at the shrine or at the graveside.",
            "Entry routes and details change with the shrine’s arrangements and the season; the guide on the day is the shrine’s attendants and staff.",
          ],
        },
        {
          id: "burial",
          heading: "Burial in the valley and the talqin",
          paragraphs: [
            "The funeral moves out to Wadi Al-Salam, where the family has agreed the plot with a grave-keeper or burial office: a new grave, the family enclosure, or the family crypt. The body is laid in the lahd on its right side, facing the qibla.",
            "Someone present then recites the talqin, words reminding the deceased of the foundations of faith. The niche is closed, the earth is filled in, some sprinkle water over the grave, and those present recite Al-Fatiha and Surat al-Qadr.",
            "On the first night relatives pray a prayer known as the prayer of the night of burial, or salat al-wahsha, as a gift to the deceased.",
          ],
        },
        {
          id: "mourning",
          heading: "After the burial: mourning and remembrance",
          paragraphs: [
            "The fatiha, or mourning gathering, is usually held for three days, when the family receives condolences and the Qur’an is recited. Remembrance returns on the seventh day, the fortieth, and each anniversary.",
            "Families visit the grave on Thursday evenings and at the Eids, reciting Al-Fatiha, cleaning the stone, and watering the earth. Those visits are what make Wadi Al-Salam a living cemetery rather than a silent monument.",
          ],
        },
      ],
      takeaways: [
        "Same-day burial, or as soon as possible, is the custom.",
        "The central station: the procession to the Imam Ali Shrine, the circling, and the funeral prayer.",
        "The body is laid in the lahd on its right side facing the qibla, then the talqin is recited.",
        "Mourning lasts three days, then the seventh, the fortieth, and the anniversary.",
      ],
    },
  },
  {
    slug: "thursday-nights-and-major-visitations",
    category: "traditions",
    publishedDate: "2026-12-11",
    coverImage: "domeNight",
    related: ["najaf-burial-and-funeral-traditions", "visitor-guide-from-abroad", "maqams-and-prophets-tradition"],
    ar: {
      title: "زيارة ليلة الجمعة وشعبان والعيدين في وادي السلام",
      subtitle: "تقويم الزيارة كما تحفظه الأسر",
      summary:
        "للزيارة في وادي السلام مواسم يعرفها أهل النجف: عصر الخميس وليلة الجمعة كل أسبوع، وصباح العيدين، وليالي شعبان ورمضان، ومواسم الزيارات الكبرى للعتبات. هذه المقالة تشرح كل موسم وآدابه.",
      sections: [
        {
          id: "thursday",
          heading: "عصر الخميس وليلة الجمعة",
          paragraphs: [
            "أكثر أوقات الزيارة انتظامًا هو عصر الخميس ومساؤه، أي ليلة الجمعة. تخرج الأسر إلى قبور موتاها، فتقرأ الفاتحة وسورة يس أو ما تيسّر، وتنظف الشاهد، وتسقي القبر، وتوزع أحيانًا تمرًا أو ماءً على المارة ثوابًا للميت.",
            "يرتبط هذا الوقت في الثقافة الدينية بفضل ليلة الجمعة، ولذلك يزدحم الوادي فيه أكثر من غيره. ومن يريد أن يرى الزيارة كما تحفظها النجف فليأتِ في هذا الوقت، مع مراعاة الهدوء وعدم تصوير الناس.",
          ],
        },
        {
          id: "eid",
          heading: "صباح عيد الفطر وعيد الأضحى",
          paragraphs: [
            "من العادات العراقية الراسخة زيارة القبور صباح يوم العيد، قبل الزيارات العائلية أو بعدها مباشرة. تمتلئ الطرق المؤدية إلى المقبرة بالسيارات منذ الصباح الباكر.",
            "يرى الناس في هذه الزيارة صلة بالموتى في يوم فرح، كي لا يُنسى من غاب. والزائر الغريب في هذا اليوم عليه أن يتوقع ازدحامًا شديدًا في الطرق الداخلية.",
          ],
        },
        {
          id: "shaban-ramadan",
          heading: "شعبان ورمضان",
          paragraphs: [
            "تزداد الزيارة في شهر شعبان، وخاصة حول ليلة النصف منه، التي يحييها الشيعة بالعبادة وزيارة المراقد. ويزور كثيرون قبور أهلهم في الأيام الأخيرة من شعبان قبل دخول رمضان.",
            "وفي رمضان تُزار القبور بعد الإفطار أو قبله، وتُختم أحيانًا تلاوة القرآن هديةً للموتى. وفي ليالي القدر تمتلئ العتبة العلوية، ويمر كثيرون بالوادي في الطريق.",
          ],
        },
        {
          id: "pilgrimage-seasons",
          heading: "مواسم الزيارات الكبرى",
          paragraphs: [
            "في مواسم زيارة الإمام علي، كذكرى شهادته في شهر رمضان وعيد الغدير، تمتلئ المدينة بالزائرين. وفي موسم الأربعين ينطلق كثير من الزائرين مشيًا من النجف إلى كربلاء، فتكون المدينة محطة بداية لهم، ويزور بعضهم وادي السلام قبل المسير.",
            "في هذه المواسم تتغير ترتيبات الطرق والمرور، وقد تُغلق بعض الشوارع أمام السيارات. والأنسب للزائر الغريب أن يسأل أهل المدينة أو مكان إقامته عن الوضع يومها.",
          ],
        },
        {
          id: "manners",
          heading: "آداب مشتركة في كل المواسم",
          paragraphs: [
            "السلام على أهل القبور عند الدخول، وعدم الوقوف على القبور أو الجلوس عليها، وخفض الصوت، واحترام خصوصية الأسر الجالسة عند موتاها. ولا تُصوَّر النساء ولا الجنائز ولا الجالسون عند القبور.",
            "وفي الصيف تُتجنب ساعات الظهيرة، ويُحمل الماء. ويمكن لمن يريد تذكيرًا أسبوعيًا أن يستعمل أداة «التذكير بالزيارة» في هذا الموقع.",
          ],
        },
      ],
      takeaways: [
        "عصر الخميس وليلة الجمعة هما أكثر أوقات الزيارة انتظامًا.",
        "زيارة القبور صباح العيد عادة عراقية راسخة.",
        "شعبان وخاصة ليلة النصف، ورمضان، مواسم تكثر فيها الزيارة.",
        "في مواسم الزيارات الكبرى تتغير ترتيبات المرور في المدينة.",
      ],
    },
    en: {
      title: "Thursday Nights, Sha'ban, and Eid Visitations",
      subtitle: "The visiting calendar as families keep it",
      summary:
        "Visiting Wadi Al-Salam follows seasons Najaf knows well: Thursday afternoon and the eve of Friday each week, the mornings of both Eids, the nights of Sha'ban and Ramadan, and the great pilgrimage seasons. This article explains each season and its manners.",
      sections: [
        {
          id: "thursday",
          heading: "Thursday afternoon and the eve of Friday",
          paragraphs: [
            "The most regular visiting time is Thursday afternoon and evening — the eve of Friday (laylat al-jum'a). Families go out to their graves, recite Al-Fatiha and Surat Ya-Sin or whatever they can, clean the stone, water the grave, and sometimes hand dates or water to passers-by as a charity for the deceased.",
            "Religious culture associates this time with the merit of Friday eve, so the valley is busiest then. Anyone who wants to see the visit as Najaf keeps it should come at this time, staying quiet and not photographing people.",
          ],
        },
        {
          id: "eid",
          heading: "The mornings of Eid al-Fitr and Eid al-Adha",
          paragraphs: [
            "Visiting graves on the morning of Eid, before or just after family visits, is a deep-rooted Iraqi custom. The roads to the cemetery fill with cars from early morning.",
            "People see this visit as keeping faith with the dead on a day of joy, so that the absent are not forgotten. A visitor from outside should expect heavy traffic on the internal roads that day.",
          ],
        },
        {
          id: "shaban-ramadan",
          heading: "Sha'ban and Ramadan",
          paragraphs: [
            "Visits increase in the month of Sha'ban, especially around the night of the fifteenth, which Shi'a Muslims mark with worship and visits to shrines. Many visit their families’ graves in the last days of Sha'ban before Ramadan begins.",
            "During Ramadan graves are visited before or after the fast is broken, and readings of the whole Qur’an are sometimes completed as a gift to the dead. On the Nights of Qadr the Imam Ali Shrine fills, and many pass through the valley on the way.",
          ],
        },
        {
          id: "pilgrimage-seasons",
          heading: "The great pilgrimage seasons",
          paragraphs: [
            "In the seasons of visiting Imam Ali, such as the anniversary of his martyrdom in Ramadan and Eid al-Ghadir, the city fills with pilgrims. In the Arba'in season many pilgrims set out on foot from Najaf to Karbala, so the city is their starting point, and some visit Wadi Al-Salam before the walk.",
            "In these seasons road and traffic arrangements change, and some streets may close to cars. A visitor from outside should ask locals or their accommodation about the situation on the day.",
          ],
        },
        {
          id: "manners",
          heading: "Manners for every season",
          paragraphs: [
            "Greet the people of the graves on entering; do not stand or sit on graves; keep your voice low; and respect the privacy of families sitting with their dead. Do not photograph women, funerals, or people at graves.",
            "In summer, avoid the midday hours and carry water. If you want a weekly reminder, use the visit reminder tool on this site.",
          ],
        },
      ],
      takeaways: [
        "Thursday afternoon and the eve of Friday are the most regular visiting times.",
        "Visiting graves on Eid morning is a deep-rooted Iraqi custom.",
        "Sha'ban, especially its middle night, and Ramadan bring more visits.",
        "During the great pilgrimage seasons the city’s traffic arrangements change.",
      ],
    },
  },
  {
    slug: "maqams-and-prophets-tradition",
    category: "history",
    publishedDate: "2026-12-11",
    coverImage: "turquoise",
    related: ["why-named-wadi-al-salam", "thursday-nights-and-major-visitations", "sardabs-domes-and-hosh-architecture"],
    ar: {
      title: "مقاما الإمام المهدي والإمام الصادق ومرقد هود وصالح",
      subtitle: "الفرق بين المقام والقبر",
      summary:
        "عند حافة وادي السلام القريبة من المدينة مزارات يقصدها الناس: مقام الإمام المهدي، ومقام الإمام الصادق، ومقام النبيين هود وصالح. هذه المقالة تشرح ما يرويه التراث عن كل منها، وتفصل بين «المقام» و«القبر».",
      sections: [
        {
          id: "maqam-meaning",
          heading: "ما المقام؟",
          paragraphs: [
            "المقام في الاستعمال الديني موضع يُروى أن شخصًا مقدسًا وقف فيه أو صلّى أو ظهر، دون أن يكون مدفونًا فيه بالضرورة. أما المرقد أو القبر فهو موضع الدفن.",
            "هذا التمييز مهم في وادي السلام: فمقام الإمام المهدي ومقام الإمام الصادق ليسا قبرين، بل موضعا صلاة وزيارة. أما مقام هود وصالح فيُزار بوصفه موضع دفن النبيين بحسب الرواية المحلية.",
          ],
        },
        {
          id: "mahdi",
          heading: "مقام الإمام المهدي",
          paragraphs: [
            "يقع مقام الإمام المهدي داخل وادي السلام على مسافة تقارب سبعمئة متر من العتبة العلوية، ويُوصل إليه من جهة شارع الشيخ الطوسي. وهو بناء ذو قبة يقصده الزائرون للصلاة والدعاء.",
            "يرتبط المقام في الذاكرة الشيعية بروايات عن حضور الإمام المهدي، ويُقرأ فيه دعاء وزيارة خاصان. ويزدحم ليالي الجمعة وفي ليلة النصف من شعبان، ذكرى مولد الإمام المهدي.",
          ],
        },
        {
          id: "sadiq",
          heading: "مقام الإمام جعفر الصادق",
          paragraphs: [
            "بجوار مقام المهدي يقع مقام الإمام جعفر الصادق عليه السلام. ويُروى أن الإمام الصادق صلّى في هذا الموضع عند قدومه لزيارة قبر جده أمير المؤمنين، في وقت كان القبر فيه لا يزال غير معلن لعامة الناس.",
            "لذلك يحمل المقام دلالة تاريخية في الذاكرة الإمامية: فهو شاهد على أن أهل البيت كانوا يعرفون موضع القبر ويزورونه. والمقام موضع صلاة لا قبر.",
          ],
        },
        {
          id: "hud-salih",
          heading: "مقام النبيين هود وصالح",
          paragraphs: [
            "عند الحافة القريبة من المدينة يقوم مقام بقبة فيروزية يُزار بوصفه مرقد النبيين هود وصالح عليهما السلام. وتُروى في المصادر الإمامية أخبار عن دفنهما في هذا الموضع من ظهر الكوفة.",
            "يُنسب أول بناء معروف على الموضع إلى عصر السيد محمد مهدي بحر العلوم. وقد تضرر البناء سنة ١٩١٧ ورُمّم في السنتين التاليتين، وأُعيد بناء القبة سنة ١٣٣٧ هـ، ووضع حجر أساس لإعادة إعمار أوسع سنة ٢٠١٨ تحت إشراف الوقف الشيعي.",
            "وفي بلدان أخرى تقاليد مختلفة؛ فهناك قبر يُنسب إلى النبي هود في حضرموت باليمن يزوره الناس منذ قرون. والإنصاف أن تُذكر الرواية النجفية بوصفها رواية يؤمن بها أهلها، دون تحويلها إلى تقرير تنقيب.",
          ],
        },
        {
          id: "visiting",
          heading: "آداب زيارة المقامات",
          paragraphs: [
            "يُخلع الحذاء حيث الأرض مفروشة، ويُراعى الفصل بين أماكن الرجال والنساء حيث يوجد، ويُخفض الصوت. ويُقرأ في كل مقام ما يناسبه من الدعاء والزيارة، وتُقرأ الفاتحة.",
            "والتصوير داخل المقامات يخضع لتوجيه الخدم. وزيارة المقامات الثلاثة ممكنة في جولة واحدة قصيرة من العتبة، مشيًا في الطقس المعتدل.",
          ],
        },
      ],
      takeaways: [
        "المقام موضع صلاة أو حضور، والمرقد موضع دفن.",
        "مقام المهدي على نحو ٧٠٠ متر من العتبة، وبجواره مقام الصادق.",
        "مقام هود وصالح يُزار بوصفه مرقدهما بحسب الرواية المحلية.",
        "تقاليد أخرى تنسب قبر هود إلى حضرموت؛ تُذكر الرواية بوصفها رواية.",
      ],
    },
    en: {
      title: "The Maqams of Imam al-Mahdi and al-Sadiq, and the Hud and Salih Tradition",
      subtitle: "The difference between a maqam and a grave",
      summary:
        "At the near edge of Wadi Al-Salam stand places people visit: the maqam of Imam al-Mahdi, the maqam of Imam al-Sadiq, and the maqam of the prophets Hud and Salih. This article explains what tradition reports of each and keeps “maqam” and “grave” apart.",
      sections: [
        {
          id: "maqam-meaning",
          heading: "What is a maqam?",
          paragraphs: [
            "In religious usage a maqam is a place where a holy person is reported to have stood, prayed, or appeared, without necessarily being buried there. A marqad or qabr is a place of burial.",
            "The distinction matters in Wadi Al-Salam: the maqams of Imam al-Mahdi and Imam al-Sadiq are not graves but places of prayer and visitation. The maqam of Hud and Salih, by contrast, is visited as the burial place of the two prophets according to local tradition.",
          ],
        },
        {
          id: "mahdi",
          heading: "The maqam of Imam al-Mahdi",
          paragraphs: [
            "The maqam of Imam al-Mahdi stands inside Wadi Al-Salam, roughly seven hundred metres from the Imam Ali Shrine, reached from the direction of Shaykh al-Tusi Street. It is a domed building where visitors come to pray and supplicate.",
            "In Shi'a memory the maqam is linked to reports of Imam al-Mahdi’s presence, and a particular supplication and ziyara are read there. It is crowded on Thursday evenings and on the night of mid-Sha'ban, the anniversary of Imam al-Mahdi’s birth.",
          ],
        },
        {
          id: "sadiq",
          heading: "The maqam of Imam Ja'far al-Sadiq",
          paragraphs: [
            "Beside the maqam of al-Mahdi is the maqam of Imam Ja'far al-Sadiq. It is reported that Imam al-Sadiq prayed at this spot when he came to visit the grave of his forefather, the Commander of the Faithful, at a time when the grave was not yet publicly known.",
            "The maqam therefore carries historical meaning in Imami memory: it testifies that the Prophet’s family knew where the grave was and visited it. It is a place of prayer, not a grave.",
          ],
        },
        {
          id: "hud-salih",
          heading: "The maqam of the prophets Hud and Salih",
          paragraphs: [
            "At the near edge of the valley stands a sanctuary with a turquoise dome, visited as the resting place of the prophets Hud and Salih. Imami sources contain reports of their burial at this spot on the back of Kufa.",
            "The first well-known building on the site is associated with the era of Sayyid Muhammad Mahdi Bahr al-Ulum. The building was damaged in 1917 and repaired over the following two years; the dome was rebuilt in 1337 AH, and in 2018 a foundation stone was laid for a larger reconstruction under the Shi'i Endowment.",
            "Other lands keep different traditions: a tomb attributed to the prophet Hud in Hadramawt, Yemen, has been visited for centuries. The fair approach is to present the Najaf tradition as a belief its people hold, without turning it into an excavation report.",
          ],
        },
        {
          id: "visiting",
          heading: "Manners at the maqams",
          paragraphs: [
            "Remove your shoes where the floor is covered, respect separate areas for men and women where they exist, and keep your voice low. At each maqam the appropriate supplication or ziyara is read, along with Al-Fatiha.",
            "Photography inside the maqams follows the attendants’ guidance. All three can be visited in one short round from the shrine, on foot in mild weather.",
          ],
        },
      ],
      takeaways: [
        "A maqam is a place of prayer or presence; a marqad is a place of burial.",
        "The maqam of al-Mahdi is about 700 m from the shrine, with the maqam of al-Sadiq beside it.",
        "The maqam of Hud and Salih is visited as their burial place according to local tradition.",
        "Other traditions place Hud’s tomb in Hadramawt; a report is stated as a report.",
      ],
    },
  },
];
