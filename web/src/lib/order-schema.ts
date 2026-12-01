import { z } from "zod";
import { MAX_LINES, MAX_QTY, SKU_PATTERN } from "./cart-types";

/** Strip control characters and collapse whitespace so stored text can never carry hidden payloads. */
const clean = (max: number) =>
  z
    .string()
    .transform((s) => s.replace(/[\u0000-\u001F\u007F​-‏‪-‮]/g, " ").replace(/\s+/g, " ").trim())
    .pipe(z.string().max(max));

/** Pakistani mobile numbers: 03XXXXXXXXX or +923XXXXXXXXX. Normalised to +923XXXXXXXXX. */
export const pkMobile = z
  .string()
  .transform((s) => s.replace(/[\s()-]/g, ""))
  .pipe(z.string().regex(/^(?:\+92|0092|92|0)3\d{9}$/, "Enter a Pakistani mobile number, like 0300 1234567."))
  .transform((s) => `+92${s.slice(-10)}`);

export const orderSchema = z
  .object({
    name: clean(80).pipe(z.string().min(2, "Please enter your full name.")),
    phone: pkMobile,
    email: z
      .union([z.literal(""), z.email("That email address doesn't look right.").max(120)])
      .optional()
      .transform((v) => v || undefined),
    city: clean(60).pipe(z.string().min(2, "Please enter your city.")),
    address: clean(300).pipe(z.string().min(10, "Please enter your full address, with house and street.")),
    notes: clean(400).optional(),
    items: z
      .array(
        z.object({
          sku: z.string().regex(SKU_PATTERN),
          qty: z.number().int().min(1).max(MAX_QTY),
        }),
      )
      .min(1, "Your bag is empty.")
      .max(MAX_LINES),
    /** Honeypot: real people never see or fill this field. */
    website: z.string().max(200).optional(),
    /** Milliseconds the form was open; bots submit instantly. */
    elapsed: z.number().int().min(0).max(86_400_000),
  })
  .strict();

export type OrderInput = z.infer<typeof orderSchema>;
