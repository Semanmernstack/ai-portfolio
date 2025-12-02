// import React from "react";

// export default function page() {
//   return (
//     <div className="p-8">
//       <h1 className="text-3xl font-bold mb-4">Projects</h1>
//       <ul className="list-disc list-inside space-y-2">
//         <li>Portfolio Website - Built with Next.js and Tailwind</li>
//         <li>E-commerce Store - React & Node.js backend</li>
//         <li>AI Chatbot - Integrated with Vercel AI SDK</li>
//       </ul>
//     </div>
//   );
// }
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Truck,
  Bot,
  Mail,
  Share2,
  Bus,
  UtensilsCrossed,
  ImagePlus,
  Gem,
  Database,
  MessageSquare,
  Code2,
  Sparkles,
  ChevronRight,
  Layers,
  CreditCard,
  MapPin,
  BarChart3,
  Shield,
  Zap,
  Users,
  Package,
  Smartphone,
  Globe,
  LucideIcon,
} from "lucide-react";

// TypeScript Interfaces
interface Technology {
  name: string;
  icon: LucideIcon;
}

interface Project {
  id: number;
  title: string;
  category: string;
  type: string;
  platform: string;
  description: string;
  detailedDescription: string;
  icon: LucideIcon;
  gradient: string;
  bgGradient: string;
  technologies: Technology[];
  features: string[];
}

type Category =
  | "all"
  | "Enterprise"
  | "Mobile"
  | "E-Commerce"
  | "Social"
  | "Communication"
  | "Booking"
  | "Food Tech";

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filterCategory, setFilterCategory] = useState<Category>("all");

  const projects: Project[] = [
    {
      id: 1,
      title: "Multi-Vendor E-Commerce Platform",
      category: "Enterprise",
      type: "Full Stack",
      platform: "Web & Mobile",
      description:
        "A comprehensive multi-vendor marketplace with real-time order tracking, vendor dashboards, and advanced analytics.",
      detailedDescription:
        "Built a complete e-commerce ecosystem enabling multiple vendors to manage their stores, process payments, and track deliveries in real-time. The platform includes sophisticated analytics dashboards for both vendors and administrators.",
      icon: ShoppingCart,
      gradient: "from-purple-600 to-pink-600",
      bgGradient: "from-purple-50 to-pink-50",
      technologies: [
        { name: "Next.js", icon: Code2 },
        { name: "Redux", icon: Database },
        { name: "Stripe", icon: CreditCard },
        { name: "PostgreSQL", icon: Database },
        { name: "Google Maps", icon: MapPin },
        { name: "Tookan API", icon: Truck },
        { name: "NextAuth", icon: Shield },
        { name: "Firebase", icon: Zap },
      ],
      features: [
        "Multi-vendor dashboard with analytics",
        "Real-time order tracking with Google Maps",
        "Stripe payment integration",
        "Live delivery cost calculation",
        "Vendor performance metrics",
        "Customer review system",
        "Inventory management",
        "Push notifications",
      ],
    },
    {
      id: 2,
      title: "On-Demand Delivery Mobile App",
      category: "Mobile",
      type: "Full Stack",
      platform: "iOS & Android",
      description:
        "Real-time delivery application with live tracking, multiple payment options, and instant notifications.",
      detailedDescription:
        "Developed a cross-platform delivery app using React Native with real-time GPS tracking, multiple payment gateways, and push notifications for order updates.",
      icon: Truck,
      gradient: "from-blue-600 to-cyan-600",
      bgGradient: "from-blue-50 to-cyan-50",
      technologies: [
        { name: "React Native", icon: Smartphone },
        { name: "Google Maps", icon: MapPin },
        { name: "Stripe", icon: CreditCard },
        { name: "Klarna", icon: CreditCard },
        { name: "Google Pay", icon: CreditCard },
        { name: "Tookan API", icon: Truck },
        { name: "Firebase", icon: Zap },
      ],
      features: [
        "Live GPS tracking for deliveries",
        "Multiple payment gateways",
        "Real-time notifications",
        "Dynamic delivery cost calculation",
        "Driver rating system",
        "Order history tracking",
        "In-app chat support",
      ],
    },
    {
      id: 3,
      title: "AI-Powered Customer Support Chatbot",
      category: "AI",
      type: "Full Stack",
      platform: "Web",
      description:
        "Intelligent chatbot leveraging OpenAI to provide instant customer support and query resolution.",
      detailedDescription:
        "Created an AI chatbot integrated with OpenAI API and Vercel AI SDK to handle customer queries, provide product recommendations, and assist with order management. Implemented vector embeddings for enhanced context understanding.",
      icon: Bot,
      gradient: "from-green-600 to-emerald-600",
      bgGradient: "from-green-50 to-emerald-50",
      technologies: [
        { name: "Next.js", icon: Code2 },
        { name: "React", icon: Code2 },
        { name: "OpenAI", icon: Bot },
        { name: "Vercel AI SDK", icon: Sparkles },
        { name: "Vector Embeddings", icon: Database },
      ],
      features: [
        "Natural language processing",
        "Context-aware responses",
        "Product recommendation engine",
        "Multi-language support",
        "Chat history management",
        "Sentiment analysis",
        "Admin dashboard for insights",
      ],
    },
    {
      id: 4,
      title: "Gmail Clone Application",
      category: "Enterprise",
      type: "Full Stack",
      platform: "Web",
      description:
        "Full-featured email client with advanced filtering, search, and organization capabilities..",
      detailedDescription:
        "Replicated Gmail's core functionality with modern UI/UX, including email composition, threading, labels, and powerful search features using Redux Toolkit for state management.",
      icon: Mail,
      gradient: "from-red-600 to-orange-600",
      bgGradient: "from-red-50 to-orange-50",
      technologies: [
        { name: "Next.js", icon: Code2 },
        { name: "React", icon: Code2 },
        { name: "Redux Toolkit", icon: Database },
        { name: "Firebase", icon: Zap },
      ],
      features: [
        "Email threading and conversations",
        "Advanced search and filters",
        "Label and category management",
        "Rich text editor",
        "Attachment handling",
        "Spam detection",
        "Keyboard shortcuts",
      ],
    },
    {
      id: 5,
      title: "Social Media Platform",
      category: "Social",
      type: "Full Stack",
      platform: "Web",
      description:
        "Feature-rich social networking platform with real-time updates and media sharing.",
      detailedDescription:
        "Built a complete social media application with posts, stories, messaging, notifications, and user profiles with Firebase as the backend infrastructure.",
      icon: Share2,
      gradient: "from-indigo-600 to-purple-600",
      bgGradient: "from-indigo-50 to-purple-50",
      technologies: [
        { name: "React", icon: Code2 },
        { name: "Next.js", icon: Code2 },
        { name: "Redux", icon: Database },
        { name: "Firebase Auth", icon: Shield },
        { name: "Firebase Storage", icon: Database },
        { name: "Firebase Realtime DB", icon: Zap },
      ],
      features: [
        "User profiles and timelines",
        "Post creation with media",
        "Real-time notifications",
        "Stories feature",
        "Like, comment, and share",
        "Follow/unfollow system",
        "Direct messaging",
      ],
    },
    {
      id: 6,
      title: "Real-Time Chat Application",
      category: "Communication",
      type: "Full Stack",
      platform: "Web",
      description:
        "Enterprise-grade messaging platform with real-time communication and collaboration features.",
      detailedDescription:
        "Developed a Slack-like chat application with real-time messaging, channels, file sharing, and user authentication using Clerk for authentication management.",
      icon: MessageSquare,
      gradient: "from-teal-600 to-cyan-600",
      bgGradient: "from-teal-50 to-cyan-50",
      technologies: [
        { name: "React", icon: Code2 },
        { name: "Next.js", icon: Code2 },
        { name: "Redux", icon: Database },
        { name: "Clerk", icon: Shield },
        { name: "Firebase", icon: Zap },
      ],
      features: [
        "Real-time messaging",
        "Public and private channels",
        "Direct messaging",
        "File sharing",
        "Online status indicators",
        "Message reactions",
        "Thread conversations",
      ],
    },
    {
      id: 7,
      title: "Transportation Booking System",
      category: "Booking",
      type: "Full Stack",
      platform: "Web",
      description:
        "Comprehensive booking platform for transportation services with payment integration.",
      detailedDescription:
        "Created a booking system for transportation services with real-time availability, dynamic pricing, route optimization, and secure payment processing.",
      icon: Bus,
      gradient: "from-yellow-600 to-orange-600",
      bgGradient: "from-yellow-50 to-orange-50",
      technologies: [
        { name: "React", icon: Code2 },
        { name: "Next.js", icon: Code2 },
        { name: "Stripe", icon: CreditCard },
        { name: "Google Maps", icon: MapPin },
      ],
      features: [
        "Real-time availability checking",
        "Route optimization",
        "Dynamic pricing",
        "Payment processing",
        "Booking management",
        "Customer notifications",
        "Driver assignment",
      ],
    },
    {
      id: 8,
      title: "Food Vendor Ordering Platform",
      category: "Food Tech",
      type: "Full Stack",
      platform: "Web",
      description:
        "Restaurant ordering system with WhatsApp integration for seamless order management.",
      detailedDescription:
        "Built a food ordering platform allowing customers to browse menus, place orders, and complete transactions with WhatsApp order notifications for vendors.",
      icon: UtensilsCrossed,
      gradient: "from-rose-600 to-pink-600",
      bgGradient: "from-rose-50 to-pink-50",
      technologies: [
        { name: "React", icon: Code2 },
        { name: "Next.js", icon: Code2 },
        { name: "WhatsApp ", icon: MessageSquare },
        { name: "Stripe", icon: CreditCard },
      ],
      features: [
        "Menu management system",
        "WhatsApp order integration",
        "Payment processing",
        "Order tracking",
        "Customer reviews",
        "Delivery scheduling",
        "Kitchen display system",
      ],
    },
    {
      id: 9,
      title: "AI Image Generation Studio",
      category: "communication",
      type: "Full Stack",
      platform: "Web",
      description:
        "Creative tool leveraging OpenAI's DALL-E for AI-powered image generation and editing.",
      detailedDescription:
        "Developed an image generation platform using OpenAI's DALL-E API with advanced prompt engineering, image manipulation features, and gallery management.",
      icon: ImagePlus,
      gradient: "from-violet-600 to-purple-600",
      bgGradient: "from-violet-50 to-purple-50",
      technologies: [
        { name: "React", icon: Code2 },
        { name: "Next.js", icon: Code2 },
        { name: "OpenAI", icon: Bot },
        { name: "DALL-E", icon: ImagePlus },
      ],
      features: [
        "AI image generation",
        "Prompt engineering interface",
        "Image editing tools",
        "Style transfer",
        "Batch generation",
        "Gallery management",
        "Export in multiple formats",
      ],
    },
    {
      id: 10,
      title: "Luxury Jewelry E-Commerce",
      category: "E-Commerce",
      type: "Full Stack",
      platform: "Web",
      description:
        "Premium jewelry store with Sanity CMS backend for seamless content management.",
      detailedDescription:
        "Created an elegant e-commerce platform for a jewelry brand with Sanity CMS for easy product management, stunning frontend experience, and secure payment processing.",
      icon: Gem,
      gradient: "from-amber-600 to-yellow-600",
      bgGradient: "from-amber-50 to-yellow-50",
      technologies: [
        { name: "React", icon: Code2 },
        { name: "Next.js", icon: Code2 },
        { name: "Sanity CMS", icon: Layers },
        { name: "Stripe", icon: CreditCard },
      ],
      features: [
        "Product catalog with variants",
        "High-quality image galleries",
        "Custom product filtering",
        "Wishlist functionality",
        "Secure checkout",
        "Order tracking",
        "CMS for easy updates",
      ],
    },
  ];

  const categories: Category[] = [
    "all",
    "Enterprise",
    "Mobile",
    "E-Commerce",
    "Social",
    "Communication",
    "Booking",
    "Food Tech",
  ];

  const filteredProjects =
    filterCategory === "all"
      ? projects
      : projects.filter((p) => p.category === filterCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
            Full-stack applications showcasing enterprise-level solutions, AI
            integration, and modern web technologies with proven results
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
              onClick={() => setFilterCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                filterCategory === category
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-gray-50 shadow"
              }`}
            >
              {category === "all" ? "All Projects" : category}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        >
          {filteredProjects.map((project) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div
                  className={`bg-gradient-to-r ${project.gradient} p-6 relative overflow-hidden`}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
                  <div className="relative z-10">
                    <Icon className="w-12 h-12 text-white mb-3" />
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-white bg-white bg-opacity-20 px-3 py-1 rounded-full">
                        {project.type}
                      </span>
                      <span className="text-sm font-semibold text-white bg-white bg-opacity-20 px-3 py-1 rounded-full">
                        {project.platform}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, idx) => {
                      const TechIcon = tech.icon;
                      return (
                        <div
                          key={idx}
                          className="flex items-center space-x-1 bg-gray-100 px-3 py-1 rounded-full text-xs font-semibold text-gray-700"
                        >
                          <TechIcon className="w-3 h-3" />
                          <span>{tech.name}</span>
                        </div>
                      );
                    })}
                    {project.technologies.length > 3 && (
                      <div className="flex items-center bg-indigo-100 px-3 py-1 rounded-full text-xs font-semibold text-indigo-700">
                        +{project.technologies.length - 3} more
                      </div>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ x: 5 }}
                    className="flex items-center space-x-2 text-indigo-600 font-semibold"
                  >
                    <span>View Details</span>
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <Package className="w-12 h-12 mx-auto mb-3" />
              <h3 className="text-3xl font-bold mb-2">10+</h3>
              <p className="text-indigo-100">Enterprise Projects</p>
            </div>
            <div>
              <Code2 className="w-12 h-12 mx-auto mb-3" />
              <h3 className="text-3xl font-bold mb-2">Full Stack</h3>
              <p className="text-indigo-100">Development Expertise</p>
            </div>
            <div>
              <Sparkles className="w-12 h-12 mx-auto mb-3" />
              <h3 className="text-3xl font-bold mb-2">AI Integrated</h3>
              <p className="text-indigo-100">Modern Solutions</p>
            </div>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`bg-gradient-to-r ${selectedProject.gradient} p-8 relative`}
              >
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 bg-white bg-opacity-20 hover:bg-opacity-30 text-white rounded-full p-2 transition-all"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
                {(() => {
                  const ProjectIcon = selectedProject.icon;
                  return <ProjectIcon className="w-16 h-16 text-white mb-4" />;
                })()}
                <h2 className="text-3xl font-bold text-white mb-2">
                  {selectedProject.title}
                </h2>
                <p className="text-indigo-100 text-lg">
                  {selectedProject.detailedDescription}
                </p>
              </div>

              <div className="p-8">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <Code2 className="w-6 h-6 mr-2 text-indigo-600" />
                    Technologies Used
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {selectedProject.technologies.map((tech, idx) => {
                      const TechIcon = tech.icon;
                      return (
                        <div
                          key={idx}
                          className="flex items-center space-x-2 bg-gray-50 p-3 rounded-lg border border-gray-200"
                        >
                          <TechIcon className="w-5 h-5 text-indigo-600" />
                          <span className="font-semibold text-gray-700 text-sm">
                            {tech.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <Sparkles className="w-6 h-6 mr-2 text-indigo-600" />
                    Key Features
                  </h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {selectedProject.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-start space-x-2 bg-linear-to-r from-indigo-50 to-purple-50 p-3 rounded-lg"
                      >
                        <ChevronRight className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={`bg-gradient-to-r ${selectedProject.bgGradient} p-6 rounded-xl border-2 border-gray-200`}
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center">
                    <BarChart3 className="w-6 h-6 mr-2 text-indigo-600" />
                    Impact
                  </h3>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
