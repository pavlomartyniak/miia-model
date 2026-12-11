import { z } from "zod"

export const bookingSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  agency: z.string().trim().max(160),
  email: z.string().trim().email("Please enter a valid email").max(200),
  details: z.string().trim().max(4000),
})

export type BookingState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error"
      errors: Record<string, string>
      message?: string
      values: Record<string, string>
    }
