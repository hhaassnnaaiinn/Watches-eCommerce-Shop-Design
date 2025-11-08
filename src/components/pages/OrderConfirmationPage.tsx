import { Button } from '../ui/button';
import { CheckCircle, Package, Mail, ArrowRight } from 'lucide-react';

interface OrderConfirmationPageProps {
  orderNumber: string;
  onContinueShopping: () => void;
}

export function OrderConfirmationPage({ orderNumber, onContinueShopping }: OrderConfirmationPageProps) {
  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* Success Message */}
          <div className="bg-white rounded-xl p-8 lg:p-12 shadow-sm text-center mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-4xl mb-4">Order Confirmed!</h1>
            <p className="text-xl text-gray-600 mb-8">
              Thank you for your purchase. Your order has been successfully placed.
            </p>
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <p className="text-sm text-gray-600 mb-2">Order Number</p>
              <p className="text-3xl tracking-wider">{orderNumber}</p>
            </div>
            <p className="text-gray-600 mb-8">
              A confirmation email has been sent to your registered email address with order details and tracking information.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={onContinueShopping}>
                Continue Shopping
              </Button>
              <Button size="lg" variant="outline">
                Track Order
              </Button>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-white rounded-xl p-8 shadow-sm">
            <h2 className="text-2xl mb-6">What Happens Next?</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="mb-2">1. Order Confirmation Email</h3>
                  <p className="text-sm text-gray-600">
                    You'll receive an email with your order details and receipt within the next few minutes.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Package className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="mb-2">2. Order Processing</h3>
                  <p className="text-sm text-gray-600">
                    Our team will carefully prepare and package your watch. This usually takes 1-2 business days.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <ArrowRight className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="mb-2">3. Shipping & Delivery</h3>
                  <p className="text-sm text-gray-600">
                    Once shipped, you'll receive tracking information. Standard delivery takes 3-5 business days.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Service */}
          <div className="bg-black text-white rounded-xl p-8 mt-8 text-center">
            <h3 className="text-2xl mb-3">Need Help?</h3>
            <p className="text-gray-300 mb-6">
              Our customer service team is here to assist you with any questions about your order.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                Contact Support
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                View Order Details
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
