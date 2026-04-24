import { z } from 'zod'

export const loginSchema = z.object({
  username: z.string()
    .min(1, 'Digite o usuário'),

  password: z.string()
    .min(1, 'Digite a senha'),
})

export type LoginFormData =
  z.infer<typeof loginSchema>