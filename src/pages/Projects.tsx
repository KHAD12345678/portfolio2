import React from "react";
import { motion } from "framer-motion";
import p1 from "../assets/project1.png";
import p2 from "../assets/project2.png";

interface Project {
  title: string;
  desc: string;
  image: string;
  link: string; // رابط GitHub
}

const projects: Project[] = [
  {
    title: "Gestion des stages",
    desc: "React + Laravel CRUD",
    image: p1,
    link: "https://github.com/KHAD12345678/GestionsStages.git",
  },
  {
    title: "E-commerce",
    desc: "Produits, panier, commandes",
    image: p2,
    link: "https://github.com/KHAD12345678/E-Commerce",
  },
];

const Projects: React.FC = () => {
  return (
    <section className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6">My Projects</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.a
            key={i}
            href={p.link}          // الرابط يودي لGitHub
            target="_blank"        // يفتح فتاب جديد
            rel="noopener noreferrer"
            className="bg-white rounded-xl shadow overflow-hidden block"
            whileHover={{ scale: 1.05 }}
          >
            <img src={p.image} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-semibold">{p.title}</h2>
              <p className="text-gray-500 mt-2">{p.desc}</p>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Projects;