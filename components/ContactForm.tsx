'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactFormSchema, ContactFormData } from '@/lib/validations';
import { submitContactForm } from '@/lib/api';
import { formatWhatsapp, trackEvent } from '@/lib/helpers';
import { useFormRateLimit } from '@/hooks';
import toast from 'react-hot-toast';
import { Loader2 } from 'lucide-react';

export const ContactForm = () => {
  const { isLoading, submit } = useFormRateLimit(3000);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      await submit(async () => {
        const response = await submitContactForm({
          ...data,
          source: 'Landing Page Óptima IA - Contato',
        });

        trackEvent('form_submission', { source: 'contact_form' });
        toast.success('Mensagem enviada com sucesso!');
        reset();
        return response;
      });
    } catch (error) {
      console.error('Erro ao enviar formulário:', error);
      toast.error('Não foi possível enviar sua mensagem. Tente novamente.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-xl mx-auto mt-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div>
          <input
            {...register('name')}
            placeholder="Seu nome"
            className="w-full p-3 rounded-lg bg-gray-800 dark:bg-gray-900 border border-gray-700 dark:border-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
            aria-label="Nome completo"
          />
          {errors.name && (
            <span className="text-red-500 text-sm mt-1 block">{errors.name.message}</span>
          )}
        </div>

        <div>
          <input
            {...register('email')}
            type="email"
            placeholder="Seu e-mail"
            className="w-full p-3 rounded-lg bg-gray-800 dark:bg-gray-900 border border-gray-700 dark:border-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
            aria-label="E-mail"
          />
          {errors.email && (
            <span className="text-red-500 text-sm mt-1 block">{errors.email.message}</span>
          )}
        </div>

        <div>
          <input
            {...register('whatsapp', {
              onChange: (e) => {
                e.target.value = formatWhatsapp(e.target.value);
              },
            })}
            type="tel"
            placeholder="(00) 00000-0000"
            className="w-full p-3 rounded-lg bg-gray-800 dark:bg-gray-900 border border-gray-700 dark:border-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
            aria-label="Whatsapp"
          />
          {errors.whatsapp && (
            <span className="text-red-500 text-sm mt-1 block">{errors.whatsapp.message}</span>
          )}
        </div>
      </div>

      <div>
        <textarea
          {...register('message')}
          placeholder="Sua mensagem"
          rows={5}
          className="w-full p-3 rounded-lg bg-gray-800 dark:bg-gray-900 border border-gray-700 dark:border-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all mb-6 resize-none"
          aria-label="Mensagem"
        />
        {errors.message && (
          <span className="text-red-500 text-sm mt-1 block">{errors.message.message}</span>
        )}
      </div>

      <div className="text-center">
        <button
          type="submit"
          disabled={isLoading}
          className="bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-orange-500 disabled:bg-orange-400 transition-all duration-300 shadow-lg hover:shadow-orange-500/40 transform hover:-translate-y-1 inline-flex items-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Enviando...
            </>
          ) : (
            'Enviar Mensagem'
          )}
        </button>
      </div>
    </form>
  );
};
