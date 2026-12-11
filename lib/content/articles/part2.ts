import type { ArticleSource } from "./types";

export const part2: ArticleSource[] = [
  {
    slug: "tombstone-epigraphy-and-calligraphy",
    category: "architecture",
    publishedDate: "2026-12-11",
    coverImage: "epigraphy",
    related: ["sardabs-domes-and-hosh-architecture", "locating-and-recording-family-graves", "notable-scholars-and-poets"],
    ar: {
      title: "النقوش والشواهد والخط العربي على قبور النجف",
      subtitle: "كيف تقرأ شاهد القبر",
      summary:
        "شاهد القبر في وادي السلام نصّ صغير له ترتيب يكاد يكون ثابتًا: بسملة أو آية، ثم الاسم والنسب واللقب، ثم تاريخ الوفاة. وتتنوع الخطوط واللغات بتنوع من دُفنوا هنا.",
      sections: [
        {
          id: "structure",
          heading: "ترتيب النص على الشاهد",
          paragraphs: [
            "يبدأ الشاهد المعتنى به غالبًا بالبسملة أو بآية قرآنية. ومن أكثر الآيات تكرارًا: «يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ»، و«كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ»، و«إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ».",
            "ثم يأتي اسم المتوفى، واسم أبيه، ولقب العائلة أو العشيرة، وقد يسبقه وصف مثل «المرحوم» أو «الحاج» أو «السيد» لمن ينتسب إلى أهل البيت. ثم تاريخ الوفاة بالتقويم الهجري، وكثيرًا ما يُضاف التاريخ الميلادي. وكثير من الشواهد تختم بطلب: «الفاتحة إلى روحه».",
            "هذا الترتيب نفسه هو ما يحتاجه من يبحث عن قبر قديم؛ فالاسم الثلاثي واللقب وسنة الوفاة هي مفاتيح البحث في المقبرة.",
          ],
        },
        {
          id: "scripts",
          heading: "الخطوط: الثلث والنسخ والنستعليق",
          paragraphs: [
            "على طوق القباب وأطراف المقامات يغلب خط الثلث بحروفه الطويلة المتداخلة. أما على الشواهد فالخط أقرب إلى النسخ لأنه أوضح للقراءة في مساحة صغيرة.",
            "وقبور العائلات الإيرانية قد تحمل خط النستعليق وأبياتًا بالفارسية، كما توجد شواهد بالأردية لعائلات من شبه القارة الهندية، وبالتركية أحيانًا. هذا التنوع شاهد على أن المقبرة استقبلت موتى من بلدان كثيرة.",
          ],
        },
        {
          id: "materials",
          heading: "من الآجر المنقوش إلى الرخام المطبوع",
          paragraphs: [
            "في الأقسام القديمة نُقشت الكتابة على الآجر أو الجص أو الحجر، وتآكل كثير منها بالشمس والريح. والكاشي الملوّن يضع آية فيروزية على أرضية زرقاء داكنة على أسلوب البلاطات المعروف في العتبات.",
            "في الأقسام الحديثة تُحفر الحروف في الرخام الأبيض أو الغرانيت، وتُستعمل لوحات المينا، وتُطبع صورة المتوفى. وتظهر أحيانًا أبيات شعر رثاء كتبها أحد الأهل، أو شعار مهنة، أو علم بلد.",
          ],
        },
        {
          id: "reading-respectfully",
          heading: "قراءة الشاهد بأدب",
          paragraphs: [
            "قراءة الشاهد بهدوء، دون الوقوف على القبر أو الجلوس على حافته، هي كل الزيارة. وإن أردت تصوير نقش لأغراض التوثيق فاطلب الإذن إن كان أحد الأهل حاضرًا، وتجنب تصوير الناس.",
            "الشواهد ليست سجلًا رسميًا كاملًا؛ فبعضها بلا تاريخ، وبعضها أُعيد صنعه بعد عقود، وبعضها يحمل اسم العائلة فقط. لذلك يُعامل الشاهد بوصفه دليلًا مهمًا لا وثيقة نهائية.",
          ],
        },
      ],
      takeaways: [
        "الترتيب الشائع: بسملة أو آية، ثم الاسم والنسب، ثم تاريخ الوفاة، ثم طلب الفاتحة.",
        "الثلث على القباب، والنسخ على الشواهد، والنستعليق والفارسية على قبور إيرانية.",
        "الشاهد دليل مهم لكنه ليس سجلًا رسميًا كاملًا.",
        "اقرأ دون أن تقف على القبر، ولا تصوّر الناس.",
      ],
    },
    en: {
      title: "Tombstone Epigraphy and Arabic Calligraphy in Najaf",
      subtitle: "How to read a gravestone",
      summary:
        "A gravestone in Wadi Al-Salam is a short text with an almost fixed order: a basmala or verse, then the name, lineage, and title, then the date of death. Scripts and languages vary with the variety of people buried here.",
      sections: [
        {
          id: "structure",
          heading: "The order of the text",
          paragraphs: [
            "A carefully made stone usually opens with the basmala or a Qur’anic verse. Among the most frequent are “O tranquil soul” (89:27), “Every soul shall taste death” (3:185), and “We belong to God, and to Him we return” (2:156).",
            "Then come the name of the deceased, the father’s name, and the family or tribal surname, sometimes preceded by a title such as al-marhum (the late), al-hajj, or sayyid for a descendant of the Prophet’s family. Then the date of death in the Hijri calendar, often with the Gregorian date. Many stones end with a request: “Al-Fatiha for his soul.”",
            "That same order is what a person searching for an older grave needs: the three-part name, the family name, and the year of death are the keys to a search in the cemetery.",
          ],
        },
        {
          id: "scripts",
          heading: "Scripts: thuluth, naskh, and nastaliq",
          paragraphs: [
            "On the drums of domes and the edges of maqams, thuluth dominates with its tall, interlaced letters. On headstones the script is closer to naskh, which reads more clearly in a small space.",
            "Graves of Iranian families may carry nastaliq script and Persian verse. There are stones in Urdu for families from the Indian subcontinent, and occasionally in Turkish. The variety is evidence that the cemetery received the dead of many lands.",
          ],
        },
        {
          id: "materials",
          heading: "From carved brick to printed marble",
          paragraphs: [
            "In the older quarters inscriptions were cut into brick, plaster, or stone, and many have weathered in sun and wind. Coloured tile sets a turquoise verse on a deep blue ground, in the manner of the tilework known from the shrines.",
            "In newer quarters letters are cut into white marble or granite, enamel panels are used, and a photograph of the deceased may be printed on the stone. Lines of elegy written by a relative, a trade emblem, or a national flag sometimes appear.",
          ],
        },
        {
          id: "reading-respectfully",
          heading: "Reading a stone with respect",
          paragraphs: [
            "Reading a stone quietly, without standing on the grave or sitting on its edge, is the whole of the visit. If you want to photograph an inscription for documentation, ask permission if a relative is present, and avoid photographing people.",
            "Stones are not a complete official record: some carry no date, some were remade decades later, and some give only a family name. A gravestone is important evidence, not a final document.",
          ],
        },
      ],
      takeaways: [
        "Common order: basmala or verse, name and lineage, date of death, request for Al-Fatiha.",
        "Thuluth on domes, naskh on headstones, nastaliq and Persian on some Iranian graves.",
        "A gravestone is important evidence but not a complete official record.",
        "Read without standing on the grave, and do not photograph people.",
      ],
    },
  },
  {
    slug: "najaf-hawza-and-wadi-al-salam",
    category: "scholarship",
    publishedDate: "2026-12-11",
    coverImage: "shrine",
    related: ["notable-scholars-and-poets", "why-named-wadi-al-salam", "maqams-and-prophets-tradition"],
    ar: {
      title: "حوزة النجف الأشرف وعلاقتها التاريخية بوادي السلام",
      subtitle: "مدينة علم قبل أن تكون مدينة قبور",
      summary:
        "منذ أن انتقل الشيخ الطوسي إلى النجف في منتصف القرن الخامس الهجري صارت المدينة مركزًا للدراسة الدينية. وارتبطت المقبرة بالحوزة ارتباطًا وثيقًا: علماء وطلاب وأسر عاشوا بجوار المرقد ودُفنوا قربه.",
      sections: [
        {
          id: "tusi",
          heading: "الشيخ الطوسي وبداية المرحلة النجفية",
          paragraphs: [
            "كان أبو جعفر محمد بن الحسن الطوسي (٣٨٥–٤٦٠ هـ) من أبرز علماء بغداد. وبعد الاضطرابات التي شهدتها بغداد في منتصف القرن الخامس الهجري، وما أصاب داره ومكتبته، انتقل إلى النجف نحو سنة ٤٤٨ هـ.",
            "في النجف استمر في التدريس حتى وفاته سنة ٤٦٠ هـ، ودُفن في داره التي صارت مسجدًا يُعرف بمسجد الطوسي، على الطريق المؤدي من العتبة نحو المقبرة. ويعدّ كثير من المؤرخين انتقاله بداية الحوزة العلمية في النجف بصورتها المستمرة.",
            "مؤلفاته، ومنها «تهذيب الأحكام» و«الاستبصار» وهما من الكتب الحديثية الأربعة عند الإمامية، جعلت اسمه مرتبطًا بالنجف إلى اليوم، ويُلقَّب بشيخ الطائفة.",
          ],
        },
        {
          id: "growth",
          heading: "القرون اللاحقة: مدارس وأسر علمية",
          paragraphs: [
            "مرت الحوزة بفترات ازدهار وفترات انتقال للثقل العلمي إلى مدن أخرى مثل الحلة وكربلاء وأصفهان. لكنها عادت قوية في القرنين الثاني عشر والثالث عشر الهجريين مع علماء مثل السيد محمد مهدي بحر العلوم والشيخ جعفر كاشف الغطاء والشيخ محمد حسن النجفي صاحب «جواهر الكلام».",
            "ثم برز الشيخ مرتضى الأنصاري، الذي صار كتاباه «الرسائل» و«المكاسب» من أعمدة الدرس الحوزوي، ثم الآخوند محمد كاظم الخراساني صاحب «كفاية الأصول». وتأسست في النجف مدارس دينية كثيرة سكنها الطلاب القادمون من العراق وإيران ولبنان والخليج وشبه القارة الهندية وأفغانستان.",
            "ونشأت أسر علمية توارثت الدرس والإفتاء، مثل آل كاشف الغطاء وآل بحر العلوم وآل الحكيم، ولكثير منها مقابر ومدافن معروفة في المدينة.",
          ],
        },
        {
          id: "bond",
          heading: "كيف ترتبط المقبرة بالحوزة؟",
          paragraphs: [
            "يعيش الطالب والعالم في النجف سنوات طويلة، وكثيرون منهم أوصوا بالدفن فيها. بعضهم دُفن في صحن العتبة العلوية أو أروقتها، وبعضهم في مساجدهم ومكتباتهم ومدارسهم، وكثيرون في وادي السلام نفسه.",
            "لذلك لا تُفهم خريطة القبور البارزة في النجف دون فهم الحوزة: فالمسير من العتبة إلى مسجد الطوسي ثم إلى المقبرة هو مسير يربط مكان الدرس بمكان الراحة الأخيرة.",
            "وكان كثير من العلماء يزورون وادي السلام بانتظام ويحثّون على زيارة القبور للعبرة وتذكّر الآخرة، فصارت الزيارة جزءًا من تربية الطالب الحوزوي.",
          ],
        },
        {
          id: "modern",
          heading: "الحوزة في العصر الحديث",
          paragraphs: [
            "في القرن العشرين كان لعلماء النجف حضور في أحداث كبرى؛ فقد أيّد الآخوند الخراساني الحركة الدستورية في إيران، وكتب الميرزا النائيني «تنبيه الأمة وتنزيه الملة» في الحكم الدستوري، وشارك علماء من النجف في أحداث ثورة العشرين في العراق.",
            "وبعد عقود من التضييق في النصف الثاني من القرن العشرين، استعادت الحوزة نشاطها بعد ٢٠٠٣، وعاد الطلاب من بلدان كثيرة. وما زالت النجف اليوم مقرًا لمراجع دين كبار، وما زالت المقبرة تستقبل طلابًا وعلماء كما استقبلتهم منذ ألف عام.",
          ],
        },
      ],
      takeaways: [
        "انتقل الشيخ الطوسي إلى النجف نحو ٤٤٨ هـ وتوفي فيها سنة ٤٦٠ هـ.",
        "مسجد الطوسي يقع على الطريق بين العتبة والمقبرة.",
        "العلماء دُفنوا في صحن العتبة، وفي مساجدهم ومدارسهم، وفي وادي السلام.",
        "المقبرة سجل لمدينة علم بقدر ما هي سجل لمدينة زيارة.",
      ],
    },
    en: {
      title: "The Najaf Hawza and Its Historical Bond with Wadi Al-Salam",
      subtitle: "A city of learning before it was a city of graves",
      summary:
        "Since al-Shaykh al-Tusi moved to Najaf in the mid-fifth century AH, the city has been a centre of religious study. The cemetery is bound up with the hawza: scholars, students, and families lived beside the shrine and were buried near it.",
      sections: [
        {
          id: "tusi",
          heading: "Al-Shaykh al-Tusi and the start of the Najaf era",
          paragraphs: [
            "Abu Ja'far Muhammad ibn al-Hasan al-Tusi (385–460 AH) was among the leading scholars of Baghdad. After the disorders in Baghdad in the mid-fifth century AH, in which his house and library suffered, he moved to Najaf around 448 AH.",
            "In Najaf he taught until his death in 460 AH and was buried in his house, which became the mosque known as Masjid al-Tusi, on the way from the shrine toward the cemetery. Many historians treat his move as the beginning of the continuous Najaf hawza.",
            "His works, including Tahdhib al-Ahkam and al-Istibsar — two of the Four Books of Imami hadith — keep his name tied to Najaf to this day. He is known as Shaykh al-Ta'ifa.",
          ],
        },
        {
          id: "growth",
          heading: "Later centuries: schools and scholarly families",
          paragraphs: [
            "The hawza went through periods of flourishing and periods when the scholarly centre shifted to other cities such as al-Hilla, Karbala, and Isfahan. It returned to strength in the twelfth and thirteenth centuries AH with scholars such as Sayyid Muhammad Mahdi Bahr al-Ulum, al-Shaykh Ja'far Kashif al-Ghita, and al-Shaykh Muhammad Hasan al-Najafi, author of Jawahir al-Kalam.",
            "Then came al-Shaykh Murtada al-Ansari, whose al-Rasa'il and al-Makasib became pillars of hawza study, and al-Akhund Muhammad Kazim al-Khurasani, author of Kifayat al-Usul. Many religious schools were founded in Najaf, housing students from Iraq, Iran, Lebanon, the Gulf, the Indian subcontinent, and Afghanistan.",
            "Scholarly families inherited teaching and the giving of rulings — among them the Kashif al-Ghita, Bahr al-Ulum, and al-Hakim families — and many have known family tombs in the city.",
          ],
        },
        {
          id: "bond",
          heading: "How the cemetery is tied to the hawza",
          paragraphs: [
            "Students and scholars live in Najaf for many years, and many asked to be buried there. Some lie in the courtyard or porticoes of the Imam Ali Shrine, some in their own mosques, libraries, and schools, and many in Wadi Al-Salam itself.",
            "The map of notable graves in Najaf cannot be understood without the hawza: the walk from the shrine to the mosque of al-Tusi and on to the cemetery links the place of study to the place of final rest.",
            "Many scholars visited Wadi Al-Salam regularly and urged visiting graves as a reminder of the hereafter, so the visit became part of a seminary student’s formation.",
          ],
        },
        {
          id: "modern",
          heading: "The hawza in the modern era",
          paragraphs: [
            "In the twentieth century Najaf’s scholars were present in major events. Al-Akhund al-Khurasani supported the Constitutional Revolution in Iran, Mirza al-Na'ini wrote Tanbih al-Umma wa Tanzih al-Milla on constitutional government, and Najaf scholars took part in the 1920 revolt in Iraq.",
            "After decades of restriction in the second half of the twentieth century, the hawza regained its activity after 2003, and students returned from many countries. Najaf remains the seat of senior religious authorities, and the cemetery still receives students and scholars as it has for a thousand years.",
          ],
        },
      ],
      takeaways: [
        "Al-Tusi moved to Najaf around 448 AH and died there in 460 AH.",
        "The mosque of al-Tusi stands on the way between the shrine and the cemetery.",
        "Scholars are buried in the shrine courtyard, in their mosques and schools, and in Wadi Al-Salam.",
        "The cemetery records a city of learning as much as a city of pilgrimage.",
      ],
    },
  },
  {
    slug: "notable-scholars-and-poets",
    category: "scholarship",
    publishedDate: "2026-12-11",
    coverImage: "nightRows",
    related: ["najaf-hawza-and-wadi-al-salam", "tombstone-epigraphy-and-calligraphy", "locating-and-recording-family-graves"],
    ar: {
      title: "أبرز العلماء والفقهاء والأدباء المدفونين في النجف ووادي السلام",
      subtitle: "تعريفات موجزة مع التمييز بين العتبة والمقبرة",
      summary:
        "قائمة مختارة من الأعلام المدفونين في النجف، مع الحرص على التمييز بين من دُفن في صحن العتبة العلوية أو في مسجده ومن دُفن في وادي السلام نفسه، ومع الإشارة إلى الأدب النجفي دون نسبة قبور غير موثقة.",
      sections: [
        {
          id: "shrine-vs-valley",
          heading: "قبل القائمة: العتبة غير المقبرة",
          paragraphs: [
            "يخلط كثيرون بين الدفن «في النجف» والدفن «في وادي السلام». النجف مدينة فيها العتبة العلوية بصحنها وأروقتها، ومساجد ومدارس دُفن فيها علماء، ثم المقبرة الواسعة شمالها. هذه المقالة تذكر مكان الدفن حين يكون معروفًا، وتسكت حين لا يكون موثقًا.",
            "وهي تعريفات موجزة لا تراجم كاملة. ويوجد في صفحة «الأعلام» في هذا الموقع قائمة مستقلة يمكن البحث فيها.",
          ],
        },
        {
          id: "classical",
          heading: "من العصور المتقدمة",
          paragraphs: [
            "الشيخ محمد بن الحسن الطوسي (ت ٤٦٠ هـ): شيخ الطائفة، مدفون في داره التي صارت مسجد الطوسي على الطريق بين العتبة والمقبرة.",
            "العلامة الحلي، الحسن بن يوسف بن المطهر (ت ٧٢٦ هـ): من كبار فقهاء الحلة، ونُقل جثمانه إلى النجف ودُفن في العتبة العلوية. والمقدّس الأردبيلي، أحمد بن محمد (ت ٩٩٣ هـ): من أعلام الفقه والزهد في النجف، ودُفن في العتبة العلوية.",
            "السيد محمد مهدي بحر العلوم (١١٥٥–١٢١٢ هـ): مجدّد الحوزة في عصره، ويُنسب إلى عصره أول بناء معروف على مقام هود وصالح.",
          ],
        },
        {
          id: "modern-jurists",
          heading: "فقهاء القرنين الثالث عشر والرابع عشر الهجريين",
          paragraphs: [
            "الشيخ جعفر كاشف الغطاء (ت ١٢٢٨ هـ) صاحب «كشف الغطاء»، والشيخ محمد حسن النجفي (ت ١٢٦٦ هـ) صاحب «جواهر الكلام»، ولكل منهما مدفن معروف في المدينة يرتبط بأسرته.",
            "الشيخ مرتضى الأنصاري (ت ١٢٨١ هـ)، والآخوند محمد كاظم الخراساني (ت ١٣٢٩ هـ)، والميرزا محمد حسين النائيني (ت ١٣٥٥ هـ)، والسيد أبو الحسن الأصفهاني (ت ١٣٦٥ هـ): مراجع كبار ترتبط قبورهم بالعتبة العلوية ومحيطها.",
            "السيد محسن الحكيم (ت ١٣٩٠ هـ / ١٩٧٠ م) والسيد أبو القاسم الخوئي (ت ١٤١٣ هـ / ١٩٩٢ م): من أبرز مراجع القرن العشرين، وقبراهما في المدينة قرب العتبة لا في أطراف الوادي البعيدة.",
          ],
        },
        {
          id: "valley",
          heading: "في وادي السلام نفسه",
          paragraphs: [
            "السيد محمد باقر الصدر (١٩٣٥–١٩٨٠ م): أُعدم في بغداد سنة ١٩٨٠ ودُفن في وادي السلام، ويزور الناس قبره بهدوء.",
            "السيد محمد محمد صادق الصدر (١٩٤٣–١٩٩٩ م): اغتيل مع نجليه سنة ١٩٩٩ ودُفن في وادي السلام، وصار مرقده مزارًا لكثير من العراقيين.",
            "وفي الوادي آلاف من طلاب العلم وأئمة المساجد والخطباء الذين لا تذكرهم كتب التراجم، لكن أسرهم تعرف مواضعهم.",
          ],
        },
        {
          id: "poets",
          heading: "الأدب النجفي: مدينة الشعر أيضًا",
          paragraphs: [
            "عُرفت النجف بمجالس الأدب والشعر، وكان كثير من علمائها شعراء، وخرجت منها أسماء كبيرة في الشعر العربي الحديث. لكن ليس كل شاعر نجفي مدفونًا في النجف: فمحمد مهدي الجواهري، أشهر شعراء النجف في القرن العشرين، توفي في دمشق سنة ١٩٩٧ ودُفن هناك.",
            "لذلك لا ينسب هذا الموقع قبرًا في وادي السلام لشاعر إلا بمصدر واضح. ومن يبحث عن قبر أديب بعينه فأفضل طريق هو أسرته أو مكتب الدفن الذي تولّى دفنه.",
          ],
        },
      ],
      takeaways: [
        "«مدفون في النجف» لا تعني دائمًا «مدفون في وادي السلام».",
        "كثير من كبار المراجع دُفنوا في العتبة العلوية أو في مساجدهم.",
        "السيد محمد باقر الصدر والسيد محمد محمد صادق الصدر مدفونان في وادي السلام.",
        "الجواهري شاعر نجفي لكنه مدفون في دمشق؛ لا تُنسب القبور بلا مصدر.",
      ],
    },
    en: {
      title: "Notable Scholars, Jurists, and Poets of Najaf and Wadi Al-Salam",
      subtitle: "Short introductions that keep the shrine and the cemetery apart",
      summary:
        "A selection of figures buried in Najaf, careful to distinguish those buried in the shrine courtyard or their own mosques from those buried in Wadi Al-Salam, and noting Najaf’s literary life without attributing unverified graves.",
      sections: [
        {
          id: "shrine-vs-valley",
          heading: "Before the list: the shrine is not the cemetery",
          paragraphs: [
            "Many people confuse burial “in Najaf” with burial “in Wadi Al-Salam”. Najaf contains the Imam Ali Shrine with its courtyard and porticoes, mosques and schools where scholars were buried, and then the vast cemetery to the north. This article names a burial place when it is known and stays silent when it is not documented.",
            "These are short introductions, not full biographies. The Scholars page on this site has a separate searchable list.",
          ],
        },
        {
          id: "classical",
          heading: "From the earlier centuries",
          paragraphs: [
            "Al-Shaykh Muhammad ibn al-Hasan al-Tusi (d. 460 AH): Shaykh al-Ta'ifa, buried in his house, which became the mosque of al-Tusi on the way between the shrine and the cemetery.",
            "Al-Allama al-Hilli, al-Hasan ibn Yusuf ibn al-Mutahhar (d. 726 AH): a leading jurist of al-Hilla whose body was carried to Najaf and buried in the Imam Ali Shrine. Al-Muqaddas al-Ardabili, Ahmad ibn Muhammad (d. 993 AH): a jurist renowned for asceticism, buried in the Imam Ali Shrine.",
            "Sayyid Muhammad Mahdi Bahr al-Ulum (1155–1212 AH): a renewer of the hawza in his time; the first well-known building at the maqam of Hud and Salih is associated with his era.",
          ],
        },
        {
          id: "modern-jurists",
          heading: "Jurists of the thirteenth and fourteenth centuries AH",
          paragraphs: [
            "Al-Shaykh Ja'far Kashif al-Ghita (d. 1228 AH), author of Kashf al-Ghita, and al-Shaykh Muhammad Hasan al-Najafi (d. 1266 AH), author of Jawahir al-Kalam, each have a known tomb in the city tied to his family.",
            "Al-Shaykh Murtada al-Ansari (d. 1281 AH), al-Akhund Muhammad Kazim al-Khurasani (d. 1329 AH), Mirza Muhammad Husayn al-Na'ini (d. 1355 AH), and Sayyid Abu al-Hasan al-Isfahani (d. 1365 AH): senior authorities whose graves are associated with the Imam Ali Shrine and its surroundings.",
            "Sayyid Muhsin al-Hakim (d. 1390 AH / 1970 CE) and Sayyid Abu al-Qasim al-Khoei (d. 1413 AH / 1992 CE): among the foremost authorities of the twentieth century, buried in the city near the shrine rather than in the far reaches of the valley.",
          ],
        },
        {
          id: "valley",
          heading: "In Wadi Al-Salam itself",
          paragraphs: [
            "Sayyid Muhammad Baqir al-Sadr (1935–1980 CE): executed in Baghdad in 1980 and buried in Wadi Al-Salam. People visit the grave quietly.",
            "Sayyid Muhammad Muhammad Sadiq al-Sadr (1943–1999 CE): assassinated with two of his sons in 1999 and buried in Wadi Al-Salam; his tomb has become a place many Iraqis visit.",
            "The valley also holds thousands of seminary students, mosque imams, and preachers whom the biographical dictionaries never named, but whose families know where they lie.",
          ],
        },
        {
          id: "poets",
          heading: "Najaf’s literature: a city of poetry too",
          paragraphs: [
            "Najaf was known for its literary gatherings; many of its scholars wrote poetry, and major names in modern Arabic poetry came from the city. But not every Najafi poet is buried in Najaf: Muhammad Mahdi al-Jawahiri, the best-known Najafi poet of the twentieth century, died in Damascus in 1997 and was buried there.",
            "This site therefore does not attribute a grave in Wadi Al-Salam to a poet without a clear source. Anyone looking for a particular writer’s grave should start with the family or the burial office that handled the funeral.",
          ],
        },
      ],
      takeaways: [
        "“Buried in Najaf” does not always mean “buried in Wadi Al-Salam”.",
        "Many senior authorities are buried in the Imam Ali Shrine or in their own mosques.",
        "Sayyid Muhammad Baqir al-Sadr and Sayyid Muhammad Muhammad Sadiq al-Sadr are buried in Wadi Al-Salam.",
        "Al-Jawahiri was a Najafi poet but is buried in Damascus; graves are not attributed without a source.",
      ],
    },
  },
];
