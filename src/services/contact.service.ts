import type { ContactFormData } from '@/types';

interface ContactResponse {
  success: boolean;
  message: string;
}

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || '';

class ContactService {
  private static instance: ContactService;

  private constructor() {}

  static getInstance(): ContactService {
    if (!ContactService.instance) {
      ContactService.instance = new ContactService();
    }
    return ContactService.instance;
  }

  async sendMessage(data: ContactFormData): Promise<ContactResponse> {
    try {
      if (!WEB3FORMS_ACCESS_KEY) {
        console.warn('Web3Forms access key not configured. Set VITE_WEB3FORMS_KEY in .env');
        return { success: false, message: 'Contact form not configured. Please email directly.' };
      }

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: data.name,
          subject: `Portfolio Contact: ${data.subject}`,
          name: data.name,
          email: data.email,
          message: data.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        return { success: true, message: 'Message sent successfully!' };
      }

      return { success: false, message: result.message || 'Failed to send message.' };
    } catch (error) {
      console.error('Contact service error:', error);
      return { success: false, message: 'Failed to send message. Please try again.' };
    }
  }
}

export const contactService = ContactService.getInstance();
