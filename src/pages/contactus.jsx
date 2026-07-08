import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import Footer from "../component/Footer";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ChevronRight
} from "lucide-react";

export default function Contactus() {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },

    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      phone: Yup.string()
        .matches(/^[0-9]{10}$/, "Enter valid 10 digit number")
        .required("Phone is required"),
      message: Yup.string().required("Message is required"),
    }),

    onSubmit: (values, { resetForm }) => {
      console.log(values);
      toast.success("✨ Message Sent Successfully!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        style: {
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
        }
      });
      resetForm();
    },
  });

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Visit Us",
      details: ["Junagadh, Gujarat", "India - 362001"],
      gradient: "from-red-500 to-red-500",
      delay: "0s"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Call Us",
      details: ["+91 98765 43210", "+91 98765 43211"],
      gradient: "from-red-500 to-red-500",
      delay: "0.1s"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Us",
      details: ["support@carservice.com", "info@carservice.com"],
      gradient: "from-red-500 to-red-500",
      delay: "0.2s"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Working Hours",
      details: ["Mon - Sat: 9:00 AM - 8:00 PM", "Sunday: Closed"],
      gradient: "from-red-500 to-red-500",
      delay: "0.3s"
    }
  ];

  const socialLinks = [
    { icon: <Facebook />, href: "#", color: "hover:bg-blue-600", label: "Facebook" },
    { icon: <Twitter />, href: "#", color: "hover:bg-sky-500", label: "Twitter" },
    { icon: <Instagram />, href: "#", color: "hover:bg-pink-600", label: "Instagram" },
    { icon: <Linkedin />, href: "#", color: "hover:bg-blue-700", label: "LinkedIn" },
  ];

  return (
    <div className=" mt-40 ">
      {/* Decorative Background Elements */}
     

      <div className="max-w-7xl mx-auto relative">
        {/* Header Section */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-linear-to-r from-red-500 to-red-600 text-white text-sm font-semibold mb-4 shadow-lg">
            📞 24/7 Support Available
          </span>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-linear-to-r from-gray-900 via-red-600 to-gray-900 bg-clip-text text-transparent animate-gradient">
            Let's Start a Conversation
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Have questions? We'd love to hear from you. Send us a message and we'll respond
            as soon as possible, usually within 24 hours.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl shadow hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: info.delay }}
              >
                {/* <div className={`absolute inset-0 bg-linear-to-r ${info.gradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div> */}
                <div className="relative p-6 flex items-start space-x-4">
                  <div className={`shrink-0 w-12 h-12 bg-linear-to-r ${info.gradient} rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {info.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-black transition-colors duration-300">
                      {info.title}
                    </h3>
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-600 group-hover:text-black transition-colors duration-300">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow p-8 md:p-10 border border-gray-100">
              <div className="flex items-center mb-8">
                <div className="w-1 h-8 bg-linear-to-b from-red-500 to-red-600 rounded-full mr-4"></div>
                <h2 className="text-3xl font-bold text-gray-900">Send us a Message</h2>
              </div>

              <form onSubmit={formik.handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Field */}
                  <div className="group">
                    <label className="block text-sm font-semibold text-gray-700 mb-2 group-focus-within:text-red-600 transition-colors">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all ${formik.errors.name && formik.touched.name
                          ? 'border-red-500 bg-red-50'
                          : 'border-gray-200 bg-gray-50'
                        }`}
                      placeholder="John Doe"
                      value={formik.values.name}
                      onChange={formik.handleChange}
                    />
                    {formik.errors.name && formik.touched.name && (
                      <p className="mt-1 text-sm text-red-600 animate-shake">{formik.errors.name}</p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div className="group">
                    <label className="block text-sm font-semibold text-gray-700 mb-2 group-focus-within:text-red-600 transition-colors">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all ${formik.errors.email && formik.touched.email
                          ? 'border-red-500 bg-red-50'
                          : 'border-gray-200 bg-gray-50'
                        }`}
                      placeholder="john@example.com"
                      value={formik.values.email}
                      onChange={formik.handleChange}
                    />
                    {formik.errors.email && formik.touched.email && (
                      <p className="mt-1 text-sm text-red-600 animate-shake">{formik.errors.email}</p>
                    )}
                  </div>

                  {/* Phone Field */}
                  <div className="group md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2 group-focus-within:text-red-600 transition-colors">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      name="phone"
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all ${formik.errors.phone && formik.touched.phone
                          ? 'border-red-500 bg-red-50'
                          : 'border-gray-200 bg-gray-50'
                        }`}
                      placeholder="9876543210"
                      value={formik.values.phone}
                      onChange={formik.handleChange}
                    />
                    {formik.errors.phone && formik.touched.phone && (
                      <p className="mt-1 text-sm text-red-600 animate-shake">{formik.errors.phone}</p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div className="md:col-span-2 group">
                    <label className="block text-sm font-semibold text-gray-700 mb-2 group-focus-within:text-red-600 transition-colors">
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      rows="5"
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all resize-none ${formik.errors.message && formik.touched.message
                          ? 'border-red-500 bg-red-50'
                          : 'border-gray-200 bg-gray-50'
                        }`}
                      placeholder="How can we help you today?"
                      value={formik.values.message}
                      onChange={formik.handleChange}
                    />
                    {formik.errors.message && formik.touched.message && (
                      <p className="mt-1 text-sm text-red-600 animate-shake">{formik.errors.message}</p>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="group relative w-full md:w-auto px-8 py-4 bg-linear-to-r from-red-600 to-red-700 text-white rounded-xl font-semibold text-lg overflow-hidden shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    Send Message
                    <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-linear-to-r from-red-700 to-red-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </form>

              {/* Social Links */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-4">Connect with us on social media</p>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className={`w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 ${social.color} hover:text-white transition-all duration-300 transform hover:scale-110 hover:shadow-lg`}
                      aria-label={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section with Glass Effect */}
        <div className="relative group">
          {/* <div className="absolute inset-0 bg-linear-to-r from-red-500 to-red-600 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-500"></div> */}
          <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl shadow p-6 overflow-hidden border border-gray-100">
            <div className="flex items-center mb-6">
              <MapPin className="w-8 h-8 text-red-600 mr-3 animate-bounce" />
              <h3 className="text-2xl font-bold text-gray-900">Our Location</h3>
              <ChevronRight className="w-5 h-5 text-gray-400 ml-auto group-hover:translate-x-2 transition-transform" />
            </div>

            <div className="relative h-112.5 rounded-2xl overflow-hidden shadow-inner">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d118106.71582874558!2d70.4589254460725!3d21.52241668431084!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395801839f435dc5%3A0x1b1b7c6e0e2d6c45!2sJunagadh%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1644567891234!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Junagadh Location Map"
                className="w-full h-full filter grayscale hover:grayscale-0 transition-all duration-1000"
              ></iframe>

              {/* Location Badge */}
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-xl px-6 py-4 shadow-2xl animate-fade-in-up">
                <p className="font-semibold text-gray-900">📍 Junagadh, Gujarat</p>
                <p className="text-sm text-gray-600">Main Office & Service Center</p>
              </div>
            </div>

            <p className="text-gray-600 mt-6 text-center flex items-center justify-center">
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              We're here to serve you! Visit us during working hours.
            </p>
          </div>
        </div>
      </div>
      <div className="mt-5">
        <Footer />
      </div>
      {/* Add custom animations */}
      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-2px); }
          20%, 40%, 60%, 80% { transform: translateX(2px); }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-blob {
          animation: blob 10s infinite;
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 8s ease infinite;
        }
        
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>

    </div>
  );
}