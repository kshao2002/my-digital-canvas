import { defineTool } from "@lovable.dev/mcp-js";

const contact = {
  email: "kshao2002@gmail.com",
  linkedin: "https://www.linkedin.com/in/kevin-shao/",
  instagram: "https://www.instagram.com/kevinshaoo/",
};

export default defineTool({
  name: "get_contact",
  title: "Get contact links",
  description: "Get Kevin Shao's public contact information and social links.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(contact, null, 2) }],
    structuredContent: contact,
  }),
});
