import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPhp,
  FaLaravel,
  FaGitAlt,
} from "react-icons/fa";
import { SiMysql, SiMongodb, SiTypescript } from "react-icons/si";

const skills = [
  { name: "HTML", icon: <FaHtml5 />, level: 90, color: "bg-orange-500" },
  { name: "CSS", icon: <FaCss3Alt />, level: 85, color: "bg-blue-500" },
  { name: "JavaScript", icon: <FaJs />, level: 85, color: "bg-yellow-400" },
  { name: "React", icon: <FaReact />, level: 80, color: "bg-cyan-400" },
  { name: "PHP", icon: <FaPhp />, level: 75, color: "bg-indigo-500" },
  { name: "Laravel", icon: <FaLaravel />, level: 75, color: "bg-red-500" },
  { name: "MySQL", icon: <SiMysql />, level: 70, color: "bg-blue-600" },
  { name: "MongoDB", icon: <SiMongodb />, level: 70, color: "bg-green-500" },
  { name: "Git", icon: <FaGitAlt />, level: 80, color: "bg-orange-600" },
  { name: "TypeScript", icon: <SiTypescript />, level: 75, color: "bg-blue-700" },
];

function About() {
  return (
    <section className="p-8 min-h-screen bg-white">
      <h1 className="text-3xl font-bold text-center mb-8">
        My Skills
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            className="group relative p-6 bg-gray-100 rounded-xl shadow flex flex-col items-center"
            whileHover={{ scale: 1.05 }}
          >

            {/* 🧠 Tooltip */}
            <span className="absolute -top-6 opacity-0 group-hover:opacity-100 transition text-sm bg-black text-white px-2 py-1 rounded">
              {skill.name} - {skill.level}%
            </span>

            {/* 🔥 Icon Animation */}
            <motion.div
              className="text-4xl mb-3"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              {skill.icon}
            </motion.div>

            <p className="font-semibold mb-2">{skill.name}</p>

            {/* 📊 Progress Bar */}
            <div className="w-full bg-gray-300 h-2 rounded">
              <motion.div
                className={`h-2 rounded ${skill.color}`}
                initial={{ width: 0 }}
                animate={{ width: `${skill.level}%` }}
                transition={{ duration: 1 }}
              ></motion.div>
            </div>

          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default About;