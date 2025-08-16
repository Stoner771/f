export interface Product {
  id: string;
  name: string;
  price: number;
  duration: string;
  features: string[];
  category: 'mobile' | 'pc';
  subscriptions?: {
    duration: string;
    price: number;
  }[];
}

export interface CheckoutData {
  productName: string;
  price: number;
  duration: string;
  selectedSubscription?: {
    duration: string;
    price: number;
  };
}

export interface OrderFormData {
  name: string;
  phone: string;
  email: string;
  screenshot: File | null;
  selectedPlan?: {
    duration: string;
    price: number;
  };
}

export interface DiscordWebhookPayload {
  embeds: {
    title: string;
    color: number;
    fields: {
      name: string;
      value: string;
      inline?: boolean;
    }[];
    timestamp: string;
    footer: {
      text: string;
    };
  }[];
  content: string;
}
