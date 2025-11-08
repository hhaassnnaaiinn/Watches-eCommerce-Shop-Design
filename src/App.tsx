import { useState } from 'react';
import { Header } from './components/Header';
import { HomePage } from './components/pages/HomePage';
import { ProductDetailPage } from './components/pages/ProductDetailPage';
import { CheckoutPage } from './components/pages/CheckoutPage';
import { AccountPage } from './components/pages/AccountPage';
import { AboutPage } from './components/pages/AboutPage';
import { ContactPage } from './components/pages/ContactPage';
import { OrderConfirmationPage } from './components/pages/OrderConfirmationPage';
import { Footer } from './components/Footer';
import { Cart } from './components/Cart';

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  brand: string;
  description: string;
  images?: string[];
  features?: string[];
  specifications?: { [key: string]: string };
}

export interface CartItem extends Product {
  quantity: number;
}

type Page = 'home' | 'product' | 'checkout' | 'account' | 'about' | 'contact' | 'order-confirmation';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderNumber, setOrderNumber] = useState<string>('');

  const addToCart = (product: Product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: number) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity === 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const navigateToProduct = (productId: number) => {
    setSelectedProductId(productId);
    setCurrentPage('product');
    window.scrollTo(0, 0);
  };

  const navigateToCheckout = () => {
    setCurrentPage('checkout');
    setIsCartOpen(false);
    window.scrollTo(0, 0);
  };

  const completeOrder = () => {
    const orderNum = 'ORD' + Math.random().toString(36).substr(2, 9).toUpperCase();
    setOrderNumber(orderNum);
    setCartItems([]);
    setCurrentPage('order-confirmation');
    window.scrollTo(0, 0);
  };

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigateToProduct={navigateToProduct} onAddToCart={addToCart} />;
      case 'product':
        return selectedProductId ? (
          <ProductDetailPage
            productId={selectedProductId}
            onAddToCart={addToCart}
            onNavigateToProduct={navigateToProduct}
          />
        ) : (
          <HomePage onNavigateToProduct={navigateToProduct} onAddToCart={addToCart} />
        );
      case 'checkout':
        return <CheckoutPage cartItems={cartItems} onCompleteOrder={completeOrder} />;
      case 'account':
        return <AccountPage onNavigateToProduct={navigateToProduct} />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'order-confirmation':
        return <OrderConfirmationPage orderNumber={orderNumber} onContinueShopping={() => navigateTo('home')} />;
      default:
        return <HomePage onNavigateToProduct={navigateToProduct} onAddToCart={addToCart} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header 
        cartItemsCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        onNavigate={navigateTo}
        currentPage={currentPage}
      />
      {renderPage()}
      <Footer onNavigate={navigateTo} />
      <Cart
        items={cartItems}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={navigateToCheckout}
      />
    </div>
  );
}
