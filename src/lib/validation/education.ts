import { z } from "zod";
import {
  displayOrder,
  endsBeforeStart,
  optionalDate,
  optionalText,
  requiredText,
} from "./fields";

export const educationSchema = z
  .object({
    institution: requiredText("School", 2, 150),
    degree: requiredText("Degree", 2, 150),
    field: optionalText("Field of study", 150),
    description: optionalText("Description", 5000),
    startDate: optionalDate("Start date"),
    endDate: optionalDate("End date"),
    order: displayOrder,
    isVisible: z.boolean(),
  })
  .refine((entry) => !endsBeforeStart(entry), {
    path: ["endDate"],
    error: "The end date is before the start date.",
  });
