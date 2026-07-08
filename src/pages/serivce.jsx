import { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { useNavigate } from "react-router-dom";

import s1 from "../assets/images/s1.png";
import s2 from "../assets/images/s2.png";
import s3 from "../assets/images/s3.png";
import s4 from "../assets/images/s4.png";
import s5 from "../assets/images/s5.png";
import s6 from "../assets/images/s6.png";
import s7 from "../assets/images/s7.png";
import s8 from "../assets/images/s8.png";
import s9 from "../assets/images/s9.png";

import car from "../assets/images/carservice.png";
import denting from "../assets/images/denting.png";
import acservice from "../assets/images/acservice.png";
import detailng from "../assets/images/detailng.png";
import Batterie from "../assets/images/Batteries.png";
import carinspection from "../assets/images/carinspection.png";
import Clutch from "../assets/images/Clutch1.png";
import suspension from "../assets/images/suspension1.png";
import carinsurance from "../assets/images/carinsurance.png";
import cartyers from "../assets/images/cartyers.png";
import carwind from "../assets/images/carwind.png";

export default function Service() {
    const navigate = useNavigate();
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [mobileHoveredIndex, setMobileHoveredIndex] = useState(null);

    const services = [
        { name: "Periodic Service", slug: "car-services", icon: s1, color: "from-blue-500 to-blue-600" },
        { name: "Car Spa & Cleaning", slug: "car-spa-cleaning", icon: s2, color: "from-green-500 to-green-600" },
        { name: "AC Service & Repair", slug: "ac-service", icon: s3, color: "from-cyan-500 to-cyan-600" },
        { name: "Detailing Services", slug: "detailing", icon: s4, color: "from-purple-500 to-purple-600" },
        { name: "Windshields & Lights", slug: "windshields-lights", icon: s5, color: "from-amber-500 to-amber-600" },
        { name: "Batteries", slug: "batteries", icon: s6, color: "from-red-500 to-red-600" },
        { name: "Car Inspections", slug: "car-inspections", icon: s7, color: "from-indigo-500 to-indigo-600" },
        { name: "Clutch & Body Parts", slug: "clutch-body-parts", icon: s8, color: "from-pink-500 to-pink-600" },
        { name: "Denting & Painting", slug: "denting", icon: s9, color: "from-orange-500 to-orange-600" },
        { name: "Insurance Claims", slug: "insurance-claims", icon: s9, color: "from-teal-500 to-teal-600" },
        { name: "Suspension & Fitments", slug: "suspension-fitments", icon: s9, color: "from-violet-500 to-violet-600" },
        { name: "Tyres & Wheel Care", slug: "tyres", icon: s9, color: "from-rose-500 to-rose-600" },
    ];

    const mobileservices = [
        { name: "Periodic Service", slug: "car-services", icon: car, color: "blue" },
        { name: "Car Spa & Cleaning", slug: "car-spa-cleaning", icon: denting, color: "green" },
        { name: "AC Service & Repair", slug: "ac-service", icon: acservice, color: "cyan" },
        { name: "Detailing Services", slug: "detailing", icon: detailng, color: "purple" },
        { name: "Windshields & Lights", slug: "windshields-lights", icon: carwind, color: "amber" },
        { name: "Batteries", slug: "batteries", icon: Batterie, color: "red" },
        { name: "Car Inspections", slug: "car-inspections", icon: carinspection, color: "indigo" },
        { name: "Clutch & Body Parts", slug: "clutch-body-parts", icon: Clutch, color: "pink" },
        { name: "Denting & Painting", slug: "denting", icon: denting, color: "orange" },
        { name: "Insurance Claims", slug: "insurance-claims", icon: carinsurance, color: "teal" },
        { name: "Suspension & Fitments", slug: "suspension-fitments", icon: suspension, color: "violet" },
        { name: "Tyres & Wheel Care", slug: "tyres", icon: cartyers, color: "rose" },
    ];

    const getColorClasses = (color, isHovered) => {
        const colorMap = {
            blue: { bg: "bg-blue-50", hover: "group-hover:bg-blue-500", text: "group-hover:text-white", icon: "group-hover:brightness-0 group-hover:invert" },
            green: { bg: "bg-green-50", hover: "group-hover:bg-green-500", text: "group-hover:text-white", icon: "group-hover:brightness-0 group-hover:invert" },
            cyan: { bg: "bg-cyan-50", hover: "group-hover:bg-cyan-500", text: "group-hover:text-white", icon: "group-hover:brightness-0 group-hover:invert" },
            purple: { bg: "bg-purple-50", hover: "group-hover:bg-purple-500", text: "group-hover:text-white", icon: "group-hover:brightness-0 group-hover:invert" },
            amber: { bg: "bg-amber-50", hover: "group-hover:bg-amber-500", text: "group-hover:text-white", icon: "group-hover:brightness-0 group-hover:invert" },
            red: { bg: "bg-red-50", hover: "group-hover:bg-red-500", text: "group-hover:text-white", icon: "group-hover:brightness-0 group-hover:invert" },
            indigo: { bg: "bg-indigo-50", hover: "group-hover:bg-indigo-500", text: "group-hover:text-white", icon: "group-hover:brightness-0 group-hover:invert" },
            pink: { bg: "bg-pink-50", hover: "group-hover:bg-pink-500", text: "group-hover:text-white", icon: "group-hover:brightness-0 group-hover:invert" },
            orange: { bg: "bg-orange-50", hover: "group-hover:bg-orange-500", text: "group-hover:text-white", icon: "group-hover:brightness-0 group-hover:invert" },
            teal: { bg: "bg-teal-50", hover: "group-hover:bg-teal-500", text: "group-hover:text-white", icon: "group-hover:brightness-0 group-hover:invert" },
            violet: { bg: "bg-violet-50", hover: "group-hover:bg-violet-500", text: "group-hover:text-white", icon: "group-hover:brightness-0 group-hover:invert" },
            rose: { bg: "bg-rose-50", hover: "group-hover:bg-rose-500", text: "group-hover:text-white", icon: "group-hover:brightness-0 group-hover:invert" },
        };
        return colorMap[color] || colorMap.blue;
    };

    return (
        <div className="bg-linear-to-br from-gray-50 to-gray-100 min-h-screen py-50">
            <div className="container mx-auto px-4">
                {/* Animated Header */}
                <div className="text-center mb-12 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-32 h-32 bg-red-500 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
                    </div>
                    <h2 className="text-3xl lg:text-5xl font-black text-gray-900 mb-4 relative">
                        CHOOSE FROM A RANGE
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-red-600 to-red-800 block sm:inline">
                            {" "}OF PREMIUM SERVICES
                        </span>
                    </h2>
                    <p className="text-gray-600 text-lg relative">
                        Book car service online with doorstep pick-up & drop
                    </p>
                    <div className="w-24 h-1 bg-linear-to-r from-red-600 to-red-800 mx-auto mt-4 rounded-full"></div>
                </div>

                {/* Mobile View - Enhanced Design */}
                <div className="block md:hidden">
                    {/* Animated Banner */}
                    <div className="relative mb-8 overflow-hidden rounded-2xl bg-linear-to-r from-red-600 via-red-700 to-red-800 text-white p-6 shadow-2xl">
                        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/20 rounded-full"></div>
                        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white/20 rounded-full"></div>

                        <div className="relative flex items-center justify-between">
                            <div>
                                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold mb-2">
                                    ⚡ LIMITED TIME OFFER
                                </span>
                                <p className="text-3xl font-black">Starting at ₹1799/-</p>
                                <p className="text-sm opacity-90">*T&Cs apply</p>
                            </div>
                            <div className="text-right">
                                <button className="px-6 py-3 bg-white text-red-600 rounded-xl font-bold shadow-lg transform hover:scale-105  transition-all">
                                    BOOK NOW
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mt-6">
                            <div className="text-center">
                                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                                    🛡️
                                </div>
                                <p className="text-xs">3 Months Warranty</p>
                            </div>
                            <div className="text-center">
                                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                                    ⚙️
                                </div>
                                <p className="text-xs">100% Genuine Parts</p>
                            </div>
                            <div className="text-center">
                                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                                    🚗
                                </div>
                                <p className="text-xs">Free Pick-Up & Drop</p>
                            </div>
                        </div>
                    </div>

                    {/* Featured Services */}
                    <div className="mb-8">
                        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                            <span className="w-1 h-6 bg-red-600 rounded-full mr-2"></span>
                            Featured Services
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            {mobileservices.slice(0, 4).map((service, index) => {
                                const colors = getColorClasses(service.color);
                                return (
                                    <div
                                        key={service.slug}
                                        onClick={() => navigate(`/services/${service.slug}`)}
                                        className="group relative bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                                        onMouseEnter={() => setMobileHoveredIndex(index)}
                                        onMouseLeave={() => setMobileHoveredIndex(null)}
                                    >
                                        <div className={`absolute inset-0 bg-linear-to-br ${colors.hover} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                                        <div className="relative p-4">
                                            <div className={`w-20 h-20 mx-auto mb-3 rounded-xl ${colors.bg} flex items-center justify-center transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                                                <img
                                                    src={service.icon}
                                                    alt={service.name}
                                                    className={`w-16 h-16 object-contain transition-all duration-300 ${colors.icon}`}
                                                />
                                            </div>
                                            <p className="font-bold text-gray-900 text-center group-hover:text-white transition-colors duration-300">
                                                {service.name}
                                            </p>
                                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-red-500 to-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* All Services */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                            <span className="w-1 h-6 bg-red-600 rounded-full mr-2"></span>
                            All Services
                        </h3>
                        <div className="grid grid-cols-3 gap-3">
                            {mobileservices.slice(4).map((service, index) => {
                                const colors = getColorClasses(service.color);
                                return (
                                    <div
                                        key={service.slug}
                                        onClick={() => navigate(`/services/${service.slug}`)}
                                        className="group relative bg-white rounded-xl shadow-md overflow-hidden transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                                        onMouseEnter={() => setMobileHoveredIndex(index + 4)}
                                        onMouseLeave={() => setMobileHoveredIndex(null)}
                                    >
                                        <div className={`absolute inset-0 bg-linear-to-br ${colors.hover} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                                        <div className="relative p-3">
                                            <div className={`w-12 h-12 mx-auto mb-2 rounded-lg ${colors.bg} flex items-center justify-center transform transition-all duration-300 group-hover:scale-110`}>
                                                <img
                                                    src={service.icon}
                                                    alt={service.name}
                                                    className={`w-10 h-10 object-contain transition-all duration-300 ${colors.icon}`}
                                                />
                                            </div>
                                            <p className="text-xs font-medium text-gray-800 text-center line-clamp-2 group-hover:text-white transition-colors duration-300">
                                                {service.name}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Special Offers Banner */}
                    <div className="mt-8 grid grid-cols-2 gap-4">
                        <div className="bg-linear-to-br from-amber-500 to-amber-600 rounded-xl p-4 text-white shadow-lg transform hover:scale-105 transition-all">
                            <p className="text-sm font-medium">Heavy Discount</p>
                            <p className="text-lg font-bold">2 Years Warranty</p>
                            <button className="mt-2 text-xs bg-white/20 px-3 py-1 rounded-full">Learn More →</button>
                        </div>
                        <div className="bg-linear-to-br from-blue-900 to-blue-800 rounded-xl p-4 text-white shadow-lg transform hover:scale-105 transition-all">
                            <p className="text-sm font-medium">Miles</p>
                            <p className="text-lg font-bold">Free RSA</p>
                            <button className="mt-2 text-xs bg-white/20 px-3 py-1 rounded-full">Learn More →</button>
                        </div>
                    </div>
                </div>

                {/* Desktop View - Enhanced Grid */}
                <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <div
                            key={service.slug}
                            onClick={() => navigate(`/services/${service.slug}`)}
                            className="group relative cursor-pointer"
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            {/* Card Container */}
                            <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-500 group-hover:-translate-y-4 group-hover:shadow-2xl">

                                {/* Animated Background Gradient */}
                                <div className={`absolute inset-0 bg-linear-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                                {/* Image Container */}
                                <div className="relative h-48 overflow-hidden">
                                    <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                                    <img
                                        src={service.icon}
                                        alt={service.name}
                                        className="w-full h-full object-cover transform transition-all duration-700 group-hover:scale-110"
                                    />

                                    {/* Floating Badge */}
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-red-600 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300 z-20">
                                        Premium
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="relative p-6">
                                    {/* Service Name */}
                                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-white transition-colors duration-300">
                                        {service.name}
                                    </h3>

                                    {/* Description (you can add actual descriptions) */}
                                    <p className="text-sm text-gray-600 mb-4 group-hover:text-white/90 transition-colors duration-300">
                                        Professional service with warranty
                                    </p>

                                    {/* Action Button */}
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-semibold text-red-600 group-hover:text-white transition-colors duration-300">
                                            Starting ₹999
                                        </span>
                                        <button className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold transform transition-all duration-300 hover:scale-105 hover:bg-red-700 hover:text-white group-hover:bg-white group-hover:text-red-600">
                                            Book Now →
                                        </button>
                                    </div>

                                    {/* Animated Border */}
                                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-red-500 to-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                                </div>

                                {/* Decorative Elements */}
                                <div className="absolute -top-20 -right-20 w-40 h-40 bg-linear-to-br from-red-500/20 to-red-600/20 rounded-full filter blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-linear-to-br from-blue-500/20 to-blue-600/20 rounded-full filter blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Decorative Bottom Border */}
                <div className="relative mt-16">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300"></div>
                    </div>
                    <div className="relative flex justify-center">
                        <span className="px-4 bg-linear-to-br from-gray-50 to-gray-100 text-sm text-gray-500">
                            🚗 Trusted by 10,000+ customers
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}