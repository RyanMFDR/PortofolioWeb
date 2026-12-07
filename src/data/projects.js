import mbg from "../assets/mbg.jpg";
import binky from "../assets/binky.jpg";
import wicara from "../assets/wicara.jpg";
import rimera from "../assets/rimera.png";
import hr from "../assets/hr.jpg";
import topic from "../assets/topicModelling.jpg";

// Foto project baru: taruh file di src/assets/projects/ dengan nama
// persis seperti key di bawah (mis. mazoo.jpg). Ekstensi bebas: jpg/jpeg/png/webp.
// Kalau filenya belum ada, card otomatis pakai gradient + inisial.
const found = import.meta.glob("../assets/projects/*.{jpg,jpeg,png,webp,JPG,PNG}", {
  eager: true,
  import: "default",
});
const img = (key) => {
  const hit = Object.keys(found).find((p) =>
    p.split("/").pop().toLowerCase().startsWith(key.toLowerCase() + ".")
  );
  return hit ? found[hit] : null;
};

export const projectsData = [
  {
    name: "Chordisol",
    description:
      "A chord learning app that makes experimenting feel less random, with short activities built around training your ear.",
    technologies: ["iOS", "Swift", "Music Learning"],
    githubUrl: null,
    liveUrl: "https://apps.apple.com/ga/app/chordisol-song-chord-play/id6836625018",
    imageUrl: img("chordisol"),
  },
  {
    name: "Mazoo",
    description:
      "A simple, cozy game that uses the gyroscope to wake up animals, like a tilt maze.",
    technologies: ["iOS", "SpriteKit", "CoreMotion"],
    githubUrl: null,
    liveUrl: "https://apps.apple.com/id/app/mazoo/id6815155132?l=id",
    imageUrl: img("mazoo"),
  },
  {
    name: "Cowboy Shooter",
    description:
      "A fast-paced wild west reaction game where the fastest draw wins.",
    technologies: ["iOS", "Game Development"],
    githubUrl: null,
    liveUrl: "https://apps.apple.com/us/app/cowboy-shooter-bang-bang/id6786577343",
    imageUrl: img("cowboyShooter"),
  },
  {
    name: "The Luckiest of Them All (LOTA)",
    description:
      "A game about fighting with numbers, made for a Unity game jam.",
    technologies: ["Unity", "C#", "Game Jam"],
    githubUrl: null,
    liveUrl: "https://ketibanmobil.itch.io/the-luckiest-of-them-all",
    imageUrl: img("lota"),
  },
  {
    name: "AmongUS AR",
    description:
      "An AR experience inspired by Among Us, using ARKit and ARWorldMap to turn the whole Apple Developer Academy into the game map.",
    technologies: ["ARKit", "ARWorldMap", "Swift"],
    githubUrl: "https://github.com/RyanMFDR/AmongUSwithAR",
    liveUrl: null,
    imageUrl: img("amongusAr"),
  },
  {
    name: "Rivert",
    description:
      "A river alert detection system built for Dewi Sri, Bali, in partnership with a local community focused on disaster mitigation.",
    technologies: ["IoT", "Disaster Mitigation", "Community Project"],
    githubUrl: "https://github.com/HuyTran2720/Rivert",
    liveUrl: null,
    imageUrl: img("rivert"),
  },
  {
    name: "Clother",
    description:
      "A simple app that recommends what to wear based on the weather.",
    technologies: ["iOS", "Swift", "Weather API"],
    githubUrl: "https://github.com/RyanMFDR/Clother",
    liveUrl: null,
    imageUrl: img("clother"),
  },
  {
    name: "Topic Modelling with BERTopic",
    description: "Topic Trend Analysis in PTIIK Journals using BERTopic",
    technologies: ["BERTopic", "Python", "Docker"],
    githubUrl: "https://github.com/RyanMFDR/MLOPs",
    liveUrl: null,
    imageUrl: topic,
  },
  {
    name: "KNN Sentiment Analysis",
    description:
      "Analyzing sentiment toward one of the government's recently discussed policies, namely 'Makan Bergizi Gratis'",
    technologies: ["KNN", "Python", "Text Mining"],
    githubUrl: "https://github.com/username/taskapp",
    liveUrl: null,
    imageUrl: mbg,
  },
  {
    name: "BINKY (Chatbot🦙)",
    description:
      "AI-powered chatbot system designed specifically for library services",
    technologies: ["LLama 2", "Hugging Face", "Streamlit"],
    githubUrl: "https://github.com/dayangalyssa/Binky",
    liveUrl: null,
    imageUrl: binky,
  },
  {
    name: "Mobile HR Management App",
    description:
      "A simple mobile application built using React Native with Expo, designed for employee management, project tracking, and user profiling.",
    technologies: ["React Native", "TypeScript", "React Navigation"],
    githubUrl: "https://github.com/RyanMFDR/MobileTest",
    liveUrl: null,
    imageUrl: hr,
  },
  {
    name: "WICARA",
    description:
      "Real-time chat application with rooms, file sharing, and emoji support.",
    technologies: ["Figma", "UX/UI", "UX Research"],
    githubUrl: null,
    liveUrl:
      "https://www.figma.com/proto/hHcrFjW07XF0kCBckW0pbB/Wicara?node-id=91-255&starting-point-node-id=91%3A255",
    imageUrl: wicara,
  },
  {
    name: "RIMERA",
    description:
      "Personal finance management tool with budgeting and expense tracking features.",
    technologies: ["Figma", "Design Thinking", "UX Research"],
    githubUrl: null,
    liveUrl:
      "https://www.figma.com/proto/aFjIx3OEPk9Rgt8HmkCqP9/Anu-eee-ITCC-OneShot?node-id=37648-20&p=f&t=kj5RZv4UiRiuOB4b-1&scaling=contain&content-scaling=fixed&starting-point-node-id=37648%3A20&show-proto-sidebar=1",
    imageUrl: rimera,
  },
];