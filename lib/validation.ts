import { z } from "zod";

export const phoneSchema = z
  .string()
  .regex(/^09\d{9}$/, "شماره موبایل نامعتبر است. باید با 09 شروع شود و 11 رقم باشد.");
