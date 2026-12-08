import { z } from "zod";

import { signUpInfoSchema } from "./auth.schema";

const profileFields = signUpInfoSchema.pick({
  name: true,
  phone: true,
  birthday: true,
});

export const updateProfileSchema = profileFields.extend({
  phone: z.string().trim().pipe(
    z.literal("").or(profileFields.shape.phone),
  ),
  birthday: z.literal("").or(profileFields.shape.birthday),
});