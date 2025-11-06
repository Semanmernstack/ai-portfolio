import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Store knowledge base documents
  knowledge: defineTable({
    title: v.string(),
    content: v.string(),
    category: v.string(),
    keywords: v.array(v.string()),
  })
    .index("by_category", ["category"])
    .searchIndex("search_content", {
      searchField: "content",
      filterFields: ["category"],
    }),

  // Store chat messages
  messages: defineTable({
    sessionId: v.string(),
    role: v.union(v.literal("user"), v.literal("assistant")),
    content: v.string(),
    timestamp: v.number(),
  }).index("by_session", ["sessionId", "timestamp"]),
});
