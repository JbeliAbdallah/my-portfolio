import { z } from "zod";
import { displayOrder, optionalText, requiredText } from "./fields";

export const skillSchema = z.object({
  name: requiredText("Name", 1, 100),
  category: optionalText("Category", 100),
  icon: optionalText("Icon", 100),
  order: displayOrder,
  isVisible: z.boolean(),
});
