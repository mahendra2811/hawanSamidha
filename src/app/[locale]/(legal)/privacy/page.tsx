import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { Localized } from "@data/products.schema";
import { site } from "@/config/site";
import { pick } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";

const { analytics, ads } = site;

/** Google sections appear only when that service is switched on. */
const policy: { title: Localized; body: Localized }[] = [
  {
    title: { en: "Enquiry details", hi: "पूछताछ का विवरण" },
    body: {
      en: "When you send an enquiry we receive your name, mobile number, products and, if you add them, your email and message. We use these only to reply to you and handle your order. We do not sell them. Enquiry forms are delivered to our inbox by a form service, Web3Forms.",
      hi: "पूछताछ भेजने पर हमें आपका नाम, मोबाइल नंबर, उत्पाद और (यदि आप दें) ईमेल व संदेश मिलता है। इनका उपयोग केवल आपको उत्तर देने और ऑर्डर संभालने के लिए होता है। हम इन्हें बेचते नहीं हैं। पूछताछ फ़ॉर्म Web3Forms सेवा के माध्यम से हमारे इनबॉक्स तक पहुँचता है।",
    },
  },
  {
    title: { en: "Stored on your device", hi: "आपके डिवाइस पर संग्रहीत" },
    body: {
      en: "Your cart, theme choice and saved contact details stay in your browser. Clear your browser data to remove them.",
      hi: "आपका कार्ट, थीम और सहेजा गया संपर्क विवरण आपके ब्राउज़र में रहता है। हटाने के लिए ब्राउज़र डेटा साफ़ करें।",
    },
  },
  ...(analytics.gaId
    ? [
        {
          title: { en: "Analytics", hi: "एनालिटिक्स" },
          body: {
            en: "We use Google Analytics to see which pages and products people view, how long they stay and which buttons they use. It uses cookies and collects device and approximate location data. We do not send it your name, phone number or email. You can opt out at tools.google.com/dlpage/gaoptout.",
            hi: "हम Google Analytics से देखते हैं कि कौन से पेज व उत्पाद देखे जाते हैं, लोग कितनी देर रुकते हैं और कौन से बटन दबाते हैं। यह कुकीज़ का उपयोग करता है और डिवाइस व अनुमानित स्थान की जानकारी लेता है। हम इसे आपका नाम, फ़ोन या ईमेल नहीं भेजते। इससे बाहर रहने के लिए tools.google.com/dlpage/gaoptout देखें।",
          },
        },
      ]
    : []),
  ...(analytics.googleAdsId
    ? [
        {
          title: { en: "Ad measurement", hi: "विज्ञापन मापन" },
          body: {
            en: "We use Google Ads cookies to learn whether a visitor who clicked one of our ads later sent an enquiry.",
            hi: "हम Google Ads कुकीज़ से जानते हैं कि हमारे विज्ञापन पर क्लिक करने वाले विज़िटर ने बाद में पूछताछ भेजी या नहीं।",
          },
        },
      ]
    : []),
  ...(ads.client
    ? [
        {
          title: { en: "Advertising", hi: "विज्ञापन" },
          body: {
            en: "Some pages show ads from Google AdSense. Google and other third-party vendors use cookies to serve ads based on your visits to this and other websites. You can turn off personalised ads at adssettings.google.com, or opt out of other vendors at aboutads.info.",
            hi: "कुछ पेजों पर Google AdSense के विज्ञापन दिखते हैं। Google और अन्य तृतीय-पक्ष विक्रेता इस व अन्य वेबसाइटों पर आपकी विज़िट के आधार पर विज्ञापन दिखाने के लिए कुकीज़ का उपयोग करते हैं। वैयक्तिकृत विज्ञापन adssettings.google.com पर बंद करें, या अन्य विक्रेताओं के लिए aboutads.info देखें।",
          },
        },
      ]
    : []),
  {
    title: { en: "Contact", hi: "संपर्क" },
    body: {
      en: `To see, correct or delete the details you sent us, call or WhatsApp ${site.phone}.`,
      hi: `भेजी गई जानकारी देखने, सुधारने या हटाने के लिए ${site.phone} पर कॉल या व्हाट्सऐप करें।`,
    },
  },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("Legal");
  return buildMetadata({ locale, path: "/privacy", title: `${t("privacyTitle")} · Ammedi`, description: t("privacyDescription") });
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Legal");

  return (
    <Section>
      <Container className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold text-text">{t("privacyTitle")}</h1>
        <div className="mt-6 space-y-6 leading-relaxed text-text-secondary">
          {policy.map((item) => (
            <section key={item.title.en}>
              <h2 className="font-display text-xl font-semibold text-text">
                {pick(item.title, locale)}
              </h2>
              <p className="mt-2">{pick(item.body, locale)}</p>
            </section>
          ))}
        </div>
      </Container>
    </Section>
  );
}
