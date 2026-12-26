import { z } from "zod";
import { displayOrder, requiredText, requiredUrl } from "./fields";

export const socialLinkSchema = z.object({
  platform: requiredText("Platform", 1, 100),
  url: requiredUrl("Link"),
  order: displayOrder,
  isVisible: z.boolean(),
});
