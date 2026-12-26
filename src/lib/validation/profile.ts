import { z } from "zod";
import { optionalText, requiredText } from "./fields";

export const profileSchema = z.object({
  fullName: requiredText("Full name", 2, 100),
  headline: optionalText("Headline", 150),
  bio: optionalText("Bio", 5000),
  location: optionalText("Location", 100),
  email: z
    .union([z.email(), z.literal("")], {
      error: "Enter a valid email address.",
    })
    .transform((value) => value || null),
  phone: optionalText("Phone", 30),
});
