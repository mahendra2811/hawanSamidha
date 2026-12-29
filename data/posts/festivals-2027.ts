import { h2, p, post, ul, type Post } from "./types";

/**
 * 2027 festival and event guides. Dates were checked against published calendars
 * and by calculating the tithi for Delhi. Where calendars differ, the post says so.
 */
const date = "2026-12-30";

export const festivalPosts: Post[] = [
  post({
    slug: "makar-sankranti-2027",
    date,
    eventDate: "2027-01-14",
    related: ["hawan-samagri", "pooja-items", "havan-samidha"],
    title: [
      "Makar Sankranti 2027: date, til havan and puja list",
      "मकर संक्रांति 2027: तिथि, तिल हवन और पूजा सामग्री",
    ],
    excerpt: [
      "Is it 14 or 15 January? The 2027 date explained, with a simple til havan and samagri list.",
      "14 या 15 जनवरी? 2027 की तिथि, सरल तिल हवन और सामग्री सूची।",
    ],
    body: [
      p(
        "In 2027 the Sun enters Makara on the evening of Thursday, 14 January. Many calendars therefore place the main snan, daan and puja on the morning of Friday, 15 January, while others mark the festival on the 14th.",
        "2027 में सूर्य गुरुवार, 14 जनवरी की शाम को मकर राशि में प्रवेश करते हैं। इसलिए कई पंचांग मुख्य स्नान, दान और पूजा शुक्रवार, 15 जनवरी की सुबह बताते हैं, जबकि कुछ 14 जनवरी को पर्व मानते हैं।",
      ),
      h2("Why til matters on this day", "इस दिन तिल का महत्व"),
      p(
        "Sesame is used in almost everything on Sankranti: the bath, the offering, the daan and the sweets. Families who perform a havan add black til to the samagri or offer til with ghee.",
        "संक्रांति पर स्नान, आहुति, दान और मिठाई, लगभग हर जगह तिल का उपयोग होता है। हवन करने वाले परिवार सामग्री में काले तिल मिलाते हैं या घी के साथ तिल की आहुति देते हैं।",
      ),
      h2("Puja and havan list", "पूजा और हवन सामग्री"),
      ul(
        ["Black til, jaggery and ghee", "काले तिल, गुड़ और घी"],
        ["Hawan samagri and dry mango-wood samidha", "हवन सामग्री और सूखी आम की समिधा"],
        [
          "Camphor, roli, akshat and red flowers for Surya arghya",
          "कपूर, रोली, अक्षत और सूर्य अर्घ्य के लिए लाल फूल",
        ],
        ["Copper lota for the arghya", "अर्घ्य के लिए ताँबे का लोटा"],
        [
          "Khichdi, til sweets and warm clothes for daan",
          "दान के लिए खिचड़ी, तिल की मिठाई और गर्म कपड़े",
        ],
      ),
      h2("A simple order to follow", "सरल क्रम"),
      p(
        "Bathe early, offer water to the rising Sun, light the lamp, then perform the havan with til offerings. Finish with aarti and give the daan the same day.",
        "सुबह स्नान करें, उगते सूर्य को अर्घ्य दें, दीप जलाएँ, फिर तिल की आहुति से हवन करें। आरती के बाद उसी दिन दान दें।",
      ),
    ],
    faqs: [
      [
        [
          "Is Makar Sankranti on 14 or 15 January in 2027?",
          "2027 में मकर संक्रांति 14 को है या 15 जनवरी को?",
        ],
        [
          "The Sun changes sign on the evening of 14 January, so many calendars recommend the snan and daan on the morning of 15 January.",
          "सूर्य का राशि परिवर्तन 14 जनवरी की शाम को है, इसलिए कई पंचांग 15 जनवरी की सुबह स्नान-दान की सलाह देते हैं।",
        ],
      ],
      [
        ["Does Kharmas end on Makar Sankranti?", "क्या मकर संक्रांति पर खरमास समाप्त होता है?"],
        [
          "Yes. Kharmas ends when the Sun leaves Dhanu and enters Makara. Weddings and griha pravesh then resume on suitable muhurats.",
          "हाँ। सूर्य के धनु से मकर में जाने पर खरमास समाप्त होता है। इसके बाद उचित मुहूर्त में विवाह और गृह प्रवेश फिर शुरू होते हैं।",
        ],
      ],
    ],
  }),
  post({
    slug: "haridwar-ardh-kumbh-2027-snan-dates",
    date,
    // First Amrit Snan, so the guide stays under "Upcoming" while the mela runs.
    eventDate: "2027-03-06",
    related: ["pooja-items", "hawan-samagri", "havan-samidha"],
    title: [
      "Haridwar Ardh Kumbh 2027: snan dates and puja list",
      "हरिद्वार अर्धकुंभ 2027: स्नान तिथियाँ और पूजा सामग्री",
    ],
    excerpt: [
      "All the main bathing dates from 14 January to 20 April 2027, and what to carry for puja.",
      "14 जनवरी से 20 अप्रैल 2027 तक की प्रमुख स्नान तिथियाँ और पूजा के लिए क्या ले जाएँ।",
    ],
    body: [
      p(
        "The Haridwar Ardh Kumbh runs from 14 January to 20 April 2027. The first two Amrit Snan days are 6 March (Maha Shivratri) and 8 March (Phalguna Amavasya). Reports differ on the third: many list 14 April (Mesh Sankranti), while some list 15 March (Dev Doli).",
        "हरिद्वार अर्धकुंभ 14 जनवरी से 20 अप्रैल 2027 तक है। पहले दो अमृत स्नान 6 मार्च (महाशिवरात्रि) और 8 मार्च (फाल्गुन अमावस्या) को हैं। तीसरे पर रिपोर्ट अलग हैं: कई 14 अप्रैल (मेष संक्रांति) और कुछ 15 मार्च (देव डोली) बताती हैं।",
      ),
      h2("Main bathing dates", "प्रमुख स्नान तिथियाँ"),
      ul(
        ["14 January: Makar Sankranti", "14 जनवरी: मकर संक्रांति"],
        ["6 February: Mauni Amavasya", "6 फ़रवरी: मौनी अमावस्या"],
        ["11 February: Basant Panchami", "11 फ़रवरी: बसंत पंचमी"],
        ["20 February: Magh Purnima", "20 फ़रवरी: माघ पूर्णिमा"],
        ["6 March: Maha Shivratri (Amrit Snan)", "6 मार्च: महाशिवरात्रि (अमृत स्नान)"],
        ["8 March: Phalguna Amavasya (Amrit Snan)", "8 मार्च: फाल्गुन अमावस्या (अमृत स्नान)"],
        ["7 April: Nav Samvatsar", "7 अप्रैल: नव संवत्सर"],
        ["14 April: Mesh Sankranti", "14 अप्रैल: मेष संक्रांति"],
        ["15 April: Ram Navami", "15 अप्रैल: राम नवमी"],
        ["20 April: Chaitra Purnima", "20 अप्रैल: चैत्र पूर्णिमा"],
      ),
      h2("What to carry for puja", "पूजा के लिए क्या ले जाएँ"),
      ul(
        [
          "Roli, akshat, moli and a small diya with wicks",
          "रोली, अक्षत, मोली और बाती सहित छोटा दीया",
        ],
        ["Camphor and agarbatti in a closed box", "बंद डिब्बे में कपूर और अगरबत्ती"],
        ["A sealed bottle for bringing Gangajal home", "गंगाजल लाने के लिए बंद बोतल"],
        [
          "A cloth bag, so that no plastic is left at the ghat",
          "कपड़े का थैला, ताकि घाट पर प्लास्टिक न छूटे",
        ],
      ),
      h2("For camps and ashrams", "शिविरों और आश्रमों के लिए"),
      p(
        "Camps that run daily yagnas use far more samidha and samagri than a home does. Estimate the number of kunds, days and sessions, then order early, because transport into Haridwar slows down near the main snan days.",
        "रोज़ यज्ञ करने वाले शिविरों में घर की तुलना में बहुत अधिक समिधा और सामग्री लगती है। कुंड, दिन और सत्रों की संख्या का अनुमान लगाकर पहले से ऑर्डर करें, क्योंकि मुख्य स्नान के आसपास हरिद्वार में परिवहन धीमा हो जाता है।",
      ),
    ],
    faqs: [
      [
        [
          "When does the Haridwar Ardh Kumbh 2027 start and end?",
          "हरिद्वार अर्धकुंभ 2027 कब शुरू और समाप्त होगा?",
        ],
        [
          "The bathing period runs from Makar Sankranti, 14 January 2027, to Chaitra Purnima, 20 April 2027.",
          "स्नान पर्व मकर संक्रांति, 14 जनवरी 2027 से चैत्र पूर्णिमा, 20 अप्रैल 2027 तक है।",
        ],
      ],
      [
        ["Which day will be the most crowded?", "सबसे अधिक भीड़ किस दिन होगी?"],
        [
          "Expect the largest crowds around the Amrit Snan days, especially 6 to 8 March. Check the mela administration's latest notice before booking.",
          "अमृत स्नान के आसपास, विशेषकर 6 से 8 मार्च को सबसे अधिक भीड़ की संभावना है। बुकिंग से पहले मेला प्रशासन की ताज़ा सूचना देखें।",
        ],
      ],
    ],
    sources: [
      {
        title: "India TV: Haridwar Ardh Kumbh 2027 bathing dates",
        url: "https://www.indiatvnews.com/lifestyle/spirituality/haridwar-ardh-kumbh-2027-check-11-auspicious-bathing-dates-including-three-amrit-snan-days-2026-12-25-1062823",
      },
      {
        title: "Outlook Traveller: Haridwar Kumbh Mela 2027 guide",
        url: "https://www.outlooktraveller.com/News/planning-a-trip-to-haridwar-kumbh-mela-2027-heres-everything-to-know",
      },
    ],
  }),
  post({
    slug: "basant-panchami-2027-saraswati-puja",
    date,
    eventDate: "2027-02-11",
    related: ["pooja-items", "sandalwood", "incense-sticks"],
    title: [
      "Basant Panchami 2027: Saraswati puja date and samagri",
      "बसंत पंचमी 2027: सरस्वती पूजा तिथि और सामग्री",
    ],
    excerpt: [
      "Saraswati puja falls on 11 February 2027. A puja list for homes, schools and coaching centres.",
      "सरस्वती पूजा 11 फ़रवरी 2027 को है। घर, स्कूल और कोचिंग के लिए पूजा सूची।",
    ],
    body: [
      p(
        "Basant Panchami and Saraswati puja fall on Thursday, 11 February 2027. The puja is normally done in the morning, with yellow clothes, yellow flowers, and books or instruments placed near the deity.",
        "बसंत पंचमी और सरस्वती पूजा गुरुवार, 11 फ़रवरी 2027 को है। पूजा प्रायः सुबह होती है, जिसमें पीले वस्त्र, पीले फूल और देवी के पास पुस्तकें या वाद्य यंत्र रखे जाते हैं।",
      ),
      h2("Saraswati puja samagri", "सरस्वती पूजा सामग्री"),
      ul(
        ["Yellow cloth for the chowki", "चौकी के लिए पीला कपड़ा"],
        [
          "White or yellow chandan, haldi, kumkum and akshat",
          "सफेद या पीला चंदन, हल्दी, कुमकुम और अक्षत",
        ],
        ["Yellow flowers and a mala", "पीले फूल और माला"],
        ["Diya, cotton wicks, agarbatti and camphor", "दीया, रुई की बाती, अगरबत्ती और कपूर"],
        ["Kesar sweets or yellow rice as bhog", "भोग के लिए केसर की मिठाई या पीले चावल"],
        ["Books, pens or musical instruments", "पुस्तकें, कलम या वाद्य यंत्र"],
      ),
      h2("Vidyarambh: a child's first letters", "विद्यारंभ: बच्चे के पहले अक्षर"),
      p(
        "Many families choose this day for a child to write their first letters. Keep a slate or a plate of rice ready, and do it just after the puja.",
        "कई परिवार इस दिन बच्चे से पहला अक्षर लिखवाते हैं। स्लेट या चावल से भरी थाली तैयार रखें और पूजा के तुरंत बाद यह करें।",
      ),
      h2("Doing a havan in a school", "स्कूल में हवन"),
      p(
        "Hold it outdoors in a small kund, keep children at a safe distance, and assign one adult to the fire. A short havan with 21 or 51 offerings is enough.",
        "इसे खुले में छोटे कुंड में करें, बच्चों को सुरक्षित दूरी पर रखें और एक वयस्क को अग्नि की ज़िम्मेदारी दें। 21 या 51 आहुतियों का छोटा हवन पर्याप्त है।",
      ),
    ],
    faqs: [
      [
        ["When is Saraswati puja in 2027?", "2027 में सरस्वती पूजा कब है?"],
        ["Thursday, 11 February 2027.", "गुरुवार, 11 फ़रवरी 2027।"],
      ],
      [
        ["When does Magha Gupt Navratri start in 2027?", "2027 में माघ गुप्त नवरात्रि कब शुरू है?"],
        [
          "It starts on Sunday, 7 February 2027, four days before Basant Panchami.",
          "यह रविवार, 7 फ़रवरी 2027 से शुरू है, बसंत पंचमी से चार दिन पहले।",
        ],
      ],
    ],
  }),
  post({
    slug: "maha-shivratri-2027-puja-havan",
    date,
    eventDate: "2027-03-06",
    related: ["pooja-items", "hawan-samagri", "sandalwood", "camphor-tablet"],
    title: [
      "Maha Shivratri 2027: date, puja samagri and havan",
      "महाशिवरात्रि 2027: तिथि, पूजा सामग्री और हवन",
    ],
    excerpt: [
      "Maha Shivratri is on 6 March 2027. Abhishek list, four-prahar puja and a home havan guide.",
      "महाशिवरात्रि 6 मार्च 2027 को है। अभिषेक सूची, चार प्रहर पूजा और घर पर हवन।",
    ],
    body: [
      p(
        "Maha Shivratri is on Saturday, 6 March 2027. The date is set by Chaturdashi being present at midnight, which is when the main Nishita puja takes place. It is also the first Amrit Snan of the Haridwar Ardh Kumbh.",
        "महाशिवरात्रि शनिवार, 6 मार्च 2027 को है। यह तिथि मध्यरात्रि में चतुर्दशी होने से तय होती है, जब मुख्य निशीथ पूजा होती है। यह हरिद्वार अर्धकुंभ का पहला अमृत स्नान भी है।",
      ),
      h2("Abhishek and puja list", "अभिषेक और पूजा सामग्री"),
      ul(
        [
          "Gangajal, milk, curd, honey, ghee and sugar for panchamrit",
          "पंचामृत के लिए गंगाजल, दूध, दही, शहद, घी और शक्कर",
        ],
        ["Belpatra, dhatura and white flowers", "बेलपत्र, धतूरा और सफेद फूल"],
        ["Bhasma and white chandan for the tripund", "त्रिपुंड के लिए भस्म और सफेद चंदन"],
        ["Janeu, moli and akshat", "जनेऊ, मोली और अक्षत"],
        ["Dhoop, camphor and a ghee lamp", "धूप, कपूर और घी का दीपक"],
      ),
      h2("The four prahar puja", "चार प्रहर की पूजा"),
      p(
        "The night from sunset to sunrise is divided into four equal parts, with one abhishek in each. If you cannot stay awake all night, the midnight puja is the one most families keep.",
        "सूर्यास्त से सूर्योदय तक की रात को चार बराबर भागों में बाँटकर हर भाग में एक अभिषेक किया जाता है। पूरी रात जागना संभव न हो तो अधिकांश परिवार मध्यरात्रि की पूजा करते हैं।",
      ),
      h2("Shivratri havan at home", "घर पर शिवरात्रि हवन"),
      p(
        'Use dry samidha, hawan samagri and ghee, and offer each ahuti with "Om Namah Shivaya" or the Mahamrityunjaya mantra. 108 offerings are traditional, but 11 or 21 are fine at home.',
        'सूखी समिधा, हवन सामग्री और घी लें और हर आहुति "ॐ नमः शिवाय" या महामृत्युंजय मंत्र से दें। 108 आहुतियाँ पारंपरिक हैं, पर घर पर 11 या 21 भी ठीक हैं।',
      ),
    ],
    faqs: [
      [
        ["What is the date of Maha Shivratri in 2027?", "2027 में महाशिवरात्रि की तिथि क्या है?"],
        [
          "Saturday, 6 March 2027. The fast is normally opened on 7 March.",
          "शनिवार, 6 मार्च 2027। व्रत का पारण सामान्यतः 7 मार्च को होता है।",
        ],
      ],
      [
        ["Which chandan is used for Shiva puja?", "शिव पूजा में कौन सा चंदन लगाया जाता है?"],
        [
          "White chandan is the usual choice, often together with bhasma. Many traditions do not offer kumkum on the Shivling.",
          "प्रायः सफेद चंदन, अक्सर भस्म के साथ। कई परंपराओं में शिवलिंग पर कुमकुम नहीं चढ़ाया जाता।",
        ],
      ],
    ],
  }),
  post({
    slug: "holika-dahan-2027-puja-samagri",
    date,
    eventDate: "2027-03-21",
    related: ["camphor-tablet", "pooja-items", "havan-samidha", "pooja-moli"],
    title: [
      "Holika Dahan 2027: date, puja list and cleaner fires",
      "होलिका दहन 2027: तिथि, पूजा सामग्री और स्वच्छ अग्नि",
    ],
    excerpt: [
      "Holika Dahan is on 21 March and Holi on 22 March 2027. What to offer, and what never to burn.",
      "होलिका दहन 21 मार्च और होली 22 मार्च 2027 को है। क्या अर्पित करें और क्या कभी न जलाएँ।",
    ],
    body: [
      p(
        "Holika Dahan is on the evening of Sunday, 21 March 2027, and Holi (Dhulandi) is on Monday, 22 March. Light the fire after sunset, once Bhadra is over; your local panchang gives the exact time.",
        "होलिका दहन रविवार, 21 मार्च 2027 की शाम को और होली (धुलंडी) सोमवार, 22 मार्च को है। अग्नि सूर्यास्त के बाद, भद्रा समाप्त होने पर जलाएँ; सही समय स्थानीय पंचांग में देखें।",
      ),
      h2("Puja samagri", "पूजा सामग्री"),
      ul(
        [
          "Raw cotton thread or moli, wound around the pyre",
          "होलिका के चारों ओर लपेटने के लिए कच्चा सूत या मोली",
        ],
        ["Roli, akshat, haldi and flowers", "रोली, अक्षत, हल्दी और फूल"],
        ["New wheat or barley ears and a coconut", "गेहूँ या जौ की नई बालियाँ और नारियल"],
        ["Cow-dung cakes, gulal and water in a lota", "गोबर के कंडे, गुलाल और लोटे में जल"],
        ["Camphor to light the fire", "अग्नि जलाने के लिए कपूर"],
      ),
      h2("What to burn, and what to avoid", "क्या जलाएँ और क्या नहीं"),
      p(
        "Use dry fallen wood, cow-dung cakes and a little camphor. Never burn plastic, tyres, painted wood or plywood, because the smoke is toxic. Do not cut green trees: fresh wood is mostly smoke anyway.",
        "सूखी गिरी हुई लकड़ी, गोबर के कंडे और थोड़ा कपूर उपयोग करें। प्लास्टिक, टायर, रंगी लकड़ी या प्लाईवुड कभी न जलाएँ, इनका धुआँ ज़हरीला होता है। हरे पेड़ न काटें: ताज़ी लकड़ी से केवल धुआँ होता है।",
      ),
      h2("Safety for housing societies", "सोसाइटी के लिए सुरक्षा"),
      p(
        "Build one shared, smaller fire on open ground, away from parked cars, wires and trees. Keep sand and water ready, and stay until the embers are out.",
        "खुले मैदान में गाड़ियों, तारों और पेड़ों से दूर एक साझा, छोटी होलिका बनाएँ। रेत और पानी तैयार रखें और अंगारे बुझने तक वहीं रहें।",
      ),
    ],
    faqs: [
      [
        ["When is Holi in 2027?", "2027 में होली कब है?"],
        [
          "Holika Dahan is on 21 March 2027 and the festival of colours is on 22 March 2027.",
          "होलिका दहन 21 मार्च 2027 को और रंगों की होली 22 मार्च 2027 को है।",
        ],
      ],
      [
        ["Why is Holika not lit during Bhadra?", "भद्रा में होलिका क्यों नहीं जलाते?"],
        [
          "Bhadra is considered inauspicious for beginning sacred rites, so tradition waits until it ends.",
          "भद्रा को शुभ कार्य आरंभ करने के लिए अशुभ माना जाता है, इसलिए उसके समाप्त होने की प्रतीक्षा की जाती है।",
        ],
      ],
    ],
  }),
  post({
    slug: "chaitra-navratri-2027-havan",
    date,
    eventDate: "2027-04-07",
    related: ["hawan-samagri", "havan-samidha", "pooja-items", "cotton-wicks"],
    title: [
      "Chaitra Navratri 2027: dates, kalash and havan list",
      "चैत्र नवरात्रि 2027: तिथियाँ, कलश और हवन सामग्री",
    ],
    excerpt: [
      "Navratri runs from 7 to 15 April 2027. Ghatasthapana items, Ashtami and Navami havan steps.",
      "नवरात्रि 7 से 15 अप्रैल 2027 तक है। घटस्थापना सामग्री, अष्टमी और नवमी हवन विधि।",
    ],
    body: [
      p(
        "Chaitra Navratri begins with Ghatasthapana on Wednesday, 7 April 2027. Ashtami is on 14 April, and Ram Navami closes the nine days on Thursday, 15 April. Most families perform the havan on Ashtami or Navami.",
        "चैत्र नवरात्रि बुधवार, 7 अप्रैल 2027 को घटस्थापना से शुरू है। अष्टमी 14 अप्रैल को और राम नवमी गुरुवार, 15 अप्रैल को है। अधिकांश परिवार अष्टमी या नवमी को हवन करते हैं।",
      ),
      h2("Ghatasthapana list", "घटस्थापना सामग्री"),
      ul(
        ["Kalash, coconut and mango leaves", "कलश, नारियल और आम के पत्ते"],
        ["Jau and clean soil in a clay pot", "मिट्टी के पात्र में जौ और साफ मिट्टी"],
        ["Gangajal, supari, coin and akshat", "गंगाजल, सुपारी, सिक्का और अक्षत"],
        ["Red cloth or chunri, and moli", "लाल कपड़ा या चुनरी, और मोली"],
        ["Long cotton wicks if you keep an akhand jyoti", "अखंड ज्योति के लिए लंबी रुई की बाती"],
      ),
      h2("Navratri havan list", "नवरात्रि हवन सामग्री"),
      ul(
        ["Havan kund and dry samidha", "हवन कुंड और सूखी समिधा"],
        ["Hawan samagri, jau, black til and guggal", "हवन सामग्री, जौ, काले तिल और गुग्गल"],
        ["Ghee, camphor and paan with supari", "घी, कपूर और सुपारी सहित पान"],
        ["Dry coconut (gola) for purnahuti", "पूर्णाहुति के लिए सूखा नारियल (गोला)"],
      ),
      h2("Havan in six steps", "छह चरणों में हवन"),
      p(
        "Purify the place with Gangajal. Set the samidha in the kund and light it with camphor. Offer ghee first, then samagri with the Navarna mantra or Durga mantras. Give the purnahuti with the gola, do the aarti, and finish with Kanya Pujan.",
        "स्थान को गंगाजल से शुद्ध करें। कुंड में समिधा रखकर कपूर से अग्नि जलाएँ। पहले घी, फिर नवार्ण मंत्र या दुर्गा मंत्रों से सामग्री की आहुति दें। गोले से पूर्णाहुति करें, आरती करें और अंत में कन्या पूजन करें।",
      ),
    ],
    faqs: [
      [
        ["When does Chaitra Navratri start in 2027?", "2027 में चैत्र नवरात्रि कब से है?"],
        [
          "Wednesday, 7 April 2027. It is also the Hindu New Year in much of North India.",
          "बुधवार, 7 अप्रैल 2027। उत्तर भारत के बड़े भाग में यही हिंदू नववर्ष भी है।",
        ],
      ],
      [
        ["Should the havan be on Ashtami or Navami?", "हवन अष्टमी को करें या नवमी को?"],
        [
          "Both are accepted. Follow your family tradition: in 2027 Ashtami is 14 April and Navami is 15 April.",
          "दोनों मान्य हैं। अपनी पारिवारिक परंपरा मानें: 2027 में अष्टमी 14 अप्रैल और नवमी 15 अप्रैल को है।",
        ],
      ],
      [
        ["How much samagri does a home havan need?", "घर के हवन में कितनी सामग्री लगती है?"],
        [
          "For 108 small offerings, 250 to 500 grams of samagri is usually enough, along with about 1 kg of samidha.",
          "108 छोटी आहुतियों के लिए प्रायः 250 से 500 ग्राम सामग्री और लगभग 1 किग्रा समिधा पर्याप्त है।",
        ],
      ],
    ],
  }),
  post({
    slug: "hanuman-jayanti-2027-puja",
    date,
    eventDate: "2027-04-20",
    related: ["pooja-items", "incense-dhoop", "hawan-samagri"],
    title: [
      "Hanuman Jayanti 2027: date, chola and puja samagri",
      "हनुमान जयंती 2027: तिथि, चोला और पूजा सामग्री",
    ],
    excerpt: [
      "Hanuman Jayanti is on 20 April 2027, a Tuesday. How to offer the chola, plus a full puja list.",
      "हनुमान जयंती 20 अप्रैल 2027, मंगलवार को है। चोला चढ़ाने की विधि और पूरी पूजा सूची।",
    ],
    body: [
      p(
        "Hanuman Jayanti is on Tuesday, 20 April 2027, the full moon day of Chaitra. It falls on Hanuman ji's own weekday this year, so temples can expect larger crowds than usual.",
        "हनुमान जयंती मंगलवार, 20 अप्रैल 2027 को चैत्र पूर्णिमा के दिन है। इस वर्ष यह हनुमान जी के वार मंगलवार को ही है, इसलिए मंदिरों में सामान्य से अधिक भीड़ हो सकती है।",
      ),
      h2("Puja samagri", "पूजा सामग्री"),
      ul(
        ["Hanuman sindoor and jasmine (chameli) oil", "हनुमान सिंदूर और चमेली का तेल"],
        ["Red cloth or langot, and janeu", "लाल वस्त्र या लंगोट, और जनेऊ"],
        ["Red flowers and a tulsi or aak-leaf mala", "लाल फूल और तुलसी या आक के पत्तों की माला"],
        ["Gugal dhoop, diya and camphor", "गुगल धूप, दीया और कपूर"],
        ["Boondi laddoo, gud-chana or banana", "बूंदी के लड्डू, गुड़-चना या केला"],
      ),
      h2("How to offer the chola", "चोला चढ़ाने की विधि"),
      p(
        "Clean the idol first. Mix Hanuman sindoor with jasmine oil into a smooth paste and apply it evenly, starting from the feet or as your temple's custom directs. Dress the idol, offer the janeu, then recite the Hanuman Chalisa.",
        "पहले मूर्ति को साफ करें। हनुमान सिंदूर को चमेली के तेल में मिलाकर चिकना लेप बनाएँ और चरणों से या मंदिर की परंपरा के अनुसार समान रूप से लगाएँ। वस्त्र और जनेऊ अर्पित कर हनुमान चालीसा पढ़ें।",
      ),
      h2("Sundarkand and havan", "सुंदरकांड और हवन"),
      p(
        'Groups often finish a Sundarkand path with a short havan. Eleven offerings with "Om Han Hanumate Namah" and a gola for purnahuti are enough for a home gathering.',
        'सुंदरकांड पाठ के बाद प्रायः छोटा हवन किया जाता है। घर के आयोजन में "ॐ हं हनुमते नमः" से ग्यारह आहुतियाँ और गोले की पूर्णाहुति पर्याप्त है।',
      ),
    ],
    faqs: [
      [
        ["When is Hanuman Jayanti in 2027?", "2027 में हनुमान जयंती कब है?"],
        [
          "Tuesday, 20 April 2027 in North India. Some southern states celebrate it on other dates.",
          "उत्तर भारत में मंगलवार, 20 अप्रैल 2027। कुछ दक्षिणी राज्यों में अन्य तिथियों पर मनाई जाती है।",
        ],
      ],
      [
        [
          "Is Hanuman sindoor different from regular sindoor?",
          "क्या हनुमान सिंदूर सामान्य सिंदूर से अलग है?",
        ],
        [
          "Yes. Hanuman sindoor is orange and is mixed with oil for the chola. The red sindoor worn by married women is a different product.",
          "हाँ। हनुमान सिंदूर नारंगी होता है और चोले के लिए तेल में मिलाया जाता है। विवाहित महिलाओं का लाल सिंदूर अलग उत्पाद है।",
        ],
      ],
    ],
  }),
  post({
    slug: "akshaya-tritiya-2027",
    date,
    eventDate: "2027-05-08",
    related: ["pooja-items", "sandalwood", "hawan-samagri"],
    title: [
      "Akshaya Tritiya 2027: 8 or 9 May? Puja and new starts",
      "अक्षय तृतीया 2027: 8 या 9 मई? पूजा और शुभ आरंभ",
    ],
    excerpt: [
      "Why calendars differ on the 2027 date, and how to do the puja for a new shop, home or purchase.",
      "2027 की तिथि पर पंचांग अलग क्यों हैं, और नई दुकान, घर या खरीद की पूजा कैसे करें।",
    ],
    body: [
      p(
        "In 2027 the Tritiya tithi runs from about noon on Saturday, 8 May to about 9 am on Sunday, 9 May. Many calendars mark the festival on 9 May because Tritiya is present at sunrise; others mark 8 May. Check which one your local panchang follows.",
        "2027 में तृतीया तिथि शनिवार, 8 मई को लगभग दोपहर से रविवार, 9 मई को लगभग सुबह 9 बजे तक है। सूर्योदय पर तृतीया होने से कई पंचांग 9 मई मानते हैं; कुछ 8 मई। अपने स्थानीय पंचांग में देखें।",
      ),
      h2("What the day is for", "इस दिन का महत्व"),
      p(
        '"Akshaya" means that which does not diminish. People buy gold, open shops, begin construction, hold weddings and give in charity, trusting that what starts today will grow.',
        '"अक्षय" का अर्थ है जो कभी घटे नहीं। लोग सोना खरीदते हैं, दुकान खोलते हैं, निर्माण शुरू करते हैं, विवाह और दान करते हैं, इस विश्वास से कि आज का आरंभ बढ़ेगा।',
      ),
      h2("Puja list for a new shop or office", "नई दुकान या कार्यालय की पूजा सामग्री"),
      ul(
        [
          "Lakshmi-Ganesh idol or picture, and red cloth",
          "लक्ष्मी-गणेश मूर्ति या चित्र, और लाल कपड़ा",
        ],
        ["Kalash with coconut and mango leaves", "नारियल और आम के पत्तों सहित कलश"],
        ["Roli, haldi, akshat, chandan and moli", "रोली, हल्दी, अक्षत, चंदन और मोली"],
        ["Diya, agarbatti, camphor and sweets", "दीया, अगरबत्ती, कपूर और मिठाई"],
        ["The account book or first bill, for a swastik", "स्वस्तिक बनाने के लिए बही या पहला बिल"],
      ),
      h2("Good things to donate", "क्या दान करें"),
      ul(
        ["Water pots, sattu and seasonal fruit", "जल के घड़े, सत्तू और मौसमी फल"],
        ["Umbrellas, hand fans or footwear", "छाते, पंखे या जूते-चप्पल"],
        ["Grain and jaggery", "अनाज और गुड़"],
      ),
    ],
    faqs: [
      [
        ["What is the date of Akshaya Tritiya in 2027?", "2027 में अक्षय तृतीया की तिथि क्या है?"],
        [
          "Many calendars list Sunday, 9 May 2027. Because Tritiya begins around noon on 8 May, some list Saturday, 8 May.",
          "कई पंचांग रविवार, 9 मई 2027 बताते हैं। तृतीया 8 मई को लगभग दोपहर में शुरू होती है, इसलिए कुछ शनिवार, 8 मई बताते हैं।",
        ],
      ],
      [
        ["Do I need a separate muhurat on this day?", "क्या इस दिन अलग मुहूर्त चाहिए?"],
        [
          "Akshaya Tritiya is widely treated as a self-auspicious day. For a wedding or griha pravesh, families still usually ask their pandit.",
          "अक्षय तृतीया को स्वयंसिद्ध मुहूर्त माना जाता है। विवाह या गृह प्रवेश के लिए परिवार फिर भी प्रायः पंडित जी से पूछते हैं।",
        ],
      ],
    ],
  }),
  post({
    slug: "sawan-2027-somwar-rudrabhishek",
    date,
    eventDate: "2027-07-19",
    related: ["pooja-items", "sandalwood", "hawan-samagri", "incense-dhoop"],
    title: [
      "Sawan 2027: start date, Somwar list and Rudrabhishek",
      "सावन 2027: आरंभ तिथि, सोमवार सूची और रुद्राभिषेक",
    ],
    excerpt: [
      "Sawan runs from 19 July to 17 August 2027 with five Mondays. Rudrabhishek samagri and tips.",
      "सावन 19 जुलाई से 17 अगस्त 2027 तक है, जिसमें पाँच सोमवार हैं। रुद्राभिषेक सामग्री और सुझाव।",
    ],
    body: [
      p(
        "In North India, Sawan 2027 begins on Monday, 19 July and ends on Raksha Bandhan, Tuesday, 17 August. It has five Mondays. In Gujarat and Maharashtra, Shravan starts about two weeks later, in early August.",
        "उत्तर भारत में सावन 2027 सोमवार, 19 जुलाई से शुरू होकर मंगलवार, 17 अगस्त (रक्षाबंधन) को समाप्त है। इसमें पाँच सोमवार हैं। गुजरात और महाराष्ट्र में श्रावण लगभग दो सप्ताह बाद, अगस्त की शुरुआत में आरंभ होता है।",
      ),
      h2("Sawan Somwar dates", "सावन सोमवार की तिथियाँ"),
      ul(
        ["19 July 2027", "19 जुलाई 2027"],
        ["26 July 2027", "26 जुलाई 2027"],
        ["2 August 2027", "2 अगस्त 2027"],
        ["9 August 2027", "9 अगस्त 2027"],
        ["16 August 2027", "16 अगस्त 2027"],
      ),
      h2("Rudrabhishek samagri", "रुद्राभिषेक सामग्री"),
      ul(
        ["Gangajal and panchamrit", "गंगाजल और पंचामृत"],
        ["Belpatra, white flowers and dhatura", "बेलपत्र, सफेद फूल और धतूरा"],
        ["White chandan, bhasma and akshat", "सफेद चंदन, भस्म और अक्षत"],
        ["Janeu, moli and white cloth", "जनेऊ, मोली और सफेद वस्त्र"],
        ["Dhoop, diya and camphor", "धूप, दीया और कपूर"],
      ),
      h2("Keeping puja items dry in the monsoon", "बारिश में पूजा सामग्री सूखी रखें"),
      p(
        "Damp is the main problem in Sawan. Store samagri, dhoop, agarbatti and samidha in airtight containers off the floor. Shops should keep smaller stock on display and rotate it weekly.",
        "सावन में नमी मुख्य समस्या है। सामग्री, धूप, अगरबत्ती और समिधा को एयरटाइट डिब्बों में ज़मीन से ऊपर रखें। दुकानदार डिस्प्ले में कम स्टॉक रखें और हर सप्ताह बदलें।",
      ),
    ],
    faqs: [
      [
        ["How many Sawan Somwar are there in 2027?", "2027 में कितने सावन सोमवार हैं?"],
        [
          "Five in the North Indian calendar: 19 and 26 July, and 2, 9 and 16 August.",
          "उत्तर भारतीय पंचांग में पाँच: 19 और 26 जुलाई, तथा 2, 9 और 16 अगस्त।",
        ],
      ],
      [
        ["When is Guru Purnima in 2027?", "2027 में गुरु पूर्णिमा कब है?"],
        [
          "Sunday, 18 July 2027, the day before Sawan begins in North India.",
          "रविवार, 18 जुलाई 2027, उत्तर भारत में सावन शुरू होने से एक दिन पहले।",
        ],
      ],
    ],
  }),
  post({
    slug: "nashik-kumbh-mela-2027-amrit-snan-dates",
    date,
    eventDate: "2027-08-02",
    related: ["hawan-samagri", "havan-samidha", "pooja-items", "incense-dhoop"],
    title: [
      "Nashik Kumbh Mela 2027: Amrit Snan dates and guide",
      "नासिक कुंभ मेला 2027: अमृत स्नान तिथियाँ और गाइड",
    ],
    excerpt: [
      "The three Amrit Snan days at Nashik and Trimbakeshwar, and how camps can plan yagna supplies.",
      "नासिक और त्र्यंबकेश्वर के तीन अमृत स्नान, और शिविर यज्ञ सामग्री की योजना कैसे बनाएँ।",
    ],
    body: [
      p(
        "The main Amrit Snan days of the Nashik-Trimbakeshwar Simhastha are 2 August 2027, 31 August 2027, and 11 September 2027 at Nashik (12 September at Trimbakeshwar). The Simhastha opened with flag hoisting on 31 October 2026 and is scheduled to close on 24 July 2028.",
        "नासिक-त्र्यंबकेश्वर सिंहस्थ के मुख्य अमृत स्नान 2 अगस्त 2027, 31 अगस्त 2027 और नासिक में 11 सितंबर 2027 (त्र्यंबकेश्वर में 12 सितंबर) को हैं। सिंहस्थ का ध्वजारोहण 31 अक्टूबर 2026 को था और समापन 24 जुलाई 2028 को निर्धारित है।",
      ),
      h2("Two places, one Kumbh", "दो स्थान, एक कुंभ"),
      p(
        "Pilgrims bathe at Ramkund on the Godavari in Nashik and at Kushavarta in Trimbakeshwar. Vaishnava akharas bathe at Nashik and Shaiva akharas at Trimbakeshwar, which is why the third snan has two dates.",
        "श्रद्धालु नासिक में गोदावरी के रामकुंड और त्र्यंबकेश्वर के कुशावर्त में स्नान करते हैं। वैष्णव अखाड़े नासिक में और शैव अखाड़े त्र्यंबकेश्वर में स्नान करते हैं, इसीलिए तीसरे स्नान की दो तिथियाँ हैं।",
      ),
      h2("Planning supplies for a camp yagna", "शिविर यज्ञ की सामग्री योजना"),
      ul(
        [
          "Count kunds, sessions per day and total days first",
          "पहले कुंड, प्रतिदिन सत्र और कुल दिन गिनें",
        ],
        [
          "Add a margin for damp: August is peak monsoon in Nashik",
          "नमी के लिए अतिरिक्त रखें: अगस्त में नासिक में भारी बारिश होती है",
        ],
        [
          "Ask for samidha and samagri in lined, sealed bags",
          "समिधा और सामग्री अस्तर वाले सीलबंद बैग में माँगें",
        ],
        [
          "Take delivery at least a week before each snan",
          "हर स्नान से कम से कम एक सप्ताह पहले डिलीवरी लें",
        ],
      ),
      h2("For pilgrims", "श्रद्धालुओं के लिए"),
      p(
        "Book stays early, carry rain gear and keep puja items in a waterproof pouch. Follow the mela authority's notices for road closures and holding areas.",
        "ठहरने की बुकिंग जल्दी करें, बरसाती साथ रखें और पूजा सामग्री वाटरप्रूफ पाउच में रखें। रास्ते बंद होने और रुकने के स्थानों के लिए मेला प्राधिकरण की सूचनाएँ देखें।",
      ),
    ],
    faqs: [
      [
        [
          "What are the Nashik Kumbh 2027 Amrit Snan dates?",
          "नासिक कुंभ 2027 के अमृत स्नान कब हैं?",
        ],
        [
          "2 August, 31 August and 11 September 2027 at Nashik. At Trimbakeshwar the third is on 12 September.",
          "नासिक में 2 अगस्त, 31 अगस्त और 11 सितंबर 2027। त्र्यंबकेश्वर में तीसरा स्नान 12 सितंबर को है।",
        ],
      ],
      [
        [
          "Are the Haridwar and Nashik Kumbh both in 2027?",
          "क्या हरिद्वार और नासिक दोनों कुंभ 2027 में हैं?",
        ],
        [
          "Yes. The Haridwar Ardh Kumbh is from January to April 2027, and Nashik's main snan days are in August and September 2027.",
          "हाँ। हरिद्वार अर्धकुंभ जनवरी से अप्रैल 2027 तक है और नासिक के मुख्य स्नान अगस्त-सितंबर 2027 में हैं।",
        ],
      ],
    ],
    sources: [
      {
        title: "Wikipedia: Nashik-Trimbakeshwar Simhastha",
        url: "https://en.wikipedia.org/wiki/Nashik-Trimbakeshwar_Simhastha",
      },
    ],
  }),
  post({
    slug: "ganesh-chaturthi-2027-sthapana-havan",
    date,
    eventDate: "2027-09-04",
    related: ["pooja-items", "hawan-samagri", "pooja-moli", "incense-sticks"],
    title: [
      "Ganesh Chaturthi 2027: date, sthapana and havan list",
      "गणेश चतुर्थी 2027: तिथि, स्थापना और हवन सामग्री",
    ],
    excerpt: [
      "Ganesh Chaturthi is on 4 September 2027. Sthapana items, durva, modak and visarjan havan.",
      "गणेश चतुर्थी 4 सितंबर 2027 को है। स्थापना सामग्री, दूर्वा, मोदक और विसर्जन हवन।",
    ],
    body: [
      p(
        "Ganesh Chaturthi is on Saturday, 4 September 2027, and Anant Chaturdashi, the main visarjan day, is on Tuesday, 14 September. The sthapana is traditionally done around midday.",
        "गणेश चतुर्थी शनिवार, 4 सितंबर 2027 को और मुख्य विसर्जन का दिन अनंत चतुर्दशी मंगलवार, 14 सितंबर को है। स्थापना परंपरा से मध्याह्न के आसपास की जाती है।",
      ),
      h2("Sthapana samagri", "स्थापना सामग्री"),
      ul(
        [
          "Clay Ganesh idol, chowki and red or yellow cloth",
          "मिट्टी की गणेश मूर्ति, चौकी और लाल या पीला कपड़ा",
        ],
        ["Kalash, coconut, supari and paan", "कलश, नारियल, सुपारी और पान"],
        ["Durva, red flowers and shami leaves", "दूर्वा, लाल फूल और शमी पत्र"],
        [
          "Sindoor, roli, akshat, chandan, moli and janeu",
          "सिंदूर, रोली, अक्षत, चंदन, मोली और जनेऊ",
        ],
        ["Modak or laddoo, diya, agarbatti and camphor", "मोदक या लड्डू, दीया, अगरबत्ती और कपूर"],
      ),
      h2("Havan before visarjan", "विसर्जन से पहले हवन"),
      p(
        'Many homes and mandals do a havan on the final day. Offer samagri with "Om Gan Ganapataye Namah", then modak or durva dipped in ghee, and finish with purnahuti and aarti.',
        'कई घर और मंडल अंतिम दिन हवन करते हैं। "ॐ गं गणपतये नमः" से सामग्री की आहुति दें, फिर घी में डूबे मोदक या दूर्वा, और पूर्णाहुति व आरती से समापन करें।',
      ),
      h2("A cleaner visarjan", "स्वच्छ विसर्जन"),
      p(
        "Choose an unbaked clay idol with natural colours, and remove flowers, cloth and thermocol before immersion. A small idol can be immersed in a bucket at home, and the clay used for plants.",
        "प्राकृतिक रंग वाली कच्ची मिट्टी की मूर्ति चुनें और विसर्जन से पहले फूल, कपड़ा और थर्मोकोल हटा दें। छोटी मूर्ति घर पर बाल्टी में विसर्जित कर मिट्टी पौधों में डाली जा सकती है।",
      ),
    ],
    faqs: [
      [
        ["When is Ganesh visarjan in 2027?", "2027 में गणेश विसर्जन कब है?"],
        [
          "Anant Chaturdashi is on Tuesday, 14 September 2027. Families also do visarjan after one and a half, three, five or seven days.",
          "अनंत चतुर्दशी मंगलवार, 14 सितंबर 2027 को है। परिवार डेढ़, तीन, पाँच या सात दिन बाद भी विसर्जन करते हैं।",
        ],
      ],
      [
        ["Can tulsi be offered to Ganesh ji?", "क्या गणेश जी को तुलसी चढ़ा सकते हैं?"],
        [
          "Tradition avoids tulsi in Ganesh puja. Durva is offered instead.",
          "परंपरा में गणेश पूजा में तुलसी नहीं चढ़ाई जाती। इसकी जगह दूर्वा अर्पित की जाती है।",
        ],
      ],
    ],
  }),
  post({
    slug: "sharad-navratri-2027-dussehra",
    date,
    eventDate: "2027-09-30",
    related: ["hawan-samagri", "havan-samidha", "pooja-items", "camphor-tablet"],
    title: [
      "Sharad Navratri 2027: dates, havan and Dussehra",
      "शारदीय नवरात्रि 2027: तिथियाँ, हवन और दशहरा",
    ],
    excerpt: [
      "Navratri starts on 30 September and Dussehra is on 9 October 2027. Dates, Durga havan and stock tips.",
      "नवरात्रि 30 सितंबर से और दशहरा 9 अक्टूबर 2027 को है। तिथियाँ, दुर्गा हवन और स्टॉक सुझाव।",
    ],
    body: [
      p(
        "Sharad Navratri 2027 begins on Thursday, 30 September, and Dussehra is on Saturday, 9 October. The Ashtami tithi touches both 7 and 8 October, so check your local panchang for the Ashtami and Navami havan day.",
        "शारदीय नवरात्रि 2027 गुरुवार, 30 सितंबर से शुरू है और दशहरा शनिवार, 9 अक्टूबर को है। अष्टमी तिथि 7 और 8 अक्टूबर दोनों को रहती है, इसलिए अष्टमी-नवमी हवन का दिन स्थानीय पंचांग में देखें।",
      ),
      h2("Durga havan samagri", "दुर्गा हवन सामग्री"),
      ul(
        ["Hawan samagri, black til, jau and guggal", "हवन सामग्री, काले तिल, जौ और गुग्गल"],
        ["Mango-wood samidha and a kund", "आम की समिधा और कुंड"],
        ["Ghee, honey, camphor and laung", "घी, शहद, कपूर और लौंग"],
        ["Red chunri, gola and paan for purnahuti", "पूर्णाहुति के लिए लाल चुनरी, गोला और पान"],
      ),
      h2("How Navratri havan differs from a daily one", "नवरात्रि हवन दैनिक हवन से कैसे अलग है"),
      p(
        "The offerings follow Durga Saptashati verses or the Navarna mantra, and kanya pujan comes afterwards. A full Saptashati havan has about 700 offerings, so arrange extra samidha and samagri if you plan one.",
        "इसमें दुर्गा सप्तशती के श्लोक या नवार्ण मंत्र से आहुति दी जाती है और बाद में कन्या पूजन होता है। पूरे सप्तशती हवन में लगभग 700 आहुतियाँ होती हैं, इसलिए अतिरिक्त समिधा और सामग्री रखें।",
      ),
      h2("Tip for shopkeepers", "दुकानदारों के लिए सुझाव"),
      p(
        "Pitru Paksha ends on 29 September, one day before Navratri, so buyers move from shraddh items to Navratri items overnight. Have your havan and kalash stock in place by mid-September.",
        "पितृ पक्ष 29 सितंबर को, नवरात्रि से एक दिन पहले समाप्त है, इसलिए ग्राहक रातोंरात श्राद्ध से नवरात्रि सामग्री पर आ जाते हैं। हवन और कलश का स्टॉक मध्य सितंबर तक तैयार रखें।",
      ),
    ],
    faqs: [
      [
        ["When is Dussehra in 2027?", "2027 में दशहरा कब है?"],
        ["Saturday, 9 October 2027.", "शनिवार, 9 अक्टूबर 2027।"],
      ],
      [
        ["When does Sharad Navratri 2027 start?", "शारदीय नवरात्रि 2027 कब से है?"],
        ["Thursday, 30 September 2027.", "गुरुवार, 30 सितंबर 2027।"],
      ],
    ],
  }),
  post({
    slug: "diwali-2027-lakshmi-puja-samagri",
    date,
    eventDate: "2027-10-29",
    related: ["cotton-wicks", "pooja-items", "camphor-tablet", "incense-sticks"],
    title: [
      "Diwali 2027: dates, Lakshmi puja samagri and havan",
      "दीपावली 2027: तिथियाँ, लक्ष्मी पूजा सामग्री और हवन",
    ],
    excerpt: [
      "Diwali is on 29 October 2027. Dhanteras to Bhai Dooj dates and a complete Lakshmi puja list.",
      "दीपावली 29 अक्टूबर 2027 को है। धनतेरस से भाई दूज तक तिथियाँ और पूरी लक्ष्मी पूजा सूची।",
    ],
    body: [
      p(
        "Diwali and Lakshmi puja are on Friday, 29 October 2027. The puja is done after sunset, in the pradosh period. Dhanteras is on 27 October.",
        "दीपावली और लक्ष्मी पूजा शुक्रवार, 29 अक्टूबर 2027 को है। पूजा सूर्यास्त के बाद प्रदोष काल में होती है। धनतेरस 27 अक्टूबर को है।",
      ),
      h2("The five days", "पाँच दिन"),
      ul(
        ["27 October: Dhanteras", "27 अक्टूबर: धनतेरस"],
        [
          "28 October: Narak Chaturdashi (Chhoti Diwali)",
          "28 अक्टूबर: नरक चतुर्दशी (छोटी दीपावली)",
        ],
        ["29 October: Diwali, Lakshmi puja", "29 अक्टूबर: दीपावली, लक्ष्मी पूजा"],
        ["30 October: Govardhan puja", "30 अक्टूबर: गोवर्धन पूजा"],
        ["31 October: Bhai Dooj", "31 अक्टूबर: भाई दूज"],
      ),
      h2("Lakshmi puja samagri", "लक्ष्मी पूजा सामग्री"),
      ul(
        ["Lakshmi-Ganesh idols, chowki and red cloth", "लक्ष्मी-गणेश मूर्ति, चौकी और लाल कपड़ा"],
        ["Kalash, coconut, Gangajal and mango leaves", "कलश, नारियल, गंगाजल और आम के पत्ते"],
        [
          "Roli, kumkum, haldi, akshat, chandan and moli",
          "रोली, कुमकुम, हल्दी, अक्षत, चंदन और मोली",
        ],
        ["Lotus or red flowers, kheel and batasha", "कमल या लाल फूल, खील और बताशे"],
        ["Clay diyas, cotton wicks, ghee and oil", "मिट्टी के दीये, रुई की बाती, घी और तेल"],
        ["Agarbatti, dhoop and camphor", "अगरबत्ती, धूप और कपूर"],
      ),
      h2("A small havan after the puja", "पूजा के बाद छोटा हवन"),
      p(
        "Some families close Lakshmi puja with a short havan. Do it before lighting any firecrackers, in a ventilated spot, and keep the kund well away from curtains and diyas.",
        "कुछ परिवार लक्ष्मी पूजा के अंत में छोटा हवन करते हैं। इसे पटाखों से पहले हवादार जगह पर करें और कुंड को पर्दों व दीयों से दूर रखें।",
      ),
    ],
    faqs: [
      [
        ["What is the date of Diwali in 2027?", "2027 में दीपावली की तिथि क्या है?"],
        [
          "Friday, 29 October 2027. Dhanteras is two days earlier, on 27 October.",
          "शुक्रवार, 29 अक्टूबर 2027। धनतेरस दो दिन पहले, 27 अक्टूबर को है।",
        ],
      ],
      [
        ["Ghee or oil for Diwali diyas?", "दीपावली के दीये में घी या तेल?"],
        [
          "Use ghee for the main puja lamp if you can. Mustard or til oil is common for the diyas placed around the house.",
          "संभव हो तो मुख्य पूजा दीप में घी लें। घर के चारों ओर के दीयों में सरसों या तिल का तेल सामान्य है।",
        ],
      ],
    ],
  }),
  post({
    slug: "hindu-festival-calendar-2027",
    date,
    related: ["pooja-items", "hawan-samagri", "havan-samidha", "cotton-wicks"],
    title: [
      "Hindu festival calendar 2027 for puja shops",
      "हिंदू त्योहार कैलेंडर 2027: पूजा दुकानों के लिए",
    ],
    excerpt: [
      "All the main 2027 dates on one page, with what sells for each festival and when to order.",
      "2027 की सभी मुख्य तिथियाँ एक पेज पर, साथ में क्या बिकता है और कब ऑर्डर करें।",
    ],
    body: [
      p(
        "The biggest puja-item seasons of 2027 are Chaitra Navratri (7 April), Sawan (19 July), Sharad Navratri (30 September) and Diwali (29 October). Two Kumbh events, Haridwar and Nashik, add extra demand this year. Order four to six weeks before each date.",
        "2027 में पूजा सामग्री के सबसे बड़े सीज़न चैत्र नवरात्रि (7 अप्रैल), सावन (19 जुलाई), शारदीय नवरात्रि (30 सितंबर) और दीपावली (29 अक्टूबर) हैं। इस वर्ष हरिद्वार और नासिक के कुंभ से माँग और बढ़ेगी। हर तिथि से चार से छह सप्ताह पहले ऑर्डर करें।",
      ),
      h2("January to June", "जनवरी से जून"),
      ul(
        [
          "14–15 January, Makar Sankranti: til, samagri, copper lota",
          "14–15 जनवरी, मकर संक्रांति: तिल, सामग्री, ताँबे का लोटा",
        ],
        [
          "11 February, Basant Panchami: yellow cloth, chandan, agarbatti",
          "11 फ़रवरी, बसंत पंचमी: पीला कपड़ा, चंदन, अगरबत्ती",
        ],
        [
          "6 March, Maha Shivratri: bhasma, white chandan, Gangajal, janeu",
          "6 मार्च, महाशिवरात्रि: भस्म, सफेद चंदन, गंगाजल, जनेऊ",
        ],
        [
          "21–22 March, Holika Dahan and Holi: camphor, moli, roli",
          "21–22 मार्च, होलिका दहन और होली: कपूर, मोली, रोली",
        ],
        [
          "7–15 April, Chaitra Navratri and Ram Navami: samagri, samidha, chunri, wicks",
          "7–15 अप्रैल, चैत्र नवरात्रि और राम नवमी: सामग्री, समिधा, चुनरी, बाती",
        ],
        [
          "20 April, Hanuman Jayanti: Hanuman sindoor, jasmine oil, gugal dhoop",
          "20 अप्रैल, हनुमान जयंती: हनुमान सिंदूर, चमेली तेल, गुगल धूप",
        ],
        [
          "8–9 May, Akshaya Tritiya: Lakshmi puja items",
          "8–9 मई, अक्षय तृतीया: लक्ष्मी पूजा सामग्री",
        ],
      ),
      h2("July to December", "जुलाई से दिसंबर"),
      ul(
        [
          "18 July, Guru Purnima; 19 July, Sawan begins: abhishek items, chandan, dhoop",
          "18 जुलाई, गुरु पूर्णिमा; 19 जुलाई, सावन आरंभ: अभिषेक सामग्री, चंदन, धूप",
        ],
        ["17 August, Raksha Bandhan: roli, akshat, moli", "17 अगस्त, रक्षाबंधन: रोली, अक्षत, मोली"],
        [
          "24–25 August, Janmashtami: puja cloth, agarbatti, chandan",
          "24–25 अगस्त, जन्माष्टमी: पूजा कपड़ा, अगरबत्ती, चंदन",
        ],
        [
          "4–14 September, Ganesh Chaturthi to Anant Chaturdashi: sindoor, janeu, samagri",
          "4–14 सितंबर, गणेश चतुर्थी से अनंत चतुर्दशी: सिंदूर, जनेऊ, सामग्री",
        ],
        [
          "Mid to 29 September, Pitru Paksha: black til, janeu, kusha",
          "मध्य से 29 सितंबर, पितृ पक्ष: काले तिल, जनेऊ, कुशा",
        ],
        [
          "30 September to 9 October, Navratri and Dussehra: havan items, chunri, camphor",
          "30 सितंबर से 9 अक्टूबर, नवरात्रि और दशहरा: हवन सामग्री, चुनरी, कपूर",
        ],
        [
          "18 October, Karwa Chauth: roli, puja thali, wicks",
          "18 अक्टूबर, करवा चौथ: रोली, पूजा थाली, बाती",
        ],
        [
          "27–31 October, Dhanteras to Bhai Dooj: wicks, kumkum, agarbatti, camphor",
          "27–31 अक्टूबर, धनतेरस से भाई दूज: बाती, कुमकुम, अगरबत्ती, कपूर",
        ],
      ),
      h2("How to use this calendar", "इस कैलेंडर का उपयोग कैसे करें"),
      p(
        "Mark an order date four to six weeks ahead of each festival and compare it with last year's sales. Items with a long shelf life, such as wicks, moli and roli, can be bought once for the whole season. Fragrant items sell best fresh, so order those in smaller lots.",
        "हर त्योहार से चार से छह सप्ताह पहले ऑर्डर की तारीख तय करें और पिछले वर्ष की बिक्री से मिलाएँ। बाती, मोली और रोली जैसी लंबे समय चलने वाली वस्तुएँ पूरे सीज़न के लिए एक बार ले सकते हैं। सुगंधित वस्तुएँ ताज़ी अच्छी बिकती हैं, इसलिए कम मात्रा में मँगाएँ।",
      ),
    ],
    faqs: [
      [
        ["When is Diwali in 2027?", "2027 में दीपावली कब है?"],
        ["Friday, 29 October 2027.", "शुक्रवार, 29 अक्टूबर 2027।"],
      ],
      [
        [
          "Why do some festival dates differ between calendars?",
          "कुछ त्योहारों की तिथि अलग-अलग क्यों होती है?",
        ],
        [
          "Festivals follow lunar tithis, which can start or end at any hour. Calendars differ when a tithi spans two days, or when regions follow different rules. These dates are for North India (Delhi).",
          "त्योहार चंद्र तिथि पर आधारित हैं, जो किसी भी समय शुरू या समाप्त हो सकती है। तिथि दो दिन रहने पर या क्षेत्रीय नियम अलग होने पर अंतर आता है। ये तिथियाँ उत्तर भारत (दिल्ली) के लिए हैं।",
        ],
      ],
    ],
  }),
];
