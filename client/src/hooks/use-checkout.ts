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

  const submitOrder = async (formData: OrderFormData & { selectedPlan?: {duration: string, price: number} }): Promise<boolean> => {
    if (!checkoutData) return false;

    setIsSubmitting(true);

    try {
      // Prepare Discord webhook payload - use selected plan from form data if available
      const selectedPlan = formData.selectedPlan || checkoutData.selectedSubscription;
      const actualPrice = selectedPlan?.price || checkoutData.price;
      const actualDuration = selectedPlan?.duration || checkoutData.duration;

      // Convert file to base64 for Discord attachment
      let imageAttachment = null;
      if (formData.screenshot) {
        const base64 = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => {
            const result = reader.result as string;
            // Remove data URL prefix to get just the base64
            const base64Data = result.split(',')[1];
            resolve(base64Data);
          };
          reader.readAsDataURL(formData.screenshot!);
        });

        imageAttachment = {
          filename: `payment_screenshot_${Date.now()}.${formData.screenshot.type.split('/')[1]}`,
          content_type: formData.screenshot.type,
          data: base64
        };
      }

      const webhookData: any = {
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
          },
          ...(imageAttachment && {
            image: {
              url: `attachment://${imageAttachment.filename}`
            }
          })
        }],
        content: `<@1233107669980549253> **New Order Alert!** 🚨\n\`\`\`Product: ${checkoutData.productName}\nPlan: ${actualDuration}\nAmount: ₹${actualPrice}\nCustomer: ${formData.name}\`\`\``
      };

      // Send to Discord webhook with file upload
      const webhookUrl = 'https://discord.com/api/webhooks/1406133539992506398/tOHFo3_raBARGYPzT9xITJqzfOWL9tx9UBOgScflwQxeYs3LJsYtt9zOz3BYvBTUlr1A';

      if (imageAttachment) {
        // Use FormData for file upload
        const formDataPayload = new FormData();
        formDataPayload.append('payload_json', JSON.stringify(webhookData));
        formDataPayload.append('file', formData.screenshot!, imageAttachment.filename);

        const response = await fetch(webhookUrl, {
          method: 'POST',
          body: formDataPayload
        });

        if (response.ok) {
          return true;
        } else {
          throw new Error('Failed to submit order with file');
        }
      } else {
        // Send without file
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