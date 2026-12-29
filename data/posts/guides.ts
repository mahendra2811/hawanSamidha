import { h2, p, post, ul, type Post } from "./types";

/** Evergreen and industry guides. */
const date = "2026-12-30";

export const guidePosts: Post[] = [
  post({
    slug: "agarbatti-bis-standard-is-19412",
    date,
    related: ["incense-sticks", "incense-dhoop"],
    title: [
      "New BIS standard for agarbatti (IS 19412) explained",
      "अगरबत्ती का नया BIS मानक (IS 19412) आसान भाषा में",
    ],
    excerpt: [
      "What India's incense stick standard bans, and what shops should ask suppliers.",
      "भारत का अगरबत्ती मानक क्या प्रतिबंधित करता है और दुकानदार सप्लायर से क्या पूछें।",
    ],
    body: [
      p(
        "IS 19412:2025 is India's first dedicated standard for incense sticks, released by the government on National Consumer Day in December 2025. It lists chemicals that must not be used in agarbatti and sets requirements for raw materials, burning quality and fragrance.",
        "IS 19412:2025 अगरबत्ती के लिए भारत का पहला विशेष मानक है, जिसे सरकार ने दिसंबर 2025 में राष्ट्रीय उपभोक्ता दिवस पर जारी किया। यह उन रसायनों की सूची देता है जो अगरबत्ती में उपयोग नहीं हो सकते, और कच्चे माल, जलने की गुणवत्ता व सुगंध की शर्तें तय करता है।",
      ),
      h2("What it prohibits", "क्या प्रतिबंधित है"),
      ul(
        [
          "Insecticides, including alethrin, permethrin, cypermethrin, deltamethrin and fipronil",
          "कीटनाशक, जैसे एलेथ्रिन, परमेथ्रिन, साइपरमेथ्रिन, डेल्टामेथ्रिन और फिप्रोनिल",
        ],
        [
          "Some synthetic fragrance chemicals, including benzyl cyanide, ethyl acrylate and diphenylamine",
          "कुछ कृत्रिम सुगंध रसायन, जैसे बेंज़िल सायनाइड, एथिल एक्रिलेट और डाइफेनिलामाइन",
        ],
      ),
      h2("Three types of agarbatti", "अगरबत्ती के तीन प्रकार"),
      p(
        "The standard groups agarbatti as machine-made, hand-made and traditional masala. Products that conform can apply to carry the BIS Standard Mark.",
        "मानक अगरबत्ती को मशीन निर्मित, हस्तनिर्मित और पारंपरिक मसाला में बाँटता है। मानक पर खरे उत्पाद BIS मार्क के लिए आवेदन कर सकते हैं।",
      ),
      h2("What shops should ask suppliers", "दुकानदार सप्लायर से क्या पूछें"),
      ul(
        [
          "Do you have a test report for this batch or recipe?",
          "क्या इस बैच या मिश्रण की जाँच रिपोर्ट है?",
        ],
        [
          "Do you hold a BIS licence? Ask for the number before printing any BIS claim.",
          "क्या आपके पास BIS लाइसेंस है? BIS का दावा छापने से पहले नंबर माँगें।",
        ],
        [
          "Is it sold for puja only, or as a mosquito repellent? They are different products.",
          "यह केवल पूजा के लिए है या मच्छर भगाने के लिए? दोनों अलग उत्पाद हैं।",
        ],
      ),
    ],
    faqs: [
      [
        ["Is the BIS mark compulsory for agarbatti?", "क्या अगरबत्ती पर BIS मार्क अनिवार्य है?"],
        [
          "The government release says that conforming products are eligible to carry the mark. It does not say that the mark is compulsory. Check with BIS for the current rule.",
          "सरकारी विज्ञप्ति के अनुसार मानक पर खरे उत्पाद मार्क लगाने के पात्र हैं। उसमें मार्क को अनिवार्य नहीं कहा गया। वर्तमान नियम BIS से जाँचें।",
        ],
      ],
      [
        ["How can buyers use incense more safely?", "अगरबत्ती सुरक्षित तरीके से कैसे जलाएँ?"],
        [
          "Burn one stick at a time in a ventilated room, away from infants and people with breathing problems.",
          "हवादार कमरे में एक समय में एक अगरबत्ती जलाएँ, शिशुओं और साँस की समस्या वाले लोगों से दूर।",
        ],
      ],
    ],
    sources: [
      {
        title: "Press Information Bureau: BIS standard for incense sticks",
        url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2208829&reg=48&lang=2",
      },
    ],
  }),
  post({
    slug: "biomass-co-firing-rules-2027",
    date,
    related: ["briquettes"],
    title: [
      "Biomass co-firing rules 2027: what is changing",
      "बायोमास को-फायरिंग नियम 2027: क्या बदल रहा है",
    ],
    excerpt: [
      "Suratgarh and Goindwal Sahib power plants must burn biomass from April 2027. What it means for buyers.",
      "सूरतगढ़ और गोइंदवाल साहिब बिजलीघरों में अप्रैल 2027 से बायोमास अनिवार्य। खरीदारों के लिए इसका अर्थ।",
    ],
    body: [
      p(
        "From 1 April 2027, two more coal power plants must burn biomass alongside coal: Suratgarh in Rajasthan and Guru Amar Das (Goindwal Sahib) in Punjab. The Commission for Air Quality Management issued the order in December 2026 to reduce stubble burning.",
        "1 अप्रैल 2027 से दो और कोयला बिजलीघरों को कोयले के साथ बायोमास जलाना होगा: राजस्थान का सूरतगढ़ और पंजाब का गुरु अमर दास (गोइंदवाल साहिब)। वायु गुणवत्ता प्रबंधन आयोग ने पराली जलाना घटाने के लिए दिसंबर 2026 में यह आदेश दिया।",
      ),
      h2("The rules so far", "अब तक के नियम"),
      ul(
        [
          "2021: 11 plants within 300 km of Delhi were told to co-fire 5–10% biomass",
          "2021: दिल्ली से 300 किमी के भीतर 11 संयंत्रों को 5–10% बायोमास का निर्देश",
        ],
        [
          "November 2025: a national policy set a 5% blend for coal plants, with a further 2% in the NCR",
          "नवंबर 2025: राष्ट्रीय नीति में कोयला संयंत्रों के लिए 5% मिश्रण, NCR में अतिरिक्त 2%",
        ],
        [
          "April 2027: the Suratgarh and Goindwal Sahib plants are added",
          "अप्रैल 2027: सूरतगढ़ और गोइंदवाल साहिब संयंत्र शामिल",
        ],
      ),
      h2("What this could mean for factories", "कारखानों के लिए संभावित असर"),
      p(
        "Power plants mainly buy pellets, while many factory boilers use briquettes. Both draw on the same crop residue and sawdust, so raw-material prices in Rajasthan and Punjab may firm up. This is our reading, not an official forecast.",
        "बिजलीघर मुख्यतः पैलेट खरीदते हैं, जबकि कई कारखानों के बॉयलर ब्रिकेट्स लेते हैं। दोनों में एक ही कृषि अवशेष और बुरादा लगता है, इसलिए राजस्थान और पंजाब में कच्चे माल के दाम बढ़ सकते हैं। यह हमारा अनुमान है, सरकारी पूर्वानुमान नहीं।",
      ),
      h2("How boiler owners can prepare", "बॉयलर मालिक कैसे तैयारी करें"),
      ul(
        [
          "Estimate your monthly tonnage for April to June 2027 now",
          "अप्रैल से जून 2027 की मासिक टन मात्रा का अनुमान अभी लगाएँ",
        ],
        [
          "Ask suppliers about fixed-quantity supply agreements",
          "सप्लायर से निश्चित मात्रा के अनुबंध के बारे में पूछें",
        ],
        [
          "Keep covered storage for at least two weeks of fuel",
          "कम से कम दो सप्ताह के ईंधन के लिए ढका भंडारण रखें",
        ],
        [
          "Test a second raw material, such as mustard-stalk briquettes",
          "दूसरा कच्चा माल, जैसे सरसों डंठल ब्रिकेट्स, आज़माएँ",
        ],
      ),
    ],
    faqs: [
      [
        [
          "Do co-firing rules apply to factory boilers?",
          "क्या को-फायरिंग नियम कारखानों के बॉयलर पर लागू हैं?",
        ],
        [
          "These orders cover coal-based thermal power plants. Factories may have separate state or NCR fuel rules, so check with your pollution control board.",
          "ये आदेश कोयला आधारित ताप बिजलीघरों के लिए हैं। कारखानों पर राज्य या NCR के अलग ईंधन नियम हो सकते हैं, इसलिए प्रदूषण नियंत्रण बोर्ड से पूछें।",
        ],
      ],
      [
        [
          "What is the difference between pellets and briquettes?",
          "पैलेट और ब्रिकेट में क्या अंतर है?",
        ],
        [
          "Both are compressed biomass. Pellets are small, usually under 25 mm, and suit automatic feeding. Briquettes are larger, often 60 to 90 mm.",
          "दोनों दबाए हुए बायोमास हैं। पैलेट छोटे, प्रायः 25 मिमी से कम, और स्वचालित फीडिंग के लिए होते हैं। ब्रिकेट बड़े, अक्सर 60 से 90 मिमी के होते हैं।",
        ],
      ],
    ],
    sources: [
      {
        title: "BioEnergy Times: CAQM expands co-firing mandate",
        url: "https://bioenergytimes.com/caqm-expands-biomass-co-firing-mandate-to-punjab-and-rajasthan-thermal-power-plants-from-april-2027/",
      },
      {
        title: "Energetica India: Ministry of Power co-firing policy",
        url: "https://www.energetica-india.net/news/mop-mandates-biomass-and-msw-co-firing-in-coal-based-thermal-power-plants",
      },
    ],
  }),
  post({
    slug: "griha-pravesh-puja-havan-samagri-list",
    date,
    related: ["hawan-samagri", "havan-samidha", "pooja-items", "pooja-moli"],
    title: [
      "Griha Pravesh puja samagri list with havan steps",
      "गृह प्रवेश पूजा सामग्री सूची और हवन विधि",
    ],
    excerpt: [
      "A complete housewarming checklist: kalash, vastu puja, navgrah havan and flat-friendly tips.",
      "गृह प्रवेश की पूरी सूची: कलश, वास्तु पूजा, नवग्रह हवन और फ्लैट के लिए सुझाव।",
    ],
    body: [
      p(
        "For griha pravesh you need items for four parts: the doorway, the kalash, the vastu and navgrah puja, and the havan. Buy the dry items a week ahead, and the flowers, leaves and milk on the day.",
        "गृह प्रवेश में चार भागों की सामग्री चाहिए: द्वार, कलश, वास्तु व नवग्रह पूजा और हवन। सूखी सामग्री एक सप्ताह पहले और फूल, पत्ते व दूध उसी दिन लें।",
      ),
      h2("Doorway and kalash", "द्वार और कलश"),
      ul(
        [
          "Mango-leaf toran, rangoli and roli for a swastik",
          "आम के पत्तों का तोरण, रंगोली और स्वस्तिक के लिए रोली",
        ],
        ["Kalash, coconut, Gangajal, supari and coin", "कलश, नारियल, गंगाजल, सुपारी और सिक्का"],
        ["Red cloth and moli", "लाल कपड़ा और मोली"],
      ),
      h2("Vastu and navgrah puja", "वास्तु और नवग्रह पूजा"),
      ul(
        [
          "Sapt mrittika (seven soils) and panchratna, if your pandit asks",
          "सप्त मृत्तिका और पंचरत्न, यदि पंडित जी कहें",
        ],
        [
          "Haldi, kumkum, chandan, akshat, janeu and paan",
          "हल्दी, कुमकुम, चंदन, अक्षत, जनेऊ और पान",
        ],
        [
          "Nine grains or coloured rice for the navgrah mandal",
          "नवग्रह मंडल के लिए नवधान्य या रंगे चावल",
        ],
      ),
      h2("Havan", "हवन"),
      ul(
        ["Kund, mango-wood samidha and navgrah samidha", "कुंड, आम की समिधा और नवग्रह समिधा"],
        [
          "Hawan samagri, black til, jau, ghee and camphor",
          "हवन सामग्री, काले तिल, जौ, घी और कपूर",
        ],
        ["Gola for purnahuti", "पूर्णाहुति के लिए गोला"],
      ),
      h2("If you live in a flat", "यदि आप फ्लैट में रहते हैं"),
      p(
        "Tell the society office first, as smoke can set off fire alarms. Use a small kund on bricks near a balcony, open the windows, and keep the havan short. Finish by boiling milk in the new kitchen.",
        "पहले सोसाइटी कार्यालय को बताएँ, क्योंकि धुएँ से फायर अलार्म बज सकता है। बालकनी के पास ईंटों पर छोटा कुंड रखें, खिड़कियाँ खोलें और हवन छोटा रखें। अंत में नई रसोई में दूध उबालें।",
      ),
    ],
    faqs: [
      [
        ["Which months are avoided for griha pravesh?", "गृह प्रवेश किन महीनों में नहीं करते?"],
        [
          "Families usually avoid Kharmas, Chaturmas and Pitru Paksha. Muhurat lists differ, so ask a pandit to confirm a date for your city.",
          "परिवार प्रायः खरमास, चातुर्मास और पितृ पक्ष में नहीं करते। मुहूर्त सूचियाँ अलग होती हैं, इसलिए अपने शहर के लिए पंडित जी से तिथि तय कराएँ।",
        ],
      ],
      [
        ["Can we do griha pravesh without a havan?", "क्या बिना हवन के गृह प्रवेश कर सकते हैं?"],
        [
          "Yes. Many flat owners do Ganesh puja, kalash sthapana and aarti only, or hold a very small havan.",
          "हाँ। कई फ्लैट मालिक केवल गणेश पूजा, कलश स्थापना और आरती करते हैं, या बहुत छोटा हवन करते हैं।",
        ],
      ],
    ],
  }),
  post({
    slug: "bhimseni-camphor-vs-camphor-tablets",
    date,
    related: ["camphor-tablet", "pooja-items"],
    title: [
      "Bhimseni camphor vs camphor tablets: which to buy?",
      "भीमसेनी कपूर या कपूर टैबलेट: कौन सा लें?",
    ],
    excerpt: [
      "The difference in form, price and use, simple quality checks, and safety rules for homes.",
      "रूप, कीमत और उपयोग का अंतर, आसान जाँच और घर के लिए सुरक्षा नियम।",
    ],
    body: [
      p(
        "Choose Bhimseni camphor for special pujas and customers who want the traditional kind; choose tablets for daily aarti. Bhimseni comes as uneven flakes or crystals and costs more. Tablets are uniform, cheaper and easy to use one at a time.",
        "विशेष पूजा और पारंपरिक पसंद वाले ग्राहकों के लिए भीमसेनी कपूर लें; रोज़ की आरती के लिए टैबलेट। भीमसेनी असमान टुकड़ों या क्रिस्टल में मिलता है और महँगा होता है। टैबलेट एक समान, सस्ती और एक-एक कर उपयोग में आसान हैं।",
      ),
      h2("Quick comparison", "संक्षिप्त तुलना"),
      ul(
        [
          "Form: Bhimseni is flaky or crystalline; tablets are pressed",
          "रूप: भीमसेनी परतदार या क्रिस्टल; टैबलेट दबाकर बनी",
        ],
        [
          "Best for: Bhimseni for special pujas; tablets for daily aarti",
          "उपयोग: भीमसेनी विशेष पूजा; टैबलेट रोज़ की आरती",
        ],
        [
          "Selling: tablets are easier to count, pack and price",
          "बिक्री: टैबलेट गिनने, पैक करने और मूल्य लगाने में आसान",
        ],
      ),
      h2("Simple quality check", "आसान गुणवत्ता जाँच"),
      p(
        "Burn a small piece on a steel spoon. Good camphor lights at once and leaves almost no residue. A sticky or powdery leftover suggests fillers or wax.",
        "स्टील के चम्मच पर छोटा टुकड़ा जलाएँ। अच्छा कपूर तुरंत जलता है और लगभग कुछ नहीं छोड़ता। चिपचिपा या पाउडर जैसा अवशेष मिलावट या मोम का संकेत है।",
      ),
      h2("Storage and safety", "भंडारण और सुरक्षा"),
      p(
        "Camphor evaporates, so keep it airtight and cool. It is highly flammable and poisonous if swallowed. Keep it away from children and do not eat puja camphor.",
        "कपूर उड़ जाता है, इसलिए एयरटाइट और ठंडी जगह रखें। यह अत्यंत ज्वलनशील है और निगलने पर ज़हरीला है। बच्चों से दूर रखें और पूजा का कपूर न खाएँ।",
      ),
    ],
    faqs: [
      [
        ["Why does my camphor shrink in the box?", "डिब्बे में कपूर छोटा क्यों हो जाता है?"],
        [
          "Camphor turns directly from solid to vapour at room temperature. An airtight container slows this down.",
          "कपूर सामान्य तापमान पर ठोस से सीधे वाष्प बनता है। एयरटाइट डिब्बा इसे धीमा करता है।",
        ],
      ],
      [
        ["What is smokeless camphor?", "धुआँरहित कपूर क्या है?"],
        [
          "It is camphor sold as burning with less visible smoke. No flame is fully smoke-free, so still use it in a ventilated place.",
          "यह कम दिखने वाले धुएँ के साथ जलने वाला कपूर है। कोई लौ पूरी तरह धुआँरहित नहीं होती, इसलिए हवादार जगह में ही उपयोग करें।",
        ],
      ],
    ],
  }),
  post({
    slug: "dhoop-vs-agarbatti",
    date,
    related: ["incense-dhoop", "incense-sticks"],
    title: [
      "Dhoop vs agarbatti: difference, smoke and best use",
      "धूप या अगरबत्ती: अंतर, धुआँ और सही उपयोग",
    ],
    excerpt: [
      "Which one suits daily puja, havan, small rooms and shops? A clear comparison.",
      "रोज़ की पूजा, हवन, छोटे कमरे और दुकान के लिए क्या सही है? स्पष्ट तुलना।",
    ],
    body: [
      p(
        "Agarbatti has a bamboo stick inside; dhoop does not. Agarbatti burns slowly with lighter smoke, so it suits daily puja in small rooms. Dhoop gives denser smoke and stronger fragrance, so it suits temples, open spaces and special pujas.",
        "अगरबत्ती के अंदर बाँस की तीली होती है; धूप में नहीं। अगरबत्ती धीरे और हल्के धुएँ से जलती है, इसलिए छोटे कमरे में रोज़ की पूजा के लिए ठीक है। धूप का धुआँ घना और सुगंध तेज़ होती है, इसलिए मंदिर, खुली जगह और विशेष पूजा के लिए उपयुक्त है।",
      ),
      h2("Which should you choose?", "आप क्या चुनें?"),
      ul(
        ["Daily puja in a flat: one agarbatti", "फ्लैट में रोज़ की पूजा: एक अगरबत्ती"],
        ["Temple or courtyard: dhoop", "मंदिर या आँगन: धूप"],
        ["Families who avoid burning bamboo: dhoop", "बाँस न जलाने वाले परिवार: धूप"],
        ["Along with a havan: hawan dhoop or gugal dhoop", "हवन के साथ: हवन धूप या गुगल धूप"],
      ),
      h2("Popular fragrances", "लोकप्रिय सुगंध"),
      p(
        "Chandan, mogra and rose are safe everyday choices. Loban and gugal are resin scents with a stronger, temple-like smell. Shops do well with two mild scents and one resin scent.",
        "चंदन, मोगरा और गुलाब रोज़ के लिए अच्छे विकल्प हैं। लोबान और गुगल गोंद वाली तेज़, मंदिर जैसी सुगंध हैं। दुकान में दो हल्की और एक गोंद वाली सुगंध रखना अच्छा रहता है।",
      ),
      h2("Using incense indoors", "घर के अंदर उपयोग"),
      p(
        "All incense makes smoke. Open a window, burn one piece at a time, use a holder that catches ash, and never leave it burning unattended.",
        "हर धूप-अगरबत्ती से धुआँ होता है। खिड़की खोलें, एक समय में एक जलाएँ, राख गिरने वाला स्टैंड रखें और जलता छोड़कर न जाएँ।",
      ),
    ],
    faqs: [
      [
        [
          "Why do some people avoid agarbatti in puja?",
          "कुछ लोग पूजा में अगरबत्ती क्यों नहीं जलाते?",
        ],
        [
          "In some traditions burning bamboo is considered inauspicious. Those families use dhoop, which has no bamboo.",
          "कुछ परंपराओं में बाँस जलाना अशुभ माना जाता है। ऐसे परिवार धूप का उपयोग करते हैं, जिसमें बाँस नहीं होता।",
        ],
      ],
      [
        [
          "Does dhoop make more smoke than agarbatti?",
          "क्या धूप में अगरबत्ती से अधिक धुआँ होता है?",
        ],
        [
          "Usually yes, because it is thicker and burns more material at once.",
          "प्रायः हाँ, क्योंकि यह मोटी होती है और एक साथ अधिक सामग्री जलाती है।",
        ],
      ],
    ],
  }),
  post({
    slug: "low-smoke-havan-at-home-flat",
    date,
    related: ["havan-samidha", "hawan-samagri", "camphor-tablet"],
    title: [
      "How to do a low-smoke havan at home or in a flat",
      "घर या फ्लैट में कम धुएँ वाला हवन कैसे करें",
    ],
    excerpt: [
      "Seven practical ways to cut smoke, choose the right kund size and stay safe indoors.",
      "धुआँ घटाने, सही कुंड चुनने और घर में सुरक्षित रहने के सात व्यावहारिक तरीके।",
    ],
    body: [
      p(
        "Most havan smoke comes from damp wood and too much samagri at once. Use fully dry samidha, let the flames rise before the first offering, add small pinches with ghee, and keep air moving through the room.",
        "हवन का अधिकांश धुआँ गीली लकड़ी और एक साथ अधिक सामग्री डालने से होता है। पूरी तरह सूखी समिधा लें, पहली आहुति से पहले लौ उठने दें, घी के साथ छोटी चुटकी डालें और कमरे में हवा आने दें।",
      ),
      h2("Seven ways to reduce smoke", "धुआँ घटाने के सात तरीके"),
      ul(
        [
          "Dry the samidha in the sun for a day before use",
          "उपयोग से पहले समिधा को एक दिन धूप में सुखाएँ",
        ],
        ["Use thin sticks, which catch fire faster", "पतली लकड़ियाँ लें, जो जल्दी जलती हैं"],
        ["Stack them criss-cross so that air can pass", "हवा के लिए लकड़ियाँ आड़ी-तिरछी रखें"],
        [
          "Start with camphor, never kerosene or petrol",
          "कपूर से जलाएँ, मिट्टी का तेल या पेट्रोल कभी नहीं",
        ],
        [
          "Wait for a steady flame before offering samagri",
          "सामग्री डालने से पहले स्थिर लौ की प्रतीक्षा करें",
        ],
        [
          "Offer small pinches, mixed with a little ghee",
          "थोड़े घी में मिली छोटी चुटकी अर्पित करें",
        ],
        ["Open windows on two sides", "दो तरफ की खिड़कियाँ खोलें"],
      ),
      h2("Choosing a kund for a flat", "फ्लैट के लिए कुंड"),
      p(
        "A 6 to 8 inch copper or iron kund is enough for a family havan. Place it on bricks or a thick metal tray, since the base gets hot enough to crack tiles.",
        "पारिवारिक हवन के लिए 6 से 8 इंच का ताँबे या लोहे का कुंड पर्याप्त है। इसे ईंटों या मोटी धातु की ट्रे पर रखें, क्योंकि तली की गर्मी से टाइल टूट सकती है।",
      ),
      h2("Safety", "सुरक्षा"),
      p(
        "Tie back loose clothes and dupattas, keep water or sand within reach, and seat children and anyone with asthma away from the smoke. Never leave hot embers in a closed room, because they give off carbon monoxide.",
        "ढीले कपड़े और दुपट्टे बाँध लें, पानी या रेत पास रखें और बच्चों व दमे के रोगियों को धुएँ से दूर बैठाएँ। बंद कमरे में गर्म अंगारे कभी न छोड़ें, इनसे कार्बन मोनोऑक्साइड निकलती है।",
      ),
    ],
    faqs: [
      [
        [
          "Which wood gives the least smoke in a havan?",
          "हवन में किस लकड़ी से सबसे कम धुआँ होता है?",
        ],
        [
          "Dryness matters more than the type of wood. Well-seasoned mango wood is the usual choice and burns steadily.",
          "लकड़ी के प्रकार से अधिक उसका सूखा होना ज़रूरी है। अच्छी तरह सूखी आम की लकड़ी सामान्य पसंद है और स्थिर जलती है।",
        ],
      ],
      [
        ["What should I do with havan ash?", "हवन की राख का क्या करें?"],
        [
          "Let it cool for a full day. Plain wood ash can be mixed into garden soil in small amounts; avoid throwing it into rivers.",
          "इसे पूरे एक दिन ठंडा होने दें। सादी राख थोड़ी मात्रा में बगीचे की मिट्टी में मिला सकते हैं; नदियों में न डालें।",
        ],
      ],
    ],
  }),
];
