export type RelatedSacredPlace = {
  id: string;
  name: string;
  place: string;
  context: string;
  storyStatus: "research";
};

export type Temple = {
  id: string;
  name: string;
  place: string;
  tagline: string;
  image: string | null;
  category: string;
  duration: string;
  region: string;
  featured: boolean;
  contentStatus: "research_preview" | "research";
  relatedPlaces?: RelatedSacredPlace[];
};

export const temples: Temple[] = [
  {
    id: "kashi",
    name: "Shri Kashi Vishwanath Temple",
    place: "Varanasi, Uttar Pradesh",
    tagline: "A shrine of Shiva beside the Ganga",
    image: null,
    category: "Jyotirlinga tradition",
    duration: "3 short chapters",
    region: "North India",
    featured: true,
    contentStatus: "research_preview",
  },
  {
    id: "mantralaya",
    name: "Mantralayam",
    place: "Kurnool district, Andhra Pradesh",
    tagline: "A sacred centre associated with Sri Raghavendra Swamy",
    image: null,
    category: "Pilgrimage",
    duration: "Story in research",
    region: "South India",
    featured: true,
    contentStatus: "research",
  },
  {
    id: "hampi",
    name: "Virupaksha Temple",
    place: "Hampi, Karnataka",
    tagline: "A living temple within the Hampi sacred landscape",
    image: null,
    category: "Temple",
    duration: "Story in research",
    region: "South India",
    featured: true,
    contentStatus: "research",
    relatedPlaces: [
      {
        id: "navabrindavana",
        name: "Navabrindavana",
        place: "Anegundi, Karnataka",
        context: "A related sacred site in the Hampi–Anegundi pilgrimage landscape. Its story is being researched and reviewed.",
        storyStatus: "research",
      },
      {
        id: "yantradharaka-hanuman",
        name: "Yantrodharaka Hanuman Temple",
        place: "Hampi, Karnataka",
        context: "A Hanuman shrine with a tradition-rich story awaiting source and subject review.",
        storyStatus: "research",
      },
      {
        id: "anjanadri",
        name: "Anjanadri Temple",
        place: "Anjanadri Hill, Anegundi, Karnataka",
        context: "A pilgrimage place associated in local religious tradition with Hanuman's birth; the account is not presented as a historical fact.",
        storyStatus: "research",
      },
    ],
  },
  {
    id: "yantradharaka-hanuman",
    name: "Yantrodharaka Hanuman Temple",
    place: "Hampi, Karnataka",
    tagline: "Understand the shrine's place in the Hampi sacred landscape",
    image: null,
    category: "Hanuman shrine",
    duration: "Story in research",
    region: "South India",
    featured: false,
    contentStatus: "research",
  },
  {
    id: "anjanadri",
    name: "Anjanadri Temple",
    place: "Anjanadri Hill, Anegundi, Karnataka",
    tagline: "A pilgrimage story associated with Hanuman in local tradition",
    image: null,
    category: "Hanuman shrine",
    duration: "Story in research",
    region: "South India",
    featured: false,
    contentStatus: "research",
  },
];
