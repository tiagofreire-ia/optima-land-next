import axios from 'axios';
import { API_CONFIG } from './config';

const apiClient = axios.create({
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface ContactPayload {
  name: string;
  email: string;
  whatsapp: string;
  message: string;
  source: string;
}

export interface NewsletterPayload {
  email: string;
  source: string;
}

export const submitContactForm = async (data: ContactPayload) => {
  try {
    const response = await apiClient.post(API_CONFIG.WEBHOOK_URL, data);
    return { success: true, data: response.data };
  } catch (error) {
    console.error('Error submitting contact form:', error);
    throw error;
  }
};

export const subscribeNewsletter = async (data: NewsletterPayload) => {
  try {
    const response = await apiClient.post(
      `${API_CONFIG.WEBHOOK_URL}?action=newsletter`,
      data
    );
    return { success: true, data: response.data };
  } catch (error) {
    console.error('Error subscribing to newsletter:', error);
    throw error;
  }
};
