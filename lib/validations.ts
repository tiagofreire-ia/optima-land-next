import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string()
    .min(3, 'Nome deve ter no mínimo 3 caracteres')
    .max(100, 'Nome não pode exceder 100 caracteres'),
  email: z.string()
    .email('Email inválido')
    .min(5, 'Email muito curto'),
  whatsapp: z.string()
    .regex(/^\(\d{2}\)\s\d{4,5}-\d{4}$/, 'WhatsApp inválido'),
  message: z.string()
    .min(10, 'Mensagem deve ter no mínimo 10 caracteres')
    .max(1000, 'Mensagem não pode exceder 1000 caracteres'),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
