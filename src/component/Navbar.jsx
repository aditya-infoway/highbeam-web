import { useState, useRef, useEffect } from "react";
import CityModal from "../component/citymodel.jsx";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/images/logo.png"
import ServiceTabs from "./ServiceTabs";
import LoginModal from "../pages/LoginPage.jsx";
import { useAuth } from '../component/AuthProvider';
import { X, Plus, Minus, ShoppingCart, ArrowLeft } from 'lucide-react';
import { useCart } from "../component/CartProvider";
import { carBrands } from "../data/carBrands";
import { carModels, fuelIcons } from "../data/carModels";
export default function Navbar({ selectedCity, openCityModal, setOpenHeroModal, openHeroModal, selectedCar, selectedBrand, selectedFuel, setSelectedFuel, setSelectedBrand, setSelectedCar }) {
  const dropdownRef = useRef();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("car-services");
  const navigate = useNavigate();
  const { isAuthenticated, logout, showLogin, setShowLogin } = useAuth();
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const { cartCount } = useCart();
  const [isSticky, setIsSticky] = useState(false);
  const timeoutRef = useRef(null);
  const [step, setStep] = useState(null);
  const [openService, setOpenService] = useState(false);
  // Contact info for top bar
  const contactInfo = {
    phone: "6355544552",
    email: "Highbeam@gmail.com",
    address: "4124 Madhuram Road, junagadh ",
    hours: "Mon - Fri: 09:00 - 05:00"
  };

  // Services data for dropdown
  const serviceCategories = [
    {
      category: "Maintenance",
      icon: "🔧",
      items: [
        { name: "Periodic Service", slug: "car-services" },
        { name: "Car Inspections", slug: "car-inspections" },
        { name: "Batteries", slug: "batteries" },
      ]
    },
    {
      category: "Repairs",
      icon: "⚙️",
      items: [
        { name: "AC Service & Repair", slug: "ac-service" },
        { name: "Clutch & Body Parts", slug: "clutch-body-parts" },
        { name: "Suspension & Fitments", slug: "suspension-fitments" },
      ]
    },
    {
      category: "Enhancement",
      icon: "✨",
      items: [
        { name: "Car Spa & Cleaning", slug: "car-spa-cleaning" },
        { name: "Detailing Services", slug: "detailing" },
        { name: "Denting & Painting", slug: "denting" },
      ]
    },
    {
      category: "Specialized",
      icon: "🛡️",
      items: [
        { name: "Windshields & Lights", slug: "windshields-lights" },
        { name: "Insurance Claims", slug: "insurance-claims" },
        { name: "Tyres & Wheel Care", slug: "tyres" },
      ]
    }
  ];

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    navigate(`/services/${tabId}`);
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const onScroll = () => {
      setIsSticky(window.scrollY > 100);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsServicesDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* Desktop Top Bar - Contact Information (Hidden on mobile) */}
      <div className="hidden md:block lg:block bg-[#0A0F1C] text-white text-xs lg:text-sm py-2 px-3 lg:px-10">
        <div className="w-full flex flex-wrap lg:flex-nowrap justify-between items-center gap-y-2">

          {/* LEFT SIDE */}
          <div className="flex flex-wrap items-center gap-3 lg:gap-6">

            <div className="flex items-center gap-1">
              <i className="fa-solid fa-phone text-red-500 text-xs"></i>
              <span className="whitespace-nowrap">{contactInfo.phone}</span>
            </div>

            <div className="flex items-center gap-1">
              <i className="fa-solid fa-envelope text-red-500 text-xs"></i>
              <span className="hidden sm:inline">{contactInfo.email}</span>
            </div>

            <div className="hidden lg:flex items-center gap-1">
              <i className="fa-solid fa-location-dot text-red-500 text-xs"></i>
              <span className="truncate max-w-62.5">{contactInfo.address}</span>
            </div>

            <div className="flex items-center gap-1">
              <i className="fa-solid fa-clock text-red-500 text-xs"></i>
              <span className="whitespace-nowrap">{contactInfo.hours}</span>
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="hidden md:flex items-center gap-2 lg:gap-4 text-gray-400 text-xs lg:text-sm">
            <span>Service</span>
            <span>|</span>
            <span>carstore</span>
            <span>|</span>
            <span>Service</span>
          </div>

        </div>
      </div>

      {/* Desktop Main Navbar - Only visible on desktop, hidden on mobile */}
      <nav
        ref={dropdownRef}
        className={`hidden  lg:block w-full fixed top-8 left-0 z-40 px-6 transition-all
          ${isSticky ? "top-0" : ""}
        `}
      >
        <div className={`flex justify-between items-center py-4 px-8 rounded-full 
          ${isSticky ? "bg-black shadow-lg" : "bg-black shadow-lg"}
        `}>
          {/* Logo and City Dropdown */}
          <div className="flex items-center gap-8">
            <Link to="/">
              <img src={Logo} className="w-40" alt="Logo" />
            </Link>

            {/* City dropdown */}
            <div className="flex items-center gap-2 cursor-pointer border-l-2 border-gray-200 pl-4" onClick={openCityModal}>
              <i className="fa-solid fa-location-dot text-red-500"></i>
              <span className="font-medium text-white">{selectedCity}</span>
              <i className="fa-solid fa-chevron-down text-xs text-gray-500"></i>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="flex items-center gap-2 text-white text-xs lg:text-xl py-2 px-3 lg:px-10 whitespace-nowrap">
            <NavLink to="/" >Home</NavLink>
            <NavLink to="/Aboutus">About us</NavLink>
            <NavLink to="/Franchise">Franchise</NavLink>

            {/* Services with Dropdown */}
            <div
              className="relative group"
            >
              <button className="px-4 py-2 text-white hover:text-red-500 font-semibold flex items-center gap-1">
                Services
                <i className="fa-solid fa-chevron-down text-xs group-hover:rotate-180 transition"></i>
              </button>

              {/* Dropdown */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-175 bg-white rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">

                {/* Header */}
                <div className="bg-red-600 text-white p-5 rounded-t-xl">
                  <h3 className="text-lg font-bold">Our Services</h3>
                  <p className="text-sm text-red-100">Choose your service</p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-3 gap-6 p-6">
                  {serviceCategories.map((category, idx) => (
                    <div key={idx}>
                      <h4 className="font-semibold text-gray-800 mb-3 border-b pb-1">
                        {category.category}
                      </h4>

                      <ul className="space-y-2">
                        {category.items.map((item, i) => (
                          <li key={i}>
                            <button
                              onClick={() => navigate(`/services/${item.slug}`)}
                              className="text-sm text-gray-600 hover:text-red-600 hover:pl-2 transition-all"
                            >
                              {item.name}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="border-t p-4 text-center">
                  <button
                    onClick={() => navigate("/Tabs")}
                    className="text-red-600 font-semibold hover:underline"
                  >
                    View All Services →
                  </button>
                </div>

              </div>
            </div>
            <NavLink to="/blog">Blog</NavLink>
            <NavLink to="/Contactus">Contact</NavLink>

            {/* Get Quote Button */}
            
                   <button className="w-full  ">
            <i className="fa-solid fa-magnifying-glass text-white text-xl"></i>
          </button>
            {/* Cart Icon */}
            <button
              onClick={() => {
                if (isAuthenticated) {
                  navigate("/cart");
                } else {
                  navigate("/login");
                }
              }}
              className="relative p-2 hover:bg-red-500 rounded-full transition ml-2"
            >
              <i className="fa-solid fa-cart-shopping text-xl text-white"></i>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Icon */}
            {!isAuthenticated ? (
              <button
                onClick={() => setShowLogin(true)}
                className="p-2 hover:bg-red-500 rounded-full  transition"
              >
                <i className="fa-solid fa-user text-xl text-white"></i>
              </button>
            ) : (
              <button
                onClick={logout}
                className="p-2 hover:bg-red-500 rounded-full transition"
              >
                <i className="fa-solid fa-right-from-bracket text-xl text-white"></i>
              </button>
            )}
          </div>
        </div>
      </nav>
      {/* ✅ TABLET NAVBAR */}
      <nav className="hidden md:flex lg:hidden fixed top-0 left-0 w-full z-50  bg-black px-4 py-3 justify-between items-center overflow-x-hidden ">

        {/* Logo */}
        <div className="flex items-center justify-center">
          <Link to="/">
            <img src={Logo} className="w-35 " />
          </Link>
          <div className="flex items-center gap-2 cursor-pointer border-l-2  border-gray-200 pl-4" onClick={openCityModal}>
            <i className="fa-solid fa-location-dot text-red-500"></i>
            <span className="font-medium text-white">{selectedCity}</span>
            <i className="fa-solid fa-chevron-down text-xs text-gray-500"></i>
          </div>
        </div>
        {/* Right Side */}
        <div className="flex items-center gap-4 text-white">
          {/* 🔍 SEARCH BUTTON */}
          <button className="w-full  ">
            <i className="fa-solid fa-magnifying-glass text-white text-xl"></i>
          </button>
          {/* Cart */}
          <button
            onClick={() => {
              if (isAuthenticated) {
                navigate("/cart");
              } else {
                navigate("/login");
              }
            }}
            className="relative p-2 hover:bg-gray-100 rounded-full transition ml-2"
          >
            <i className="fa-solid fa-cart-shopping text-xl text-white"></i>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>

          {/* Toggle Button */}
          <button onClick={() => setIsMenuOpen(true)}>
            <i className="fa-solid fa-bars text-xl"></i>
          </button>
        
          {!isAuthenticated ? (
            <button
              onClick={() => setShowLogin(true)}
              className="p-2 hover:bg-gray-100 rounded-full transition"
            >
              <i className="fa-solid fa-user text-xl text-white"></i>
            </button>
          ) : (
            <button
              onClick={logout}
              className="p-2 hover:bg-gray-100 rounded-full transition"
            >
              <i className="fa-solid fa-right-from-bracket text-xl text-white"></i>
            </button>
          )}
        </div>
      </nav>
      {/* Mobile Header - Only visible on mobile (Your existing code) */}
      {/* ✅ TABLET SIDEBAR */}
      <div className={`
        fixed inset-0 z-50 transition-all duration-300 overflow-y-auto
        ${isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}
      `}>

        {/* Overlay */}
        <div
          className="absolute inset-0 bg-black/60"
          onClick={() => setIsMenuOpen(false)}
        />

        {/* Sidebar */}
        <div className={`
    absolute top-0 left-0 h-full w-96 bg-black text-white p-5
    transform transition-transform duration-300 overflow-y-auto
    ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}
  `}>

          {/* Close */}
          <div className="flex justify-between items-center mb-6">
            <img src={Logo} className="w-40" />
            <button onClick={() => setIsMenuOpen(false)}>
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>
          </div>

          {/* Menu */}
          <ul className="space-y-15 text-3xl">
            <li onClick={() => navigate("/")}>Home</li>
            <li onClick={() => navigate("/Aboutus")}>About</li>
            <li onClick={() => navigate("/Franchise")}>Franchise</li>
            <li onClick={() => navigate("/blog")}>Blog</li>
            <li onClick={() => navigate("/Contactus")}>Contact</li>
          </ul>

          {/* Services */}
          <div className="mt-6">
            <button
              onClick={() => setOpenService(!openService)}
              className="w-full flex justify-between items-center text-3xl text-red-500 font-semibold mt-10 mb-10 " > 
              Services
              <i className={`fa-solid fa-chevron-down transition ${openService ? "rotate-180" : ""}`}></i>
            </button>

            {/* DROPDOWN */}
            <div
              className={`overflow-hidden transition-all duration-300 ${openService ? "max-h-125" : "max-h-0"
                }`}
            >
              {serviceCategories.map((cat, i) => (
                <div key={i} className="mb-3">
                  <p className="font-medium text-xl text-white">{cat.category}</p>

                  <ul className="ml-3 text-xl text-gray-300">
                    {cat.items.map((item, j) => (
                      <li
                        key={j}
                        onClick={() => {
                          navigate(`/services/${item.slug}`);
                          setIsMenuOpen(false); // close sidebar after click
                        }}
                        className="cursor-pointer hover:text-red-500 py-1"
                      >
                        {item.name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-2 pt-2 border-t border-gray-700 space-y-8 text-xl">
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-phone text-white bg-red-500 px-3 py-3 rounded-full"></i>
              <span>{contactInfo.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-envelope text-white bg-red-500 px-3 py-3 rounded-full"></i>
              <span>{contactInfo.email}</span>
            </div>
          </div>
          {/* ✅ SOCIAL MEDIA */}
          <div className="mt-6 pt-4 border-t border-gray-700 text-xl">
            <p className="text-sm text-gray-400 mb-3">Follow Us</p>

            <div className="flex items-center gap-4">

              <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 hover:bg-red-600 transition">
                <i className="fa-brands fa-facebook-f text-white text-xl"></i>
              </a>

              <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 hover:bg-red-600 transition">
                <i className="fa-brands fa-instagram text-white text-xl"></i>
              </a>

              <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 hover:bg-red-600 transition">
                <i className="fa-brands fa-twitter text-white text-xl"></i>
              </a>

              <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 hover:bg-red-600 transition">
                <i className="fa-brands fa-linkedin-in text-white text-xl"></i>
              </a>

            </div>
          </div>
        </div>
      </div>
      <nav
        ref={dropdownRef}
        className={`w-full md:hidden fixed top-0 left-0 z-50 px-5 py-5 flex justify-between items-center transition-all duration-300
          ${isSticky ? "bg-white text-black shadow-md" : "bg-transparent text-white"}
        `}
      >
        {/* Logo and City Dropdown */}
        <div className="flex items-center gap-10">
          <Link to="/">
            <div className="z-20 text-[24px] md:text-[30px] font-extrabold tracking-wide text-white">
              <img src={Logo} className="w-50" alt="Logo" />
            </div>
          </Link>

          {/* City dropdown */}
          <div className="relative mt-1">
            <p
              className="text-white text-lg font-semibold cursor-pointer flex items-center gap-2"
              onClick={openCityModal}
            >
              {selectedCity}
              <i className="fa fa-angle-down"></i>
            </p>
          </div>
        </div>

        <button
          className="md:hidden z-999 text-white text-2xl ml-4"
          onClick={() => setOpenHeroModal(true)}
        >
          <i className="fa-solid fa-car"></i>

        </button>

      </nav>

      {/* Mobile Bottom Navigation - Your existing code */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.1)] border-t border-gray-200">
        <div className="flex justify-between items-center px-4">
          {/* Home Button */}
          <Link to="/" className="flex flex-col items-center justify-center w-16">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 mb-1">
              <i className="fa-solid fa-house text-lg text-gray-700"></i>
            </div>
            <span className="text-xs font-medium text-gray-700">Home</span>
          </Link>

          {/* Cart Button */}
          <button
            onClick={() => {
              if (isAuthenticated) {
                navigate("/cart");
              } else {
                navigate("/login");
              }
            }}
            className="relative flex flex-col items-center justify-center w-16"
          >
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100">
              <i className="fa-solid fa-cart-shopping text-lg text-gray-700"></i>
            </div>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
            <span className="text-xs font-medium text-gray-700">Cart</span>
          </button>

          {/* Center Services Button */}
          <button
            className="flex flex-col items-center justify-center w-16 relative -top-6"
            onClick={() => setIsMenuOpen(true)}
          >
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-linear-to-br from-red-500 to-red-600 shadow-lg shadow-red-500/30 mb-1">
              <i className="fa-solid fa-car text-2xl text-white"></i>
            </div>
            <span className="text-xs font-bold text-red-600">Services</span>
          </button>

          {/* Login/Logout Button */}
          {!isAuthenticated ? (
            <button
              onClick={() => setShowLogin(true)}
              className="flex flex-col items-center justify-center w-16"
            >
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 mb-1">
                <i className="fa-solid fa-user text-lg text-gray-700"></i>
              </div>
              <span className="text-xs font-medium text-gray-700">Login</span>
            </button>
          ) : (
            <button
              onClick={logout}
              className="flex flex-col items-center justify-center w-16"
            >
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 mb-1">
                <i className="fa-solid fa-right-from-bracket text-lg text-gray-700"></i>
              </div>
              <span className="text-xs font-medium text-gray-700">Logout</span>
            </button>
          )}

          {/* More Button */}
          <button
            onClick={() => setIsMoreOpen(true)}
            className="flex flex-col items-center justify-center w-16"
          >
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 mb-1">
              <i className="fa-solid fa-ellipsis text-lg text-gray-700"></i>
            </div>
            <span className="text-xs font-medium text-gray-700">More</span>
          </button>
        </div>
      </div>

      {/* Mobile Service Tabs Overlay - Your existing code */}
      <div className={`
        md:hidden fixed inset-0 z-50 transition-all duration-300
        ${isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}
      `}>
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        />
        <div className={`
          absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl
          transition-transform duration-300 max-h-[70vh]
          ${isMenuOpen ? "translate-y-0" : "translate-y-full"}
        `}>
          <div className="p-3">
            <div className="flex justify-between items-center mb-2 pb-2 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800">Our Services</h2>
              <button
                className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition"
                onClick={() => setIsMenuOpen(false)}
              >
                <i className="fa-solid fa-times text-lg text-gray-700"></i>
              </button>
            </div>
            <div className={` ${isMenuOpen ? "block" : "hidden"}`}>
              <ServiceTabs
                activeTab={activeTab}
                setActiveTab={handleTabClick}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Login Modal - Your existing code */}
      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onLoginSuccess={() => {
            // Your login success logic
          }}
        />
      )}

      {/* More Bottom Sheet - Your existing code */}
      {isMoreOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setIsMoreOpen(false)}
          ></div>
          <div className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl p-6 animate-slideUp">
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6"></div>
            <ul className="space-y-4">
              <li
                onClick={() => {
                  navigate("/Aboutus");
                  setIsMoreOpen(false);
                }}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-100 cursor-pointer"
              >
                <i className="fa-solid fa-circle-info text-red-500"></i>
                <span className="font-medium">About Us</span>
              </li>
              <li
                onClick={() => {
                  navigate("/Contactus");
                  setIsMoreOpen(false);
                }}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-100 cursor-pointer"
              >
                <i className="fa-solid fa-phone text-red-500"></i>
                <span className="font-medium">Contact Us</span>
              </li>
              <li
                onClick={() => {
                  navigate("/our-team");
                  setIsMoreOpen(false);
                }}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-100 cursor-pointer"
              >
                <i className="fa-solid fa-users text-red-500"></i>
                <span className="font-medium">Our Team</span>
              </li>
              <li
                onClick={() => {
                  navigate("/news");
                  setIsMoreOpen(false);
                }}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-100 cursor-pointer"
              >
                <i className="fa-solid fa-newspaper text-red-500"></i>
                <span className="font-medium">News</span>
              </li>
              <li
                onClick={() => {
                  navigate("/Franchise");
                  setIsMoreOpen(false);
                }}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-100 cursor-pointer"
              >
                <i className="fa-solid fa-store text-red-500"></i>
                <span className="font-medium">Franchies</span>
              </li>
              <li
                onClick={() => {
                  navigate("/subscription");
                  setIsMoreOpen(false);
                }}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-100 cursor-pointer"
              >
                <i className="fa-solid fa-credit-card text-red-500"></i>
                <span className="font-medium">Subscription</span>
              </li>
            </ul>
            <button
              onClick={() => setIsMoreOpen(false)}
              className="w-full mt-6 py-3 rounded-xl bg-gray-100 font-semibold"
            >
              Close
            </button>
          </div>
        </>
      )}
      {openHeroModal && (
        <div className="md:hidden fixed inset-0 z-30 text-black ">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setOpenHeroModal(false)}
          />

          {/* Bottom Sheet */}
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl">
            {/* Handle */}
            <div className="flex justify-center py-3">
              <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
            </div>

            {/* Header */}

            <div className="flex justify-between items-center px-6 pb-4 border-b  ">
              <h2 className="text-lg font-bold">Book Car Service</h2>
              <button onClick={() => setOpenHeroModal(false)}>
                <i className="fa-solid fa-xmark text-xl" />
              </button>
            </div>

            {/* ✅ SAME HERO FORM DATA (MOBILE) */}
            <div className="flex-1 overflow-y-auto p-3 space-y-4 pb-28">
              <div className="p-6 space-y-4 max-h-[45vh] overflow-y-auto">

                {/* <div
  
                  className="w-full border p-3 rounded-lg flex justify-between cursor-pointer"
                >
                  <span>{(selectedCity || "Rajkot").toUpperCase()}</span>
                  <i className="fa-solid fa-chevron-down" />
                </div> */}

                {/* BRAND / MODEL / FUEL */}
                {/* BRAND / MODEL / FUEL */}
                <button
                  onClick={() => setStep(step ? null : "brand")}
                  className="w-full border p-3 rounded-lg flex justify-between items-center cursor-pointer"
                >
                  {selectedCar?.img && (
                    <img
                      src={selectedCar.img}
                      alt={selectedCar.name}
                      className="w-6 h-6 object-contain"
                    />
                  )}
                  <span>
                    {selectedBrand
                      ? `${selectedBrand} • ${selectedCar?.name || ""}${selectedFuel ? " • " + selectedFuel : ""}`
                      : "SELECT YOUR CAR"}
                  </span>
                  <i className="fa fa-angle-down" />
                </button>
                {step === "brand" && (
                  <div className="grid grid-cols-3 gap-3 mt-3">
                    {carBrands.map((brand) => (
                      <button
                        key={brand.name}
                        onClick={() => {
                          setSelectedBrand(brand.name);
                          setSelectedCar(null);
                          setSelectedFuel("");
                          setStep("model");
                        }}
                        className="border rounded-xl p-3 text-sm hover:border-red-500"
                      >
                        {brand.logo && (
                          <img src={brand.logo} className="w-10 mx-auto" />
                        )}

                        <p className="text-center mt-1">{brand.name}</p>
                      </button>
                    ))}
                  </div>
                )}

                {step === "model" && (
                  <div className="grid grid-cols-2 gap-3 mt-3">
                    {(carModels[selectedBrand] || []).map((model) => (
                      <button
                        key={model.name}
                        onClick={() => {
                          setSelectedCar(model);
                          setStep("fuel");
                        }}
                        className="border rounded-xl p-3 text-sm hover:border-red-500"
                      >
                        <img src={model.img} className="w-10 mx-auto" />
                        {model.name}
                      </button>
                    ))}
                  </div>
                )}
                {step === "fuel" && (
                  <div className="grid grid-cols-3 gap-3 mt-3">
                    {(selectedCar?.fuels || []).map((fuel) => (
                      <button
                        key={fuel}
                        onClick={() => {
                          setSelectedFuel(fuel);
                          setStep(null); // close selector
                        }}
                        className="border rounded-xl p-3 text-sm flex flex-col items-center hover:border-red-500"
                      >
                        <img src={fuelIcons[fuel]} className="w-8" />
                        <span className="mt-1">{fuel}</span>
                      </button>
                    ))}
                  </div>
                )}
                {/* MOBILE NUMBER */}
                <input
                  type="text"
                  placeholder="ENTER MOBILE NUMBER"
                  className="w-full border p-3 rounded-lg"
                />

                {/* CTA */}
                <button className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold">
                  CHECK PRICES FOR FREE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px) translateX(-50%);
          }
          to {
            opacity: 1;
            transform: translateY(0) translateX(-50%);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
        @keyframes slideUp {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}

// NavLink Component for desktop
const NavLink = ({ to, children }) => (
  <Link
    to={to}
    className="px-4 py-2 text-white hover:text-red-600 font-medium transition-colors relative group"
  >
    {children}
    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-red-600 group-hover:w-1/2 transition-all duration-300"></span>
  </Link>
);