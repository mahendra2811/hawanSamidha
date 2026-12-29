import type { Category } from "./products.schema";
import type { Post } from "./posts/types";
import { festivalPosts } from "./posts/festivals-2027";
import { guidePosts } from "./posts/guides";

/**
 * Lightweight, data-driven blog (bilingual). Phase-0 keeps content here instead
 * of MDX so posts are SSG and type-safe; swapping to @next/mdx later is a drop-in
 * at the page level (the loader API below stays the same).
 */
const corePosts: Post[] = [
  {
    slug: "choosing-the-right-hawan-samagri",
    date: "2026-01-15",
    related: ["hawan-samagri", "havan-samidha"],
    title: {
      en: "How to choose the right hawan samagri for your puja",
      hi: "अपनी पूजा के लिए सही हवन सामग्री कैसे चुनें",
    },
    excerpt: {
      en: "A quick guide to ingredients, purity and packaging when buying hawan samagri in bulk.",
      hi: "थोक में हवन सामग्री खरीदते समय सामग्री, शुद्धता और पैकेजिंग की त्वरित मार्गदर्शिका।",
    },
    body: [
      {
        type: "p",
        text: {
          en: "Hawan samagri is a blend of aromatic herbs, resins and grains offered in the sacred fire. For daily puja and large yagnas alike, the quality of the blend matters — both for fragrance and for a clean, complete burn.",
          hi: "हवन सामग्री सुगंधित जड़ी-बूटियों, गोंद और अनाज का मिश्रण है जो पवित्र अग्नि में अर्पित किया जाता है। दैनिक पूजा और बड़े यज्ञ दोनों के लिए मिश्रण की गुणवत्ता महत्वपूर्ण है — सुगंध और स्वच्छ, पूर्ण दहन दोनों के लिए।",
        },
      },
      {
        type: "h2",
        text: { en: "Look at the ingredients", hi: "सामग्री देखें" },
      },
      {
        type: "p",
        text: {
          en: "Quality samagri lists its key ingredients — guggal, jau, til, herbs and natural fragrances. Avoid blends padded with sawdust or synthetic perfume.",
          hi: "अच्छी सामग्री अपने मुख्य अवयव बताती है — गुग्गल, जौ, तिल, जड़ी-बूटियाँ और प्राकृतिक सुगंध। बुरादे या कृत्रिम इत्र से भरे मिश्रण से बचें।",
        },
      },
      {
        type: "h2",
        text: { en: "Buy in the right tier", hi: "सही टियर में खरीदें" },
      },
      {
        type: "p",
        text: {
          en: "For resale or temple supply, bulk tiers (per kg, per quintal) are far more economical than retail packs. Share your monthly requirement and we'll suggest the best packaging.",
          hi: "पुनर्विक्रय या मंदिर आपूर्ति के लिए, थोक टियर (प्रति किग्रा, प्रति क्विंटल) खुदरा पैक से कहीं अधिक किफायती हैं। अपनी मासिक आवश्यकता बताएँ, हम सर्वोत्तम पैकेजिंग सुझाएँगे।",
        },
      },
    ],
  },
  {
    slug: "why-mango-wood-samidha",
    date: "2026-02-10",
    related: ["havan-samidha", "hawan-samagri"],
    title: {
      en: "Why mango-wood samidha is preferred for havan",
      hi: "हवन के लिए आम की लकड़ी की समिधा क्यों पसंद की जाती है",
    },
    excerpt: {
      en: "Mango wood (aam ki lakdi) burns clean and fragrant — here's why it's the traditional choice.",
      hi: "आम की लकड़ी स्वच्छ और सुगंधित जलती है — जानिए यह पारंपरिक पसंद क्यों है।",
    },
    body: [
      {
        type: "p",
        text: {
          en: "Samidha are the wooden sticks offered alongside samagri in a havan. Mango wood is the classic choice across India for good reason.",
          hi: "समिधा हवन में सामग्री के साथ अर्पित की जाने वाली लकड़ी की छड़ें हैं। आम की लकड़ी पूरे भारत में उचित कारणों से उत्कृष्ट पसंद है।",
        },
      },
      {
        type: "h2",
        text: { en: "Clean, fragrant burn", hi: "स्वच्छ, सुगंधित दहन" },
      },
      {
        type: "p",
        text: {
          en: "Well-seasoned mango wood lights easily, burns steadily and releases a mild, pleasant aroma without excessive smoke — ideal for indoor and temple havans.",
          hi: "अच्छी तरह सूखी आम की लकड़ी आसानी से जलती है, स्थिर रूप से जलती है और बिना अधिक धुएँ के हल्की, सुखद सुगंध देती है — इनडोर व मंदिर हवन के लिए आदर्श।",
        },
      },
      {
        type: "h2",
        text: { en: "Sourcing and packaging", hi: "सोर्सिंग और पैकेजिंग" },
      },
      {
        type: "p",
        text: {
          en: "We supply seasoned mango-wood samidha in tied bundles and bulk bags, sized for both daily temple use and large-scale events.",
          hi: "हम बँधे बंडलों और थोक बैगों में सूखी आम की लकड़ी की समिधा की आपूर्ति करते हैं, जो दैनिक मंदिर उपयोग और बड़े आयोजनों दोनों के लिए उपयुक्त है।",
        },
      },
    ],
  },
  {
    slug: "havan-samagri-list",
    date: "2026-12-30",
    related: ["hawan-samagri", "havan-samidha", "camphor-tablet", "pooja-items"],
    title: {
      en: "Havan samagri list: everything you need for a havan at home",
      hi: "हवन सामग्री सूची: घर पर हवन के लिए क्या-क्या चाहिए",
    },
    excerpt: {
      en: "A simple checklist of the items used in a home havan, and what each one is for.",
      hi: "घर के हवन में उपयोग होने वाली वस्तुओं की सरल सूची और हर वस्तु का उपयोग।",
    },
    body: [
      {
        type: "p",
        text: {
          en: "For a basic home havan you need a havan kund, samidha (wood), hawan samagri, ghee, camphor and a few puja items. The full list below covers most havans. Your pandit may add items for a specific puja.",
          hi: "घर के साधारण हवन के लिए हवन कुंड, समिधा (लकड़ी), हवन सामग्री, घी, कपूर और कुछ पूजा सामग्री चाहिए। नीचे की सूची अधिकांश हवनों के लिए पर्याप्त है। विशेष पूजा के लिए पंडित जी कुछ वस्तुएँ जोड़ सकते हैं।",
        },
      },
      { type: "h2", text: { en: "For the fire", hi: "अग्नि के लिए" } },
      {
        type: "ul",
        items: [
          {
            en: "Havan kund: a copper, iron or brick fire pit.",
            hi: "हवन कुंड: ताँबे, लोहे या ईंट का कुंड।",
          },
          {
            en: "Samidha: dry sticks, usually mango wood.",
            hi: "समिधा: सूखी लकड़ियाँ, प्रायः आम की।",
          },
          { en: "Camphor (kapoor): to light the fire.", hi: "कपूर: अग्नि प्रज्वलित करने के लिए।" },
          {
            en: "Ghee: offered with a long wooden spoon (sruva).",
            hi: "घी: लंबे लकड़ी के चम्मच (स्रुवा) से अर्पित।",
          },
        ],
      },
      { type: "h2", text: { en: "For the offering (ahuti)", hi: "आहुति के लिए" } },
      {
        type: "ul",
        items: [
          {
            en: "Hawan samagri: the herbal mix offered with each mantra.",
            hi: "हवन सामग्री: हर मंत्र के साथ अर्पित जड़ी-बूटी मिश्रण।",
          },
          {
            en: "Jau, til and rice, often mixed into the samagri.",
            hi: "जौ, तिल और चावल, जो अक्सर सामग्री में मिलाए जाते हैं।",
          },
          {
            en: "A dry coconut (gola) for the final offering, purnahuti.",
            hi: "पूर्णाहुति के लिए सूखा नारियल (गोला)।",
          },
        ],
      },
      { type: "h2", text: { en: "For the puja", hi: "पूजा के लिए" } },
      {
        type: "ul",
        items: [
          {
            en: "Roli or kumkum, and akshat (unbroken rice).",
            hi: "रोली या कुमकुम, और अक्षत (साबुत चावल)।",
          },
          { en: "Moli (kalawa) to tie on the wrist.", hi: "कलाई पर बाँधने के लिए मोली (कलावा)।" },
          { en: "Gangajal, flowers, fruit and sweets.", hi: "गंगाजल, फूल, फल और मिठाई।" },
          {
            en: "Diya, cotton wicks, and agarbatti or dhoop.",
            hi: "दीया, रुई की बाती, और अगरबत्ती या धूप।",
          },
        ],
      },
      { type: "h2", text: { en: "Fire safety", hi: "अग्नि सुरक्षा" } },
      {
        type: "p",
        text: {
          en: "Keep a window open, place the kund on a heat-proof surface, and keep water or sand nearby. Do not leave the fire unattended, and let the ash cool completely before moving it.",
          hi: "खिड़की खुली रखें, कुंड को ताप-सह सतह पर रखें और पास में पानी या रेत रखें। अग्नि को अकेला न छोड़ें और राख पूरी तरह ठंडी होने पर ही हटाएँ।",
        },
      },
    ],
  },
  {
    slug: "navgrah-samidha-nine-woods",
    date: "2026-12-30",
    related: ["havan-samidha", "hawan-samagri"],
    title: {
      en: "Navgrah samidha: the nine woods and their grahas",
      hi: "नवग्रह समिधा: नौ लकड़ियाँ और उनके ग्रह",
    },
    excerpt: {
      en: "Which samidha is offered for each of the nine grahas, with Hindi and common names.",
      hi: "नौ ग्रहों में से हर ग्रह के लिए कौन सी समिधा अर्पित की जाती है, नामों सहित।",
    },
    body: [
      {
        type: "p",
        text: {
          en: "In a navgrah havan, each of the nine grahas has its own samidha. Seven are woody plants or herbs, and two, durva and kusha, are grasses. The list below follows the commonly used tradition; regional practice can differ, so follow your pandit's guidance.",
          hi: "नवग्रह हवन में हर ग्रह की अपनी समिधा होती है। इनमें सात लकड़ी या पौधे हैं और दो, दूर्वा व कुशा, घास हैं। नीचे की सूची प्रचलित परंपरा के अनुसार है; क्षेत्रीय परंपरा अलग हो सकती है, इसलिए पंडित जी का मार्गदर्शन लें।",
        },
      },
      { type: "h2", text: { en: "Samidha for each graha", hi: "हर ग्रह की समिधा" } },
      {
        type: "ul",
        items: [
          { en: "Surya (Sun): Arka, also called aak or madar", hi: "सूर्य: अर्क (आक, मदार)" },
          { en: "Chandra (Moon): Palash, also called dhak", hi: "चंद्र: पलाश (ढाक)" },
          { en: "Mangal (Mars): Khadir, also called khair", hi: "मंगल: खदिर (खैर)" },
          { en: "Budh (Mercury): Apamarga, also called chirchita", hi: "बुध: अपामार्ग (चिरचिटा)" },
          { en: "Guru (Jupiter): Peepal", hi: "गुरु: पीपल" },
          { en: "Shukra (Venus): Udumbara, also called gular", hi: "शुक्र: उदुंबर (गूलर)" },
          { en: "Shani (Saturn): Shami, also called khejri", hi: "शनि: शमी (खेजड़ी)" },
          { en: "Rahu: Durva grass", hi: "राहु: दूर्वा घास" },
          { en: "Ketu: Kusha grass", hi: "केतु: कुशा घास" },
        ],
      },
      { type: "h2", text: { en: "Buying navgrah samidha", hi: "नवग्रह समिधा खरीदना" } },
      {
        type: "p",
        text: {
          en: "Ready-made packs save you from sourcing nine plants separately. Check that all nine are included and that the sticks are dry. For the main fire, mango wood is normally used alongside the navgrah set.",
          hi: "तैयार पैक से नौ वनस्पतियाँ अलग-अलग ढूँढनी नहीं पड़तीं। देखें कि सभी नौ शामिल हैं और लकड़ियाँ सूखी हैं। मुख्य अग्नि के लिए नवग्रह सेट के साथ प्रायः आम की लकड़ी उपयोग होती है।",
        },
      },
    ],
  },
  {
    slug: "biomass-briquettes-buying-guide",
    date: "2026-12-30",
    related: ["briquettes"],
    title: {
      en: "Biomass briquettes (white coal): a buyer's guide for boilers",
      hi: "बायोमास ब्रिकेट्स (सफेद कोयला): बॉयलर के लिए खरीद मार्गदर्शिका",
    },
    excerpt: {
      en: "What white coal is, how to compare quotes, and what to ask a supplier before ordering a truckload.",
      hi: "सफेद कोयला क्या है, कोटेशन की तुलना कैसे करें और ट्रक लोड मँगाने से पहले क्या पूछें।",
    },
    body: [
      {
        type: "p",
        text: {
          en: "Biomass briquettes, sold in India as white coal, are compressed blocks of sawdust, crop stalks and other plant waste. They are burned in boilers and furnaces as a replacement for coal or firewood. Compare suppliers on delivered cost per unit of heat, not on price per tonne alone.",
          hi: "बायोमास ब्रिकेट्स, जिन्हें भारत में सफेद कोयला कहते हैं, बुरादे, फसल के डंठल और अन्य वनस्पति अवशेष के दबाए हुए ब्लॉक हैं। इन्हें बॉयलर व भट्टियों में कोयले या लकड़ी की जगह जलाया जाता है। केवल प्रति टन मूल्य नहीं, डिलीवरी सहित प्रति इकाई ऊष्मा लागत की तुलना करें।",
        },
      },
      { type: "h2", text: { en: "Four numbers to ask for", hi: "चार आँकड़े जो पूछने चाहिए" } },
      {
        type: "ul",
        items: [
          {
            en: "Calorific value (kcal/kg): how much heat each kilogram gives.",
            hi: "कैलोरीफिक मान (kcal/kg): हर किलो से कितनी ऊष्मा मिलती है।",
          },
          {
            en: "Moisture: water wastes heat, so lower is better.",
            hi: "नमी: पानी ऊष्मा व्यर्थ करता है, इसलिए कम बेहतर है।",
          },
          {
            en: "Ash content: more ash means more cleaning and disposal.",
            hi: "राख: अधिक राख यानी अधिक सफाई और निपटान।",
          },
          {
            en: "Diameter: 90 mm is common; confirm that it suits your feeding system.",
            hi: "व्यास: 90 मिमी आम है; देखें कि यह आपके फीडिंग सिस्टम के अनुकूल है।",
          },
        ],
      },
      { type: "h2", text: { en: "How to compare two quotes", hi: "दो कोटेशन की तुलना कैसे करें" } },
      {
        type: "p",
        text: {
          en: "Add freight to the price per tonne, then divide by the calorific value. A cheaper briquette with low heat value can cost more to run. Raw material matters too: sawdust briquettes generally leave less ash than those made from crop residue.",
          hi: "प्रति टन मूल्य में भाड़ा जोड़ें, फिर कैलोरीफिक मान से भाग दें। कम ऊष्मा वाला सस्ता ब्रिकेट चलाने में महँगा पड़ सकता है। कच्चा माल भी मायने रखता है: बुरादे के ब्रिकेट्स में प्रायः फसल अवशेष वाले से कम राख होती है।",
        },
      },
      { type: "h2", text: { en: "Storage", hi: "भंडारण" } },
      {
        type: "p",
        text: {
          en: "Keep briquettes under a roof and off the ground. They absorb water and crumble when wet. Before switching fuel, run a trial load and check your boiler maker's guidance.",
          hi: "ब्रिकेट्स को छत के नीचे और ज़मीन से ऊपर रखें। ये पानी सोखते हैं और गीले होने पर टूट जाते हैं। ईंधन बदलने से पहले ट्रायल लोड चलाएँ और बॉयलर निर्माता के निर्देश देखें।",
        },
      },
    ],
  },
  {
    slug: "puja-shop-wholesale-stock-list",
    date: "2026-12-30",
    related: ["pooja-items", "incense-sticks", "pooja-moli", "cotton-wicks"],
    title: {
      en: "Starting a puja shop: what to stock first",
      hi: "पूजा सामग्री की दुकान: पहले क्या स्टॉक रखें",
    },
    excerpt: {
      en: "A starter stock list for a new puja store, with tips on pack sizes and festival ordering.",
      hi: "नई पूजा दुकान के लिए शुरुआती स्टॉक सूची, पैक आकार और त्योहार के ऑर्डर के सुझाव।",
    },
    body: [
      {
        type: "p",
        text: {
          en: "Start with items people use up and buy again: agarbatti, camphor, cotton wicks, roli and moli. Add slower items such as thalis and havan supplies once you know your regular customers.",
          hi: "उन वस्तुओं से शुरू करें जो खत्म होकर बार-बार खरीदी जाती हैं: अगरबत्ती, कपूर, रुई की बाती, रोली और मोली। नियमित ग्राहकों को जानने के बाद थाली और हवन सामग्री जैसी वस्तुएँ जोड़ें।",
        },
      },
      { type: "h2", text: { en: "Daily sellers", hi: "रोज़ बिकने वाली वस्तुएँ" } },
      {
        type: "ul",
        items: [
          {
            en: "Agarbatti and dhoop in two or three fragrances",
            hi: "दो-तीन सुगंधों में अगरबत्ती और धूप",
          },
          { en: "Camphor tablets in small packs", hi: "छोटे पैक में कपूर टैबलेट" },
          { en: "Cotton wicks", hi: "रुई की बाती" },
          { en: "Roli, kumkum and chandan", hi: "रोली, कुमकुम और चंदन" },
          { en: "Moli (kalawa) in small reels", hi: "छोटी रील में मोली (कलावा)" },
        ],
      },
      { type: "h2", text: { en: "Occasion items", hi: "विशेष अवसर की वस्तुएँ" } },
      {
        type: "ul",
        items: [
          { en: "Hawan samagri and mango-wood samidha", hi: "हवन सामग्री और आम की लकड़ी की समिधा" },
          { en: "Gangajal, janeu and puja cloth", hi: "गंगाजल, जनेऊ और पूजा कपड़ा" },
          {
            en: "Sapt mrittika and navgrah samidha for griha pravesh and shanti puja",
            hi: "गृह प्रवेश व शांति पूजा के लिए सप्त मृत्तिका और नवग्रह समिधा",
          },
        ],
      },
      { type: "h2", text: { en: "Ordering tips", hi: "ऑर्डर के सुझाव" } },
      {
        type: "p",
        text: {
          en: "Order small quantities of many items first, then reorder what sells. Place festival orders several weeks early, as demand for Navratri and Diwali builds quickly. Combining products in one order can also lower the freight cost per item.",
          hi: "पहले कई वस्तुएँ कम मात्रा में लें, फिर जो बिके उसे दोबारा मँगाएँ। त्योहार के ऑर्डर कई सप्ताह पहले दें, क्योंकि नवरात्रि व दीपावली की माँग तेज़ी से बढ़ती है। एक ही ऑर्डर में कई उत्पाद जोड़ने से प्रति वस्तु भाड़ा भी कम हो सकता है।",
        },
      },
    ],
  },
];

export const posts: Post[] = [...festivalPosts, ...guidePosts, ...corePosts];

// Two posts on one slug would silently hide one of them.
const slugs = new Set(posts.map((p) => p.slug));
if (slugs.size !== posts.length) throw new Error("Duplicate slug in data/posts");

/** Event posts still ahead, soonest first. Evaluated at build time: redeploy to refresh. */
export function getUpcomingPosts(): Post[] {
  const today = new Date().toISOString().slice(0, 10);
  return posts
    .filter((p) => p.eventDate && p.eventDate >= today)
    .sort((a, b) => a.eventDate!.localeCompare(b.eventDate!));
}

/** Posts about this category, those that list it first (their main topic) first. */
export function getPostsForCategory(category: Category, limit = 5): Post[] {
  return posts
    .filter((p) => p.related.includes(category))
    .sort((a, b) => a.related.indexOf(category) - b.related.indexOf(category))
    .slice(0, limit);
}

/** Similar posts: same main topic first, then most shared categories. */
export function getRelatedPosts(post: Post, limit = 4): Post[] {
  const score = (p: Post) =>
    p.related.filter((c) => post.related.includes(c)).length +
    (p.related[0] === post.related[0] ? 2 : 0);
  // Start from the next post in the list, so ties spread links across all posts.
  const at = posts.indexOf(post);
  return [...posts.slice(at + 1), ...posts.slice(0, at)]
    .filter((p) => score(p) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getAllPostSlugs(): string[] {
  return posts.map((p) => p.slug);
}
