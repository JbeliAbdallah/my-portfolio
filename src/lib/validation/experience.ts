import { z } from "zod";
import {
  displayOrder,
  endsBeforeStart,
  optionalDate,
  optionalText,
  requiredText,
} from "./fields";

export const experienceSchema = z
  .object({
    company: requiredText("Company", 2, 150),
    position: requiredText("Position", 2, 150),
    description: optionalText("Description", 5000),
    location: optionalText("Location", 150),
    startDate: z.date("Enter the start date."),
    endDate: optionalDate("End date"),
    isCurrent: z.boolean(),
    order: displayOrder,
    isVisible: z.boolean(),
  })
  .refine((entry) => !endsBeforeStart(entry), {
    path: ["endDate"],
    error: "The end date is before the start date.",
  });
