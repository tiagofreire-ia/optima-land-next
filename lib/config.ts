export const API_CONFIG = {
  WEBHOOK_URL: process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || 'YOUR_WEBHOOK_URL_HERE',
  MAILCHIMP_LIST_ID: process.env.NEXT_PUBLIC_MAILCHIMP_LIST_ID,
  MAILCHIMP_API_KEY: process.env.MAILCHIMP_API_KEY,
  GOOGLE_ANALYTICS_ID: process.env.NEXT_PUBLIC_GA_ID || 'G-11RH8STBFW',
};

export const CONTACT_INFO = {
  email: 'contato@optimati.com.br',
  phone: '(61) 99687-2864',
  whatsapp: 'https://wa.me/5561996872864',
  instagram: 'https://instagram.com/optimaia',
  linkedin: 'https://linkedin.com/company/optimaia',
  twitter: 'https://twitter.com/optimaia',
};

export const SITE_CONFIG = {
  name: 'Óptima IA',
  description: 'Óptima IA oferece soluções avançadas de automação e inteligência artificial para otimizar e escalar seu negócio.',
  url: 'https://www.optimati.com.br',
  ogImage: '/logo.png',
  keywords: ['IA', 'Automação', 'Chatbots', 'Inteligência Artificial', 'RPA'],
};
