// src/components/SkillsDropdown.jsx
// ✅ Skills grid with white background & soft green stroke
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaDocker,
  FaKey,
  FaServer,
  FaUniversalAccess,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiAdobephotoshop,
  SiAdobexd,
  SiDotnet,
  SiJest,
  SiRedux,
  SiTypescript,
  SiFirebase,
  SiCypress,
  SiPostgresql,
  SiStorybook,
  SiTestinglibrary,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const skills = [
  { name: "HTML5", icon: <FaHtml5 /> },
  { name: "CSS3", icon: <FaCss3Alt /> },
  { name: "JavaScript", icon: <FaJsSquare /> },
  { name: "React", icon: <FaReact /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "Redux", icon: <SiRedux /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: ".NET", icon: <SiDotnet /> },
  { name: "SQL Server", icon: <SiPostgresql /> },
  { name: "Firebase", icon: <SiFirebase /> },
  { name: "Docker", icon: <FaDocker /> },
  { name: "Git", icon: <FaGitAlt /> },
  { name: "GitHub", icon: <FaGithub /> },
  { name: "Figma", icon: <FaFigma /> },
  { name: "Photoshop", icon: <SiAdobephotoshop /> },
  { name: "Illustrator", icon: <SiAdobexd /> },
  { name: "Storybook", icon: <SiStorybook /> },
  { name: "CI/CD", icon: <SiCypress /> },
  { name: "OAuth", icon: <FaKey /> },
  { name: "REST API", icon: <FaServer /> },
  { name: "WCAG", icon: <FaUniversalAccess /> },
  { name: "Jest", icon: <SiJest /> },
  { name: "Testing Library", icon: <SiTestinglibrary /> },
  { name: "VS Code", icon: <VscVscode /> },
];

export default function SkillsDropdown({ open = false }) {
  if (!open) return null; // بسته است → رندر نکن

  return (
    <div className="w-full px-4 py-12 max-w-6xl mx-auto">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 justify-items-center">
        {skills.map((skill, idx) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.03 }}
            className="flex flex-col items-center justify-center h-32 w-32
                       bg-white text-[#2F855A]
                       border-2 border-[#E8F1E8]
                       shadow-[0_4px_12px_rgba(232,241,232,0.6)]
                       rounded-2xl hover:shadow-[0_8px_20px_rgba(232,241,232,0.8)]
                       hover:scale-105 transition-transform cursor-default text-center p-4"
          >
            <div className="text-2xl mb-2">{skill.icon}</div>
            <p className="text-sm font-semibold">{skill.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
