// import { ConvexHttpClient } from "convex/browser";
// import { api } from "@/convex/_generated/api";
// const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

// const knowledgeBase = [
//   {
//     title: "About Oluwaseyi",
//     content:
//       "Oluwaseyi Abejide Mustapha is a Full Stack Developer with 3+ years of experience. He specializes in React & Next.js development, AI-powered solutions, e-commerce platforms with payment integrations, real-time applications with Firebase, and database architecture. He has delivered 10+ enterprise-level projects across various industries.",
//     category: "profile",
//     keywords: [
//       "about",
//       "background",
//       "experience",
//       "who",
//       "introduce",
//       "developer",
//     ],
//   },
//   {
//     title: "Technical Skills - Frontend",
//     content:
//       "Frontend skills: React & Next.js (95%), TypeScript (90%), JavaScript (95%), Tailwind CSS (90%), React Native (85%), Angular (80%). Expert in building modern, responsive web applications with excellent UI/UX.",
//     category: "skills",
//     keywords: [
//       "skills",
//       "frontend",
//       "react",
//       "nextjs",
//       "typescript",
//       "javascript",
//       "tailwind",
//     ],
//   },
//   {
//     title: "Technical Skills - Backend",
//     content:
//       "Backend skills: Node.js & Express (88%), RESTful APIs (90%), Database design with MongoDB and PostgreSQL (85%). Strong expertise in building scalable server-side applications and API development.",
//     category: "skills",
//     keywords: [
//       "skills",
//       "backend",
//       "nodejs",
//       "express",
//       "api",
//       "database",
//       "mongodb",
//       "postgresql",
//     ],
//   },
//   {
//     title: "AI & Modern Technologies",
//     content:
//       "AI expertise: OpenAI API integration (90%), Chatbot development (82%), Prompt engineering (90%). Built AI-powered customer support systems, image generation studios, and intelligent chatbots using modern AI technologies.",
//     category: "skills",
//     keywords: [
//       "ai",
//       "artificial intelligence",
//       "chatbot",
//       "openai",
//       "machine learning",
//     ],
//   },
//   {
//     title: "Multi-Vendor E-Commerce Platform",
//     content:
//       "Built a comprehensive multi-vendor marketplace with real-time order tracking, vendor management dashboards, Stripe payment integration, dynamic delivery cost calculation with Google Maps, inventory tracking, and customer review systems. Technologies: Next.js, Redux, Stripe, PostgreSQL, Firebase, Tookan API.",
//     category: "projects",
//     keywords: [
//       "ecommerce",
//       "e-commerce",
//       "shop",
//       "marketplace",
//       "stripe",
//       "payment",
//       "project",
//     ],
//   },
//   {
//     title: "On-Demand Delivery Mobile App",
//     content:
//       "Developed cross-platform delivery app using React Native with real-time GPS tracking, multiple payment gateways (Stripe, Klarna, Google Pay), push notifications, driver rating system, and in-app chat support. Available on both iOS and Android.",
//     category: "projects",
//     keywords: [
//       "mobile",
//       "app",
//       "react native",
//       "ios",
//       "android",
//       "delivery",
//       "gps",
//       "project",
//     ],
//   },
//   {
//     title: "AI-Powered Customer Support Chatbot",
//     content:
//       "Created an intelligent chatbot using OpenAI GPT with Vercel AI SDK for streaming responses, vector embeddings for context understanding, sentiment analysis, and admin dashboard. Features natural language processing, context-aware responses, and product recommendations.",
//     category: "projects",
//     keywords: ["ai", "chatbot", "openai", "customer support", "bot", "project"],
//   },
//   {
//     title: "Real-Time Applications",
//     content:
//       "Built multiple real-time applications including Gmail Clone with email threading, Social Media Platform with live updates, Real-Time Chat Application similar to Slack with channels and direct messaging. All using Firebase for real-time data synchronization.",
//     category: "projects",
//     keywords: [
//       "realtime",
//       "chat",
//       "social media",
//       "gmail",
//       "firebase",
//       "project",
//     ],
//   },
//   {
//     title: "Food & Transportation Platforms",
//     content:
//       "Developed Food Ordering Platform with WhatsApp integration and Transportation Booking System with route optimization, dynamic pricing, and payment processing. Both include real-time tracking and notifications.",
//     category: "projects",
//     keywords: [
//       "food",
//       "restaurant",
//       "transportation",
//       "booking",
//       "whatsapp",
//       "project",
//     ],
//   },
//   {
//     title: "Contact Information",
//     content:
//       "Email: abejidemustapha@gmail.com, Phone: +234 902 839 5803, Location: No 21, Anjorin Street, Mushin, Lagos State, Nigeria. Available on LinkedIn, GitHub, and WhatsApp. Currently seeking full-time positions, contract work, and freelance projects. Open to remote or hybrid roles.",
//     category: "contact",
//     keywords: [
//       "contact",
//       "email",
//       "phone",
//       "hire",
//       "reach",
//       "availability",
//       "job",
//       "opportunity",
//     ],
//   },
//   {
//     title: "Database Expertise",
//     content:
//       "Strong database architecture skills with PostgreSQL, MongoDB, MySQL, Firebase Realtime Database, and Redis. Expertise in schema design & optimization, query performance tuning, data modeling, migration strategies, backup & recovery, and security best practices.",
//     category: "skills",
//     keywords: [
//       "database",
//       "sql",
//       "nosql",
//       "mongodb",
//       "postgresql",
//       "redis",
//       "data",
//     ],
//   },
//   {
//     title: "E-Commerce Solutions",
//     content:
//       "Extensive e-commerce development experience including multi-vendor marketplaces, luxury jewelry stores with Sanity CMS, payment gateway integration (Stripe, Klarna, Google Pay), inventory management, order tracking, and customer review systems.",
//     category: "expertise",
//     keywords: [
//       "ecommerce",
//       "online shop",
//       "payment",
//       "stripe",
//       "sanity",
//       "cms",
//     ],
//   },
// ];

// async function seedKnowledge() {
//   console.log("🌱 Starting to seed knowledge base...\n");

//   let successCount = 0;
//   let errorCount = 0;

//   for (const doc of knowledgeBase) {
//     try {
//       // @ts-ignore - Using string-based reference for Convex mutations
//       //await convex.mutation("knowledge:addKnowledge", doc);
//       await convex.mutation(api.knowledge.addKnowledge, doc);

//       console.log(`✅ Added: ${doc.title}`);
//       successCount++;
//     } catch (error) {
//       console.error(`❌ Failed: ${doc.title}`, error);
//       errorCount++;
//     }
//   }

//   console.log(`\n✨ Seeding completed!`);
//   console.log(`Success: ${successCount}, Errors: ${errorCount}`);
// }

// seedKnowledge();
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

const knowledgeBase = [
  {
    title: "About Oluwaseyi",
    content:
      "Oluwaseyi Abejide Mustapha is a Full Stack Developer with 3+ years of experience. He specializes in React & Next.js development, AI-powered solutions, e-commerce platforms with payment integrations, real-time applications with Firebase, and database architecture. He has delivered 10+ enterprise-level projects across various industries.",
    category: "profile",
    keywords: [
      "about",
      "background",
      "experience",
      "who",
      "introduce",
      "developer",
    ],
  },
  {
    title: "Technical Skills - Frontend",
    content:
      "Frontend skills: React & Next.js (95%), TypeScript (90%), JavaScript (95%), Tailwind CSS (90%), React Native (85%), Angular (80%). Expert in building modern, responsive web applications with excellent UI/UX.",
    category: "skills",
    keywords: [
      "skills",
      "frontend",
      "react",
      "nextjs",
      "typescript",
      "javascript",
      "tailwind",
    ],
  },
  {
    title: "Technical Skills - Backend",
    content:
      "Backend skills: Node.js & Express (88%), RESTful APIs (90%), Database design with MongoDB and PostgreSQL (85%). Strong expertise in building scalable server-side applications and API development.",
    category: "skills",
    keywords: [
      "skills",
      "backend",
      "nodejs",
      "express",
      "api",
      "database",
      "mongodb",
      "postgresql",
    ],
  },
  {
    title: "AI & Modern Technologies",
    content:
      "AI expertise: OpenAI API integration (90%), Chatbot development (82%), Prompt engineering (90%). Built AI-powered customer support systems, image generation studios, and intelligent chatbots using modern AI technologies.",
    category: "skills",
    keywords: [
      "ai",
      "artificial intelligence",
      "chatbot",
      "openai",
      "machine learning",
    ],
  },
  {
    title: "Multi-Vendor E-Commerce Platform",
    content:
      "Built a comprehensive multi-vendor marketplace with real-time order tracking, vendor management dashboards, Stripe payment integration, dynamic delivery cost calculation with Google Maps, inventory tracking, and customer review systems. Technologies: Next.js, Redux, Stripe, PostgreSQL, Firebase, Tookan API.",
    category: "projects",
    keywords: [
      "ecommerce",
      "e-commerce",
      "shop",
      "marketplace",
      "stripe",
      "payment",
      "project",
    ],
  },
  {
    title: "On-Demand Delivery Mobile App",
    content:
      "Developed cross-platform delivery app using React Native with real-time GPS tracking, multiple payment gateways (Stripe, Klarna, Google Pay), push notifications, driver rating system, and in-app chat support. Available on both iOS and Android.",
    category: "projects",
    keywords: [
      "mobile",
      "app",
      "react native",
      "ios",
      "android",
      "delivery",
      "gps",
      "project",
    ],
  },
  {
    title: "AI-Powered Customer Support Chatbot",
    content:
      "Created an intelligent chatbot using OpenAI GPT with Vercel AI SDK for streaming responses, vector embeddings for context understanding, sentiment analysis, and admin dashboard. Features natural language processing, context-aware responses, and product recommendations.",
    category: "projects",
    keywords: ["ai", "chatbot", "openai", "customer support", "bot", "project"],
  },
  {
    title: "Real-Time Applications",
    content:
      "Built multiple real-time applications including Gmail Clone with email threading, Social Media Platform with live updates, Real-Time Chat Application similar to Slack with channels and direct messaging. All using Firebase for real-time data synchronization.",
    category: "projects",
    keywords: [
      "realtime",
      "chat",
      "social media",
      "gmail",
      "firebase",
      "project",
    ],
  },
  {
    title: "Food & Transportation Platforms",
    content:
      "Developed Food Ordering Platform with WhatsApp integration and Transportation Booking System with route optimization, dynamic pricing, and payment processing. Both include real-time tracking and notifications.",
    category: "projects",
    keywords: [
      "food",
      "restaurant",
      "transportation",
      "booking",
      "whatsapp",
      "project",
    ],
  },
  {
    title: "Contact Information",
    content:
      "Email: abejidemustapha@gmail.com, Phone: +234 902 839 5803, Location: No 21, Anjorin Street, Mushin, Lagos State, Nigeria. Available on LinkedIn, GitHub, and WhatsApp. Currently seeking full-time positions, contract work, and freelance projects. Open to remote or hybrid roles.",
    category: "contact",
    keywords: [
      "contact",
      "email",
      "phone",
      "hire",
      "reach",
      "availability",
      "job",
      "opportunity",
    ],
  },
  {
    title: "Database Expertise",
    content:
      "Strong database architecture skills with PostgreSQL, MongoDB, MySQL, Firebase Realtime Database, and Redis. Expertise in schema design & optimization, query performance tuning, data modeling, migration strategies, backup & recovery, and security best practices.",
    category: "skills",
    keywords: [
      "database",
      "sql",
      "nosql",
      "mongodb",
      "postgresql",
      "redis",
      "data",
    ],
  },
  {
    title: "E-Commerce Solutions",
    content:
      "Extensive e-commerce development experience including multi-vendor marketplaces, luxury jewelry stores with Sanity CMS, payment gateway integration (Stripe, Klarna, Google Pay), inventory management, order tracking, and customer review systems.",
    category: "expertise",
    keywords: [
      "ecommerce",
      "online shop",
      "payment",
      "stripe",
      "sanity",
      "cms",
    ],
  },
];

async function seedKnowledge() {
  console.log("🌱 Starting to seed knowledge base...\n");

  let successCount = 0;
  let errorCount = 0;

  for (const doc of knowledgeBase) {
    try {
      await convex.mutation(api.knowledge.addKnowledge, doc);
      console.log(`✅ Added: ${doc.title}`);
      successCount++;
    } catch (error) {
      console.error(`❌ Failed: ${doc.title}`, error);
      errorCount++;
    }
  }

  console.log(`\n✨ Seeding completed!`);
  console.log(`Success: ${successCount}, Errors: ${errorCount}`);
}

seedKnowledge();
