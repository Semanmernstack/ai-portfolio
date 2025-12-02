// import React from "react";

// export default function page() {
//   return (
//     <section className="p-8">
//       <h1 className="text-3xl font-bold mb-4">Skills</h1>
//       <ul className="list-disc list-inside space-y-2">
//         <li>JavaScript / TypeScript</li>
//         <li>React & Next.js</li>
//         <li>Tailwind CSS</li>
//         <li>Node.js & Express</li>
//         <li>AI & Machine Learning Concepts</li>
//       </ul>
//     </section>
//   );
// }
// "use client";

// import { useState } from "react";
// import { motion } from "framer-motion";
// import {
//   Code2,
//   Database,
//   Sparkles,
//   Smartphone,
//   Server,
//   Palette,
//   Brain,
//   Layers,
//   GitBranch,
//   MessageSquare,
// } from "lucide-react";

// export default function SkillsPage() {
//   const [activeCategory, setActiveCategory] = useState("all");

//   const skills = [
//     {
//       category: "Frontend",
//       icon: Code2,
//       color: "from-blue-500 to-cyan-500",
//       bgColor: "bg-blue-50",
//       items: [
//         { name: "React & Next.js", level: 95, icon: "⚛️" },
//         { name: "TypeScript", level: 70, icon: "📘" },
//         { name: "JavaScript", level: 90, icon: "💛" },
//         { name: "Tailwind CSS", level: 90, icon: "🎨" },
//         { name: "Angular", level: 80, icon: "🅰️" },
//         { name: "React Native", level: 90, icon: "📱" },
//       ],
//     },
//     {
//       category: "Backend",
//       icon: Server,
//       color: "from-green-500 to-emerald-500",
//       bgColor: "bg-green-50",
//       items: [
//         { name: "Node.js & Express", level: 88, icon: "🟢" },
//         { name: "Database Design", level: 85, icon: "🗄️" },
//         { name: "RESTful APIs", level: 90, icon: "🔌" },
//         { name: "SQL and noSql", level: 82, icon: "🍃" },
//       ],
//     },
//     {
//       category: "CMS & Tools",
//       icon: Layers,
//       color: "from-purple-500 to-pink-500",
//       bgColor: "bg-purple-50",
//       items: [
//         { name: "Sanity CMS", level: 88, icon: "📝" },
//         { name: "Git & GitHub", level: 92, icon: "🔀" },
//         { name: "Responsive Design", level: 95, icon: "📐" },
//         { name: "Performance Optimization", level: 85, icon: "⚡" },
//       ],
//     },
//     {
//       category: "AI & Emerging Tech",
//       icon: Brain,
//       color: "from-orange-500 to-red-500",
//       bgColor: "bg-orange-50",
//       items: [
//         { name: "Prompt Engineering", level: 90, icon: "🤖" },
//         { name: "AI Integration", level: 85, icon: "🧠" },

//         { name: "Chatbot Development", level: 82, icon: "💬" },
//       ],
//     },
//   ];

//   const categories = ["all", ...skills.map((s) => s.category.toLowerCase())];

//   const filteredSkills =
//     activeCategory === "all"
//       ? skills
//       : skills.filter((s) => s.category.toLowerCase() === activeCategory);

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.5 },
//     },
//   };

//   return (
//     <div className="min-h-screen bg-linear-to-br from-slate-50 via-indigo-50 to-purple-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
//         <motion.div
//           initial={{ opacity: 0, y: -30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-12"
//         >
//           <h1 className="text-5xl font-bold text-gray-900 mb-4">
//             My Skills & Expertise
//           </h1>
//           <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//             A comprehensive overview of my technical skills and proficiency
//             levels
//           </p>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2 }}
//           className="flex flex-wrap justify-center gap-3 mb-12"
//         >
//           {categories.map((category) => (
//             <motion.button
//               key={category}
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => setActiveCategory(category)}
//               className={`px-6 py-3 rounded-full font-semibold transition-all ${
//                 activeCategory === category
//                   ? "bg-linear-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
//                   : "bg-white text-gray-700 hover:bg-gray-50 shadow"
//               }`}
//             >
//               {category.charAt(0).toUpperCase() + category.slice(1)}
//             </motion.button>
//           ))}
//         </motion.div>

//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           animate="visible"
//           className="grid md:grid-cols-2 gap-8"
//         >
//           {filteredSkills.map((skillGroup, idx) => {
//             const Icon = skillGroup.icon;
//             return (
//               <motion.div
//                 key={skillGroup.category}
//                 variants={itemVariants}
//                 className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100"
//               >
//                 <div className={`bg-linear-r ${skillGroup.color} p-6`}>
//                   <div className="flex items-center space-x-3">
//                     <div className="bg-white bg-opacity-20 backdrop-blur-sm p-3 rounded-lg">
//                       <Icon className="w-8 h-8 text-white" />
//                     </div>
//                     <h2 className="text-2xl font-bold text-white">
//                       {skillGroup.category}
//                     </h2>
//                   </div>
//                 </div>

//                 <div className="p-6 space-y-5">
//                   {skillGroup.items.map((skill, skillIdx) => (
//                     <motion.div
//                       key={skill.name}
//                       initial={{ opacity: 0, x: -20 }}
//                       animate={{ opacity: 1, x: 0 }}
//                       transition={{ delay: idx * 0.1 + skillIdx * 0.05 }}
//                     >
//                       <div className="flex items-center justify-between mb-2">
//                         <div className="flex items-center space-x-2">
//                           <span className="text-2xl">{skill.icon}</span>
//                           <span className="font-semibold text-gray-800">
//                             {skill.name}
//                           </span>
//                         </div>
//                         <span className="text-sm font-bold text-indigo-600">
//                           {skill.level}%
//                         </span>
//                       </div>
//                       <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
//                         <motion.div
//                           initial={{ width: 0 }}
//                           animate={{ width: `${skill.level}%` }}
//                           transition={{
//                             duration: 1,
//                             delay: idx * 0.1 + skillIdx * 0.05,
//                             ease: [0.4, 0, 0.2, 1],
//                           }}
//                           className={`h-full bg-linear-to-r ${skillGroup.color} rounded-full`}
//                         />
//                       </div>
//                     </motion.div>
//                   ))}
//                 </div>
//               </motion.div>
//             );
//           })}
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.6 }}
//           className="mt-12 bg-linear-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white"
//         >
//           <div className="text-center">
//             <Sparkles className="w-12 h-12 mx-auto mb-4" />
//             <h3 className="text-2xl font-bold mb-3">Continuous Learning</h3>
//             <p className="text-indigo-100 max-w-2xl mx-auto">
//               I'm constantly expanding my skill set and staying up-to-date with
//               the latest technologies. Currently exploring advanced AI
//               integration, java backend, and modern DevOps practices.
//             </p>
//           </div>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.8 }}
//           className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4"
//         >
//           {[
//             { label: "Years Experience", value: "3+" },
//             { label: "Projects Completed", value: "15+" },
//             { label: "Technologies", value: "8+" },
//           ].map((stat, idx) => (
//             <motion.div
//               key={stat.label}
//               whileHover={{ scale: 1.05 }}
//               className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100"
//             >
//               <div className="text-3xl mb-2"></div>
//               <div className="text-3xl font-bold text-indigo-600 mb-1">
//                 {stat.value}
//               </div>
//               <div className="text-sm text-gray-600">{stat.label}</div>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </div>
//   );
// }
//
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Sparkles,
  Smartphone,
  Server,
  Palette,
  Brain,
  Layers,
  GitBranch,
  MessageSquare,
  Zap,
  Layout,
  Share2,
  Bot,
  BarChart3,
  Leaf,
  Boxes,
  Heart,
  Rocket,
  Monitor,
  Users,
} from "lucide-react";

export default function SkillsPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const skills = [
    {
      category: "Frontend",
      icon: Code2,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      items: [
        { name: "React & Next.js", level: 95, icon: Code2 },
        { name: "TypeScript", level: 90, icon: Code2 },
        { name: "JavaScript", level: 95, icon: Code2 },
        { name: "Tailwind CSS", level: 90, icon: Palette },
        { name: "Angular", level: 80, icon: Boxes },
        { name: "React Native", level: 85, icon: Smartphone },
      ],
    },
    {
      category: "Backend",
      icon: Server,
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-50",
      items: [
        { name: "Node.js & Express", level: 88, icon: Server },
        { name: "Database Design", level: 85, icon: Database },
        { name: "RESTful APIs", level: 90, icon: Share2 },
        { name: "Sql and noSql", level: 82, icon: Leaf },
      ],
    },
    {
      category: "CMS & Tools",
      icon: Layers,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      items: [
        { name: "Sanity CMS", level: 88, icon: Layers },
        { name: "Git & GitHub", level: 92, icon: GitBranch },
        { name: "Responsive Design", level: 95, icon: Layout },
        { name: "Performance Optimization", level: 85, icon: Zap },
      ],
    },
    {
      category: "AI & Emerging Tech",
      icon: Brain,
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-50",
      items: [
        { name: "Prompt Engineering", level: 90, icon: Bot },
        { name: "AI Integration", level: 85, icon: Brain },

        { name: "Chatbot Development", level: 82, icon: MessageSquare },
      ],
    },
  ];

  const categories = ["all", ...skills.map((s) => s.category.toLowerCase())];

  const filteredSkills =
    activeCategory === "all"
      ? skills
      : skills.filter((s) => s.category.toLowerCase() === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            My Skills & Expertise
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and proficiency
            levels
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                activeCategory === category
                  ? "bg-linear-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-gray-50 shadow"
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 gap-8"
        >
          {filteredSkills.map((skillGroup, idx) => {
            const Icon = skillGroup.icon;
            return (
              <motion.div
                key={skillGroup.category}
                variants={itemVariants}
                className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100"
              >
                <div className={`bg-gradient-to-r ${skillGroup.color} p-6`}>
                  <div className="flex items-center space-x-3">
                    <div className="bg-white bg-opacity-20 backdrop-blur-sm p-3 rounded-lg">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">
                      {skillGroup.category}
                    </h2>
                  </div>
                </div>

                <div className="p-6 space-y-5">
                  {skillGroup.items.map((skill, skillIdx) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 + skillIdx * 0.05 }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <skill.icon className="w-5 h-5 text-indigo-600" />
                          <span className="font-semibold text-gray-800">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-sm font-bold text-indigo-600">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{
                            duration: 1,
                            delay: idx * 0.1 + skillIdx * 0.05,
                            ease: [0.4, 0, 0.2, 1],
                          }}
                          className={`h-full bg-linear-to-r ${skillGroup.color} rounded-full`}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white"
        >
          <div className="text-center">
            <Sparkles className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-3">Continuous Learning</h3>
            <p className="text-indigo-100 max-w-2xl mx-auto">
              I'm constantly expanding my skill set and staying up-to-date with
              the latest technologies. Currently exploring advanced AI
              integration, cloud architecture, and modern DevOps practices.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: "Years Experience", value: "3+", icon: Rocket },
            { label: "Projects Completed", value: "10+", icon: Sparkles },
            { label: "Technologies", value: "8+", icon: Monitor },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100"
            >
              <stat.icon className="w-10 h-10 mx-auto mb-2 text-indigo-600" />
              <div className="text-3xl font-bold text-indigo-600 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
