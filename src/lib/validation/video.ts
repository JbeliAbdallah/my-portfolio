import { z } from "zod";
import {
  optionalDate,
  optionalText,
  requiredText,
  requiredUrl,
} from "./fields";

export const videoSchema = z.object({
  title: requiredText("Title", 2, 100),
  description: optionalText("Description", 5000),
  youtubeUrl: requiredUrl("YouTube link"),
  publishedAt: optionalDate("Publication date"),
  isVisible: z.boolean(),
});
