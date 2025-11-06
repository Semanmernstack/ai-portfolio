// ============= app/api/chat/route.ts =============
// export const runtime = "edge";

// interface Message {
//   role: string;
//   content: string;
// }

// export async function POST(req: Request) {
//   const { messages }: { messages: Message[] } = await req.json();

//   const lastMessage = messages[messages.length - 1].content.toLowerCase();

//   let response = "";

//   // Greeting and Introduction
//   if (
//     messages.length <= 2 ||
//     lastMessage.includes("hello") ||
//     lastMessage.includes("hi") ||
//     lastMessage.includes("hey")
//   ) {
//     response = `Hello! 👋 I'm Oluwaseyi's AI assistant. I can tell you about his skills, projects, experience, and how to contact him. What would you like to know?`;
//   }

//   // About/Background
//   else if (
//     lastMessage.includes("about") ||
//     lastMessage.includes("background") ||
//     lastMessage.includes("who") ||
//     lastMessage.includes("introduce")
//   ) {
//     response = `Oluwaseyi Abejide Mustapha is a Full Stack Developer with 3+ years of experience. He specializes in React & Next.js development, AI-powered solutions using OpenAI, e-commerce platforms with payment integrations, real-time applications with Firebase, and database architecture.\n\nHe has delivered 10+ enterprise-level projects across various industries. Is there something specific you'd like to know more about?`;
//   }

//   // Skills and Technologies
//   else if (
//     lastMessage.includes("skill") ||
//     lastMessage.includes("technolog") ||
//     lastMessage.includes("stack") ||
//     lastMessage.includes("know")
//   ) {
//     response = `Oluwaseyi's technical skills include:\n\nFrontend: React & Next.js (95%), TypeScript (90%), JavaScript (95%), Tailwind CSS (90%), React Native (85%)\n\nBackend: Node.js & Express (88%), RESTful APIs (90%), Database design with MongoDB and PostgreSQL (85%)\n\nAI & Modern Tech: OpenAI API integration (90%), Chatbot development (82%), Prompt engineering\n\nTools: Git/GitHub, Firebase, Stripe, Sanity CMS, Google Maps API\n\nWhat else would you like to know?`;
//   }

//   // Projects
//   else if (
//     lastMessage.includes("project") ||
//     lastMessage.includes("work") ||
//     lastMessage.includes("built") ||
//     lastMessage.includes("portfolio")
//   ) {
//     response = `Oluwaseyi has built several impressive projects:\n\n• Multi-Vendor E-Commerce Platform with real-time order tracking, Stripe payments, and vendor dashboards\n• On-Demand Delivery Mobile App for iOS & Android with live GPS tracking\n• AI-Powered Customer Support chatbot using OpenAI with context-aware responses\n• Gmail Clone with advanced filtering and search\n• Social Media Platform with real-time updates\n• Real-Time Chat Application similar to Slack\n• Transportation Booking System with payment integration\n• Food Ordering Platform with WhatsApp integration\n• AI Image Generation Studio using DALL-E\n• Luxury Jewelry E-Commerce with Sanity CMS\n\nWant to hear more details about any specific project?`;
//   }

//   // AI/Chatbot specific
//   else if (
//     lastMessage.includes("ai") ||
//     lastMessage.includes("chatbot") ||
//     lastMessage.includes("openai") ||
//     lastMessage.includes("machine learning")
//   ) {
//     response = `Oluwaseyi has strong AI integration experience:\n\nHe built an AI Customer Support Chatbot using OpenAI GPT with the Vercel AI SDK for streaming responses, vector embeddings for context understanding, and sentiment analysis capabilities.\n\nHe also created an AI Image Generation Studio using DALL-E API with advanced prompt engineering and batch generation features.\n\nHis AI proficiency includes prompt engineering (90%), AI API integration, context management, and real-time AI responses. Would you like to know more about how he implements these in projects?`;
//   }

//   // E-commerce specific
//   else if (
//     lastMessage.includes("e-commerce") ||
//     lastMessage.includes("ecommerce") ||
//     lastMessage.includes("shop") ||
//     lastMessage.includes("payment") ||
//     lastMessage.includes("stripe")
//   ) {
//     response = `Oluwaseyi has extensive e-commerce development experience:\n\nHis Multi-Vendor Marketplace includes vendor management dashboards, real-time inventory tracking, multiple payment gateways (Stripe, Klarna, Google Pay), dynamic delivery cost calculation with Google Maps, and customer review systems.\n\nHe also built a Luxury Jewelry Store with Sanity CMS, secure Stripe checkout, product variants, and wishlist functionality.\n\nAnd a Food Ordering Platform with WhatsApp notifications, menu management, and delivery scheduling.\n\nNeed details about any specific feature?`;
//   }

//   // Mobile Development
//   else if (
//     lastMessage.includes("mobile") ||
//     lastMessage.includes("app") ||
//     lastMessage.includes("react native") ||
//     lastMessage.includes("ios") ||
//     lastMessage.includes("android")
//   ) {
//     response = `Oluwaseyi develops cross-platform mobile apps using React Native with 85% proficiency.\n\nHis On-Demand Delivery App features:\n• iOS & Android compatibility\n• Real-time GPS tracking with Google Maps\n• Push notifications for order updates\n• Multiple payment options\n• Driver rating system\n• In-app chat support\n\nHe's experienced with native performance optimization, offline functionality, real-time data sync, and payment gateway integration in mobile apps. Anything specific about mobile development you want to know?`;
//   }

//   // Experience and Timeline
//   else if (
//     lastMessage.includes("experience") ||
//     lastMessage.includes("years") ||
//     lastMessage.includes("how long") ||
//     lastMessage.includes("career")
//   ) {
//     response = `Oluwaseyi has 3+ years of professional development experience and has completed 10+ enterprise-level projects.\n\nHis journey started with frontend development, expanded to full-stack expertise, then specialized in AI integration and mobile applications. He's delivered multi-vendor platforms serving real businesses, mobile apps with thousands of users, and AI-powered solutions.\n\nCurrently, he's focused on advanced AI integrations, scalable architecture, and real-time applications. What else would you like to know about his background?`;
//   }

//   // Contact Information
//   else if (
//     lastMessage.includes("contact") ||
//     lastMessage.includes("reach") ||
//     lastMessage.includes("email") ||
//     lastMessage.includes("phone") ||
//     lastMessage.includes("hire")
//   ) {
//     response = `You can contact Oluwaseyi at:\n\nEmail: abejidemustapha@gmail.com\nPhone: +234 902 839 5803\nLocation: Mushin, Lagos State, Nigeria\n\nHe's also available on LinkedIn, GitHub, and WhatsApp.\n\nOluwaseyi is currently actively seeking new opportunities including full-time positions, contract work, and freelance projects. You can also download his resume from the portfolio page. Would you like to know anything else?`;
//   }

//   // Specific Technologies
//   else if (
//     lastMessage.includes("next") ||
//     lastMessage.includes("react") ||
//     lastMessage.includes("typescript") ||
//     lastMessage.includes("node") ||
//     lastMessage.includes("firebase") ||
//     lastMessage.includes("tailwind")
//   ) {
//     const tech = lastMessage.includes("next")
//       ? "Next.js"
//       : lastMessage.includes("react")
//       ? "React"
//       : lastMessage.includes("typescript")
//       ? "TypeScript"
//       : lastMessage.includes("node")
//       ? "Node.js"
//       : lastMessage.includes("firebase")
//       ? "Firebase"
//       : "Tailwind CSS";

//     const proficiency =
//       tech === "React" || tech === "Next.js"
//         ? "95%"
//         : tech === "TypeScript"
//         ? "90%"
//         : "85-90%";

//     response = `Yes! Oluwaseyi is highly proficient in ${tech} (${proficiency}).\n\nHe's used ${tech} in projects like the multi-vendor e-commerce platform, AI-powered chatbots, real-time chat applications, mobile delivery apps, and social media platforms.\n\nWith ${tech}, he can build scalable enterprise applications, implement real-time features, handle complex state management, and create performance-optimized solutions with modern UI/UX. What would you like to know about his work with ${tech}?`;
//   }

//   // Availability and Hiring
//   else if (
//     lastMessage.includes("available") ||
//     lastMessage.includes("hiring") ||
//     lastMessage.includes("job") ||
//     lastMessage.includes("opportunity") ||
//     lastMessage.includes("position")
//   ) {
//     response = `Yes! Oluwaseyi is actively seeking new opportunities.\n\nHe's open to:\n• Full-time positions\n• Contract work (3+ months)\n• Freelance projects\n• Remote or hybrid roles\n• Relocation for the right opportunity\n\nIdeal roles: Full Stack Developer, React/Next.js Developer, Frontend Developer, AI Integration Specialist, or Mobile App Developer.\n\nHe brings 3+ years of proven experience, 10+ enterprise projects delivered, strong AI integration skills, and mobile & web expertise. He's ready to start immediately or with a 2-week notice.\n\nWould you like his contact information to reach out?`;
//   }

//   // Database expertise
//   else if (
//     lastMessage.includes("database") ||
//     lastMessage.includes("sql") ||
//     lastMessage.includes("mongodb") ||
//     lastMessage.includes("postgres") ||
//     lastMessage.includes("data")
//   ) {
//     response = `Oluwaseyi has strong database architecture skills with PostgreSQL, MongoDB, MySQL, Firebase Realtime Database, and Redis.\n\nHis database expertise includes schema design & optimization, query performance tuning, data modeling, migration strategies, backup & recovery, and security best practices.\n\nHe's designed databases for e-commerce inventory systems, user authentication, real-time chat message storage, analytics data warehouses, and multi-tenant architectures. Anything specific about databases you'd like to know?`;
//   }

//   // Default response
//   else {
//     response = `I can help you learn more about Oluwaseyi! Feel free to ask me about his technical skills, completed projects, experience with AI and modern technologies, contact information, or his availability for work opportunities. What would you like to know?`;
//   }

//   // Simulate typing delay (2 seconds)
//   await new Promise((resolve) => setTimeout(resolve, 2000));

//   // Create a text encoder for streaming
//   const encoder = new TextEncoder();

//   const stream = new ReadableStream({
//     start(controller) {
//       // Send the response in the format expected by useChat
//       const text = `0:${JSON.stringify(response)}\n`;
//       controller.enqueue(encoder.encode(text));
//       controller.close();
//     },
//   });

//   return new Response(stream, {
//     headers: {
//       "Content-Type": "text/plain; charset=utf-8",
//       "X-Vercel-AI-Data-Stream": "v1",
//     },
//   });
// }

import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";

export const runtime = "edge";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

interface Message {
  role: string;
  content: string;
}

export async function POST(req: Request) {
  const { messages, sessionId }: { messages: Message[]; sessionId?: string } =
    await req.json();

  const lastMessage = messages[messages.length - 1].content;
  const lastMessageLower = lastMessage.toLowerCase();
  const effectiveSessionId = sessionId || `session-${Date.now()}`;

  // 🔍 Enhanced RAG: Search knowledge base with better query
  let searchResults: any[] = [];
  try {
    // Enhance search query based on intent
    const enhancedQuery = enhanceSearchQuery(lastMessageLower);

    searchResults = await convex.query(api.knowledge.searchKnowledge, {
      query: enhancedQuery,
      limit: 5,
    });

    console.log("📚 Search query:", enhancedQuery);
    console.log("📚 Search results:", searchResults.length);
  } catch (error) {
    console.error("Search error:", error);
  }

  // Filter and prioritize results
  const relevantResults = prioritizeResults(searchResults, lastMessageLower);
  const hasRelevantInfo = relevantResults.length > 0;
  const context = hasRelevantInfo
    ? relevantResults.map((doc) => `${doc.title}:\n${doc.content}`).join("\n\n")
    : "";

  let response = "";

  // Generate response
  if (hasRelevantInfo) {
    console.log(
      "✅ Using RAG context from:",
      relevantResults.map((r) => r.title).join(", ")
    );
    response = generateRAGResponse(lastMessageLower, context, relevantResults);
  } else {
    console.log("⚠️ No RAG context, using fallback");
    response = getFallbackResponse(lastMessageLower, messages.length);
  }

  // Save to Convex
  try {
    await convex.mutation(api.knowledge.addMessage, {
      sessionId: effectiveSessionId,
      role: "user",
      content: lastMessage,
    });

    await convex.mutation(api.knowledge.addMessage, {
      sessionId: effectiveSessionId,
      role: "assistant",
      content: response,
    });
  } catch (error) {
    console.error("Convex save error:", error);
  }

  // Simulate typing delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      const text = `0:${JSON.stringify(response)}\n`;
      controller.enqueue(encoder.encode(text));
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Vercel-AI-Data-Stream": "v1",
    },
  });
}

// Enhance search query to get better results
function enhanceSearchQuery(query: string): string {
  // Greetings - don't search
  if (query.match(/^(hi|hey|hello|yo|sup)$/i)) {
    return query;
  }

  // Skills queries
  if (
    query.includes("skill") ||
    query.includes("know") ||
    query.includes("can you")
  ) {
    return "skills frontend backend database AI";
  }

  // Project queries
  if (
    query.includes("project") ||
    query.includes("built") ||
    query.includes("work")
  ) {
    return "projects ecommerce mobile chatbot real-time";
  }

  // Specific tech queries
  if (query.includes("react") || query.includes("frontend")) {
    return "React Next.js TypeScript frontend";
  }

  if (
    query.includes("backend") ||
    query.includes("api") ||
    query.includes("node")
  ) {
    return "Node.js Express API backend";
  }

  if (query.includes("database") || query.includes("sql")) {
    return "database PostgreSQL MongoDB";
  }

  if (query.includes("ai") || query.includes("chatbot")) {
    return "AI chatbot OpenAI";
  }

  if (query.includes("mobile") || query.includes("app")) {
    return "mobile React Native iOS Android";
  }

  if (
    query.includes("ecommerce") ||
    query.includes("shop") ||
    query.includes("store")
  ) {
    return "ecommerce marketplace Stripe payment";
  }

  // Contact queries
  if (
    query.includes("contact") ||
    query.includes("email") ||
    query.includes("hire") ||
    query.includes("reach")
  ) {
    return "contact email phone hire availability";
  }

  // About queries
  if (
    query.includes("about") ||
    query.includes("who") ||
    query.includes("introduce")
  ) {
    return "about Oluwaseyi developer experience";
  }

  // Return original query for everything else
  return query;
}

// Prioritize and filter results based on query intent
function prioritizeResults(results: any[], query: string): any[] {
  if (results.length === 0) return [];

  // For skill queries, prioritize skills category
  if (
    query.includes("skill") ||
    query.includes("know") ||
    query.includes("can you")
  ) {
    return results.filter(
      (r) => r.category === "skills" || r.category === "expertise"
    );
  }

  // For project queries, prioritize projects category
  if (
    query.includes("project") ||
    query.includes("built") ||
    query.includes("work")
  ) {
    return results.filter((r) => r.category === "projects");
  }

  // For contact queries, prioritize contact category
  if (
    query.includes("contact") ||
    query.includes("email") ||
    query.includes("hire")
  ) {
    return results.filter((r) => r.category === "contact");
  }

  // For about queries, prioritize profile
  if (query.includes("about") || query.includes("who")) {
    return results.filter((r) => r.category === "profile");
  }

  return results.slice(0, 3);
}

// Generate intelligent response using RAG context
function generateRAGResponse(
  query: string,
  context: string,
  results: any[]
): string {
  // Greeting
  if (query.match(/^(hi|hey|hello|yo|sup)$/i)) {
    return `Hello! 👋 I'm Oluwaseyi's AI assistant. I can tell you about his skills, projects, experience, and how to contact him. What would you like to know?`;
  }

  // Yes/follow-up from previous conversation
  if (query.match(/^(yes|yeah|yep|sure|ok|okay|tell me|go ahead)$/i)) {
    // Default to showing projects since that's commonly asked
    return `Oluwaseyi has built impressive projects:\n\n${context}\n\nWhich project interests you most?`;
  }

  // Skills questions
  if (
    query.includes("skill") ||
    query.includes("know") ||
    query.includes("can you") ||
    query.includes("able") ||
    query.includes("technolog")
  ) {
    return `Here's what Oluwaseyi brings to the table:\n\n${context}\n\nWould you like to see how he's applied these skills in real projects?`;
  }

  // Project/work questions
  if (
    query.includes("project") ||
    query.includes("work") ||
    query.includes("built") ||
    query.includes("develop") ||
    query.includes("portfolio")
  ) {
    return `Oluwaseyi has built some impressive projects:\n\n${context}\n\nWant more details about any specific project?`;
  }

  // E-commerce specific
  if (
    query.includes("ecommerce") ||
    query.includes("e-commerce") ||
    query.includes("shop") ||
    query.includes("store") ||
    query.includes("payment")
  ) {
    return `Absolutely! Oluwaseyi specializes in e-commerce:\n\n${context}\n\nHe can build complete online stores with secure payments, inventory management, and more. Ready to discuss your project?`;
  }

  // Mobile app questions
  if (
    query.includes("mobile") ||
    query.includes("app") ||
    query.includes("ios") ||
    query.includes("android") ||
    query.includes("react native")
  ) {
    return `Yes! Oluwaseyi develops mobile applications:\n\n${context}\n\nHe builds cross-platform apps for iOS and Android. Need a mobile solution?`;
  }

  // AI questions
  if (
    query.includes("ai") ||
    query.includes("chatbot") ||
    query.includes("artificial intelligence") ||
    query.includes("openai")
  ) {
    return `Oluwaseyi has strong AI expertise:\n\n${context}\n\nHe can build intelligent chatbots and AI features for your application. Interested in AI solutions?`;
  }

  // React specific
  if (
    query.includes("react") ||
    query.includes("frontend") ||
    query.includes("ui")
  ) {
    return `Yes! Oluwaseyi is highly skilled in React:\n\n${context}\n\nHe can build modern, responsive web applications. What kind of frontend work do you need?`;
  }

  // Backend specific
  if (
    query.includes("backend") ||
    query.includes("api") ||
    query.includes("server")
  ) {
    return `Oluwaseyi has solid backend expertise:\n\n${context}\n\nHe can build scalable APIs and server-side applications. What's your backend need?`;
  }

  // Database specific
  if (
    query.includes("database") ||
    query.includes("sql") ||
    query.includes("data")
  ) {
    return `Yes, Oluwaseyi has strong database skills:\n\n${context}\n\nHe can design and optimize databases for your application. Need help with data architecture?`;
  }

  // Contact/hire questions
  if (
    query.includes("contact") ||
    query.includes("email") ||
    query.includes("phone") ||
    query.includes("hire") ||
    query.includes("reach") ||
    query.includes("available")
  ) {
    return `Here's how to reach Oluwaseyi:\n\n${context}\n\nFeel free to contact him for full-time, contract, or freelance work!`;
  }

  // Experience/about questions
  if (
    query.includes("about") ||
    query.includes("who") ||
    query.includes("experience") ||
    query.includes("background")
  ) {
    return `Let me tell you about Oluwaseyi:\n\n${context}\n\nWhat specific aspect would you like to know more about?`;
  }

  // Generic response with context
  return `${context}\n\nIs there anything specific you'd like to explore further?`;
}

// Fallback responses when RAG finds nothing
function getFallbackResponse(query: string, messageCount: number): string {
  if (messageCount <= 2 || query.match(/^(hi|hey|hello|yo|sup)$/i)) {
    return `Hello! 👋 I'm Oluwaseyi's AI assistant. I can tell you about his skills, projects, experience, and how to contact him. What would you like to know?`;
  }

  return `I can help you learn about Oluwaseyi! Try asking:\n\n• "What are his skills?" - Learn about his technical expertise\n• "Tell me about his projects" - See what he's built\n• "Can you build [X]?" - Ask about specific capabilities\n• "How do I contact him?" - Get in touch\n\nWhat would you like to know?`;
}
