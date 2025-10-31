import React from "react";

const VRDesignFeaturesPage = () => {
  return (
    <div className="bg-[#f8f7f4] text-[#333]">
      {/* Header Image */}
      <div className="w-full h-[400px] overflow-hidden">
        <img
          src="/Vr3.png"
          alt="VR Immersion"
          className="w-full h-full object-cover brightness-90"
        />
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-12 leading-relaxed">
        <h1 className="text-4xl font-bold text-[#635d4a] mb-4">
          Design Features of Virtual Reality and Their Influence on Learning Outcomes in Secondary Science Education
        </h1>

        <p className="text-sm text-gray-600 mb-6">
          <strong>Zara Rangkhoni</strong> · PDA675 – Technology, Knowledge & Learning · Department of Education, University of Gothenburg
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3 text-[#635d4a]">Introduction</h2>
        <p>
          Virtual Reality (VR) has become an increasingly important technology in science education, providing students with interactive and immersive learning environments. It enables learners to explore abstract or complex phenomena that are often difficult to grasp in traditional classrooms. For example, students can visualize and experiment with scientific processes through VR simulations, enhancing both engagement and understanding (Bancong & Nanda, 2025).
        </p>
        <p className="mt-3">
          In biology education, VR immersion (VRI) has shown particular potential to improve students’ Habits of Mind, including self-regulation, critical thinking, and creative thinking (Neiroukh & Ayyoub, 2025). These cognitive and metacognitive skills are essential for developing higher-order thinking and scientific reasoning...
        </p>

        {/* Research Question */}
        <div className="bg-[#f2eee6] border-l-4 border-[#a29b86] p-4 mt-8 mb-8 rounded-lg shadow-sm">
          <h3 className="font-semibold text-lg text-[#635d4a] mb-1">Research Question</h3>
          <p>
            How do immersion and interactivity in VR influence secondary students’ conceptual understanding and engagement in science education?
          </p>
        </div>

        {/* Methodology */}
        <h2 className="text-2xl font-semibold mt-8 mb-3 text-[#635d4a]">Methodology (PRISMA-based literature review)</h2>
        <p>
          A systematic literature search was conducted using Scopus and ProQuest to identify peer-reviewed journal articles (2015–2025) focusing on VR in secondary or K–12 science education. The review followed the PRISMA 2020 guidelines to ensure transparency and reproducibility...
        </p>

        {/* Findings */}
        <h2 className="text-2xl font-semibold mt-8 mb-3 text-[#635d4a]">Findings / Results</h2>
        <p>
          The findings from the five included studies were organized around two key VR design features — <strong>immersion</strong> and <strong>interactivity</strong> — and their influence on students’ conceptual understanding and engagement in secondary science education...
        </p>

        {/* Summary */}
        <div className="bg-[#f8f5ef] border-l-4 border-[#c0b8a3] p-4 mt-8 mb-8 rounded-lg shadow-sm">
          <h3 className="font-semibold text-lg text-[#635d4a] mb-1">Summary of Findings</h3>
          <p>
            Across all studies, immersion and interactivity emerged as the most influential VR design features shaping secondary students’ learning experiences in science education. Immersive environments foster presence, curiosity, and intrinsic motivation...
          </p>
        </div>

        {/* Conclusion */}
        <h2 className="text-2xl font-semibold mt-8 mb-3 text-[#635d4a]">Conclusion</h2>
        <p>
          In conclusion, immersive and interactive VR can transform science education by making it more engaging, experiential, and accessible. When designed with care and supported by good teaching, VR enables students to see, touch, and understand science in ways traditional methods cannot.
        </p>

        {/* References */}
        <h2 className="text-2xl font-semibold mt-10 mb-2 text-[#635d4a]">References (APA 7)</h2>
        <ul className="list-disc ml-6 space-y-1 text-sm text-gray-700">
          <li>Bancong, H., & Nanda, A. R. (2025). Designing and validating a virtual reality prototype for photoelectric effect experiments. <em>Physics Education, 60(2)</em>, 025014.</li>
          <li>Neiroukh, N. M. I., & Ayyoub, A. (2025). Beyond traditional biology instruction... <em>Frontiers in Education, 10</em>.</li>
          <li>Wang, C.-H. (2025). Education in the metaverse: Developing VR teaching materials... <em>Education and Information Technologies, 30(7)</em>, 8637–8658.</li>
        </ul>
      </div>
    </div>
  );
};

export default VRDesignFeaturesPage;
