import { Routes, Route } from "react-router-dom";
import Layout from "./layout/layout";
import Home from "./pages/Home";
import ServiceDetails from "./pages/ServiceDetails";
import CartPage from "./component/CartPage";
import { CartProvider } from './component/CartProvider';
import CheckoutPage from "./component/CheckoutPage";
import { AuthProvider } from './component/AuthProvider';
import LoginModal from "./pages/LoginPage";
import Aboutus from "./pages/Aboutus";
import Contactus from "./pages/contactus";
import Service from "./pages/serivce";
import Tabs from "./component/tab";
import Franchise from "./pages/Franchise";
function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="services/:slug" element={<ServiceDetails />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
             <Route path="/login" element={<LoginModal />} />
             <Route path="/Aboutus" element={<Aboutus />} />
              <Route path="/Contactus" element={<Contactus />} />
               <Route path="/service" element={<Service />} />
                <Route path="/Tabs" element={<Tabs />} />
                <Route path="/Franchise" element={<Franchise />} />
          </Route>
        </Routes>
        
      </CartProvider>
    </AuthProvider>
  );
}

export default App;