import Header from '@/components/header';
import Hero from '@/components/hero';
import VideoShowcase from '@/components/video-showcase';
import Products from '@/components/products';
import CheckoutModal from '@/components/checkout-modal';
import Footer from '@/components/footer';
import { useCheckout } from '@/hooks/use-checkout';

export default function Home() {
  const { isOpen, checkoutData, isSubmitting, openCheckout, closeCheckout, submitOrder } = useCheckout();

  return (
    <div className="min-h-screen text-white lightning-bg">
      <Header />
      <Hero />
      <VideoShowcase />
      <Products onOpenCheckout={openCheckout} />
      <Footer />
      
      <CheckoutModal
        isOpen={isOpen}
        checkoutData={checkoutData}
        isSubmitting={isSubmitting}
        onClose={closeCheckout}
        onSubmit={submitOrder}
      />
    </div>
  );
}
