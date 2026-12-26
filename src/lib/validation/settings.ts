import { z } from "zod";
import { optionalText, requiredText } from "./fields";

export const settingsSchema = z.object({
  siteName: requiredText("Site name", 2, 100),
  siteDescription: optionalText("Site description", 500),
});
