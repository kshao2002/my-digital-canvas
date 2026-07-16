import { defineTool } from "@lovable.dev/mcp-js";

export default defineTool({
  name: "get_bio",
  title: "Get bio",
  description: "Get Kevin Shao's short bio and tagline.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [
      {
        type: "text",
        text: [
          "Kevin Shao — Building thoughtful things on the internet.",
          "",
          "I've always been drawn to understanding how things work. That curiosity has pulled me through consulting, strategy, finance, and healthcare, each environment adding a layer to how I see the world.",
          "",
          "These days I'm paying close attention to AI and how organizations are actually adopting it. My honest belief is that the technology is only as good as the thinking behind it, and most of the interesting problems right now live in that gap.",
          "",
          "I'm an avid traveler, an amateur photographer, and somewhere in the middle of three books at once.",
        ].join("\n"),
      },
    ],
  }),
});
