import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "./CartProvider";
import { X, Plus, Minus, ShoppingCart, ArrowLeft } from "lucide-react";
import Footer from "../component/Footer";
import { useState } from "react";
const CartPage = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
    clearCart,
    cartCount,
  } = useCart();

  const navigate = useNavigate();
  // const [isSticky, setIsSticky] = useState(false);
  /* EMPTY CART */
  if (cartItems.length === 0) {
    return (
      <div className="page-content ">
        <div className="p-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-blue-600 hover:text-blue-800 mb-6"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Services
          </button>

          <div
            className="bg-white rounded-xl shadow-lg p-8 text-center "

          >

            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <ShoppingCart className="w-12 h-12 text-gray-400" />
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              Your Cart is Empty
            </h2>

            <p className="text-gray-600 mb-6">
              Add some services to get started!
            </p>

            <button
              onClick={() => navigate("/services/car-services")}
              className="bg-linear-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 shadow-md"
            >
              Browse Services
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* CART PAGE */
  return (
    <div className="page-content ">
      <div className="p-6">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-blue-600 hover:text-blue-800"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Services
          </button>

          {/* <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800">
            Shopping Cart ({cartCount} {cartCount === 1 ? "item" : "items"})
          </h1> */}
          <div className=" sm:flex items-center">
            <button
              onClick={clearCart}
              className="text-red-600 hover:text-red-800 text-sm font-medium"
            >
              Clear All
            </button>
          </div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* CART ITEMS */}
          <div className="lg:col-span-2">
            <div className="bg-white border-2 border-dashed border-red-400 rounded-xl shadow-lg overflow-hidden">
              {cartItems.map((item) => (
                <div
                  key={item.slug}
                  className="p-4 sm:p-6 border-b-2 border-dashed border-red-400 last:border-b-0"
                >
                  <div className="flex items-center justify-end">
                    <button
                      onClick={() => removeFromCart(item.slug)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* ICON */}
                    <div className="w-16 h-16 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                      <img
                        src={item.icon}
                        alt={item.name}
                        className="w-10 h-10 object-contain"
                      />
                    </div>

                    {/* DETAILS */}
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-800">
                            {item.name}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">
                            At Your Home
                          </p>
                          <p className="text-sm text-gray-600">
                            Estimated time: 2-3 hours
                          </p>
                        </div>


                      </div>

                      {/* QTY + PRICE */}
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mt-4">
                        <div className="flex items-center border border-gray-300 rounded-lg w-fit">
                          <button
                            onClick={() =>
                              updateQuantity(item.slug, item.quantity - 1)
                            }
                            className="p-2 hover:bg-gray-100"
                          >
                            <Minus className="w-4 h-4" />
                          </button>

                          <span className="px-4 font-medium">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              updateQuantity(item.slug, item.quantity + 1)
                            }
                            className="p-2 hover:bg-gray-100"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-xl sm:text-2xl font-bold text-gray-800">
                            ₹{(item.price * item.quantity).toLocaleString()}
                          </p>
                          <p className="text-sm text-gray-500">
                            ₹{item.price.toLocaleString()} each
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ORDER SUMMARY */}
          <div className="sticky top-24 self-start">
            <div className="bg-white border-2 border-dashed border-red-400 rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toLocaleString()}</span>
                </div>

                <div className="flex justify-between">
                  <span>Convenience Fee</span>
                  <span>₹99</span>
                </div>

                <div className="flex justify-between">
                  <span>GST (18%)</span>
                  <span>
                    ₹{((cartTotal + 99) * 0.18).toFixed(2)}
                  </span>
                </div>

                <div className="border-t pt-4 flex justify-between font-bold">
                  <span>Total</span>
                  <span>
                    ₹{(cartTotal + 99 + (cartTotal + 99) * 0.18).toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full bg-linear-to-r from-red-500 to-red-600 text-white py-3 rounded-lg font-bold hover:from-red-600 hover:to-red-700"
              >
                PROCEED TO CHECKOUT
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <Footer />
      </div>
    </div>
  );
};

export default CartPage;
