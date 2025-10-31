// src/components/Hero.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Typewriter } from "react-simple-typewriter";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <>
      <header
        id="home"
        className="relative isolate min-h-[100vh] flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto pt-32"
      >
        {/* Background */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-24 -translate-x-1/2 h-[36rem] w-[36rem] rounded-full blur-3xl opacity-35 bg-gradient-to-tr from-[#C9C2A6]/70 via-[#D8D3BD]/60 to-[#827C63]/45" />
          <div className="absolute left-1/2 bottom-0 -translate-x-1/2 h-[28rem] w-[32rem] rounded-full blur-3xl opacity-25 bg-gradient-to-b from-transparent via-[#C9C2A6]/30 to-[#827C63]/25" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000010_1px,transparent_1px),linear-gradient(to_bottom,#00000010_1px,transparent_1px)] bg-[size:30px_30px]" />
        </div>

        {/* Avatar */}
        <div className="relative mb-6">
          <div className="absolute inset-0 w-56 h-56 mx-auto rounded-full blur-2xl opacity-45 bg-gradient-to-tr from-[#C9C2A6]/70 to-[#827C63]/50" />
          <img
            src="/protofile.jpg"
            alt="Zara Rangkhoni"
            className="relative z-10 w-56 h-56 rounded-full object-cover border-4 border-white dark:border-white/10 shadow-2xl ring-1 ring-black/5"
          />
        </div>

        {/* Title */}
        <p className="text-[#827C63] dark:text-[#C9C2A6] text-base md:text-lg">
          Hello, I'm <span className="font-semibold">Zara Rangkhoni</span>
        </p>

        <h1 className="text-5xl md:text-6xl font-extrabold mt-2 leading-tight tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#827C63] via-[#C9C2A6] to-[#D8D3BD]">
          <Typewriter
            words={[
              "Master’s Student in IT & Learning",
              "Frontend Developer",
              "UX Designer in EdTech",
            ]}
            loop
            cursor
            cursorStyle="|"
            typeSpeed={80}
            deleteSpeed={50}
            delaySpeed={1500}
          />
        </h1>

        {/* Glass profile card (TOP BOX) */}
        <div
  className="
    relative mt-10 max-w-3xl w-full rounded-3xl
    border border-white/40 dark:border-white/10
    bg-white/75 dark:bg-[#111]/40 backdrop-blur-2xl
    shadow-[0_10px_40px_-10px_rgba(130,124,99,0.35)]
    p-8 sm:p-10 mx-auto
  "
>
  <div className="absolute left-8 right-8 -top-[2px] h-[2px] rounded-full bg-gradient-to-r from-[#827C63] via-[#C9C2A6] to-[#D8D3BD]" />

  {/* Buttons */}
  <div className="flex flex-wrap gap-3 justify-center">
    <button
      onClick={() => navigate("/academic-about-me")}
      className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-[#827C63]/70 text-[#4a473b] hover:bg-[#F0EDE2] dark:text-white dark:border-[#C9C2A6]/80 dark:hover:bg-[#1f1f1f] transition text-sm font-medium"
    >
      About me 
    </button>

    <Link
      to="/vr-design"
      className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-[#827C63] text-white font-medium shadow-md hover:shadow-lg hover:-translate-y-0.5 transition text-sm"
    >
      Läs mer →
    </Link>

    <Link
      to="/academic-work"
      className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-[#827C63] text-white text-sm"
    >
      Academic work →
    </Link>
  </div>
</div>
        {/* ---------- Footer Section ---------- */}
        <footer className="mt-24 w-full text-center py-12 border-t border-[#d8d3bd]/40 dark:border-[#827C63]/25">
          <h3 className="text-xl md:text-2xl font-semibold text-[#827C63] dark:text-[#d9d3bb] mb-3">
            Feel free to contact me
          </h3>

          <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
            Email:
            <br />
            <a
              href="mailto:zara.rangkhoni@student.gu.se"
              className="text-[#827C63] dark:text-[#C9C2A6] hover:underline"
            >
              zara.rangkhoni@student.gu.se
            </a>
            <br />
            <a
              href="mailto:zararangkhoni@gmail.com"
              className="text-[#827C63] dark:text-[#C9C2A6] hover:underline"
            >
              zararangkhoni@gmail.com
            </a>
          </p>

          <div className="flex justify-center gap-6 mt-3">
            <a
              href="https://github.com/Zara-Git"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#827C63] dark:text-[#C9C2A6] hover:text-[#6f6956] dark:hover:text-[#e7e2cf] transition text-2xl"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/zara-rangkhoni/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#827C63] dark:text-[#C9C2A6] hover:text-[#6f6956] dark:hover:text-[#e7e2cf] transition text-2xl"
            >
              <FaLinkedin />
            </a>
          </div>

          <p className="mt-6 text-xs text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} Designed & built by Zara Rangkhoni
          </p>
        </footer>
      </header>
    </>
  );
}
