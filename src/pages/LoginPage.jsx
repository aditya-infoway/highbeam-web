import React, { useState } from "react";
import { X, Smartphone, Lock, CheckCircle } from "lucide-react";
import { useAuth } from "../component/AuthProvider";

const LoginModal = ({ onClose }) => {
  const { login, setShowLogin } = useAuth();

  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSendOtp = () => {
    if (phone.length !== 10) {
      alert("Enter valid 10-digit number");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setShowOtp(true);
      setLoading(false);
    }, 1000);
  };

  const handleVerifyOtp = () => {
    if (otp.length !== 6) {
      alert("Enter valid 6-digit OTP");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const userData = {
        phone,
        name: "User",
      };

      const fakeToken = "demo-token-123";
      login(userData, fakeToken);
      setShowLogin(false);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="bg-linear-to-br from-white to-blue-50 rounded-2xl shadow-2xl max-w-md w-full relative animate-slideUp">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 bg-white/80 backdrop-blur-sm rounded-full p-2 hover:scale-110 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Decorative Elements */}
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
          <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
            <Lock className="w-6 h-6 text-white" />
          </div>
        </div>

        {/* Modal Content */}
        <div className="pt-8 pb-4 px-6">
          <div className="text-center mb-4">
            <h2 className="text-3xl font-bold bg-red-500 bg-clip-text text-transparent mb-2">
              Welcome Back
            </h2>
            <p className="text-gray-600">Sign in to access your account</p>
          </div>

          {!showOtp ? (
            <div className="space-y-5">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Smartphone className="w-5 h-5 text-blue-500" />
                  <label className="text-gray-700 font-medium">
                    Phone Number
                  </label>
                </div>
                <div className="flex group">
                  <div className="flex items-center px-4 bg-linear-to-r from-blue-50 to-blue-100 border-2 border-r-0 border-blue-200 rounded-l-xl group-focus-within:border-blue-500 transition-colors">
                    <span className="text-blue-600 font-semibold">+91</span>
                  </div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="Enter 10-digit number"
                    className="grow border-2 border-blue-200 rounded-r-xl px-4 py-4 focus:outline-none focus:border-blue-500 transition-colors text-lg font-medium placeholder:text-gray-400"
                    maxLength={10}
                  />
                </div>
                <p className="text-sm text-gray-500 mt-2 ml-1">
                  We'll send you a verification code
                </p>
              </div>

              <button
                onClick={handleSendOtp}
                disabled={loading || phone.length !== 10}
                className="w-full bg-red-500 text-white py-4 rounded-xl font-bold  disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl active:scale-[0.98] flex items-center justify-center gap-3"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending OTP...
                  </>
                ) : (
                  <>
                    <span>Continue with OTP</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </>
                )}
              </button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">Quick Login</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[9876543210, 8765432109, 7654321098].map((num) => (
                  <button
                    key={num}
                    onClick={() => setPhone(num.toString())}
                    className="py-3 bg-white border-2 border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors text-sm font-medium"
                  >
                    +91 {num.toString().slice(0, 3)}...{num.toString().slice(6)}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4 ">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-1 rounded-full bg-linear-to-r from-green-100 to-emerald-100 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <p className="text-gray-700">
                  OTP sent to <span className="font-bold">+91 {phone}</span>
                </p>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-3">
                  Enter 6-digit OTP
                </label>
                <div className="flex justify-center gap-3 mb-4">
                  {[0, 1, 2, 3, 4, 5].map((index) => (
                    <div
                      key={index}
                      className="w-14 h-16 border-2 border-blue-200 rounded-xl flex items-center justify-center bg-white shadow-inner"
                    >
                      <input
                        type="text"
                        maxLength="1"
                        className="w-full h-full text-center text-3xl font-bold bg-transparent border-none outline-none focus:bg-blue-50 rounded-xl"
                        value={otp[index] || ''}
                        onChange={(e) => {
                          const newOtp = otp.split('');
                          newOtp[index] = e.target.value.replace(/\D/g, '');
                          setOtp(newOtp.join('').slice(0, 6));
                          
                          // Auto-focus next input
                          if (e.target.value && index < 5) {
                            document.getElementById(`otp-${index + 1}`)?.focus();
                          }
                        }}
                        id={`otp-${index}`}
                      />
                    </div>
                  ))}
                </div>
                <div className="flex justify-between items-center mt-4">
                  <button
                    onClick={() => setShowOtp(false)}
                    className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Change number
                  </button>
                  <button
                    onClick={() => {
                      if (phone.length === 10) {
                        setOtp('');
                        alert('New OTP sent!');
                      }
                    }}
                    className="text-red-500 font-medium"
                  >
                    Resend OTP
                  </button>
                </div>
              </div>

              <button
                onClick={handleVerifyOtp}
                disabled={loading || otp.length !== 6}
                className="w-full bg-linear-to-r from-green-500 to-emerald-600 text-white py-4 rounded-xl font-bold hover:from-green-600 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl active:scale-[0.98] flex items-center justify-center gap-3"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Verifying...
                  </>
                ) : (
                  <>
                    <span>Verify & Continue</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </>
                )}
              </button>

              <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                <p className="text-sm text-blue-800">
                  <span className="font-bold">Demo OTP:</span> 123456
                </p>
              </div>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-center text-xs text-gray-500">
              By continuing, you agree to our{" "}
              <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">
                Terms
              </a>{" "}
              and{" "}
              <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">
                Privacy Policy
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Add CSS animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          to { 
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        .animate-slideUp {
          animation: slideUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
      `}</style>
    </div>
  );
};

export default LoginModal;