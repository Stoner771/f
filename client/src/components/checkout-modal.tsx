import { useState } from 'react';
import { CheckoutData, OrderFormData } from '@/types';
import { useToast } from '@/hooks/use-toast';
import qr299 from '@/assets/qr-299.png';
import qr399 from '@/assets/qr-399.png';
import qr499 from '@/assets/qr-499.png';
import qr799 from '@/assets/qr-799.png';
import qr999 from '@/assets/qr-999.png';
import qr1299 from '@/assets/qr-1299.png';
import qr1499 from '@/assets/qr-1499.png';
import qr1999 from '@/assets/qr-1999.png';
import qr2499 from '@/assets/qr-2499.png';
import qr2999 from '@/assets/qr-2999.png';

interface CheckoutModalProps {
  isOpen: boolean;
  checkoutData: CheckoutData | null;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (formData: OrderFormData) => Promise<boolean>;
}

export default function CheckoutModal({ 
  isOpen, 
  checkoutData, 
  isSubmitting, 
  onClose, 
  onSubmit 
}: CheckoutModalProps) {
  const [formData, setFormData] = useState<OrderFormData>({
    name: '',
    phone: '',
    email: '',
    screenshot: null
  });

  const [selectedPlan, setSelectedPlan] = useState<{duration: string, price: number} | null>(null);
  const [submitText, setSubmitText] = useState('Submit Order');
  const { toast } = useToast();

  // QR Code mapping based on price
  const getQRCode = (price: number) => {
    const qrMap: { [key: number]: string } = {
      299: qr299,
      399: qr399,
      499: qr499,
      799: qr799,
      999: qr999,
      1299: qr1299,
      1499: qr1499,
      1999: qr1999,
      2499: qr2499,
      2999: qr2999
    };
    return qrMap[price] || qr499; // Default to 499 if price not found
  };

  const downloadQRCode = () => {
    if (!checkoutData) return;
    const qrImage = getQRCode(checkoutData.selectedSubscription?.price || checkoutData.price);
    const link = document.createElement('a');
    link.href = qrImage;
    link.download = `AZRON-QR-${checkoutData.selectedSubscription?.price || checkoutData.price}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedPlan) {
      toast({
        title: "Plan Required",
        description: "Please select a subscription plan to continue.",
        variant: "destructive",
      });
      return;
    }
    
    if (!formData.name || !formData.phone || !formData.email || !formData.screenshot) {
      toast({
        title: "Missing Information",
        description: "Please fill all fields and upload payment screenshot.",
        variant: "destructive",
      });
      return;
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }
    
    // Basic phone validation
    const phoneRegex = /^\d{10,}$/;
    if (!phoneRegex.test(formData.phone.replace(/\D/g, ''))) {
      toast({
        title: "Invalid Phone",
        description: "Please enter a valid phone number (10+ digits).",
        variant: "destructive",
      });
      return;
    }

    setSubmitText('Processing...');
    
    // Create modified form data with selected plan info
    const formDataWithPlan = {
      ...formData,
      selectedPlan: selectedPlan
    };
    
    const success = await onSubmit(formDataWithPlan);
    
    if (success) {
      setSubmitText('Order Submitted Successfully! ✅');
      toast({
        title: "Order Submitted Successfully! ✅",
        description: "We will contact you shortly for product delivery.",
        variant: "default",
      });
      setTimeout(() => {
        onClose();
        setFormData({ name: '', phone: '', email: '', screenshot: null });
        setSelectedPlan(null);
        setSubmitText('Submit Order');
      }, 2000);
    } else {
      toast({
        title: "Error submitting order",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
      setSubmitText('Submit Order');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({ ...prev, screenshot: file }));
  };

  if (!isOpen || !checkoutData) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      data-testid="checkout-modal"
    >
      <div className="electric-border max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="electric-content p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-electric-blue" data-testid="checkout-title">Checkout</h3>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
              data-testid="button-close-checkout"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Product Details */}
          <div className="mb-6 p-4 bg-electric-blue/10 rounded-lg border border-electric-blue/30">
            <h4 className="text-xl font-bold text-white mb-4" data-testid="checkout-product-name">
              {checkoutData.productName}
            </h4>
            
            {/* Plan Selection */}
            <div className="mb-4">
              <div className="text-sm font-semibold text-gray-300 mb-3">Select Your Plan:</div>
              <div className="grid gap-2">
                {/* Get product subscriptions from the products array */}
                {(() => {
                  // Find the product to get its subscriptions
                  const mobileProducts = [
                    {
                      id: 'aimbot-location',
                      name: 'Aimbot + Chams | Safe',
                      subscriptions: [
                        { duration: '7 Days', price: 299 },
                        { duration: '15 Days', price: 499 },
                        { duration: '31 Days', price: 799 }
                      ]
                    },
                    {
                      id: 'aimbot-main-safe',
                      name: 'Aimbot + ESP | Safe',
                      subscriptions: [
                        { duration: '7 Days', price: 399 },
                        { duration: '15 Days', price: 799 },
                        { duration: '31 Days', price: 1299 },
                        { duration: '60 Days', price: 1999 }
                      ]
                    },
                    {
                      id: 'aimkill-pack',
                      name: 'AimKill Pack',
                      subscriptions: [
                        { duration: '7 Days', price: 499 },
                        { duration: '15 Days', price: 999 },
                        { duration: '31 Days', price: 1499 },
                        { duration: '60 Days', price: 2499 }
                      ]
                    }
                  ];
                  
                  const pcProducts = [
                    {
                      id: 'emulator-bypass',
                      name: 'AZRON Emulator Bypass',
                      subscriptions: [
                        { duration: '7 Days', price: 499 },
                        { duration: '15 Days', price: 999 },
                        { duration: '31 Days', price: 1499 },
                        { duration: '60 Days', price: 2499 }
                      ]
                    },
                    {
                      id: 'external-panel',
                      name: 'AZRON External',
                      subscriptions: [
                        { duration: '7 Days', price: 399 },
                        { duration: '15 Days', price: 799 },
                        { duration: '31 Days', price: 1299 },
                        { duration: '60 Days', price: 1999 }
                      ]
                    },
                    {
                      id: 'combo-panel',
                      name: 'AZRON Combo',
                      subscriptions: [
                        { duration: '7 Days', price: 799 },
                        { duration: '15 Days', price: 1299 },
                        { duration: '31 Days', price: 1999 },
                        { duration: '60 Days', price: 2999 }
                      ]
                    }
                  ];
                  
                  const allProducts = [...mobileProducts, ...pcProducts];
                  const currentProduct = allProducts.find(p => p.name === checkoutData.productName);
                  
                  return currentProduct?.subscriptions?.map((plan, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedPlan(plan)}
                      className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                        selectedPlan?.duration === plan.duration && selectedPlan?.price === plan.price
                          ? 'border-electric-blue bg-electric-blue/20 text-white'
                          : 'border-electric-blue/30 bg-dark-navy/50 text-gray-300 hover:border-electric-blue/60'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-semibold">{plan.duration}</span>
                        <span className="text-electric-blue font-bold">₹{plan.price}</span>
                      </div>
                    </button>
                  ));
                })()}
              </div>
            </div>
            
            {selectedPlan && (
              <div className="flex justify-between items-center p-3 bg-electric-blue/20 rounded-lg border border-electric-blue/40">
                <span className="text-white font-semibold">Selected: {selectedPlan.duration}</span>
                <span className="text-2xl font-bold text-electric-blue" data-testid="checkout-price">
                  ₹{selectedPlan.price}
                </span>
              </div>
            )}
          </div>

          {/* Payment Instructions */}
          {selectedPlan && (
            <div className="mb-6 text-center">
              <p className="text-gray-300 mb-4" data-testid="payment-instructions">
                Scan the QR Code to pay ₹{selectedPlan.price}. After payment, upload a screenshot and fill your details.
              </p>
              
              {/* QR Code Display */}
              <div className="electric-border mx-auto w-fit">
                <div className="electric-content p-4">
                  <img 
                    src={getQRCode(selectedPlan.price)} 
                    alt="UPI Payment QR Code" 
                    className="w-64 h-auto mx-auto rounded-lg"
                    data-testid="qr-code-image"
                  />
                </div>
              </div>
              
              {/* QR Download Button */}
              <div className="mt-4 space-y-2">
                <button 
                  onClick={() => {
                    const qrImage = getQRCode(selectedPlan.price);
                    const link = document.createElement('a');
                    link.href = qrImage;
                    link.download = `AZRON-QR-${selectedPlan.price}.png`;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                  className="bg-electric-blue hover:bg-electric-cyan text-white font-semibold py-2 px-6 rounded-full transition-colors inline-flex items-center space-x-2"
                  data-testid="button-download-qr"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd"/>
                  </svg>
                  <span>Download QR Code</span>
                </button>
                <p className="text-sm text-gray-400">UPI Payments Only • azureforex7@okhdfcbank</p>
              </div>
            </div>
          )}
          
          {!selectedPlan && (
            <div className="mb-6 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg text-center">
              <p className="text-amber-400 font-semibold">Please select a plan above to proceed with payment</p>
            </div>
          )}

          {/* Customer Details Form */}
          <form onSubmit={handleSubmit} className="space-y-4" data-testid="checkout-form">
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">Name *</label>
              <input 
                type="text" 
                required 
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-4 py-3 bg-dark-navy border border-electric-blue/30 rounded-lg text-white placeholder-gray-400 focus:border-electric-blue focus:outline-none focus:ring-2 focus:ring-electric-blue/20 transition-colors"
                data-testid="input-name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">Phone Number *</label>
              <input 
                type="tel" 
                required 
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                className="w-full px-4 py-3 bg-dark-navy border border-electric-blue/30 rounded-lg text-white placeholder-gray-400 focus:border-electric-blue focus:outline-none focus:ring-2 focus:ring-electric-blue/20 transition-colors"
                data-testid="input-phone"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">Email *</label>
              <input 
                type="email" 
                required 
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className="w-full px-4 py-3 bg-dark-navy border border-electric-blue/30 rounded-lg text-white placeholder-gray-400 focus:border-electric-blue focus:outline-none focus:ring-2 focus:ring-electric-blue/20 transition-colors"
                data-testid="input-email"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">Payment Screenshot *</label>
              <input 
                type="file" 
                accept="image/*" 
                required 
                onChange={handleFileChange}
                className="w-full px-4 py-3 bg-dark-navy border border-electric-blue/30 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-electric-blue file:text-white hover:file:bg-electric-cyan focus:border-electric-blue focus:outline-none focus:ring-2 focus:ring-electric-blue/20 transition-colors"
                data-testid="input-screenshot"
              />
              <p className="text-xs text-gray-400 mt-1">Upload screenshot of your payment confirmation</p>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={isSubmitting || !selectedPlan}
              className="w-full bg-gradient-to-r from-electric-blue to-electric-cyan hover:from-electric-cyan hover:to-electric-blue text-white font-bold py-4 px-6 rounded-full transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              data-testid="button-submit-order"
            >
              <svg className="w-4 h-4 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"/>
              </svg>
              <span data-testid="submit-text">{submitText}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
