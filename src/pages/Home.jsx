
import Header from "../components/Header";
import Hero from "../components/Hero";
import ProductList from "../components/ProductList";
import Footer from "../components/Footer";
import ContactForm from "../components/ContacForm"

function Home({cart,addToCart}) {

  return (
    <div className="min-h-screen bg-gray-100">
      <Header cartCount={cart.length} />

      <main>
        <Hero />

        <ProductList
          onAddToCart={addToCart}
        />
        
        <ContactForm/>
      </main>

      <Footer />
    </div>
  );
}

export default Home;