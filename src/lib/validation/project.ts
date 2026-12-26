import { z } from "zod";
import { optionalUrl, requiredText, slug } from "./fields";

export const projectSchema = z.object({
  title: requiredText("Title", 2, 100),
  slug,
  description: requiredText("Description", 10, 5000),
  liveUrl: optionalUrl("Live site"),
  githubUrl: optionalUrl("Code"),
  technologies: z
    .array(z.string())
    .max(30, "A project can have at most 30 technologies."),
  featured: z.boolean(),
  isVisible: z.boolean(),
});
