import type { Category, Localized } from "./products.schema";

/**
 * Search landing-page copy for each category (/products/category/<key>).
 * Record<Category, …> makes the build fail if a new category has no copy.
 */
export type CategoryContent = {
  /** <title>, without the brand suffix. */
  title: Localized;
  /** Meta description; also used in llms.txt. */
  description: Localized;
  intro: Localized;
  /** "What to check before you buy" list. */
  checklist: Localized[];
};

export const categoryContent: Record<Category, CategoryContent> = {
  "hawan-samagri": {
    title: {
      en: "Hawan Samagri Wholesale — Manufacturer in Jodhpur",
      hi: "हवन सामग्री थोक — जोधपुर के निर्माता",
    },
    description: {
      en: "Buy hawan samagri in bulk from the manufacturer: loose samagri, retail pouches, Mul Shanti samagri, puja boxes and more. Supplied across India.",
      hi: "निर्माता से थोक में हवन सामग्री खरीदें: खुली सामग्री, रिटेल पाउच, मूल शांति सामग्री, पूजा बॉक्स आदि। पूरे भारत में आपूर्ति।",
    },
    intro: {
      en: "Hawan samagri is the herbal mixture offered into the sacred fire during a havan or yagna. We supply it loose for temples and repackers, and in small packs for puja shops, along with the kalawa, roli, gangajal and ashtagandha that customers buy with it.",
      hi: "हवन सामग्री जड़ी-बूटियों का वह मिश्रण है जिसे हवन या यज्ञ में पवित्र अग्नि को अर्पित किया जाता है। हम इसे मंदिरों व रीपैकर्स के लिए खुला और पूजा दुकानों के लिए छोटे पैक में देते हैं। साथ में कलावा, रोली, गंगाजल और अष्टगंध भी उपलब्ध हैं।",
    },
    checklist: [
      {
        en: "Loose or packed: loose suits temples and repacking; small pouches suit shop counters.",
        hi: "खुला या पैक: मंदिर व रीपैकिंग के लिए खुला, दुकान के काउंटर के लिए छोटे पाउच उपयुक्त हैं।",
      },
      {
        en: "Dryness: the mix should feel dry and loose, not clumped. Damp samagri smokes more.",
        hi: "सूखापन: मिश्रण सूखा और भुरभुरा हो, गुठलीदार नहीं। नम सामग्री अधिक धुआँ देती है।",
      },
      {
        en: "Samples: ask about a sample before placing a large first order.",
        hi: "नमूना: पहले बड़े ऑर्डर से पहले नमूने के बारे में पूछें।",
      },
    ],
  },
  "havan-samidha": {
    title: {
      en: "Havan Samidha Wholesale — Mango Wood & Navgrah",
      hi: "हवन समिधा थोक — आम की लकड़ी व नवग्रह",
    },
    description: {
      en: "Mango wood havan samidha (aam ki lakdi) and navgrah samidha in bulk, for temples, puja shops and distributors. Made in Jodhpur, supplied across India.",
      hi: "मंदिरों, पूजा दुकानों व वितरकों के लिए थोक में आम की लकड़ी की हवन समिधा और नवग्रह समिधा। जोधपुर में निर्मित, पूरे भारत में आपूर्ति।",
    },
    intro: {
      en: "Samidha are the wooden sticks that feed the havan fire. Mango wood (aam ki lakdi) is the usual choice for everyday havans, while navgrah samidha brings together the woods used in navgrah puja. Both are available packed for retail or in bulk.",
      hi: "समिधा वे लकड़ियाँ हैं जिनसे हवन की अग्नि प्रज्वलित रहती है। रोज़ के हवन में प्रायः आम की लकड़ी प्रयोग होती है, जबकि नवग्रह समिधा में नवग्रह पूजा की लकड़ियाँ एक साथ मिलती हैं। दोनों रिटेल पैक या थोक में उपलब्ध हैं।",
    },
    checklist: [
      {
        en: "Seasoning: well-dried wood lights faster and gives less smoke.",
        hi: "सुखाई: अच्छी तरह सूखी लकड़ी जल्दी जलती है और कम धुआँ देती है।",
      },
      {
        en: "Stick size: match the length to the havan kund your customers use.",
        hi: "आकार: लंबाई आपके ग्राहकों के हवन कुंड के अनुसार चुनें।",
      },
      {
        en: "Packing: 1 kg packs suit retail; larger bags suit temples and events.",
        hi: "पैकिंग: रिटेल के लिए 1 किग्रा पैक, मंदिर व आयोजनों के लिए बड़े बैग।",
      },
    ],
  },
  "pooja-items": {
    title: {
      en: "Puja Items Wholesale — Pooja Samagri Supplier",
      hi: "पूजा सामग्री थोक — पूजा सामान सप्लायर",
    },
    description: {
      en: "Wholesale puja items for shops and temples: kumkum, roli, sindoor, bhasmi, gangajal, ashtagandha, puja kapda, sapt mrittika and thalis.",
      hi: "दुकानों व मंदिरों के लिए थोक पूजा सामग्री: कुमकुम, रोली, सिंदूर, भस्मी, गंगाजल, अष्टगंध, पूजा कपड़ा, सप्त मृत्तिका और थाली।",
    },
    intro: {
      en: "This range covers the everyday items a puja shop needs to keep in stock: kumkum, roli, sindoor, bhasmi, gangajal, ashtagandha powder, puja cloth, sapt mrittika and thalis. You can combine several items in one enquiry.",
      hi: "इस श्रेणी में पूजा दुकान की रोज़मर्रा की ज़रूरत का सामान है: कुमकुम, रोली, सिंदूर, भस्मी, गंगाजल, अष्टगंध पाउडर, पूजा कपड़ा, सप्त मृत्तिका और थाली। एक ही पूछताछ में कई उत्पाद जोड़ सकते हैं।",
    },
    checklist: [
      {
        en: "Pack size: check the weight or volume of each unit, not just the carton price.",
        hi: "पैक आकार: केवल कार्टन का मूल्य नहीं, हर इकाई का वज़न या मात्रा देखें।",
      },
      {
        en: "Seals: liquids such as gangajal should arrive in sealed bottles.",
        hi: "सील: गंगाजल जैसे तरल सीलबंद बोतल में होने चाहिए।",
      },
      {
        en: "Season: order early for Navratri, Diwali and the wedding season.",
        hi: "सीज़न: नवरात्रि, दीपावली और विवाह सीज़न के लिए पहले से ऑर्डर करें।",
      },
    ],
  },
  "pooja-moli": {
    title: {
      en: "Pooja Moli, Kalawa & Janeu Wholesale",
      hi: "पूजा मोली, कलावा व जनेऊ थोक",
    },
    description: {
      en: "Wholesale pooja moli, kalawa, janeu thread and puja kapda in cotton and kaccha sut. Reels, golas and pouches for puja shops and temples.",
      hi: "कॉटन व कच्चे सूत में थोक पूजा मोली, कलावा, जनेऊ और पूजा कपड़ा। पूजा दुकानों व मंदिरों के लिए रील, गोला और पाउच।",
    },
    intro: {
      en: "Moli, also called kalawa or raksha sutra, is the red and yellow thread tied on the wrist during puja. We supply it in reels, golas and pouches, along with janeu thread and puja cloth.",
      hi: "मोली, जिसे कलावा या रक्षा सूत्र भी कहते हैं, पूजा के समय कलाई पर बाँधा जाने वाला लाल-पीला धागा है। हम इसे रील, गोला और पाउच में देते हैं, साथ में जनेऊ व पूजा कपड़ा भी।",
    },
    checklist: [
      {
        en: "Material: cotton and kaccha sut are the traditional choices.",
        hi: "सामग्री: कॉटन और कच्चा सूत पारंपरिक विकल्प हैं।",
      },
      {
        en: "Length: compare the length per reel, since reel sizes vary.",
        hi: "लंबाई: रील के आकार अलग होते हैं, इसलिए प्रति रील लंबाई की तुलना करें।",
      },
      {
        en: "Colour: ask how fast the dye is if the thread will get wet.",
        hi: "रंग: यदि धागा गीला होगा तो रंग के पक्केपन के बारे में पूछें।",
      },
    ],
  },
  "incense-dhoop": {
    title: {
      en: "Dhoop Sticks & Dhoop Batti Wholesale",
      hi: "धूप स्टिक व धूप बत्ती थोक",
    },
    description: {
      en: "Wholesale dhoop sticks, dry dhoop and hawan dhoop batti in gugal, lavender, rose and sandal fragrances. Direct from the manufacturer in Jodhpur.",
      hi: "गुगल, लैवेंडर, गुलाब व चंदन सुगंध में थोक धूप स्टिक, सूखी धूप और हवन धूप बत्ती। जोधपुर के निर्माता से सीधे।",
    },
    intro: {
      en: "Dhoop is incense without a bamboo core, so it gives a denser smoke and stronger fragrance than an agarbatti. Our range includes gugal, lavender and hawan dhoop for shops, temples and resellers.",
      hi: "धूप में बाँस की तीली नहीं होती, इसलिए इसका धुआँ घना और सुगंध अगरबत्ती से तेज़ होती है। हमारी श्रेणी में दुकानों, मंदिरों व रीसेलर के लिए गुगल, लैवेंडर और हवन धूप शामिल हैं।",
    },
    checklist: [
      {
        en: "Fragrance mix: stock one traditional scent such as gugal and one floral.",
        hi: "सुगंध: एक पारंपरिक (जैसे गुगल) और एक फूलों वाली सुगंध रखें।",
      },
      {
        en: "Storage: keep dhoop dry and sealed so the fragrance lasts.",
        hi: "भंडारण: सुगंध बनाए रखने के लिए धूप को सूखा और बंद रखें।",
      },
      {
        en: "Use: dhoop is smokier than agarbatti, so advise ventilation indoors.",
        hi: "उपयोग: धूप में धुआँ अधिक होता है, इसलिए घर में हवा आने-जाने की व्यवस्था रखें।",
      },
    ],
  },
  "incense-sticks": {
    title: {
      en: "Incense Sticks Wholesale — Agarbatti Supplier",
      hi: "अगरबत्ती थोक — अगरबत्ती सप्लायर",
    },
    description: {
      en: "Bulk incense sticks (agarbatti) in chandan, mogra, loban, masala and floral fragrances. Pouches, boxes and loose packs for shops and resellers.",
      hi: "चंदन, मोगरा, लोबान, मसाला और फूलों की सुगंध में थोक अगरबत्ती। दुकानों व रीसेलर के लिए पाउच, बॉक्स और खुला पैक।",
    },
    intro: {
      en: "We supply agarbatti in the fragrances Indian buyers ask for most often, including chandan, mogra, loban and masala. Choose small retail packs or 1 kg packs for repacking.",
      hi: "हम चंदन, मोगरा, लोबान और मसाला जैसी पसंदीदा सुगंधों में अगरबत्ती देते हैं। छोटे रिटेल पैक या रीपैकिंग के लिए 1 किग्रा पैक चुनें।",
    },
    checklist: [
      {
        en: "Test burn: light one stick to check fragrance, ash and burn time.",
        hi: "जाँच: एक अगरबत्ती जलाकर सुगंध, राख और जलने का समय देखें।",
      },
      {
        en: "Type: masala sticks are rolled with fragrant powders; others are dipped in fragrance.",
        hi: "प्रकार: मसाला अगरबत्ती सुगंधित चूर्ण से बनती है; अन्य सुगंध में डुबोई जाती हैं।",
      },
      {
        en: "Packing: ask about unbranded packs if you sell under your own label.",
        hi: "पैकिंग: अपने लेबल से बेचते हैं तो बिना ब्रांड पैक के बारे में पूछें।",
      },
    ],
  },
  "camphor-tablet": {
    title: {
      en: "Camphor Wholesale — Bhimseni & Kapoor Tablets",
      hi: "कपूर थोक — भीमसेनी व कपूर टैबलेट",
    },
    description: {
      en: "Wholesale camphor (kapoor) for puja and aarti: Bhimseni camphor, smokeless camphor and camphor tablets for shops, temples and distributors.",
      hi: "पूजा व आरती के लिए थोक कपूर: भीमसेनी कपूर, धुआँरहित कपूर और कपूर टैबलेट। दुकानों, मंदिरों व वितरकों के लिए।",
    },
    intro: {
      en: "Camphor, or kapoor, is lit during aarti. We offer Bhimseni camphor in natural flakes as well as tablets, which are easier to sell and to use one at a time.",
      hi: "कपूर आरती के समय जलाया जाता है। हमारे पास भीमसेनी कपूर और कपूर टैबलेट दोनों हैं। टैबलेट बेचने और एक-एक कर उपयोग करने में आसान हैं।",
    },
    checklist: [
      {
        en: "Form: flakes for traditional buyers, tablets for everyday aarti.",
        hi: "रूप: पारंपरिक ग्राहकों के लिए फ्लेक्स, रोज़ की आरती के लिए टैबलेट।",
      },
      {
        en: "Packing: camphor evaporates in open air, so airtight packs matter.",
        hi: "पैकिंग: कपूर खुली हवा में उड़ जाता है, इसलिए एयरटाइट पैक ज़रूरी है।",
      },
      {
        en: "Safety: it is flammable. Store it away from heat and out of children's reach.",
        hi: "सुरक्षा: यह ज्वलनशील है। गर्मी और बच्चों की पहुँच से दूर रखें।",
      },
    ],
  },
  "cotton-wicks": {
    title: {
      en: "Cotton Wicks Wholesale — Jyoti Batti",
      hi: "रुई की बाती थोक — ज्योति बत्ती",
    },
    description: {
      en: "White cotton wicks (rui batti, jyoti batti) in bulk for diyas and aarti. Wholesale supply for puja shops, temples and distributors across India.",
      hi: "दीये व आरती के लिए थोक में सफेद रुई की बाती (ज्योति बत्ती)। पूरे भारत में पूजा दुकानों, मंदिरों व वितरकों को आपूर्ति।",
    },
    intro: {
      en: "Ready-made cotton wicks save time for homes and temples that light diyas every day. They are a steady year-round seller for puja shops, with demand rising around Diwali and Navratri.",
      hi: "तैयार रुई की बाती रोज़ दीया जलाने वाले घरों व मंदिरों का समय बचाती है। यह पूजा दुकानों में साल भर बिकती है और दीपावली व नवरात्रि पर माँग बढ़ती है।",
    },
    checklist: [
      {
        en: "Shape: long wicks suit flat diyas; round (phool) wicks stand upright in ghee.",
        hi: "आकार: लंबी बाती सपाट दीये के लिए, फूल बाती घी में सीधी खड़ी रहती है।",
      },
      {
        en: "Count: compare the number of wicks per pack, not only the weight.",
        hi: "संख्या: केवल वज़न नहीं, प्रति पैक बातियों की संख्या की तुलना करें।",
      },
    ],
  },
  sandalwood: {
    title: {
      en: "Sandalwood Powder Wholesale — Chandan Powder",
      hi: "चंदन पाउडर थोक — लाल व सफेद चंदन",
    },
    description: {
      en: "Wholesale chandan powder for puja and tilak: red chandan, white chandan, kesar chandan and chandan tikka. Bulk packs supplied across India.",
      hi: "पूजा व तिलक के लिए थोक चंदन पाउडर: लाल चंदन, सफेद चंदन, केसर चंदन और चंदन टीका। पूरे भारत में थोक आपूर्ति।",
    },
    intro: {
      en: "Chandan is used for tilak, abhishek and other puja rituals. This range includes red, white and kesar chandan, ready-to-use chandan tikka and related powders.",
      hi: "चंदन का उपयोग तिलक, अभिषेक और अन्य पूजा विधियों में होता है। इस श्रेणी में लाल, सफेद व केसर चंदन, तैयार चंदन टीका और संबंधित पाउडर शामिल हैं।",
    },
    checklist: [
      {
        en: "Type: red and white chandan are different woods with different uses. Confirm which one you need.",
        hi: "प्रकार: लाल और सफेद चंदन अलग लकड़ियाँ हैं और उपयोग भी अलग हैं। अपनी ज़रूरत स्पष्ट करें।",
      },
      {
        en: "Composition: ask what the powder contains if purity matters to your buyers.",
        hi: "संरचना: यदि आपके ग्राहकों के लिए शुद्धता ज़रूरी है तो पाउडर की संरचना पूछें।",
      },
      {
        en: "Grind: fine powder makes a smoother tilak paste.",
        hi: "पिसाई: बारीक पाउडर से तिलक का लेप चिकना बनता है।",
      },
    ],
  },
  briquettes: {
    title: {
      en: "Biomass Briquettes Wholesale — White Coal Supplier",
      hi: "बायोमास ब्रिकेट्स थोक — सफेद कोयला सप्लायर",
    },
    description: {
      en: "Biomass briquettes (white coal) for boilers and industrial heating: 90 mm, sawdust and mustard-stalk briquettes, loose or bagged. Supplied from Jodhpur.",
      hi: "बॉयलर व औद्योगिक हीटिंग के लिए बायोमास ब्रिकेट्स (सफेद कोयला): 90 मिमी, बुरादा व सरसों डंठल ब्रिकेट्स, खुले या बैग में। जोधपुर से आपूर्ति।",
    },
    intro: {
      en: "Biomass briquettes, often called white coal, are made by compressing sawdust and farm residue into dense solid fuel. Factories burn them in boilers and furnaces in place of coal or loose firewood. We supply loose truckloads and 25 kg bags.",
      hi: "बायोमास ब्रिकेट्स, जिन्हें सफेद कोयला भी कहते हैं, बुरादे और कृषि अवशेष को दबाकर बनाया गया ठोस ईंधन है। कारखाने इन्हें कोयले या लकड़ी की जगह बॉयलर व भट्टियों में जलाते हैं। हम ट्रक लोड और 25 किग्रा बैग में आपूर्ति करते हैं।",
    },
    checklist: [
      {
        en: "Test values: ask for the calorific value, moisture and ash content of the current batch.",
        hi: "जाँच मान: मौजूदा बैच का कैलोरीफिक मान, नमी और राख प्रतिशत पूछें।",
      },
      {
        en: "Diameter: confirm that your boiler's feeding system accepts the size, for example 90 mm.",
        hi: "व्यास: देखें कि आपका बॉयलर फीडिंग सिस्टम यह आकार (जैसे 90 मिमी) लेता है।",
      },
      {
        en: "Freight: compare the delivered cost per tonne, because transport is a large share.",
        hi: "भाड़ा: प्रति टन डिलीवरी सहित लागत की तुलना करें, क्योंकि परिवहन का हिस्सा बड़ा होता है।",
      },
      {
        en: "Storage: keep briquettes covered. They break apart when wet.",
        hi: "भंडारण: ब्रिकेट्स ढककर रखें। गीले होने पर ये टूट जाते हैं।",
      },
    ],
  },
  "epoxy-resin": {
    title: {
      en: "Epoxy Resin & Hardener Wholesale",
      hi: "एपॉक्सी रेज़िन व हार्डनर थोक",
    },
    description: {
      en: "Wholesale epoxy resin and hardener, crystal-clear tabletop epoxy, adhesive epoxy and wood fillers for furniture makers, workshops and dealers.",
      hi: "फर्नीचर निर्माताओं, वर्कशॉप व डीलरों के लिए थोक एपॉक्सी रेज़िन व हार्डनर, क्रिस्टल क्लियर टेबलटॉप एपॉक्सी, चिपकाने वाला एपॉक्सी और वुड फिलर।",
    },
    intro: {
      en: "Our epoxy range serves woodworkers and furniture makers: clear resin for tabletops, adhesive epoxy for bonding, and fillers for repairing wood.",
      hi: "हमारी एपॉक्सी श्रेणी लकड़ी के कारीगरों व फर्नीचर निर्माताओं के लिए है: टेबलटॉप के लिए क्लियर रेज़िन, जोड़ने के लिए एपॉक्सी और लकड़ी की मरम्मत के लिए फिलर।",
    },
    checklist: [
      {
        en: "Ratio: follow the resin-to-hardener ratio on the pack exactly.",
        hi: "अनुपात: पैक पर दिए रेज़िन-हार्डनर अनुपात का ठीक से पालन करें।",
      },
      {
        en: "Use: tabletop resin and adhesive epoxy are not interchangeable.",
        hi: "उपयोग: टेबलटॉप रेज़िन और चिपकाने वाला एपॉक्सी एक-दूसरे की जगह उपयोग न करें।",
      },
      {
        en: "Safety: wear gloves and work in a ventilated area.",
        hi: "सुरक्षा: दस्ताने पहनें और हवादार जगह में काम करें।",
      },
    ],
  },
  "new-items": {
    title: {
      en: "New Arrivals — Wooden Puja Products Wholesale",
      hi: "नए उत्पाद — लकड़ी के पूजा उत्पाद थोक",
    },
    description: {
      en: "New wholesale products from Ammedi, including wooden khadau padukas, agarbatti boxes and foldable book stands.",
      hi: "अम्मेदी के नए थोक उत्पाद: लकड़ी की खड़ाऊ पादुका, अगरबत्ती बॉक्स और फोल्डेबल पुस्तक स्टैंड।",
    },
    intro: {
      en: "The latest additions to our range, including wooden khadau, agarbatti boxes and book stands for reading scriptures.",
      hi: "हमारी श्रेणी में नए उत्पाद, जिनमें लकड़ी की खड़ाऊ, अगरबत्ती बॉक्स और ग्रंथ पढ़ने के लिए पुस्तक स्टैंड शामिल हैं।",
    },
    checklist: [
      {
        en: "Wood: check the wood type and finish listed on each product page.",
        hi: "लकड़ी: हर उत्पाद पेज पर लकड़ी का प्रकार और फिनिश देखें।",
      },
      {
        en: "Size: confirm sizes for khadau before ordering in bulk.",
        hi: "आकार: थोक ऑर्डर से पहले खड़ाऊ के आकार की पुष्टि करें।",
      },
    ],
  },
};
