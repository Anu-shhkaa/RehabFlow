// Real search index built from RehabFlow's actual services.
// Each entry includes synonyms/related terms so fuzzy search has
// something meaningful to match against beyond the exact title.
const searchIndex = [
  {
    term: "Therapeutic Ultrasound",
    category: "treatment",
    keywords: ["ultrasound", "sound waves", "deep tissue", "tendonitis", "joint stiffness"]
  },
  {
    term: "Cupping Therapy",
    category: "treatment",
    keywords: ["cupping", "suction", "circulation", "muscle tension", "pain relief"]
  },
  {
    term: "Myofascial Release",
    category: "technique",
    keywords: ["myofascial", "connective tissue", "chronic pain", "mobility", "fascia"]
  },
  {
    term: "Hand Therapy",
    category: "treatment",
    keywords: ["hand", "wrist", "arthritis", "splinting", "dexterity", "post-surgical"]
  },
  {
    term: "Interferential Therapy (IFT)",
    category: "modality",
    keywords: ["ift", "electrical stimulation", "edema", "muscle stimulation", "electrotherapy"]
  },
  {
    term: "Trigger Point Release",
    category: "technique",
    keywords: ["trigger point", "muscle knots", "tension headache", "back pain", "strain"]
  },
  {
    term: "Physical Therapy",
    category: "treatment",
    keywords: ["physiotherapy", "rehab", "rehabilitation", "exercise", "recovery"]
  },
  {
    term: "Pain Management",
    category: "treatment",
    keywords: ["pain relief", "chronic pain", "discomfort"]
  },
  {
    term: "Posture Correction",
    category: "exercise",
    keywords: ["posture", "alignment", "ergonomics"]
  },
  {
    term: "Hydrotherapy",
    category: "treatment",
    keywords: ["water therapy", "pool therapy", "aquatic"]
  },
  {
    term: "Stretching Exercises",
    category: "exercise",
    keywords: ["stretching", "flexibility", "warm up"]
  },
  {
    term: "Joint Mobilization",
    category: "technique",
    keywords: ["joint", "mobility", "range of motion"]
  }
];

export default searchIndex;
