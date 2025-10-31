// src/Pages/AcademicAboutMePage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Github, Linkedin } from "lucide-react"; // ← آیکون‌ها

const profileImage = "/protofile.jpg";
const displayName = "Zara Rangkhoni";

const texts = {
  en: {
    title: "Academic Profile",
    role: "Master’s student in Information Technology & Learning (GU)",
    intro:
      "I am a master’s student in Information Technology and Learning at the University of Gothenburg. My academic interest lies in the intersection between pedagogy and digital technology how we can design learning environments that are not only technically advanced, but also support meaningful learning.",
    background:
      "My background is a mix of pedagogy, frontend/UI development, and working in educational settings. This has made me interested in how digital technology can actually support learning not only look modern.",
    interestsTitle: "I am especially interested in:",
    interests: [
      "designing digital learning environments that are inclusive and learner-centred",
      "connecting learning theories to real digital products",
      "UX and interaction design for education",
      "using tools like VR/interactive media to make science learning more engaging",
    ],
    goal: "My long-term goal is to work in the area between education and technology for example in EdTech, school development, or digital learning design where I can design, test, and evaluate solutions that really help teachers and students.",
  },
};

export default function AcademicAboutMePage() {
  const [lang, setLang] = useState("en");
  const navigate = useNavigate();
  const t = texts[lang];

  return (
    <section className="relative isolate max-w-6xl mx-auto px-4 py-16 bg-gradient-to-b from-[#f6f4ee] via-white to-[#f8f7f2] dark:from-[#111] dark:via-[#0f0f0f] dark:to-[#0c0c0c]">
      {/* background accents */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 -top-8 -translate-x-1/2 h-[26rem] w-[26rem] rounded-full blur-3xl opacity-30 bg-gradient-to-tr from-[#C9C2A6]/70 via-[#D8D3BD]/55 to-[#827C63]/40" />
        <div className="absolute right-10 bottom-0 h-[18rem] w-[18rem] rounded-full blur-3xl opacity-25 bg-gradient-to-br from-[#827C63]/35 to-[#C9C2A6]/35" />
      </div>

      {/* Language switch */}
      <div className="flex justify-end mb-6 gap-2">
        <button
          onClick={() => setLang("en")}
          className={`px-3 py-1 text-sm rounded-full border transition ${
            lang === "en"
              ? "bg-[#827C63] text-white border-[#827C63]"
              : "text-[#4d4a3d] border-[#D8D3BD] hover:bg-[#F0EDE2]"
          }`}
        >
          EN
        </button>
      </div>

      {/* Glass card */}
      <div className="rounded-3xl border border-white/40 dark:border-white/10 bg-white/75 dark:bg-[#121212]/50 backdrop-blur-2xl shadow-[0_10px_40px_-12px_rgba(130,124,99,0.35)] p-6 sm:p-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-10">
          {/* avatar */}
          <div className="relative">
            <div className="absolute inset-0 w-40 h-40 rounded-full blur-2xl opacity-40 bg-gradient-to-tr from-[#C9C2A6]/70 to-[#827C63]/50" />
            <img
              src={profileImage}
              alt={displayName}
              className="relative z-10 w-40 h-40 rounded-full object-cover border-4 border-white dark:border-white/10 shadow-2xl"
            />
          </div>

          {/* name + role */}
          <div className="text-center sm:text-left sm:mt-6 md:mt-18 sm:ml-2">
            <h1 className="text xl md:text-5xl font-extrabold text-[#827C63] tracking-tight">
              {displayName}
            </h1>
            <p className="text-[#6e6a58] dark:text-[#d9d3bb] text-lg mt-1 max-w-xl">
              {t.role}
            </p>
          </div>
        </div>

        {/* Content column */}
        <div className="max-w-3xl mx-auto space-y-5 text-[#2b2b2b] dark:text-[#e6e2d3] leading-relaxed">
          <p>{t.intro}</p>
          <p>{t.background}</p>

          <div>
            <p className="font-semibold mb-2 text-[#4a473b] dark:text-[#f1ecdb]">
              {t.interestsTitle}
            </p>
            <ul className="list-disc pl-6 space-y-1 marker:text-[#827C63]">
              {t.interests.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <p>{t.goal}</p>
        </div>

        {/* Divider */}
        <div className="mt-10 border-t border-[#c9c2a6]/60 pt-4" />

        {/* Contact Info Bar */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 flex-wrap text-[#2f3d3d] dark:text-[#d6d3c2] font-semibold">
          {/* Email */}
          <a
            href="mailto:zara.rangkhoni@gmail.com"
            className="flex items-center gap-2 hover:text-[#827C63] transition"
          >
            <Mail size={20} />
            <span>zara.rangkhoni@gmail.com</span>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Zara-Git"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#827C63] transition"
          >
            <Github size={20} />
            <span>github.com/Zara-Git</span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/zara-rangkhoni"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#827C63] transition"
          >
            <Linkedin size={20} />
            <span>linkedin.com/in/zara-rangkhoni</span>
          </a>
        </div>

        {/* Bottom divider and Back button */}
        <div className="mt-10 border-t border-[#c9c2a6]/60 pt-8 text-center">
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 px-6 py-2 text-sm font-semibold rounded-full border border-[#827C63] text-[#827C63] hover:bg-[#F0EDE2] dark:hover:bg-[#1a1a1a] transition"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </section>
  );
}
