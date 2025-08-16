import { useState } from 'react';
import { CheckoutData, OrderFormData, DiscordWebhookPayload } from '@/types';

export function useCheckout() {
  const [isOpen, setIsOpen] = useState(false);
  const [checkoutData, setCheckoutData] = useState<CheckoutData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const openCheckout = (productName: string, price: number, duration: string, selectedSubscription?: {duration: string, price: number}) => {
    setCheckoutData({ productName, price, duration, selectedSubscription });
    setIsOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeCheckout = () => {
    setIsOpen(false);
    setCheckoutData(null);
    document.body.style.overflow = 'auto';
  };

  const submitOrder = async (formData: OrderFormData): Promise<boolean> => {
    if (!checkoutData) return false;

    setIsSubmitting(true);

    try {
      // Prepare Discord webhook payload
      const actualPrice = checkoutData.selectedSubscription?.price || checkoutData.price;
      const actualDuration = checkoutData.selectedSubscription?.duration || checkoutData.duration;
      
      const webhookData: DiscordWebhookPayload = {
        embeds: [{
          title: "🛒 New Order Received",
          color: 0x0EA5E9, // Electric blue color
          fields: [
            { name: "Product", value: checkoutData.productName, inline: true },
            { name: "Price", value: `₹${actualPrice}`, inline: true },
            { name: "Duration", value: actualDuration, inline: true },
            { name: "Customer Name", value: formData.name, inline: true },
            { name: "Phone", value: formData.phone, inline: true },
            { name: "Email", value: formData.email, inline: true }
          ],
          timestamp: new Date().toISOString(),
          footer: {
            text: "AZRON Cheats Order System"
          }
        }],
        content: `**New Order Alert!** 🚨\n\`\`\`Product: ${checkoutData.productName}\nPlan: ${actualDuration}\nAmount: ₹${actualPrice}\nCustomer: ${formData.name}\`\`\``
      };

      // Send to Discord webhook
      const webhookUrl = 'https://discord.com/api/webhooks/1406133539992506398/tOHFo3_raBARGYPzT9xITJqzfOWL9tx9UBOgScflwQxeYs3LJsYtt9zOz3BYvBTUlr1A';
      
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(webhookData)
      });

      if (response.ok) {
        return true;
      } else {
        throw new Error('Failed to submit order');
      }
    } catch (error) {
      console.error('Error submitting order:', error);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isOpen,
    checkoutData,
    isSubmitting,
    openCheckout,
    closeCheckout,
    submitOrder
  };
}
