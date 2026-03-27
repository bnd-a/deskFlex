import { z } from "zod/v4";

export const createBookingSchema = z.object({
    date: z.coerce.date(),
    spaceId: z.number() .int() .positive()
});

export const updateBookingSchema = z.object({
    date: z.coerce.date(),
    spaceId: z.number() .int() .positive()
});

export const patchBookingSchema = z.object({
     date: z.coerce.date().optional(),
    spaceId: z.number() .int() .positive() .optional()
});

export type CreateBookingDto = z.infer<typeof createBookingSchema>;
export type UpdateBookingDto = z.infer<typeof updateBookingSchema>;
export type PatchBookingDto = z.infer<typeof patchBookingSchema>;


