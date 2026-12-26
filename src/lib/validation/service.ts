import { z } from "zod";
import { displayOrder, requiredText } from "./fields";

export const serviceSchema = z.object({
  title: requiredText("Title", 2, 100),
  description: requiredText("Description", 10, 5000),
  order: displayOrder,
  isVisible: z.boolean(),
});
