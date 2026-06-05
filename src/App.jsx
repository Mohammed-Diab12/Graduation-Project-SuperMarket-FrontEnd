import "./App.css";

import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Pages
import HomePage from "./Pages/UserPages/HomePage";
import ProductPage from "./Pages/UserPages/ProductPage";
import CartPage from "./Pages/UserPages/CartPage";
import CategoryPage from "./Pages/UserPages/CategoryPage";
import LoginPage from "./Pages/UserPages/LoginPage";
import RegisterPage from "./Pages/UserPages/RegisterPage";
import OrderPage from "./Pages/UserPages/OrderPage";

// Components
import Navbar from "./Components/UserComponents/HomeComponent/Navbar";
import Footer from "./Components/UserComponents/HomeComponent/Footer";
import CartProvider from "./Context/UserContexts/CartContext";
import ScrollToTop from "./Context/ScrollToTop";
import FavoritesPage from "./Pages/UserPages/FavoritesPage";
import { AnimatePresence } from "framer-motion";
import SearchPage from "./Pages/UserPages/SearchPage";
import ContactPage from "./Components/UserComponents/ContactUsComponents/ContactUs";

function App() {
  return (
    <div className="App">
      <Toaster position="bottom-right" />
      <CartProvider>
        <Navbar />
        <ScrollToTop />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route
              path="/favoritesProducts"
              element={<FavoritesPage />}
            ></Route>
            <Route path="/category/:category" element={<CategoryPage />} />
            <Route path="/cart/orders" element={<OrderPage />} />
            <Route path="/Contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Routes>
        </AnimatePresence>
        <Footer />
      </CartProvider>
    </div>
  );
}

export default App;
