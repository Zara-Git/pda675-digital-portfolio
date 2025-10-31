// src/Pages/PortfolioPresentationPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PortfolioPresentationPage() {
  const navigate = useNavigate();
  const [openSlide, setOpenSlide] = useState(null);

  // تصاویر بالا
  const images = [
    {
      src: "/portfolio-preview.png",
      alt: "Screenshot of my React/Vite academic portfolio",
      caption: "Web-based portfolio (React/Vite) – academic view",
    },
    {
      src: "/Vr.png",
      alt: "VR in science education",
      caption: "Example of VR / immersive tech in education",
    },
    {
      src: "/reflection-notes.png",
      alt: "Reflection notes",
      caption: "Reflection / documentation log from PDA675",
    },
    {
      src: "/Vr3.png",
      alt: "Immersive VR user",
      caption: "Research focus: immersion + interactivity in VR",
    },
  ];

  // محتوای modal برای هر اسلاید
  const slideDetails = {
    1: {
      title: "Slide 1 – Title & purpose",
      text: `
Digital portfolio – PDA675
Zara Rangkhoni
Master’s Programme in Information Technology & Learning (University of Gothenburg)

Purpose:
• To collect, document and reflect on my learning during the course PDA675.
• To make my competencies visible for teachers and future employers.
• To connect course assignments (literature review, peer-review, reflection) with the overall programme outcomes.
• To start building the base for my future master thesis (VR / AI in learning / learning analytics).

This slide answers: “What is this portfolio and why did I create it?”.
      `,
    },
    2: {
      title: "Slide 2 – What is inside?",
      text: `
Content of my digital portfolio:
1. Literature review (PDA675)
   – Topic: Design features of VR (immersion, interactivity) and their influence on secondary science education.
   – Includes: search strategy, PRISMA 2020 flow, thematic analysis, APA 7 references.

2. Peer-review notes
   – Feedback from classmates and teacher on first draft.
   – Used to improve structure, narrow the RQ and update sources to 2021–2025.

3. Learning journey / reflection
   – Notes on readings (Selwyn, Collins & Stockton, Ertmer & Newby, Marinho et al.).
   – How I moved from “using technology” to “designing and evaluating technology for learning”.

4. Documentation log
   – When and why I saved each artefact.
   – How each item relates to PDA675 learning outcomes, the IT & Learning programme, and my future thesis/career.
      `,
    },
    3: {
      title: "Slide 3 – Link to course (Marinho, Fernandes & Pimentel, 2021)",
      text: `
The digital portfolio as an assessment strategy for learning in higher education
Paulo Marinho, Preciosa Fernandes, & Fernando Pimentel (2021)

Main idea:
The portfolio is not only a place to store work, but a *mediating device* between teaching, learning and assessment. It enables assessment *for* learning, not only assessment *of* learning.

Key points from the article:
• Digital portfolios emerged in higher education as pedagogical-technological tools to enhance the teaching–learning process in blended (b-learning) environments.
• They support interactive processes – students can communicate, reflect, and collaborate beyond the classroom.
• Assessment becomes continuous and dialogic: teacher feedback + peer feedback + student self-reflection.
• Students in the study became more autonomous, better at self-regulating their learning and improved their self-assessment.
• The portfolio helped “deepen knowledge” – not only WHAT was learned, but also HOW it was learned (Marinho et al., 2021, p. 261).
• Teacher’s formative feedback was a crucial contribution to the positive learning trajectory.
• Intensive use of digital portfolios can lead to more significant learning, higher self-regulation, and better reflection capacity – especially for students with prior experience of portfolios.
• The theoretical rationale behind this is **constructivism**: students construct their own knowledge with the support of teachers and peers.

Why this is relevant for PDA675:
• Our assignment is to “systematically collect material” + “document when and why we saved it” + “reflect on how it relates to course/programme/ thesis/career”.
• That is exactly the assessment-for-learning logic that Marinho et al. (2021) describe.
• So this portfolio page shows that I understood the pedagogical role of the DP, not only the technical/web part.

Reference (APA 7):
Marinho, P., Fernandes, P., & Pimentel, F. (2021). The digital portfolio as an assessment strategy for learning in higher education. Distance Education, 42(2), 253–267. https://doi.org/10.1080/01587919.2021.1911628
      `,
    },
    4: {
      title: "Slide 4 – Thesis & career",
      text: `
This slide connects my current PDA675 portfolio to my long-term plans.

Possible master thesis directions:
• VR / immersive learning in secondary science (design-based or mixed-methods).
• AI-supported formative feedback for student digital portfolios.
• Learning analytics dashboards to support teachers’ decisions.

Why portfolio is useful here:
• I can reuse my literature review (VR design features).
• I can show employers/organizations a real web-based portfolio (React/Vite).
• I can document design artefacts (Figma, React projects, VR page) in one place.

Programme logic:
Digital portfolio → makes competence visible → supports employability → supports thesis planning.
      `,
    },
    5: {
      title: "Slide 5 – Reflection",
      text: `
Reflection on the process:
• What I learned:
  – How to do a systematic search (Scopus, ProQuest) and document it.
  – How PRISMA 2020 is used to show transparency.
  – How to organize findings thematically.
  – How to connect course literature (Selwyn, Collins & Stockton, Marinho et al.) to my own review.

• What was challenging:
  – Narrowing the review question (immersion + interactivity → not “all VR”).
  – APA 7 details.
  – Writing in an academic tone in a second/third language.

• Next steps:
  – Add thesis proposal section.
  – Add design artefacts from other courses (React/Vite, UX, VR prototype).
  – Keep using portfolio as a “living tool” during the whole programme (as teachers said).

Quote to show I followed the course instruction:
“a multimedia portfolio is not expected to be a graphic designer’s dream, the emphasis should be on learning” (Hartnell-Young & Morris, 1999, p. 28).
      `,
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f6f4ee] via-white to-[#f8f7f2] dark:from-[#0f0f0f] dark:to-black pb-16">
      <div className="max-w-5xl mx-auto pt-28 px-4">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-sm text-[#827C63] hover:underline"
        >
          ← Back
        </button>

        <h1 className="text-3xl md:text-4xl font-extrabold text-[#827C63] dark:text-[#d9d3bb] mb-3">
          Digital portfolio – presentation version
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-3xl">
          Short version for the PDA675 portfolio session (4–5 slides). Shows
          what I collected, how I reflected, and how this connects to IT &
          Learning, career goals, and my thesis plan.
        </p>

        {/* -------- images / visual artefacts -------- */}
        <div className="space-y-4 mb-8">
          {/* سه تا کارت بالا */}
          <div className="grid md:grid-cols-3 gap-4">
            {images.slice(0, 3).map((img) => (
              <figure
                key={img.alt}
                className="rounded-2xl overflow-hidden border border-white/60 dark:border-white/10 bg-white/60 dark:bg-[#141414] shadow-sm"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-40 object-cover"
                />
                <figcaption className="px-4 py-3 text-xs text-[#2b2b2b] dark:text-[#e6e2d3]">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* عکس چهارم بزرگ و در مرکز */}
          <figure className="rounded-2xl overflow-hidden border border-white/60 dark:border-white/10 bg-white/60 dark:bg-[#141414] shadow-md">
            <img
              src="/Vr3.png"
              alt="Research focus: immersion + interactivity in VR"
              className="w-full h-72 md:h-80 object-cover"
            />
            <figcaption className="px-6 py-4 text-sm text-center text-[#2b2b2b] dark:text-[#e6e2d3] font-medium">
              Research focus: immersion + interactivity in VR
            </figcaption>
          </figure>
        </div>

        {/* ------- slides box ------- */}
        <div className="rounded-3xl bg-white/80 dark:bg-[#121212]/60 border border-white/50 dark:border-white/10 backdrop-blur-xl shadow-[0_12px_40px_-16px_rgba(130,124,99,0.35)] p-6 md:p-10 space-y-6">
          <h2 className="text-lg font-semibold text-[#4a473b] dark:text-[#f1ecdb]">
            5-slide structure
          </h2>

          <div className="grid md:grid-cols-5 gap-4">
            {/* slide cards */}
            {[
              { id: 1, title: "Title & purpose" },
              { id: 2, title: "What is inside?" },
              { id: 3, title: "Link to course" },
              { id: 4, title: "Thesis & career" },
              { id: 5, title: "Reflection" },
            ].map((sl) => (
              <button
                key={sl.id}
                onClick={() => setOpenSlide(sl.id)}
                className="text-left rounded-2xl border border-[#e1dccf]/70 dark:border-[#2a2a2a] bg-white/70 dark:bg-black/20 p-4 hover:border-[#827C63] hover:shadow-md transition"
              >
                <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">
                  SLIDE {sl.id}
                </p>
                <h3 className="font-semibold text-[#827C63] mb-2">
                  {sl.title}
                </h3>
                <p className="text-[10px] text-gray-500 dark:text-gray-400">
                  Click to view description
                </p>
              </button>
            ))}
          </div>

          <p className="text-xs text-gray-500 dark:text-gray-400">
            “A multimedia portfolio is not expected to be a graphic designer’s
            dream – the emphasis should be on learning.” (Hartnell-Young &
            Morris, 1999, p. 28)
          </p>
        </div>
      </div>

      {/* ------- MODAL ------- */}
      {openSlide && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="bg-white dark:bg-[#101010] max-w-3xl w-full max-h-[85vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col">
            {/* header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-[#4a473b] dark:text-[#f1ecdb]">
                {slideDetails[openSlide].title}
              </h3>
              <button
                onClick={() => setOpenSlide(null)}
                className="text-sm text-gray-500 hover:text-gray-800 dark:hover:text-white"
              >
                ✕
              </button>
            </div>
            {/* body */}
            <div className="p-6 overflow-y-auto text-sm leading-relaxed text-gray-800 dark:text-gray-200 whitespace-pre-line">
              {slideDetails[openSlide].text}
            </div>
            {/* footer */}
            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex justify-end">
              <button
                onClick={() => setOpenSlide(null)}
                className="px-4 py-2 rounded-full bg-[#827C63] text-white text-sm hover:opacity-90"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
