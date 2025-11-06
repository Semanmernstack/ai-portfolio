// import { v } from "convex/values";
// import { mutation, query } from "./_generated/server";

// // Add knowledge document
// export const addKnowledge = mutation({
//   args: {
//     title: v.string(),
//     content: v.string(),
//     category: v.string(),
//     keywords: v.array(v.string()),
//   },
//   handler: async (ctx, args) => {
//     return await ctx.db.insert("knowledge", args);
//   },
// });

// // Search knowledge base
// export const searchKnowledge = query({
//   args: {
//     query: v.string(),
//     limit: v.optional(v.number()),
//   },
//   handler: async (ctx, args) => {
//     const results = await ctx.db
//       .query("knowledge")

//       .take(args.limit ?? 5);

//     return results;
//   },
// });

// // Get all knowledge
// export const getAllKnowledge = query({
//   handler: async (ctx) => {
//     return await ctx.db.query("knowledge").collect();
//   },
// });

// // Get knowledge by category
// export const getByCategory = query({
//   args: { category: v.string() },
//   handler: async (ctx, args) => {
//     return await ctx.db
//       .query("knowledge")

//       .collect();
//   },
// });
// import { v } from "convex/values";
// import { mutation, query } from "./_generated/server";

// // Add chat message (for storing conversations)
// export const addMessage = mutation({
//   args: {
//     sessionId: v.string(),
//     role: v.union(v.literal("user"), v.literal("assistant")),
//     content: v.string(),
//   },
//   handler: async (ctx, args) => {
//     return await ctx.db.insert("messages", {
//       ...args,
//       timestamp: Date.now(),
//     });
//   },
// });

// // Add knowledge document (for RAG knowledge base)
// export const addKnowledge = mutation({
//   args: {
//     title: v.string(),
//     content: v.string(),
//     category: v.string(),
//     keywords: v.array(v.string()),
//   },
//   handler: async (ctx, args) => {
//     return await ctx.db.insert("knowledge", args);
//   },
// });

// // Search knowledge base
// export const searchKnowledge = query({
//   args: {
//     query: v.string(),
//     limit: v.optional(v.number()),
//   },
//   handler: async (ctx, args) => {
//     const allDocs = await ctx.db.query("knowledge").collect();

//     // Simple keyword matching (you can improve this)
//     const queryLower = args.query.toLowerCase();
//     const results = allDocs.filter(
//       (doc) =>
//         doc.content.toLowerCase().includes(queryLower) ||
//         doc.title.toLowerCase().includes(queryLower)
//     );

//     return results.slice(0, args.limit ?? 5);
//   },
// });

// // Get chat history
// export const getMessages = query({
//   args: { sessionId: v.string() },
//   handler: async (ctx, args) => {
//     return await ctx.db
//       .query("messages")

//       .collect();
//   },
// });

// // Get all knowledge
// export const getAllKnowledge = query({
//   handler: async (ctx) => {
//     return await ctx.db.query("knowledge").collect();
//   },
// });

// // Get knowledge by category
// export const getByCategory = query({
//   args: { category: v.string() },
//   handler: async (ctx, args) => {
//     return await ctx.db
//       .query("knowledge")

//       .collect();
//   },
// });
import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Add chat message (for storing conversations)
export const addMessage = mutation({
  args: {
    sessionId: v.string(),
    role: v.union(v.literal("user"), v.literal("assistant")),
    content: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("messages", {
      ...args,
      timestamp: Date.now(),
    });
  },
});

// Add knowledge document (for RAG knowledge base)
export const addKnowledge = mutation({
  args: {
    title: v.string(),
    content: v.string(),
    category: v.string(),
    keywords: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("knowledge", args);
  },
});

// Search knowledge base using search index
export const searchKnowledge = query({
  args: {
    query: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    // Use the search index for better results
    const results = await ctx.db
      .query("knowledge")
      .withSearchIndex("search_content", (q) => q.search("content", args.query))
      .take(args.limit ?? 5);

    // If search returns nothing, fallback to keyword matching
    if (results.length === 0) {
      const allDocs = await ctx.db.query("knowledge").collect();
      const queryLower = args.query.toLowerCase();

      const keywordMatches = allDocs.filter((doc) => {
        // Check content and title
        if (
          doc.content.toLowerCase().includes(queryLower) ||
          doc.title.toLowerCase().includes(queryLower)
        ) {
          return true;
        }

        // Check keywords
        return doc.keywords.some((keyword) =>
          queryLower.includes(keyword.toLowerCase())
        );
      });

      return keywordMatches.slice(0, args.limit ?? 5);
    }

    return results;
  },
});

// Get chat history
export const getMessages = query({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("messages")
      .withIndex("by_session", (q) => q.eq("sessionId", args.sessionId))
      .order("asc")
      .collect();
  },
});

// Get all knowledge
export const getAllKnowledge = query({
  handler: async (ctx) => {
    return await ctx.db.query("knowledge").collect();
  },
});

// Get knowledge by category
export const getByCategory = query({
  args: { category: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("knowledge")
      .withIndex("by_category", (q) => q.eq("category", args.category))
      .collect();
  },
});
