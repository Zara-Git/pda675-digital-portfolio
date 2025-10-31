// src/components/AcademicHighlights.jsx
export default function AcademicHighlights() {
  const items = [
    {
      id: "01",
      type: "COURSE PAPER",
      title:
        "Design Features of Virtual Reality and Their Influence on Learning Outcomes in Secondary Science Education",
      text: "Systematic literature review (Scopus + ProQuest, 2015–2025) applying PRISMA and CAMIL to analyse immersion & interactivity.",
      link: "/vr-design",
    },
    {
      id: "02",
      type: "LITERATURE REVIEW",
      title: "AI applications for biomedical cancer research (master-level)",
      text: "Explores how AI supports diagnosis, treatment planning, and personalised medicine for cancer patients.",
      link: "/academic",
    },
    {
      id: "03",
      type: "FRONTEND PROJECT",
      title: "Website Trust Checker (React + MUI)",
      text: "Fullstack app that checks domain age, SSL, WHOIS, and content structure to detect fake websites.",
      link: "#projects",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto mt-16 space-y-8">
      <h2 className="text-3xl font-bold text-[#827C63] dark:text-[#d9d3bb]">
        Academic & Project Highlights
      </h2>
      <div className="grid md:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-3xl bg-white/70 dark:bg-[#121212] border border-[#e6deca]/60 dark:border-[#1f1f1f] p-6 flex flex-col gap-3 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span className="text-4xl font-extrabold text-[#d19a74]">
                {item.id}
              </span>
              <span className="text-xs tracking-[0.35em] uppercase text-gray-500 dark:text-gray-400">
                {item.type}
              </span>
            </div>
            <h3 className="text-base font-semibold text-[#2b2b2b] dark:text-[#f4f3ef]">
              {item.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {item.text}
            </p>
            {item.link && (
              <a
                href={item.link}
                className="text-sm font-medium text-[#827C63] dark:text-[#C9C2A6] hover:underline mt-auto"
              >
                Read more →
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
