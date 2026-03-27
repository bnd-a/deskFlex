import { z } from "zod/v4";

export const createSpaceSchema = z.object ({
    type : z.string() .min(1, "le type est obligatoire") .max(20, "le titre doot faire moins de 20 caractères"),
    description : z.string() .max(500),
    isAvailable : z.boolean(),
});

export const updateSpaceSchema = z.object ({
    type : z.string() .min(1, "le type est obligatoire") .max(20, "le titre doot faire moins de 20 caractères"),
    description : z.string() .max(500),
    isAvailable : z.boolean(),
});

export const patchSpaceSchema = z.object ({
    type : z.string() .min(1, "le type est obligatoire") .max(20, "le titre doot faire moins de 20 caractères") .optional(),
    description : z.string() .max(500) .optional(),
    isAvailable : z.boolean() .optional(),
});

export type CreateSpaceDto = z.infer<typeof createSpaceSchema>;
export type UpdateSpaceDto = z.infer<typeof updateSpaceSchema>;
export type PatchSpaceDto = z.infer<typeof patchSpaceSchema>;
