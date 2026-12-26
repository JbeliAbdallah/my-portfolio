import { z } from "zod";
import { optionalUrl, requiredText, slug } from "./fields";

export const courseSchema = z.object({
  title: requiredText("Title", 2, 100),
  slug,
  description: requiredText("Description", 10, 5000),
  courseUrl: optionalUrl("Course link"),
  isPublished: z.boolean(),
});
