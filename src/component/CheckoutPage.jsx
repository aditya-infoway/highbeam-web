import React, { useState } from "react";
import { useCart } from "./CartProvider";
import { CheckCircle, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Footer from "../component/Footer";
const CheckoutPage = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        mobile: "",
        address: "",
    });

    const [orderPlaced, setOrderPlaced] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const placeOrder = (e) => {
        e.preventDefault(); // <-- prevents page refresh

        if (!form.firstName || !form.lastName || !form.email || !form.mobile || !form.address) {
            alert("Please fill all details");
            return;
        }

        console.log("Customer:", form);
        console.log("Cart:", cartItems);

        // Clear cart
        clearCart();

        // Clear form
        setForm({
            firstName: "",
            lastName: "",
            email: "",
            mobile: "",
            address: "",
        });

        // Show success page
        setOrderPlaced(true);

        setTimeout(() => {
            navigate("/"); // Navigate to home after 3 seconds
        }, 3000);
    };




    if (orderPlaced) {
        return (
            <div className="page-content  mt-10">
                <div className="max-w-xl mx-auto border border-dashed border-red-400 bg-white p-8 rounded-xl shadow text-center">
                    <CheckCircle className="w-14 h-14 text-green-600 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold mb-2">Order Placed Successfully</h2>
                    <p className="text-gray-600">
                        Thank you {form.firstName}, our technician will contact you soon.
                    </p>
                </div>
            </div>
        );
    }

    return (
         <div className="pt-24">
             
      <div className="p-6">
            <div className="flex items-center justify-between mb-3 md:mt-5 lg:mt-5">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center text-blue-600 hover:text-blue-800"
                >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Back to Cart
                </button>
            </div>
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* LEFT – CUSTOMER DETAILS */}
                <div className="bg-white border-2 border-dashed border-red-400  p-6 rounded-xl shadow">
                    <h3 className="text-xl font-bold mb-4">Customer Details</h3>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1 ">
                        <label className="">First Name</label>
                        <input
                            name="firstName"
                            placeholder="First Name"
                            type="text"
                            className="border border-gray-400 bg-white   p-3 rounded"
                            onChange={handleChange}
                        />
                        </div>
                         <div className="flex flex-col gap-1 ">
                        <label>Last Name</label>
                        <input
                            name="lastName"
                            placeholder="Last Name"
                            type="text"
                            className="border border-gray-400 p-3 rounded
                            "
                            onChange={handleChange}
                        />
                        </div>
                    </div>

                     <div className="flex flex-col gap-1 mt-1 ">
                        <label>Email</label>
                    <input
                        name="email"
                        type="email"
                        placeholder="Email Address"
                        className="border border-gray-400 p-3 rounded w-full "
                        onChange={handleChange}
                    />
                    </div>
                     <div className="flex flex-col mt-1">
                        <label>Mobile No.</label>
                    <input
                        name="mobile"
                        type="number"
                        placeholder="Mobile Number"
                        maxLength={10}
                        className="border border-gray-400 p-3 rounded w-full mt-1"
                        onChange={handleChange}
                    />
                    </div>
                     <div className="flex flex-col">
                        <label>Address</label>
                    <textarea
                        name="address"

                        placeholder="Complete Address"
                        rows="4"
                        className="border border-gray-400 p-3 rounded w-full mt-1"
                        onChange={handleChange}
                    />
                    </div>
                </div>

                {/* RIGHT – CART SUMMARY */}
                <div className="bg-white border-2 border-dashed border-red-400  p-6 rounded-xl shadow">
                    <h3 className="text-xl font-bold mb-4">Order Summary</h3>

                    {cartItems.length === 0 ? (
                        <p className="text-gray-500">Your cart is empty</p>
                    ) : (
                        <>
                            {cartItems.map((item) => (
                                <div
                                    key={item.slug}
                                    className="flex justify-between items-center mb-3"
                                >
                                    <div>
                                        <p className="font-medium">{item.name}</p>
                                        <p className="text-sm text-gray-500">
                                            Qty: {item.quantity}
                                        </p>
                                    </div>
                                    <span className="font-semibold">
                                        ₹{item.price * item.quantity}
                                    </span>
                                </div>
                            ))}

                            <div className="border-t pt-4 mt-4 flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>₹{cartTotal}</span>
                            </div>

                            <button
                                onClick={placeOrder}
                                className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold"
                            >
                                Place Order
                            </button>
                        </>
                    )}
                </div>
                    </div>
            </div>
            <div className="mt-5">
                <Footer />

            </div>
        </div>
    );
};

export default CheckoutPage;
