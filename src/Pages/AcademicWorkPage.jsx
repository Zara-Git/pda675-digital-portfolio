import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function AcademicWorkPage() {
  const navigate = useNavigate();
  const [selectedItem, setSelectedItem] = useState(null);

  const artefacts = [
    {
      id: "litreview",
      title: "Literature review (PDA675)",
      subtitle:
        "Design Features of Virtual Reality and Their Influence on Learning Outcomes in Secondary Science Education",
      short:
        "Topic: VR design features (immersion, interactivity) and their influence on science learning in secondary education.",
      content: `
Design Features of Virtual Reality and Their Influence on Learning Outcomes in Secondary Science Education
Zara Rangkhoni
Department of Education, University of Gothenburg
PDA675 – Technology, Knowledge and Learning: An Introduction

Introduction
Virtual Reality (VR) has become an increasingly important technology in science education, providing students with interactive and immersive learning environments...

      `,
    },
    {
      id: "peer",
      title: "Peer-review notes",
      subtitle: "Feedback on first draft – PDA675",
      short:
        "Comments from classmates and teacher used to improve structure, APA 7 and thematic analysis.",
      content: `
Peer-review notes – PDA675
- Reviewer highlighted the need to make the research question more specific (immersion + interactivity).
- Suggested to add PRISMA 2020 flow diagram as Appendix.
- Asked to update sources to 2021–2025 Scopus results.
- Comment: “Good link to CAMIL – make constructivism link clearer.”
- I revised method + inclusion/exclusion based on this.
      `,
    },
    {
      id: "reactvite",
      title: "Digital Portfolio: Integrating Technology and Learning",
      subtitle: "Academic + professional web portfolio",
      short:
        "Demonstrates how I combined modern web technologies with learning-design principles from IT & Learning.",
      content: `
Digital Portfolio: Integrating Technology and Learning
For documenting my learning process, I built a web-based portfolio using React and Vite.
It presents my artefacts (e.g., literature review, peer-review notes, and reflection log)
in a transparent and easily accessible format.
The main focus was to connect learning evidence with the course outcomes
and to show how this work links to my future master’s thesis.
  `,
    },
    {
      id: "thesisplan",
      title: "Planned master thesis material",
      subtitle:
        "Early ideas: AI in education / VR in science / learning analytics",
      short:
        "Notes on possible thesis topics and how current course work can be reused.",
      content: `
Planned Master Thesis Material
1. VR for secondary science (CAMIL, constructivism)
2. AI-based feedback for student portfolios
3. Learning analytics dashboards for teachers

→ can reuse current PDA675 literature review + PRISMA
      `,
    },
  ];

  // Close modal with Esc (تمیز و مینیمال)
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setSelectedItem(null);
    if (selectedItem) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedItem]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f6f4ee] via-white to-[#f8f7f2] dark:from-[#0f0f0f] dark:to-black pb-20">
      {/* header */}
      <div className="max-w-5xl mx-auto pt-28 px-4">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-sm text-[#827C63] hover:underline"
        >
          ← Back
        </button>

        <h1 className="text-3xl md:text-4xl font-extrabold text-[#827C63] dark:text-[#d9d3bb] tracking-tight mb-3">
          Academic Portfolio & Learning Journey
        </h1>
        <p className="text-gray-600 dark:text-gray-300 max-w-3xl">
          This page documents selected academic work, reflections, and artefacts
          from the Master’s Programme in Information Technology & Learning (GU).
          Each artefact can be opened to see the assignment text and how it
          relates to the course outcomes.
        </p>
      </div>

      {/* main card */}
      <div className="max-w-5xl mx-auto mt-10 px-4">
        <div className="rounded-3xl bg-white/80 dark:bg-[#121212]/60 border border-white/50 dark:border-white/10 backdrop-blur-xl shadow-[0_12px_40px_-16px_rgba(130,124,99,0.35)] p-6 md:p-10 space-y-10">
          {/* 1. why */}
          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-semibold text-[#4a473b] dark:text-[#f1ecdb]">
              1. Why a digital portfolio?
            </h2>
            <p className="text-[#2b2b2b] dark:text-[#e6e2d3] leading-relaxed">
              In line with Marinho, Fernandes and Pimentel (2021), the portfolio
              works as a mediating device between teaching, learning and
              assessment. Here I collect material, reflect on it, and link it to
              my thesis and long-term learning goals.
            </p>
          </section>

          {/* 2. learning journey */}
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-semibold text-[#4a473b] dark:text-[#f1ecdb]">
              2. Learning journey / reflection
            </h2>
            <p className="text-[#2b2b2b] dark:text-[#e6e2d3] leading-relaxed">
              I used the digital portfolio to document my progress in PDA675:
              from reading Selwyn and Collins & Stockton, to conducting a
              PRISMA-based literature review, to integrating feedback from
              peers. This made my learning visible and helped me move from
              “using tech” to “designing and evaluating tech for learning”.
            </p>
          </section>

          {/* 3. artefacts */}
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-semibold text-[#4a473b] dark:text-[#f1ecdb]">
              3. Collected artefacts / evidence
            </h2>
            <p className="text-[#2b2b2b] dark:text-[#e6e2d3] leading-relaxed">
              Click on an item to view the assignment text, context and how it
              relates to the course.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              {artefacts.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  aria-label={`Open ${item.title}`}
                  className="text-left rounded-2xl border border-[#e1dccf]/70 dark:border-[#2a2a2a] bg-white/40 dark:bg-black/20 p-4 hover:border-[#827C63] hover:shadow-md transition"
                >
                  <h3 className="font-semibold text-[#827C63] mb-1 text-lg">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#2b2b2b] dark:text-[#d9d3bb]">
                    {item.subtitle}
                  </p>
                  <p className="text-xs mt-2 text-gray-500 dark:text-gray-400">
                    {item.short}
                  </p>
                </button>
              ))}
            </div>
          </section>

          {/* 4. portfolio entries */}
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-semibold text-[#4a473b] dark:text-[#f1ecdb]">
              4. Portfolio entries
            </h2>
            <p className="text-[#2b2b2b] dark:text-[#e6e2d3] leading-relaxed">
              Below I document when and why I saved each artefact, and how it
              connects to PDA675, to the IT &amp; Learning programme, and to my
              thesis.
            </p>

            <div className="overflow-hidden rounded-2xl border border-[#e1dccf]/70 dark:border-[#2a2a2a] bg-white/40 dark:bg-black/20">
              {/* header row */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-2 px-4 py-3 text-sm font-semibold text-[#4a473b] dark:text-[#f1ecdb] bg-[#f6f4ee] dark:bg-[#1a1a1a]">
                <span>Artefact</span>
                <span>When / why saved</span>
                <span>Relation to course/programme outcomes</span>
                <span>Thesis link</span>
              </div>

              {/* row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-2 px-4 py-3 text-sm text-[#2b2b2b] dark:text-[#e6e2d3] border-t border-[#e1dccf]/60 dark:border-[#2a2a2a]">
                <span className="font-medium">Literature review (PDA675)</span>
                <span>
                  31 Oct 2025 – documented systematic search (Scopus + ProQuest)
                  and PRISMA 2020 flow.
                </span>
                <span>
                  Demonstrates ability to review and synthesise research on IT &amp;
                  learning; aligns with PDA675 outcomes.
                </span>
                <span>
                  Provides theoretical basis for thesis on VR / immersive
                  learning.
                </span>
              </div>

              {/* row 2 */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-2 px-4 py-3 text-sm text-[#2b2b2b] dark:text-[#e6e2d3] border-t border-[#e1dccf]/60 dark:border-[#2a2a2a]">
                <span className="font-medium">Peer-review notes</span>
                <span>
                  1 Nov 2025 – evidence of how peer/teacher feedback improved
                  structure, APA 7, and focus.
                </span>
                <span>
                  Illustrates collaboration and peer-feedback integration.
                </span>
                <span>Documents reflective revision practices.</span>
              </div>

              {/* row 3 */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-2 px-4 py-3 text-sm text-[#2b2b2b] dark:text-[#e6e2d3] border-t border-[#e1dccf]/60 dark:border-[#2a2a2a]">
                <span className="font-medium">Digital Portfolio (React/Vite)</span>
                <span>
                  2 Nov 2025 – integration of technical profile (frontend/UI)
                  with academic content.
                </span>
                <span>
                  Connects applied IT with learning-design theory; demonstrates
                  ability to design digital learning environments.
                </span>
                <span>
                  Will include thesis artefacts (prototype → study → results).
                </span>
              </div>
            </div>
          </section>

          {/* 5. references */}
          <section className="space-y-2">
            <h2 className="text-xl md:text-2xl font-semibold text-[#4a473b] dark:text-[#f1ecdb]">
              5. References (APA 7)
            </h2>
            <p className="text-sm text-[#2b2b2b] dark:text-[#e6e2d3] leading-relaxed">
              Marinho, P., Fernandes, P., &amp; Pimentel, F. (2021).{" "}
              <em>
                The digital portfolio as an assessment strategy for learning in
                higher education
              </em>
              . <em>Distance Education, 42</em>(2), 253–267.
              https://doi.org/10.1080/01587919.2021.1911628
            </p>
          </section>

          {/* bottom buttons */}
          <div className="flex flex-wrap gap-3 justify-end pt-4">
            <Link
              to="/academic-about-me"
              className="px-5 py-2 rounded-full border border-[#827C63] text-[#827C63] hover:bg-[#F0EDE2] dark:hover:bg-[#1a1a1a] text-sm font-medium"
            >
              ← About me
            </Link>

            <Link
              to="/portfolio-presentation"
              className="px-5 py-2 rounded-full bg-white text-[#827C63] border border-[#827C63]/40 hover:bg-[#f6f4ee] dark:bg-[#141414] dark:text-[#f1ecdb] text-sm font-medium"
            >
              Presentation
            </Link>

            <Link
              to="/vr-design"
              className="px-5 py-2 rounded-full bg-[#827C63] text-white text-sm font-medium hover:opacity-90"
            >
              VR design features →
            </Link>
          </div>
        </div>
      </div>

      {/* modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div
            role="dialog"
            aria-modal="true"
            className="bg-white dark:bg-[#101010] max-w-4xl w-full max-h-[85vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <div>
                <h3 className="text-lg font-semibold text-[#4a473b] dark:text-[#f1ecdb]">
                  {selectedItem.title}
                </h3>
                {selectedItem.subtitle && (
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {selectedItem.subtitle}
                  </p>
                )}
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="text-sm text-gray-500 hover:text-gray-800 dark:hover:text-white"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <div className="p-6 overflow-y-auto text-sm leading-relaxed text-gray-800 dark:text-gray-200 whitespace-pre-line">
              {selectedItem.content}
            </div>

            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex justify-end">
              <button
                onClick={() => setSelectedItem(null)}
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
