import HeroImage from "/assets/foto1.jpg";
import AboutImage from "/assets/about-me.png";
import QuoteImage from "/assets/quote.gif";

const Image = {
  HeroImage,AboutImage,QuoteImage
};

export default Image;

import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/reactjs.png";
import Tools3 from "/assets/tools/tailwind.png";
import Tools4 from "/assets/tools/bootstrap.png";
import Tools5 from "/assets/tools/nodejs.png";
import Tools6 from "/assets/tools/github.png";
import Tools7 from "/assets/tools/vercel.png";
import Tools8 from "/assets/tools/canva.png";
import Tools9 from "/assets/tools/figma.png";

export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "React JS",
    ket: "Framework",
    dad: "200",
  },
  {
    id: 3,
    gambar: Tools3,
    nama: "Tailwind CSS",
    ket: "Framework",
    dad: "300",
  },
  {
    id: 4,
    gambar: Tools4,
    nama: "Bootstrap",
    ket: "Framework",
    dad: "400",
  },
  {
    id: 5,
    gambar: Tools5,
    nama: "Node JS",
    ket: "Javascript Runtime",
    dad: "500",
  },
  {
    id: 6,
    gambar: Tools6,
    nama: "Github",
    ket: "Repository",
    dad: "600",
  },
  {
    id: 7,
    gambar: Tools7,
    nama: "Vercel",
    ket: "Deployment",
    dad: "700",
  },
  {
    id: 8,
    gambar: Tools8,
    nama: "Canva",
    ket: "Design App",
    dad: "800",
  },
  {
    id: 9,
    gambar: Tools9,
    nama: "Figma",
    ket: "Design App",
    dad: "900",
  },
];

import project1 from "/assets/Project/project1.png";
import project2 from "/assets/Project/project2.png";
import project3 from "/assets/Project/project3.png";
import project4 from "/assets/Project/project4.png";
import project5 from "/assets/Project/project5.png";


export const listProject = [
  {
    id: 1,
    gambar: project1,
    nama: "Portofolio 1",
    desk: "Portofolio yang dibuat untuk latihan perancangan web.",
    tools: ["CSS", "HTML"],
    dad: "200",
    link: "https://portofolio-web-aldi-projects.vercel.app/"
  },
  {
    id: 2,
    gambar: project2,
    nama: "Portofolio 2",
    desk: "Portofolio yang dibuat untuk memenuhi tugas UAS perancangan web.",
    tools: ["JavaScript", "CSS", "HTML"],
    link: "https://uas-aldi-projects.vercel.app/",
    dad: "300",
  },
  {
    id: 3,
    gambar: project3,
    nama: "Website peta SIG",
    desk: "Latihan membuat website peta SIG",
    tools: ["JavaScript", "HTML", "CSS"],
    link: "https://web-sig-aldi-projects.vercel.app/",
    dad: "400",
  },
  {
    id: 4,
    gambar: project4,
    nama: "SPK Olahraga",
    desk: "Sistem Pendukung Keputusan untuk memilih olahraga yang tepat.",
    tools: ["HTML", "JavaScript"],
    link: "https://test-aldi-projects.vercel.app/",
    dad: "500",
  },
  {
    id: 5,
    gambar: project5,
    nama: "Web Portfolio",
    desk: "Portofolio latihan React+Tailwind",
    tools: ["JavaScript", "Tailwind", "CSS", "HTML"],
    link: "https://portofolio-aldi-projects.vercel.app/",
    dad: "600",
  },
];
