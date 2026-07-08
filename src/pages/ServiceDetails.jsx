import { useParams, useNavigate } from "react-router-dom";
import { carModels } from "../data/carModels";


import Footer from "../component/Footer";
import Hero from "../component/Hero";
import { useOutletContext } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import CityModal from "../component/citymodel.jsx";
import ServiceTabs from "../component/ServiceTabs";
import ServiceFeatures from "../component/ServiceFeatures";
import SelectGridModal from "../component/SelectgridModal.jsx";
import { carBrands } from "../data/carBrands";

// import ServiceStickyForm from "../component/ServiceStickyForm";
import { useCart } from '../component/CartProvider';
import {
    serviceDetailsData,
    acServiceData,
    batteryData,
    tyreData,
    carPaintingData,
    detailingData,
    spaData,
    inspectionAndOthersData,
    glassAndLightData,
    SuspensionFitmentData,
    clutchBodyCustomData,
    insuranceAndInspectionData,
    sosserviceData
} from "../data/serviceDetailsData";
import { useAuth } from '../component/AuthProvider';


export default function ServiceDetails() {
    const { slug } = useParams();
    // const activeTab = slug;
    // const { slug } = useParams();
     const context = useOutletContext();
    const navigate = useNavigate();
    const { selectedCity, setSelectedCity } = useOutletContext();
    const [activeTab, setActiveTab] = useState();
    const { addToCart } = useCart();
    const { isAuthenticated, setPendingCart, setShowLogin } = useAuth();
    // const service = serviceDetailsData[slug];

    // if (!service) {
    //     return (
    //         <div className="min-h-screen flex items-center justify-center">
    //             <div className="text-center">
    //                 <h2 className="text-2xl font-bold mb-4">Service Not Found</h2>
    //                 <button
    //                     onClick={() => navigate("/")}
    //                     className="bg-blue-600 text-white px-6 py-2 rounded-lg"
    //                 >
    //                     Go Home
    //                 </button>
    //             </div>
    //         </div>
    //     );
    // }
    const { tabId } = useParams();

    useEffect(() => {
        if (tabId) {
            setActiveTab(tabId);
        }
    }, [tabId]);

    useEffect(() => {
        if (slug) {
            setActiveTab(slug);
        }
    }, [slug]);

    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant" // no animation
        });
    }, [slug]);


    const [isOpen, setIsOpen] = useState(false);
    const [isSticky, setIsSticky] = useState(false);
    const [showBrandModal, setShowBrandModal] = useState(false);
    const [showModelModal, setShowModelModal] = useState(false);
    const [selectedFuel, setSelectedFuel] = useState("");
    const [selectedBrand, setSelectedBrand] = useState("SELECT YOUR CAR");
    const [selectedCar, setSelectedCar] = useState("");
    // const [selectedFuel, setSelectedFuel] = useState("");
    const [showFuelModal, setShowFuelModal] = useState(false);


    useEffect(() => {
        const onScroll = () => setIsSticky(window.scrollY > -10);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    useEffect(() => {
        document.body.classList.add("service-page");
        return () => document.body.classList.remove("service-page");
    }, []);
    const handleAddToCart = (e, pkg) => {
        e.stopPropagation();

        if (!isAuthenticated) {
            // Save pending cart data
            setPendingCart({
                pkg,
                activeTab,
            });

            // Open login modal
            setShowLogin(true);
            return;
        }

        // User already logged in
        addToCart({
            slug: `${activeTab}-${pkg.name}`,
            name: pkg.name,
            price: pkg.price,
            icon: pkg.img,
            quantity: 1,
            estimatedTime: pkg.duration,
            location: "At Your Home",
        });

        navigate("/cart");
    };


    return (

        <div className="px-4 sm:px-6 lg:px-1">
            <div className="pt-24">
                {/* <div className="w-screen mx-auto"> */}
                {/* <div className="flex justify-center"> */}
                <div className="w-full max-w-7xl items-center">
                    {/* BACK */}

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-6">
                        {/* ================= LEFT SIDEBAR ================= */}
                        <div className="hidden sm:block md:col-span-3 lg:col-span-2">
                            <ServiceTabs
                                activeTab={activeTab}
                                setActiveTab={setActiveTab}
                            />
                        </div>

                        {/* ================= LEFT ================= */}
                        <div className="md:col-span-9 lg:col-span-8 space-y-6">

                            {/* <div className="max-w-8xl mx-auto space-y-6"> */}
                            {/* CAR SERVICES TAB */}
                            {activeTab === "car-services" && (
                                <div className="space-y-6 mt-5">
                                    <h2 className="text-2xl font-semibold">Scheduled Packages</h2>

                                    {serviceDetailsData["periodic-service"].packages.map((pkg) => (
                                        <div
                                            key={pkg.id}
                                            className="bg-white rounded-xl shadow border p-4 md:p-6"
                                        >
                                            <div className="flex flex-col md:flex-row gap-4">

                                                {/* LEFT IMAGE */}
                                                {pkg.img && (
                                                    <img
                                                        src={pkg.img}
                                                        alt={pkg.name}
                                                        className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-lg border"
                                                    />
                                                )}

                                                {/* CENTER CONTENT */}
                                                <div className="flex-1 flex flex-col">
                                                    <h3 className="text-lg md:text-xl font-semibold">
                                                        {pkg.name}
                                                    </h3>

                                                    <p className="text-sm text-gray-500 mt-1">
                                                        ⏱ {pkg.duration} • {pkg.warranty} • {pkg.recommended} • {pkg.delivery}
                                                    </p>

                                                    {/* Features */}
                                                    <div className="mt-3">
                                                        <ServiceFeatures items={pkg.includes} limit={4} />
                                                    </div>

                                                    {/* PRICE & CTA — bottom of content */}
                                                    <div className="mt-auto pt-4">
                                                        <div className="flex justify-between items-end">
                                                            <div>
                                                                <p className="text-gray-400 line-through text-sm">
                                                                    ₹{pkg.oldPrice}
                                                                </p>
                                                                <p className="text-2xl font-bold">
                                                                    ₹{pkg.price}
                                                                </p>
                                                            </div>

                                                            <button
                                                                onClick={(e) => handleAddToCart(e, pkg)}
                                                                className="bg-linear-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg font-semibold shadow-md text-sm hover:from-red-600 hover:to-red-700 active:scale-95 transition"
                                                            >
                                                                + ADD TO CART
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>

                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}


                            {/* AC SERVICE TAB */}
                            {activeTab === "ac-service" && (
                                <div className="space-y-6 mt-5">
                                    <h2 className="text-2xl font-semibold">
                                        {acServiceData.title}
                                    </h2>

                                    {acServiceData.packages.map((pkg, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-xl shadow border p-4 md:p-6"
                                        >
                                            {pkg.badge && (
                                                <div className="mb-4">
                                                    <span className="inline-block bg-green-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                                                        {pkg.badge}
                                                    </span>
                                                </div>
                                            )}
                                            <div className="flex flex-col lg:flex-row gap-6">
                                                {pkg.img && (
                                                    <img
                                                        src={pkg.img}
                                                        alt={pkg.name}
                                                        className="w-32 h-32 rounded-lg object-cover border"
                                                    />
                                                )}
                                                <div className="flex-1 flex flex-col">
                                                    <h3 className="text-xl font-semibold">{pkg.name}</h3>
                                                    <p className="text-sm text-gray-500 mt-1">
                                                        ⏱ {pkg.duration} • {pkg.warranty}  • {pkg.recommended}   • {pkg.delivery}   {pkg.note}
                                                    </p>
                                                    <div className="mt-3">
                                                        <ServiceFeatures items={pkg.includes} limit={4} />
                                                    </div>


                                                    {/* PRICE & CTA - Responsive layout */}
                                                    <div className="mt-auto pt-4">
                                                        <div className="flex justify-between items-end">
                                                            <div>
                                                                <p className="text-gray-400 line-through text-sm">
                                                                    ₹{pkg.oldPrice}
                                                                </p>
                                                                <p className="text-2xl font-bold">
                                                                    ₹{pkg.price}
                                                                </p>
                                                            </div>

                                                            <button
                                                                onClick={(e) => handleAddToCart(e, pkg)}
                                                                className="bg-linear-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg font-semibold shadow-md text-sm hover:from-red-600 hover:to-red-700 active:scale-95 transition"
                                                            >
                                                                + ADD TO CART
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>

                                            </div>
                                        </div>

                                    ))}
                                </div>
                            )}
                            {activeTab === "batteries" && (
                                <div className="space-y-10 mt-5">
                                    {batteryData.sections.map((section, sectionIndex) => (
                                        <div key={sectionIndex} className="space-y-6">
                                            {/* SECTION TITLE (Amaron / Exide) */}
                                            <h2 className="text-2xl font-semibold px-4 md:px-0">
                                                {section.title}
                                            </h2>

                                            {section.packages.map((pkg, pkgIndex) => (
                                                <div
                                                    key={pkgIndex}
                                                    className="bg-white rounded-xl shadow border p-4 md:p-6 mx-4 md:mx-0"
                                                >
                                                    <div className="flex flex-col lg:flex-row gap-6">

                                                        {/* IMAGE - Hide on mobile, show on tablet and up */}
                                                        {pkg.img && (
                                                            <div className=" lg:w-auto">
                                                                <img
                                                                    src={pkg.img}
                                                                    alt={pkg.name}
                                                                    className="w-28 h-28 md:w-32 md:h-32 rounded-lg object-cover border"
                                                                />
                                                            </div>
                                                        )}

                                                        {/* DETAILS - Main content area */}
                                                        <div className="flex-1 flex flex-col">
                                                            <h3 className="text-xl font-semibold">
                                                                {pkg.name}
                                                            </h3>

                                                            <p className="text-sm text-gray-500 mt-1 mb-3">
                                                                {pkg.layout} • {pkg.warranty} • {pkg.installation}
                                                            </p>

                                                            {/* RATING */}
                                                            {pkg.rating && (
                                                                <p className="text-sm mt-1 mb-2 text-green-600 font-medium">
                                                                    ⭐ {pkg.rating.value} {pkg.rating.label}
                                                                </p>
                                                            )}
                                                            <div className="mt-2">
                                                                <ServiceFeatures items={pkg.includes} limit={4} />
                                                            </div>


                                                            {/* PRICE & CTA - Responsive layout */}
                                                            <div className="mt-auto pt-4">
                                                                <div className="flex justify-between items-end">
                                                                    <div>
                                                                        <p className="text-gray-400 line-through text-sm">
                                                                            ₹{pkg.oldPrice}
                                                                        </p>
                                                                        <p className="text-2xl font-bold">
                                                                            ₹{pkg.price}
                                                                        </p>
                                                                    </div>

                                                                    <button
                                                                        onClick={(e) => handleAddToCart(e, pkg)}
                                                                        className="bg-linear-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg font-semibold shadow-md text-sm hover:from-red-600 hover:to-red-700 active:scale-95 transition"
                                                                    >
                                                                        + ADD TO CART
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>

                                                    </div>
                                                </div>
                                            ))}

                                        </div>
                                    ))}
                                </div>
                            )}
                            {activeTab === "tyres" && (
                                <div className="space-y-10 mt-5">
                                    {tyreData.sections.map((section, sectionIndex) => (
                                        <div key={sectionIndex} className="space-y-6 px-4 md:px-0">
                                            <h2 className="text-2xl font-semibold">{section.title}</h2>

                                            <div className="space-y-4 md:space-y-6">
                                                {section.packages.map((pkg, pkgIndex) => (
                                                    <div
                                                        key={pkgIndex}
                                                        className="bg-white rounded-xl shadow border p-4 md:p-6"
                                                    >


                                                        {/* Tablet & Desktop layout */}
                                                        <div className=" md:flex flex-col lg:flex-row gap-6">
                                                            {pkg.img && (
                                                                <img
                                                                    src={pkg.img}
                                                                    alt={pkg.name}
                                                                    className="w-28 h-28 lg:w-32 lg:h-32 rounded-lg object-cover border"
                                                                />
                                                            )}

                                                            <div className="flex-1 flex flex-col">
                                                                <h3 className="text-xl font-semibold">{pkg.name}</h3>
                                                                <p className="text-sm text-gray-500 mt-1 mb-3">
                                                                    {pkg.size && `Size: ${pkg.size}`}
                                                                    {pkg.warranty && ` • ${pkg.warranty}`}
                                                                    {pkg.type && ` • ${pkg.type}`}
                                                                    {pkg.fitting && ` • ${pkg.fitting}`}
                                                                </p>

                                                                {pkg.rating && (
                                                                    <p className="text-sm mb-2 text-green-600 font-medium">
                                                                        ⭐ {pkg.rating.value} {pkg.rating.label}
                                                                    </p>
                                                                )}
                                                                <div className="mt-2">
                                                                    <ServiceFeatures items={pkg.includes} limit={4} />
                                                                </div>

                                                                <div className="mt-auto pt-4">
                                                                    <div className="flex justify-between items-end">
                                                                        <div>
                                                                            <p className="text-gray-400 line-through text-sm">
                                                                                ₹{pkg.oldPrice}
                                                                            </p>
                                                                            <p className="text-2xl font-bold">
                                                                                ₹{pkg.price}
                                                                            </p>
                                                                        </div>

                                                                        <button
                                                                            onClick={(e) => handleAddToCart(e, pkg)}
                                                                            className="bg-linear-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg font-semibold shadow-md text-sm hover:from-red-600 hover:to-red-700 active:scale-95 transition"
                                                                        >
                                                                            + ADD TO CART
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                            {activeTab === "denting" && (
                                <div className="space-y-10 mt-5">
                                    {carPaintingData.sections.map((section, sectionIndex) => (
                                        <div key={sectionIndex} className="space-y-6 px-4 md:px-0">
                                            {/* SECTION TITLE */}
                                            <h2 className="text-2xl font-semibold">
                                                {section.title}
                                            </h2>

                                            {section.packages.map((pkg, pkgIndex) => (
                                                <div
                                                    key={pkgIndex}
                                                    className="bg-white rounded-xl shadow border p-4 md:p-6"
                                                >
                                                    <div className="flex flex-col lg:flex-row gap-6">

                                                        {/* IMAGE - Optional, show on tablet and desktop only */}
                                                        {pkg.img && (
                                                            <div className="">
                                                                <img
                                                                    src={pkg.img}
                                                                    alt={pkg.name}
                                                                    className="w-28 h-28 lg:w-32 lg:h-32 rounded-lg object-cover border"
                                                                />
                                                            </div>
                                                        )}

                                                        {/* DETAILS - Main content */}
                                                        <div className="flex-1 flex flex-col">
                                                            <h3 className="text-xl font-semibold">
                                                                {pkg.name}
                                                            </h3>

                                                            <p className="text-sm text-gray-500 mt-1 mb-1">
                                                                {pkg.duration && `⏱ ${pkg.duration}`}
                                                                {pkg.warranty && ` • ${pkg.warranty}`}
                                                                {pkg.colorMatch && ` • ${pkg.colorMatch}`}
                                                            </p>

                                                            {/* Additional note */}
                                                            {pkg.note && (
                                                                <p className="text-xs text-gray-500 bg-gray-50 p-2 rounded-md mb-0">
                                                                    {pkg.note}
                                                                </p>
                                                            )}

                                                            <ServiceFeatures items={pkg.includes} limit={4} />



                                                            {/* PRICE & CTA - Responsive layout */}
                                                            <div className="mt-auto pt-2">
                                                                <div className="flex justify-between items-end">
                                                                    <div>
                                                                        <p className="text-gray-400 line-through text-sm">
                                                                            ₹{pkg.oldPrice}
                                                                        </p>
                                                                        <p className="text-2xl font-bold">
                                                                            ₹{pkg.price}
                                                                        </p>
                                                                    </div>

                                                                    <button
                                                                        onClick={(e) => handleAddToCart(e, pkg)}
                                                                        className="bg-linear-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg font-semibold shadow-md text-sm hover:from-red-600 hover:to-red-700 active:scale-95 transition"
                                                                    >
                                                                        + ADD TO CART
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                </div>

                                            ))}

                                        </div>
                                    ))}
                                </div>
                            )}
                            {activeTab === "detailing" && (
                                <div className="space-y-10 mt-5">
                                    {detailingData.sections.map((section, sectionIndex) => (
                                        <div key={sectionIndex} className="space-y-6 px-4 md:px-0">
                                            {/* SECTION TITLE */}
                                            <h2 className="text-2xl font-semibold">
                                                {section.title}
                                            </h2>

                                            {section.packages.map((pkg, pkgIndex) => (
                                                <div
                                                    key={pkgIndex}
                                                    className="bg-white rounded-xl shadow border p-4 md:p-6"
                                                >
                                                    <div className="flex flex-col lg:flex-row gap-6">

                                                        {/* IMAGE - Optional, show on tablet and desktop */}
                                                        {pkg.img && (
                                                            <div className="">
                                                                <img
                                                                    src={pkg.img}
                                                                    alt={pkg.name}
                                                                    className="w-28 h-28 lg:w-32 lg:h-32 rounded-lg object-cover border"
                                                                />
                                                            </div>
                                                        )}

                                                        {/* DETAILS */}
                                                        <div className="flex-1 flex flex-col">
                                                            <h3 className="text-xl font-semibold">
                                                                {pkg.name}
                                                            </h3>

                                                            {/* Details with icons for better visual hierarchy */}
                                                            <div className="flex flex-wrap gap-2 md:gap-3 mt-2 mb-4">
                                                                {pkg.duration && (
                                                                    <span className="inline-flex items-center gap-1 text-sm text-gray-600 bg-gray-50 px-2 py-1 rounded">
                                                                        <i className="fas fa-clock text-xs"></i> {pkg.duration}
                                                                    </span>
                                                                )}
                                                                {pkg.warranty && (
                                                                    <span className="inline-flex items-center gap-1 text-sm text-green-600 bg-green-50 px-2 py-1 rounded">
                                                                        <i className="fas fa-shield-alt text-xs"></i> {pkg.warranty}
                                                                    </span>
                                                                )}
                                                                {pkg.recommended && (
                                                                    <span className="inline-flex items-center gap-1 text-sm text-blue-600 bg-blue-50 px-2 py-1 rounded">
                                                                        <i className="fas fa-star text-xs"></i> {pkg.recommended}
                                                                    </span>
                                                                )}
                                                                {pkg.hardness && (
                                                                    <span className="inline-flex items-center gap-1 text-sm text-purple-600 bg-purple-50 px-2 py-1 rounded">
                                                                        <i className="fas fa-gem text-xs"></i> {pkg.hardness}
                                                                    </span>
                                                                )}
                                                                {pkg.delivery && (
                                                                    <span className="inline-flex items-center gap-1 text-sm text-amber-600 bg-amber-50 px-2 py-1 rounded">
                                                                        <i className="fas fa-car text-xs"></i> {pkg.delivery}
                                                                    </span>
                                                                )}
                                                            </div>

                                                            <ServiceFeatures items={pkg.includes} limit={4} />


                                                            {/* PRICE & CTA - Responsive layout */}

                                                            {/* PRICE & CTA - Responsive layout */}
                                                            <div className="mt-auto pt-4">
                                                                <div className="flex justify-between items-end">
                                                                    <div>
                                                                        <p className="text-gray-400 line-through text-sm">
                                                                            ₹{pkg.oldPrice}
                                                                        </p>
                                                                        <p className="text-2xl font-bold">
                                                                            ₹{pkg.price}
                                                                        </p>
                                                                    </div>

                                                                    <button
                                                                        onClick={(e) => handleAddToCart(e, pkg)}
                                                                        className="bg-linear-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg font-semibold shadow-md text-sm hover:from-red-600 hover:to-red-700 active:scale-95 transition"
                                                                    >
                                                                        + ADD TO CART
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                </div>

                                            ))}

                                        </div>
                                    ))}
                                </div>
                            )}
                            {activeTab === "car-spa-cleaning" && (
                                <div className="space-y-10 mt-5">
                                    {spaData.sections.map((section, sectionIndex) => (
                                        <div key={sectionIndex} className="space-y-6 px-4 md:px-0">
                                            {/* SECTION TITLE */}
                                            <h2 className="text-2xl font-semibold">
                                                {section.title}
                                            </h2>

                                            {section.packages.map((pkg, pkgIndex) => (
                                                <div
                                                    key={pkgIndex}
                                                    className="bg-white rounded-xl shadow border p-4 md:p-6"
                                                >
                                                    {/* BADGE - Top positioned */}
                                                    {pkg.badge && (
                                                        <div className="mb-4 md:mb-6">
                                                            <span className="inline-block bg-linear-to-r from-green-500 to-green-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow">
                                                                ✨ {pkg.badge}
                                                            </span>
                                                        </div>
                                                    )}

                                                    <div className="flex flex-col lg:flex-row gap-6">

                                                        {/* IMAGE - Show on tablet and desktop only */}
                                                        {pkg.img && (
                                                            <div className="">
                                                                <img
                                                                    src={pkg.img}
                                                                    alt={pkg.name}
                                                                    className="w-28 h-28 lg:w-32 lg:h-32 rounded-lg object-cover border shadow-sm"
                                                                />
                                                            </div>
                                                        )}

                                                        {/* DETAILS */}
                                                        <div className="flex-1 flex flex-col">
                                                            <h3 className="text-xl font-semibold">
                                                                {pkg.name}
                                                            </h3>

                                                            {/* Details with spa-themed icons */}
                                                            <div className="flex flex-wrap gap-2 md:gap-3 mt-2 mb-4">
                                                                {pkg.duration && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-clock text-xs"></i>
                                                                        {pkg.duration}
                                                                    </span>
                                                                )}
                                                                {pkg.warranty && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-shield-alt text-xs"></i>
                                                                        {pkg.warranty}
                                                                    </span>
                                                                )}
                                                                {pkg.recommended && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-purple-600 bg-purple-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-star text-xs"></i>
                                                                        {pkg.recommended}
                                                                    </span>
                                                                )}
                                                            </div>

                                                            <ServiceFeatures items={pkg.includes} limit={5} />



                                                            {/* PRICE & CTA - Responsive layout */}
                                                            <div className="mt-auto pt-4">
                                                                <div className="flex justify-between items-end">
                                                                    <div>
                                                                        <p className="text-gray-400 line-through text-sm">
                                                                            ₹{pkg.oldPrice}
                                                                        </p>
                                                                        <p className="text-2xl font-bold">
                                                                            ₹{pkg.price}
                                                                        </p>
                                                                    </div>

                                                                    <button
                                                                        onClick={(e) => handleAddToCart(e, pkg)}
                                                                        className="bg-linear-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg font-semibold shadow-md text-sm hover:from-red-600 hover:to-red-700 active:scale-95 transition"
                                                                    >
                                                                        + ADD TO CART
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}

                                        </div>
                                    ))}
                                </div>
                            )}
                            {activeTab === "car-inspections" && (
                                <div className="space-y-10 mt-5">
                                    {inspectionAndOthersData.sections.map((section, sectionIndex) => (
                                        <div key={sectionIndex} className="space-y-6 px-4 md:px-0">
                                            {/* SECTION TITLE */}
                                            <h2 className="text-2xl font-semibold">
                                                {section.title}
                                            </h2>

                                            {section.packages.map((pkg, pkgIndex) => (
                                                <div
                                                    key={pkgIndex}
                                                    className="bg-white rounded-xl shadow border p-4 md:p-6"
                                                >
                                                    {/* BADGE */}
                                                    {pkg.badge && (
                                                        <div className="mb-4 md:mb-6">
                                                            <span className="inline-flex items-center gap-2 bg-linear-to-r from-blue-500 to-blue-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow">
                                                                <i className="fas fa-search"></i>
                                                                {pkg.badge}
                                                            </span>
                                                        </div>
                                                    )}

                                                    <div className="flex flex-col lg:flex-row gap-6">

                                                        {/* IMAGE - Show on tablet and desktop only */}
                                                        {pkg.img && (
                                                            <div className="">
                                                                <img
                                                                    src={pkg.img}
                                                                    alt={pkg.name}
                                                                    className="w-28 h-28 lg:w-32 lg:h-32 rounded-lg object-cover border"
                                                                />
                                                            </div>
                                                        )}

                                                        {/* DETAILS */}
                                                        <div className="flex-1 flex flex-col">
                                                            <h3 className="text-xl font-semibold">
                                                                {pkg.name}
                                                            </h3>

                                                            {/* Inspection details with icons */}
                                                            <div className="flex flex-wrap gap-2 md:gap-3 mt-2 mb-4">
                                                                {pkg.duration && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-clock text-xs"></i>
                                                                        {pkg.duration}
                                                                    </span>
                                                                )}
                                                                {pkg.warranty && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-shield-alt text-xs"></i>
                                                                        {pkg.warranty}
                                                                    </span>
                                                                )}
                                                                {pkg.recommended && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-star text-xs"></i>
                                                                        {pkg.recommended}
                                                                    </span>
                                                                )}
                                                            </div>

                                                            <ServiceFeatures items={pkg.includes} limit={5} />



                                                            {/* PRICE & CTA - Responsive layout */}
                                                            <div className="mt-auto pt-4">
                                                                <div className="flex justify-between items-end">
                                                                    <div>
                                                                        <p className="text-gray-400 line-through text-sm">
                                                                            ₹{pkg.oldPrice}
                                                                        </p>
                                                                        <p className="text-2xl font-bold">
                                                                            ₹{pkg.price}
                                                                        </p>
                                                                    </div>

                                                                    <button
                                                                        onClick={(e) => handleAddToCart(e, pkg)}
                                                                        className="bg-linear-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg font-semibold shadow-md text-sm hover:from-red-600 hover:to-red-700 active:scale-95 transition"
                                                                    >
                                                                        + ADD TO CART
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>


                                            ))}

                                        </div>
                                    ))}
                                </div>
                            )}
                            {activeTab === "windshields-lights" && (
                                <div className="space-y-10 mt-5">
                                    {glassAndLightData.sections.map((section, sectionIndex) => (
                                        <div key={sectionIndex} className="space-y-6 px-4 md:px-0">
                                            {/* SECTION TITLE */}
                                            <h2 className="text-2xl font-semibold">
                                                {section.title}
                                            </h2>

                                            {section.packages.map((pkg, pkgIndex) => (
                                                <div
                                                    key={pkgIndex}
                                                    className="bg-white rounded-xl shadow border p-4 md:p-6"
                                                >
                                                    {/* BADGE */}
                                                    {pkg.badge && (
                                                        <div className="mb-4 md:mb-6">
                                                            <span className="inline-flex items-center gap-2 bg-linear-to-r from-blue-500 to-blue-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow">
                                                                {sectionIndex === 0 ? '🔍' : '💡'}
                                                                {pkg.badge}
                                                            </span>
                                                        </div>
                                                    )}

                                                    <div className="flex flex-col lg:flex-row gap-6">

                                                        {/* IMAGE - Show on tablet and desktop only */}
                                                        {pkg.img && (
                                                            <div className="">
                                                                <img
                                                                    src={pkg.img}
                                                                    alt={pkg.name}
                                                                    className="w-28 h-28 lg:w-32 lg:h-32 rounded-lg object-cover border"
                                                                />
                                                            </div>
                                                        )}

                                                        {/* DETAILS */}
                                                        <div className="flex-1 flex flex-col">
                                                            <h3 className="text-xl font-semibold">
                                                                {pkg.name}
                                                            </h3>

                                                            {/* Glass & Light details with icons */}
                                                            <div className="flex flex-wrap gap-2 md:gap-3 mt-2 mb-4">
                                                                {pkg.duration && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-clock text-xs"></i>
                                                                        {pkg.duration}
                                                                    </span>
                                                                )}
                                                                {pkg.warranty && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-shield-alt text-xs"></i>
                                                                        {pkg.warranty}
                                                                    </span>
                                                                )}
                                                                {pkg.recommended && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-star text-xs"></i>
                                                                        {pkg.recommended}
                                                                    </span>
                                                                )}
                                                            </div>

                                                            <ServiceFeatures items={pkg.includes} limit={5} />

                                                            {/* PRICE & CTA - Responsive layout */}
                                                            <div className="mt-auto pt-4">
                                                                <div className="flex justify-between items-end">
                                                                    <div>
                                                                        <p className="text-gray-400 line-through text-sm">
                                                                            ₹{pkg.oldPrice}
                                                                        </p>
                                                                        <p className="text-2xl font-bold">
                                                                            ₹{pkg.price}
                                                                        </p>
                                                                    </div>

                                                                    <button
                                                                        onClick={(e) => handleAddToCart(e, pkg)}
                                                                        className="bg-linear-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg font-semibold shadow-md text-sm hover:from-red-600 hover:to-red-700 active:scale-95 transition"
                                                                    >
                                                                        + ADD TO CART
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                </div>

                                            ))}

                                        </div>
                                    ))}
                                </div>
                            )}
                            {activeTab === "suspension-fitments" && (
                                <div className="space-y-10 mt-5">
                                    {SuspensionFitmentData.sections.map((section, sectionIndex) => (
                                        <div key={sectionIndex} className="space-y-6 px-4 md:px-0">
                                            {/* SECTION TITLE */}
                                            <h2 className="text-2xl font-semibold">
                                                {section.title}
                                            </h2>

                                            {section.packages.map((pkg, pkgIndex) => (
                                                <div
                                                    key={pkgIndex}
                                                    className="bg-white rounded-xl shadow border p-4 md:p-6"
                                                >
                                                    {/* BADGE */}
                                                    {pkg.badge && (
                                                        <div className="mb-4 md:mb-6">
                                                            <span className="inline-flex items-center gap-2 bg-linear-to-r from-green-500 to-green-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow">
                                                                <i className="fas fa-cogs"></i>
                                                                {pkg.badge}
                                                            </span>
                                                        </div>
                                                    )}

                                                    <div className="flex flex-col lg:flex-row gap-6">

                                                        {/* IMAGE - Show on tablet and desktop only */}
                                                        {pkg.img && (
                                                            <div className="">
                                                                <img
                                                                    src={pkg.img}
                                                                    alt={pkg.name}
                                                                    className="w-28 h-28 lg:w-32 lg:h-32 rounded-lg object-cover border"
                                                                />
                                                            </div>
                                                        )}

                                                        {/* DETAILS */}
                                                        <div className="flex-1 flex flex-col">
                                                            <h3 className="text-xl font-semibold">
                                                                {pkg.name}
                                                            </h3>

                                                            {/* Suspension details with icons */}
                                                            <div className="flex flex-wrap gap-2 md:gap-3 mt-2 mb-4">
                                                                {pkg.duration && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-clock text-xs"></i>
                                                                        {pkg.duration}
                                                                    </span>
                                                                )}
                                                                {pkg.warranty && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-shield-alt text-xs"></i>
                                                                        {pkg.warranty}
                                                                    </span>
                                                                )}
                                                                {pkg.recommended && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-tools text-xs"></i>
                                                                        {pkg.recommended}
                                                                    </span>
                                                                )}
                                                            </div>

                                                            <ServiceFeatures items={pkg.includes} limit={5} />

                                                            {/* PRICE & CTA - Responsive layout */}
                                                            <div className="mt-auto pt-4">
                                                                <div className="flex justify-between items-end">
                                                                    <div>
                                                                        <p className="text-gray-400 line-through text-sm">
                                                                            ₹{pkg.oldPrice}
                                                                        </p>
                                                                        <p className="text-2xl font-bold">
                                                                            ₹{pkg.price}
                                                                        </p>
                                                                    </div>

                                                                    <button
                                                                        onClick={(e) => handleAddToCart(e, pkg)}
                                                                        className="bg-linear-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg font-semibold shadow-md text-sm hover:from-red-600 hover:to-red-700 active:scale-95 transition"
                                                                    >
                                                                        + ADD TO CART
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                </div>

                                            ))}

                                        </div>
                                    ))}
                                </div>
                            )}
                            {activeTab === "clutch-body-parts" && (
                                <div className="space-y-10 mt-5">
                                    {clutchBodyCustomData.sections.map((section, sectionIndex) => (
                                        <div key={sectionIndex} className="space-y-6 px-4 md:px-0">
                                            {/* SECTION TITLE */}
                                            <h2 className="text-2xl font-semibold">
                                                {section.title}
                                            </h2>

                                            {section.packages.map((pkg, pkgIndex) => (
                                                <div
                                                    key={pkgIndex}
                                                    className="bg-white rounded-xl shadow border p-4 md:p-6"
                                                >
                                                    {/* BADGE */}
                                                    {pkg.badge && (
                                                        <div className="mb-4 md:mb-6">
                                                            <span className="inline-flex items-center gap-2 bg-linear-to-r from-gray-700 to-gray-800 text-white text-xs font-bold px-4 py-2 rounded-full shadow">
                                                                {sectionIndex === 0 ? '⚙️' : '🚗'}
                                                                {pkg.badge}
                                                            </span>
                                                        </div>
                                                    )}

                                                    <div className="flex flex-col lg:flex-row gap-6">

                                                        {/* IMAGE - Show on tablet and desktop only */}
                                                        {pkg.img && (
                                                            <div className="">
                                                                <img
                                                                    src={pkg.img}
                                                                    alt={pkg.name}
                                                                    className="w-28 h-28 lg:w-32 lg:h-32 rounded-lg object-cover border"
                                                                />
                                                            </div>
                                                        )}

                                                        {/* DETAILS */}
                                                        <div className="flex-1 flex flex-col">
                                                            <h3 className="text-xl font-semibold">
                                                                {pkg.name}
                                                            </h3>

                                                            {/* Mechanical details with icons */}
                                                            <div className="flex flex-wrap gap-2 md:gap-3 mt-2 mb-4">
                                                                {pkg.duration && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-clock text-xs"></i>
                                                                        {pkg.duration}
                                                                    </span>
                                                                )}
                                                                {pkg.warranty && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-shield-alt text-xs"></i>
                                                                        {pkg.warranty}
                                                                    </span>
                                                                )}
                                                                {pkg.recommended && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-tools text-xs"></i>
                                                                        {pkg.recommended}
                                                                    </span>
                                                                )}
                                                            </div>

                                                            <ServiceFeatures items={pkg.includes} limit={5} />

                                                            <div className="mt-auto pt-4">
                                                                <div className="flex justify-between items-end">
                                                                    <div>
                                                                        <p className="text-gray-400 line-through text-sm">
                                                                            ₹{pkg.oldPrice}
                                                                        </p>
                                                                        <p className="text-2xl font-bold">
                                                                            ₹{pkg.price}
                                                                        </p>
                                                                    </div>

                                                                    <button
                                                                        onClick={(e) => handleAddToCart(e, pkg)}
                                                                        className="bg-linear-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg font-semibold shadow-md text-sm hover:from-red-600 hover:to-red-700 active:scale-95 transition"
                                                                    >
                                                                        + ADD TO CART
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                </div>

                                            ))}

                                        </div>
                                    ))}
                                </div>
                            )}
                            {activeTab === "insurance-claims" && (
                                <div className="space-y-10 mt-5">
                                    {insuranceAndInspectionData.sections.map((section, sectionIndex) => (
                                        <div key={sectionIndex} className="space-y-6 px-4 md:px-0">
                                            {/* SECTION TITLE */}
                                            <h2 className="text-2xl font-semibold">
                                                {section.title}
                                            </h2>

                                            {section.packages.map((pkg, pkgIndex) => (
                                                <div
                                                    key={pkgIndex}
                                                    className="bg-white rounded-xl shadow border p-4 md:p-6"
                                                >
                                                    {/* BADGE */}
                                                    {pkg.badge && (
                                                        <div className="mb-4 md:mb-6">
                                                            <span className="inline-flex items-center gap-2 bg-linear-to-r from-blue-500 to-blue-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow">
                                                                <i className="fas fa-shield-alt"></i>
                                                                {pkg.badge}
                                                            </span>
                                                        </div>
                                                    )}

                                                    <div className="flex flex-col lg:flex-row gap-6">

                                                        {/* IMAGE - Show on tablet and desktop only */}
                                                        {pkg.img && (
                                                            <div className="">
                                                                <img
                                                                    src={pkg.img}
                                                                    alt={pkg.name}
                                                                    className="w-28 h-28 lg:w-32 lg:h-32 rounded-lg object-cover border"
                                                                />
                                                            </div>
                                                        )}

                                                        {/* DETAILS */}
                                                        <div className="flex-1 flex flex-col">
                                                            <h3 className="text-xl font-semibold">
                                                                {pkg.name}
                                                            </h3>

                                                            {/* Insurance details with icons */}
                                                            <div className="flex flex-wrap gap-2 md:gap-3 mt-2 mb-4">
                                                                {pkg.duration && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-clock text-xs"></i>
                                                                        {pkg.duration}
                                                                    </span>
                                                                )}
                                                                {pkg.warranty && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-file-contract text-xs"></i>
                                                                        {pkg.warranty}
                                                                    </span>
                                                                )}
                                                                {pkg.recommended && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-handshake text-xs"></i>
                                                                        {pkg.recommended}
                                                                    </span>
                                                                )}
                                                            </div>

                                                            <ServiceFeatures items={pkg.includes} limit={5} />

                                                            {/* PRICE & CTA - Responsive layout */}
                                                            <div className="mt-auto pt-4">
                                                                <div className="flex justify-between items-end">
                                                                    <div>
                                                                        <p className="text-gray-400 line-through text-sm">
                                                                            ₹{pkg.oldPrice}
                                                                        </p>
                                                                        <p className="text-2xl font-bold">
                                                                            ₹{pkg.price}
                                                                        </p>
                                                                    </div>

                                                                    <button
                                                                        onClick={(e) => handleAddToCart(e, pkg)}
                                                                        className="bg-linear-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg font-semibold shadow-md text-sm hover:from-red-600 hover:to-red-700 active:scale-95 transition"
                                                                    >
                                                                        + START CLIAM
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                            ))}

                                        </div>
                                    ))}
                                </div>
                            )}
                            {activeTab === "sos-service" && (
                                <div className="space-y-10 mt-5">
                                    {sosserviceData.sections.map((section, sectionIndex) => (
                                        <div key={sectionIndex} className="space-y-6 px-4 md:px-0">
                                            {/* SECTION TITLE */}
                                            <h2 className="text-2xl font-semibold">
                                                {section.title}
                                            </h2>

                                            {section.packages.map((pkg, pkgIndex) => (
                                                <div
                                                    key={pkgIndex}
                                                    className="bg-white rounded-xl shadow border p-4 md:p-6"
                                                >
                                                    {/* BADGE - Emergency theme */}
                                                    {pkg.badge && (
                                                        <div className="mb-4 md:mb-6">
                                                            <span className="inline-flex items-center gap-2 bg-linear-to-r from-red-500 to-red-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow animate-pulse">
                                                                <i className="fas fa-exclamation-triangle"></i>
                                                                {pkg.badge}
                                                            </span>
                                                        </div>
                                                    )}

                                                    <div className="flex flex-col lg:flex-row gap-6">

                                                        {/* IMAGE - Show on tablet and desktop only */}
                                                        {pkg.img && (
                                                            <div className="">
                                                                <img
                                                                    src={pkg.img}
                                                                    alt={pkg.name}
                                                                    className="w-28 h-28 lg:w-32 lg:h-32 rounded-lg object-cover border"
                                                                />
                                                            </div>
                                                        )}

                                                        {/* DETAILS */}
                                                        <div className="flex-1 flex flex-col">
                                                            <h3 className="text-xl font-semibold">
                                                                {pkg.name}
                                                            </h3>

                                                            {/* Emergency service details with icons */}
                                                            <div className="flex flex-wrap gap-2 md:gap-3 mt-2 mb-4">
                                                                {pkg.duration && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-red-600 bg-red-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-clock text-xs"></i>
                                                                        {pkg.duration}
                                                                    </span>
                                                                )}
                                                                {pkg.warranty && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-shield-alt text-xs"></i>
                                                                        {pkg.warranty}
                                                                    </span>
                                                                )}
                                                                {pkg.recommended && (
                                                                    <span className="inline-flex items-center gap-1.5 text-sm text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full">
                                                                        <i className="fas fa-phone-alt text-xs"></i>
                                                                        {pkg.recommended}
                                                                    </span>
                                                                )}
                                                            </div>

                                                            <ServiceFeatures items={pkg.includes} limit={5} />

                                                            <div className="mt-auto pt-4">
                                                                <div className="flex justify-between items-end">
                                                                    <div>
                                                                        <p className="text-gray-400 line-through text-sm">
                                                                            ₹{pkg.oldPrice}
                                                                        </p>
                                                                        <p className="text-2xl font-bold">
                                                                            ₹{pkg.price}
                                                                        </p>
                                                                    </div>

                                                                    <button
                                                                        onClick={(e) => handleAddToCart(e, pkg)}
                                                                        className="bg-linear-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg font-semibold shadow-md text-sm hover:from-red-600 hover:to-red-700 active:scale-95 transition"
                                                                    >
                                                                        PURCHES NOW
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>


                                                </div>
                                            ))}

                                        </div>
                                    ))}
                                </div>
                            )}

                        </div>
                    </div>
                    
                </div>

                {/* ================= RIGHT ================= */}
                <div className="hidden lg:block ">

                    <Hero mode="fixed" 
                        selectedCity={selectedCity}
                        openCityModal={() => setIsOpen(true)}
                        selectedBrand={selectedBrand}
                        selectedCar={selectedCar}
                        selectedFuel={selectedFuel}
                        setShowBrandModal={setShowBrandModal}
                    />

                </div>

                <div className="mt-5">
                    <Footer />
                </div>
            </div>
        </div>
    );
}
