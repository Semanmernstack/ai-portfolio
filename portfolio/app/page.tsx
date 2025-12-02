// "use client";
// import React, { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import {
//   Github,
//   Linkedin,
//   Mail,
//   MessageCircle,
//   Code,
//   Database,
//   Brain,
//   Server,
// } from "lucide-react";
// import ChatWidget from "./components/ChatWidget";

// export default function PortfolioHome() {
//   const [text, setText] = useState("");
//   const [isDeleting, setIsDeleting] = useState(false);
//   const [loopNum, setLoopNum] = useState(0);
//   const [typingSpeed, setTypingSpeed] = useState(150);

//   const skills = [
//     "React Developer",
//     "Next.js Expert",
//     "Full Stack Developer",
//     "Database Architect",
//     "AI Integration Specialist",
//   ];

//   useEffect(() => {
//     const handleType = () => {
//       const current = loopNum % skills.length;
//       const fullText = skills[current];

//       setText(
//         isDeleting
//           ? fullText.substring(0, text.length - 1)
//           : fullText.substring(0, text.length + 1)
//       );

//       setTypingSpeed(isDeleting ? 50 : 150);

//       if (!isDeleting && text === fullText) {
//         setTimeout(() => setIsDeleting(true), 2000);
//       } else if (isDeleting && text === "") {
//         setIsDeleting(false);
//         setLoopNum(loopNum + 1);
//       }
//     };

//     const timer = setTimeout(handleType, typingSpeed);
//     return () => clearTimeout(timer);
//   }, [text, isDeleting, loopNum, typingSpeed, skills]);

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.2,
//         delayChildren: 0.3,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.6 },
//     },
//   };

//   const socialLinks = [
//     {
//       name: "GitHub",
//       icon: <Github className="w-6 h-6" />,
//       url: "https://github.com/yourusername",
//       color: "hover:text-gray-900 dark:hover:text-white",
//     },
//     {
//       name: "LinkedIn",
//       icon: <Linkedin className="w-6 h-6" />,
//       url: "https://linkedin.com/in/yourusername",
//       color: "hover:text-blue-600",
//     },
//     {
//       name: "Email",
//       icon: <Mail className="w-6 h-6" />,
//       url: "mailto:your.email@example.com",
//       color: "hover:text-red-500",
//     },
//     {
//       name: "WhatsApp",
//       icon: <MessageCircle className="w-6 h-6" />,
//       url: "https://wa.me/1234567890",
//       color: "hover:text-green-500",
//     },
//   ];

//   const expertiseAreas = [
//     {
//       icon: <Code className="w-8 h-8" />,
//       title: "Frontend Development",
//       desc: "React & Next.js",
//     },
//     {
//       icon: <Server className="w-8 h-8" />,
//       title: "Backend Development",
//       desc: "Node.js & APIs",
//     },
//     {
//       icon: <Database className="w-8 h-8" />,
//       title: "Database Design",
//       desc: "SQL & NoSQL",
//     },
//     {
//       icon: <Brain className="w-8 h-8" />,
//       title: "AI Integration",
//       desc: "Modern AI Solutions",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-linear-to-br from-gray-900 via-blue-900 to-gray-900 text-white overflow-hidden">
//       {/* Animated background particles */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {[...Array(20)].map((_, i) => (
//           <motion.div
//             key={i}
//             className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-20"
//             animate={{
//               x:
//                 typeof window !== "undefined"
//                   ? [
//                       Math.random() * window.innerWidth,
//                       Math.random() * window.innerWidth,
//                     ]
//                   : [0, 0],
//               y:
//                 typeof window !== "undefined"
//                   ? [
//                       Math.random() * window.innerHeight,
//                       Math.random() * window.innerHeight,
//                     ]
//                   : [0, 0],
//             }}
//             transition={{
//               duration: Math.random() * 10 + 10,
//               repeat: Infinity,
//               repeatType: "reverse",
//             }}
//             style={{
//               left: Math.random() * 100 + "%",
//               top: Math.random() * 100 + "%",
//             }}
//           />
//         ))}
//       </div>

//       <div className="relative z-10">
//         {/* Hero Section */}
//         <motion.div
//           className="container mx-auto px-6 pt-32 pb-20"
//           variants={containerVariants}
//           initial="hidden"
//           animate="visible"
//         >
//           <div className="max-w-4xl mx-auto text-center">
//             <motion.div variants={itemVariants}>
//               <motion.h2
//                 className="text-xl md:text-2xl font-light text-blue-300 mb-4"
//                 initial={{ opacity: 0, x: -50 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.8 }}
//               >
//                 Hello, I'm
//               </motion.h2>
//             </motion.div>

//             {/* Profile Image - Replace /images/profile.jpg with your actual image path */}
//             <motion.div variants={itemVariants} className="mb-6">
//               <img
//                 src="/portfolio.jpeg"
//                 alt="Oluwaseyi Abejide Mustapha"
//                 className="w-48 h-48 rounded-full mx-auto border-4 border-blue-400 shadow-2xl shadow-blue-500/50 object-cover"
//               />
//             </motion.div>

//             <motion.h1
//               className="text-5xl md:text-7xl font-bold mb-6 text-amber-300"
//               variants={itemVariants}
//             >
//               Oluwaseyi Abejide Mustapha
//             </motion.h1>

//             <motion.div
//               className="text-2xl md:text-4xl font-semibold text-gray-300 mb-8 h-16"
//               variants={itemVariants}
//             >
//               <span className="text-blue-400">{text}</span>
//               <span className="animate-blink text-blue-400">|</span>
//             </motion.div>

//             <motion.p
//               className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
//               variants={itemVariants}
//             >
//               Full Stack Developer specializing in building exceptional digital
//               experiences with cutting-edge technologies and AI-powered
//               solutions.
//             </motion.p>

//             {/* Social Links */}
//             <motion.div
//               className="flex justify-center gap-6 mb-16"
//               variants={itemVariants}
//             >
//               {socialLinks.map((link, index) => (
//                 <motion.a
//                   key={link.name}
//                   href={link.url}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className={`p-4 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 transition-all duration-300 ${link.color}`}
//                   whileHover={{ scale: 1.1, y: -5 }}
//                   whileTap={{ scale: 0.95 }}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.8 + index * 0.1 }}
//                 >
//                   {link.icon}
//                 </motion.a>
//               ))}
//             </motion.div>

//             {/* CTA Buttons */}
//             <motion.div
//               className="flex flex-wrap justify-center gap-4 mb-20"
//               variants={itemVariants}
//             >
//               <motion.button
//                 className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-full font-semibold text-lg transition-colors duration-300 shadow-lg shadow-blue-500/50"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 View My Work
//               </motion.button>
//               {/* Resume Download Button - Replace /resume.pdf with your actual resume path */}
//               <motion.a
//                 href="/mycv.docx"
//                 download="Oluwaseyi_Mustapha_Resume.pdf"
//                 className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-full font-semibold text-lg transition-all duration-300 inline-block"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 Download Resume
//               </motion.a>
//             </motion.div>
//           </div>

//           {/* Expertise Grid */}
//           <motion.div
//             className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
//             variants={containerVariants}
//           >
//             {expertiseAreas.map((area, index) => (
//               <motion.div
//                 key={area.title}
//                 className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300"
//                 variants={itemVariants}
//                 whileHover={{ y: -10, scale: 1.02 }}
//               >
//                 <motion.div
//                   className="text-blue-400 mb-4"
//                   whileHover={{ rotate: 360 }}
//                   transition={{ duration: 0.6 }}
//                 >
//                   {area.icon}
//                 </motion.div>
//                 <h3 className="text-xl font-bold mb-2">{area.title}</h3>
//                 <p className="text-gray-400">{area.desc}</p>
//               </motion.div>
//             ))}
//           </motion.div>
//         </motion.div>

//         {/* Scroll Indicator */}
//         <motion.div
//           className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
//           animate={{ y: [0, 10, 0] }}
//           transition={{ duration: 1.5, repeat: Infinity }}
//         >
//           <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
//             <motion.div
//               className="w-1.5 h-2 bg-white rounded-full mt-2"
//               animate={{ y: [0, 12, 0] }}
//               transition={{ duration: 1.5, repeat: Infinity }}
//             />
//           </div>
//         </motion.div>
//       </div>

//       <style jsx>{`
//         @keyframes blink {
//           0%,
//           100% {
//             opacity: 1;
//           }
//           50% {
//             opacity: 0;
//           }
//         }
//         .animate-blink {
//           animation: blink 1s infinite;
//         }
//       `}</style>
//       <ChatWidget />
//     </div>
//   );
// }

"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Code,
  Database,
  Brain,
  Server,
} from "lucide-react";
import ChatWidget from "./components/ChatWidget";

export default function PortfolioHome() {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const [particles, setParticles] = useState<
    { left: string; top: string; x: number[]; y: number[]; duration: number }[]
  >([]);

  const skills = [
    "React Developer",
    "Next.js Expert",
    "Full Stack Developer",
    "Database Architect",
    "AI Integration Specialist",
  ];

  useEffect(() => {
    const handleType = () => {
      const current = loopNum % skills.length;
      const fullText = skills[current];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, skills]);

  // ✅ Generate particles only in the browser after mount
  useEffect(() => {
    const createParticles = () =>
      [...Array(20)].map(() => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        x: [
          Math.random() * window.innerWidth,
          Math.random() * window.innerWidth,
        ],
        y: [
          Math.random() * window.innerHeight,
          Math.random() * window.innerHeight,
        ],
        duration: Math.random() * 10 + 10,
      }));
    setParticles(createParticles());
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const socialLinks = [
    {
      name: "GitHub",
      icon: <Github className="w-6 h-6" />,
      url: "https://github.com/Semanmernstack",
      color: "hover:text-gray-900 dark:hover:text-white",
    },
    {
      name: "LinkedIn",
      icon: <Linkedin className="w-6 h-6" />,
      url: "https://www.linkedin.com/in/seyi-abejide-956423bb",
      color: "hover:text-blue-600",
    },
    {
      name: "Email",
      icon: <Mail className="w-6 h-6" />,
      url: "https://mail.google.com/mail/?view=cm&fs=1&to=abejidemustapha@gmail.com",
      color: "hover:text-red-500",
    },
    {
      name: "WhatsApp",
      icon: <MessageCircle className="w-6 h-6" />,
      url: "https://wa.me/2349028395803",
      color: "hover:text-green-500",
    },
  ];

  const expertiseAreas = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Frontend Development",
      desc: "React & Next.js",
    },
    {
      icon: <Server className="w-8 h-8" />,
      title: "Backend Development",
      desc: "Node.js & APIs",
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Database Design",
      desc: "SQL & NoSQL",
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Integration",
      desc: "Modern AI Solutions",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white overflow-hidden relative">
      {/* ✅ Animated background particles (client-only) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-20"
            style={{ left: p.left, top: p.top }}
            animate={{ x: p.x, y: p.y }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        <motion.div
          className="container mx-auto px-6 pt-32 pb-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="max-w-4xl mx-auto text-center">
            <motion.div variants={itemVariants}>
              <motion.h2
                className="text-xl md:text-2xl font-light text-blue-300 mb-4"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                Hello, I'm
              </motion.h2>
            </motion.div>

            {/* Profile Image */}
            <motion.div variants={itemVariants} className="mb-6">
              <img
                src="/portfolio.jpeg"
                alt="Oluwaseyi Abejide Mustapha"
                className="w-48 h-48 rounded-full mx-auto border-4 border-blue-400 shadow-2xl shadow-blue-500/50 object-cover"
              />
            </motion.div>

            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6 text-amber-300"
              variants={itemVariants}
            >
              Oluwaseyi Abejide Mustapha
            </motion.h1>

            <motion.div
              className="text-2xl md:text-4xl font-semibold text-gray-300 mb-8 h-16"
              variants={itemVariants}
            >
              <span className="text-blue-400">{text}</span>
              <span className="animate-blink text-blue-400">|</span>
            </motion.div>

            <motion.p
              className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
              variants={itemVariants}
            >
              Full Stack Developer specializing in building exceptional digital
              experiences with cutting-edge technologies and AI-powered
              solutions.
            </motion.p>

            {/* Social Links */}
            <motion.div
              className="flex justify-center gap-6 mb-16"
              variants={itemVariants}
            >
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-4 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 transition-all duration-300 ${link.color}`}
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  {link.icon}
                </motion.a>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap justify-center gap-4 mb-20"
              variants={itemVariants}
            >
              <motion.a
                href="/projects"
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-full font-semibold text-lg transition-colors duration-300 shadow-lg shadow-blue-500/50"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View My Work
              </motion.a>
              <motion.a
                href="/mycv.docx"
                download="Oluwaseyi_Mustapha_Resume.pdf"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-full font-semibold text-lg transition-all duration-300 inline-block"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Download Resume
              </motion.a>
            </motion.div>
          </div>

          {/* Expertise Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
            variants={containerVariants}
          >
            {expertiseAreas.map((area, index) => (
              <motion.div
                key={area.title}
                className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300"
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <motion.div
                  className="text-blue-400 mb-4"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {area.icon}
                </motion.div>
                <h3 className="text-xl font-bold mb-2">{area.title}</h3>
                <p className="text-gray-400">{area.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <motion.div
              className="w-1.5 h-2 bg-white rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>

      {/* Blink animation */}
      <style jsx>{`
        @keyframes blink {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0;
          }
        }
        .animate-blink {
          animation: blink 1s infinite;
        }
      `}</style>

      <ChatWidget />
    </div>
  );
}
