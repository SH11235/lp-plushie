import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import ProductDetails from './components/ProductDetails';
import CTA from './components/CTA';
import Footer from './components/Footer';
import CartModal from './components/CartModal';

function App() {
  return (
    <CartProvider>
      <Header />
      <main>
        <Hero />
        <Features />
        <ProductDetails />
        <CTA />
      </main>
      <Footer />
      <CartModal />
    </CartProvider>
  );
}

export default App;
