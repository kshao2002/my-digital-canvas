import { defineMcp } from "@lovable.dev/mcp-js";
import getBioTool from "./tools/get-bio";
import getExperienceTool from "./tools/get-experience";
import getContactTool from "./tools/get-contact";

export default defineMcp({
  name: "kevin-shao-mcp",
  title: "Kevin Shao — Personal Site",
  version: "0.1.0",
  instructions:
    "Public tools for Kevin Shao's personal website. Use `get_bio` for a short bio, `get_experience` for professional history, and `get_contact` for public social/email links.",
  tools: [getBioTool, getExperienceTool, getContactTool],
});
