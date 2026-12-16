export type StoryLanguageCode =
  | "en" | "hi" | "te" | "kn" | "ta" | "ml" | "mr" | "bn"
  | "gu" | "pa" | "or" | "as" | "ur" | "sa";

export type LanguageOption = {
  code: StoryLanguageCode;
  label: string;
  nativeLabel: string;
};

export const languageOptions: LanguageOption[] = [
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी" },
  { code: "te", label: "Telugu", nativeLabel: "తెలుగు" },
  { code: "kn", label: "Kannada", nativeLabel: "ಕನ್ನಡ" },
  { code: "ta", label: "Tamil", nativeLabel: "தமிழ்" },
  { code: "ml", label: "Malayalam", nativeLabel: "മലയാളം" },
  { code: "mr", label: "Marathi", nativeLabel: "मराठी" },
  { code: "bn", label: "Bengali", nativeLabel: "বাংলা" },
  { code: "gu", label: "Gujarati", nativeLabel: "ગુજરાતી" },
  { code: "pa", label: "Punjabi", nativeLabel: "ਪੰਜਾਬੀ" },
  { code: "or", label: "Odia", nativeLabel: "ଓଡ଼ିଆ" },
  { code: "as", label: "Assamese", nativeLabel: "অসমীয়া" },
  { code: "ur", label: "Urdu", nativeLabel: "اردو" },
  { code: "sa", label: "Sanskrit", nativeLabel: "संस्कृतम्" },
];

export type StorySource = {
  id: string;
  title: string;
  organization: string;
  url: string;
  sourceType: "government" | "official_portal" | "official_record" | "heritage_body";
  accessedOn: string;
};

export type StoryClaim = {
  id: string;
  statement: string;
  evidenceType: "official_description" | "religious_tradition" | "documented_public_record";
  sourceIds: string[];
};

export type StoryChapter = {
  id: string;
  title: string;
  titleByLanguage?: Partial<Record<StoryLanguageCode, string>>;
  summary: string;
  summaryByLanguage?: Partial<Record<StoryLanguageCode, string>>;
  minutes: number;
  body: Partial<Record<StoryLanguageCode, string>>;
  claimIds: string[];
  sourceIds: string[];
  reviewStatus: "needs_subject_review" | "approved";
};

export type TempleStory = {
  templeId: string;
  title: string;
  introduction: string;
  publicationStatus: "research_preview" | "published";
  editorialNote: string;
  chapters: StoryChapter[];
  claims: StoryClaim[];
  sources: StorySource[];
};

export const kashiStory: TempleStory = {
  templeId: "kashi",
  title: "The stories of Shri Kashi Vishwanath",
  introduction: "A source-linked research preview about the shrine, its name and its place beside the Ganga.",
  publicationStatus: "research_preview",
  editorialNote: "This preview uses official public sources but has not yet completed independent subject-matter, cultural and language review. It is not approved for final publication.",
  sources: [
    {
      id: "varanasi_district_temple",
      title: "Shree Kashi Vishvanath Temple",
      organization: "District Varanasi, Government of Uttar Pradesh",
      url: "https://varanasi.nic.in/tourist-place/shri-kashi-vishwanath-temple/",
      sourceType: "government",
      accessedOn: "2026-12-15",
    },
    {
      id: "kashi_official_portal",
      title: "Shri Kashi Vishwanath",
      organization: "Kashi Official Web Portal",
      url: "https://www.darshan.kashi.gov.in/listing-details/shri-kashi-vishwanath",
      sourceType: "official_portal",
      accessedOn: "2026-12-15",
    },
    {
      id: "sansad_corridor_2022",
      title: "Development of Kashi Vishwanath Corridor — Rajya Sabha answer",
      organization: "Government of India, Ministry of Culture",
      url: "https://sansad.in/getFile/annex/256/AU172.pdf?source=pqars#page=1",
      sourceType: "official_record",
      accessedOn: "2026-12-15",
    },
    {
      id: "varanasi_temple_guide",
      title: "Temples of Importance",
      organization: "District Varanasi, Government of Uttar Pradesh",
      url: "https://varanasi.nic.in/temples-of-importance/",
      sourceType: "government",
      accessedOn: "2026-12-15",
    },
  ],
  claims: [
    {
      id: "kashi_dedicated_to_shiva",
      statement: "The temple is dedicated to Lord Shiva.",
      evidenceType: "official_description",
      sourceIds: ["varanasi_district_temple", "kashi_official_portal"],
    },
    {
      id: "vishwanatha_name",
      statement: "The main deity is known as Vishvanatha or Vishveshvara, commonly rendered as Ruler of the Universe.",
      evidenceType: "official_description",
      sourceIds: ["varanasi_district_temple"],
    },
    {
      id: "twelve_jyotirlingas",
      statement: "The temple is counted among the twelve Jyotirlingas.",
      evidenceType: "religious_tradition",
      sourceIds: ["varanasi_district_temple", "kashi_official_portal"],
    },
    {
      id: "jyotirlinga_pillar_of_light",
      statement: "The district's temple guide describes the Jyotirlinga tradition through the image of a pillar of light associated with Shiva.",
      evidenceType: "religious_tradition",
      sourceIds: ["varanasi_temple_guide"],
    },
    {
      id: "western_bank_ganga",
      statement: "The temple is located on the western bank of the Ganga.",
      evidenceType: "official_description",
      sourceIds: ["varanasi_district_temple"],
    },
    {
      id: "corridor_public_dedication",
      statement: "The first phase of the Kashi Vishwanath Corridor, including a dedicated corridor towards the Ganga, was dedicated to the public on 13 December 2021.",
      evidenceType: "documented_public_record",
      sourceIds: ["sansad_corridor_2022"],
    },
  ],
  chapters: [
    {
      id: "name-and-deity",
      title: "A name that points to Shiva",
      titleByLanguage: { hi: "शिव की ओर संकेत करता एक नाम" },
      summary: "Understand the name Vishwanatha and the shrine's devotional identity.",
      summaryByLanguage: { hi: "विश्वनाथ नाम और मंदिर की भक्ति-परंपरा को समझें।" },
      minutes: 3,
      body: {
        en: "The temple in Varanasi is dedicated to Lord Shiva. The district administration describes its main deity as Vishvanatha or Vishveshvara — a name commonly rendered as “Ruler of the Universe”. The shrine is also counted among the twelve Jyotirlingas. For devotees, this places the temple within a sacred tradition centred on Shiva. The name is more than a label: it tells you how the deity is understood in worship and in the story of Kashi.",
        hi: "वाराणसी का यह मंदिर भगवान शिव को समर्पित है। जिला प्रशासन इसके मुख्य देवता को “विश्वनाथ” या “विश्वेश्वर” कहता है — जिसका अर्थ सामान्यतः “समस्त विश्व के स्वामी” के रूप में बताया जाता है। इस मंदिर को बारह ज्योतिर्लिंगों में भी गिना जाता है। भक्तों के लिए यह मंदिर शिव-केंद्रित पवित्र परंपरा का हिस्सा है। यह नाम केवल पहचान नहीं; यह बताता है कि काशी की उपासना और कथा में देवता को किस रूप में समझा जाता है।",
      },
      claimIds: ["kashi_dedicated_to_shiva", "vishwanatha_name", "twelve_jyotirlingas"],
      sourceIds: ["varanasi_district_temple", "kashi_official_portal"],
      reviewStatus: "needs_subject_review",
    },
    {
      id: "shrine-and-river",
      title: "The shrine beside the Ganga",
      titleByLanguage: { hi: "गंगा के किनारे स्थित मंदिर" },
      summary: "Explore the temple's setting and the modern connection to the riverfront.",
      summaryByLanguage: { hi: "मंदिर के स्थान और नदी-तट से उसके आधुनिक संबंध को समझें।" },
      minutes: 3,
      body: {
        en: "The district administration places the temple on the western bank of the Ganga. The shrine and the riverfront are connected in the visitor landscape: the Kashi Vishwanath Corridor was developed to connect the temple complex with the ghats and riverbank. A Government of India parliamentary answer records that the first phase, including the dedicated corridor towards the Ganga, was opened to the public on 13 December 2021. This is a modern public-development story, distinct from the temple's sacred traditions.",
        hi: "जिला प्रशासन के अनुसार यह मंदिर गंगा के पश्चिमी तट पर स्थित है। मंदिर और नदी-तट का संबंध आगंतुकों के अनुभव में भी दिखाई देता है: काशी विश्वनाथ कॉरिडोर मंदिर परिसर को घाटों और नदी-तट से जोड़ने के लिए विकसित किया गया। भारत सरकार के एक संसदीय उत्तर में दर्ज है कि गंगा की ओर बने समर्पित कॉरिडोर सहित परियोजना का पहला चरण 13 दिसंबर 2021 को जनता को समर्पित किया गया। यह आधुनिक सार्वजनिक विकास की कथा है, मंदिर की धार्मिक परंपराओं से अलग।",
      },
      claimIds: ["western_bank_ganga", "corridor_public_dedication"],
      sourceIds: ["varanasi_district_temple", "sansad_corridor_2022"],
      reviewStatus: "needs_subject_review",
    },
    {
      id: "jyotirlinga-tradition",
      title: "Understanding the Jyotirlinga tradition",
      titleByLanguage: { hi: "ज्योतिर्लिंग परंपरा को समझना" },
      summary: "Learn what the term signals in Hindu devotional tradition.",
      summaryByLanguage: { hi: "जानें कि हिंदू भक्ति-परंपरा में इस शब्द का क्या अर्थ है।" },
      minutes: 3,
      body: {
        en: "The Varanasi district's official temple description counts Kashi Vishwanath among the twelve Jyotirlingas. Its temple guide describes the Jyotirlinga tradition through the image of a pillar of light associated with Shiva. This is a description of Hindu religious tradition, not a claim that can be dated or tested as an archaeological event. When a visitor hears “Jyotirlinga”, the term signals a particular form of devotion and sacred meaning.",
        hi: "वाराणसी जिला प्रशासन के मंदिर-विवरण में काशी विश्वनाथ को बारह ज्योतिर्लिंगों में गिना गया है। जिला प्रशासन की मंदिर-मार्गदर्शिका ज्योतिर्लिंग परंपरा को शिव से जुड़े प्रकाश-स्तंभ के रूप में समझाती है। यह हिंदू धार्मिक परंपरा का वर्णन है, किसी दिनांकित या पुरातात्विक घटना का दावा नहीं। जब कोई आगंतुक “ज्योतिर्लिंग” शब्द सुनता है, तो यह शिव-भक्ति के एक विशिष्ट रूप और उसके पवित्र अर्थ की ओर संकेत करता है।",
      },
      claimIds: ["twelve_jyotirlingas", "jyotirlinga_pillar_of_light"],
      sourceIds: ["varanasi_district_temple", "varanasi_temple_guide"],
      reviewStatus: "needs_subject_review",
    },
  ],
};

export const storiesByTemple: Record<string, TempleStory> = {
  kashi: kashiStory,
};
