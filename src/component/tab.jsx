import { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "./Footer";
// import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
// import { Autoplay } from "swiper/modules";
import heroCar from "../assets/images/service.jpg";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
// import { BiArrowUpRight } from "react-icons/bi";
import Glasses from "../assets/images/carglass.jpg";
import CarSpa from "../assets/images/carspa.jpg";
import CarDetailing from "../assets/images/car detteling.jpg";
import SideMirror from "../assets/images/side mirror.jpg";
import Suspension from "../assets/images/suspentions.jpg";
import Steering from "../assets/images/steering.jpg";
import Tyers from "../assets/images/tyers.jpg";
import Brakes from "../assets/images/brakes.jpg";
import bodypart from "../assets/images/bumper.jpg";
import Batteries from "../assets/images/battery.jpg";
// Import images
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
import carwind from "../assets/images/carwind.png"
// session images
import frontbumper from "../assets/images/front-bumper.jpg";
import rubbingpolish from "../assets/images/rubbing-polish.jpg";
import deepspa from "../assets/images/deep-spa.jpg";
import PeriodicSerivce from "../assets/images/PeriodicSerivce.jpg";
import carspaSerivce from "../assets/images/PeriodicSerivce.jpg";
import PaintingSerivce from "../assets/images/PeriodicSerivce.jpg";
import DentingSerivce from "../assets/images/PeriodicSerivce.jpg";

//product slider image
import blacknadd from "../assets/images/blackandd.png";
import gys from "../assets/images/gys.png";
import Hogert from "../assets/images/Hogert.jpg";
import Bosch from "../assets/images/Bosch_logo.png";
import bluepoint from "../assets/images/blue-point.png";
import cromax from "../assets/images/cromax.png";


//add banners
import banner1 from "../assets/images/banner1.png";
import banner2 from "../assets/images/banner2.png";
import banner3 from "../assets/images/banner3.png";
import banner4 from "../assets/images/banner3.png";
import banner5 from "../assets/images/banner3.png";
import banner6 from "../assets/images/banner3.png";
import Hero from "../component/Hero.jsx";
//how it works
import selectService from "../assets/images/select-service.png";
import bookSlot from "../assets/images/book-slot.png";
import carService from "../assets/images/car-service.png";
import payment from "../assets/images/payment.png";

import admin from "../assets/images/Admin1.png"


export default function Tabs() {
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const tabContainerRef = useRef(null);
    const [isSticky, setIsSticky] = useState(false);
    // const [current, setCurrent] = useState(0);
    const swiperRef = useRef(null);

    const CARD_WIDTH = 400; // must match your card width

    // Animation variants
    const fadeUp = {
        hidden: { opacity: 0, y: 60 },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    const fadeIn = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    };

    const fadeLeft = {
        hidden: { opacity: 0, x: -50 },
        show: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    const fadeRight = {
        hidden: { opacity: 0, x: 50 },
        show: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    const scaleUp = {
        hidden: { opacity: 0, scale: 0.8 },
        show: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            }
        }
    };

    const stagger = {
        show: {
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const staggerSlow = {
        show: {
            transition: {
                staggerChildren: 0.25
            }
        }
    };

    const cardHover = {
        rest: { scale: 1, y: 0 },
        hover: {
            scale: 1.05,
            y: -10,
            transition: {
                duration: 0.3,
                ease: "easeOut"
            }
        }
    };

    const imageHover = {
        rest: { scale: 1 },
        hover: {
            scale: 1.1,
            transition: {
                duration: 0.4,
                ease: "easeOut"
            }
        }
    };

    const steps = [
        {
            title: "Select The Perfect Car Service",
            desc: "From  broad portfolio of services",
            icon: selectService, // select-service.png
        },
        {
            title: "Schedule Free Doorstep Pick-up",
            desc: "We offer free pick up and drop for all services booked",
            icon: bookSlot, // book-slot.png
        },
        {
            title: "Track Your Car Service Real-Time",
            desc: "We will take care of everything from here!",
            icon: carService, // car-service.png
        },
        {
            title: "Earn While We Service",
            desc: "Spread the word! You get Rs.750. Your friends get Rs.750!",
            icon: payment, // payment.png
        },
    ];



    const banners = [banner1, banner2, banner3, banner4, banner5, banner6];
    const infiniteBanners = [...banners, ...banners];
    const [current, setCurrent] = useState(0);


    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [mobileHoveredIndex, setMobileHoveredIndex] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const handleScroll = () => {
        const container = document.getElementById("customScroll");
        if (!container) return;

        const index = Math.round(container.scrollLeft / 280);
        setCurrentIndex(index);
    };
    // Auto slide
    useEffect(() => {
        if (!swiperRef.current) return;

        const interval = setInterval(() => {
            setCurrent(prev => {
                const next = prev + 1;

                swiperRef.current.scrollTo({
                    left: next * CARD_WIDTH,
                    behavior: "smooth",
                });

                // silent reset = REAL infinite
                if (next === banners.length) {
                    setTimeout(() => {
                        swiperRef.current.scrollTo({
                            left: 0,
                            behavior: "auto",
                        });
                    }, 400);
                    return 0;
                }

                return next;
            });
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const tabs = [
        { id: "our-services", label: "Our Services" },
        { id: "custom-services", label: "Curated Custom Service" },
        { id: "session-services", label: "Session Services" },
        { id: "how-it-works", label: "How Car Services Works?" },
        { id: "price-list", label: "Price List" },
        { id: "service-guide", label: "Car Service Guide" },

        // { id: "faq", label: "Frequently asked questions" },


        { id: "reviews", label: "Rating & Reviews" },
    ];

    const [activeTab, setActiveTab] = useState(tabs[0].id);
    const navigate = useNavigate();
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
    const services = [
        { name: "Periodic Service", slug: "car-services", icon: s1, color: "from-red-500 to-red-600" },
        { name: "Car Spa & Cleaning", slug: "car-spa-cleaning", icon: s2, color: "from-red-500 to-red-600" },
        { name: "AC Service & Repair", slug: "ac-service", icon: s3, color: "from-red-500 to-red-600" },
        { name: "Detailing Services", slug: "detailing", icon: s4, color: "from-red-500 to-red-600" },
        { name: "Windshields & Lights", slug: "windshields-lights", icon: s5, color: "from-red-500 to-red-600" },
        { name: "Batteries", slug: "batteries", icon: s6, color: "from-red-500 to-red-600" },
        { name: "Car Inspections", slug: "car-inspections", icon: s7, color: "from-red-500 to-red-600" },
        { name: "Clutch & Body Parts", slug: "clutch-body-parts", icon: s8, color: "from-red-500 to-red-600" },
        { name: "Denting & Painting", slug: "denting", icon: s9, color: "from-red-500 to-red-600" },
        { name: "Insurance Claims", slug: "insurance-claims", icon: s9, color: "from-red-500 to-red-600" },
        { name: "Suspension & Fitments", slug: "suspension-fitments", icon: s9, color: "from-red-500 to-red-600" },
        { name: "Tyres & Wheel Care", slug: "tyres", icon: s9, color: "from-red-500 to-red-600" },
    ];

    const mobileservices = [
        { name: "Periodic Service", slug: "car-services", icon: car, color: "red" },
        { name: "Car Spa & Cleaning", slug: "car-spa-cleaning", icon: denting, color: "red" },
        { name: "AC Service & Repair", slug: "ac-service", icon: acservice, color: "red" },
        { name: "Detailing Services", slug: "detailing", icon: detailng, color: "red" },
        { name: "Windshields & Lights", slug: "windshields-lights", icon: carwind, color: "red" },
        { name: "Batteries", slug: "batteries", icon: Batterie, color: "red" },
        { name: "Car Inspections", slug: "car-inspections", icon: carinspection, color: "red" },
        { name: "Clutch & Body Parts", slug: "clutch-body-parts", icon: Clutch, color: "red" },
        { name: "Denting & Painting", slug: "denting", icon: denting, color: "red" },
        { name: "Insurance Claims", slug: "insurance-claims", icon: carinsurance, color: "red" },
        { name: "Suspension & Fitments", slug: "suspension-fitments", icon: suspension, color: "red" },
        { name: "Tyres & Wheel Care", slug: "tyres", icon: cartyers, color: "red" },
    ];


    const curatedServices = [
        { name: "Batteries", img: Batteries },
        { name: "Glasses", img: Glasses },
        { name: "Car Spa", img: CarSpa },
        { name: "Car Detailing", img: CarDetailing },
        { name: "Side Mirror", img: SideMirror },
        { name: "Suspension", img: Suspension },
        { name: "Steering", img: Steering },
        { name: "Tyers", img: Tyers },
        { name: "Brakes", img: Brakes },
        { name: "Body Parts", img: bodypart },
    ];
    const summerServices = [
        {
            name: "Front Bumper Paint",
            img: frontbumper // replace with your image
        },
        {
            name: "Rubbing & Polishing",
            img: rubbingpolish,
        },
        {
            name: "Deep All Round Spa",
            img: deepspa,
        },
        {
            name: "Periodic Serivce",
            img: PeriodicSerivce,
        },
        {
            name: "Car Spa Serivce",
            img: carspaSerivce,
        },
        {
            name: "Painting Serivce",
            img: PaintingSerivce,
        },
        {
            name: "Denting Serivce",
            img: DentingSerivce,
        },
    ];

    const testimonials = [
        {
            name: "Aarav Parekh",
            rating: 5,
            short:
                "I did want a paint work with zero issues. After seeing their...",
            full:
                "I did want a paint work with zero issues. After seeing their work on youtube I decided to go for it and traveled from Mumbai to Pune. You get your updates on time regarding your car they guide you well without wasting your single penny.",
            image: admin
        },
        {
            name: "Salil Chand",
            rating: 5,
            short:
                "I did ceramic coating for my car  and the ex...",
            full:
                "I did ceramic coating for my car from AutoServices and the experience was simply amazing.",
            image: admin
        },
        {
            name: "Umesh Kamat",
            rating: 5,
            short:
                "I was there for my dark safari ppf. These guys really rocks...",
            full:
                "These guys really rocks. They have detailed knowledge of ppf, coating and detailing work.",
            image: admin
        },
        {
            name: "Navyansh Patel",
            rating: 5,
            short:
                "AutoServices provided exceptional car detailing and paint serv...",
            full:
                "AutoServices provided exceptional car detailing and paint services.",
            image: admin
        },
        {
            name: "Amit Rana",
            rating: 5,
            short:
                "Thanks AutoServices team for doing such a wonderful work and m...",
            full:
                "Thanks AutoServices team for making my car feel brand new.",
            image: admin
        },
        {
            name: "Amit Rana",
            rating: 5,
            short:
                "Thanks AutoServices team for doing such a wonderful work and m...",
            full:
                "Thanks AutoServices team for making my car feel brand new.",
            image: admin
        },
        {
            name: "Amit Rana",
            rating: 5,
            short:
                "Thanks AutoServices team for doing such a wonderful work and m...",
            full:
                "Thanks AutoServices team for making my car feel brand new.",
            image: admin
        },
        {
            name: "Amit Rana",
            rating: 5,
            short:
                "Thanks AutoServices team for doing such a wonderful work and m...",
            full:
                "Thanks Brotomotiv team for making my car feel brand new.",
            image: admin
        },
    ];


    useEffect(() => {
        const container = swiperRef.current;
        if (!container) return;

        const cardWidth = 400;
        const totalWidth = cardWidth * banners.length;

        const autoPlay = setInterval(() => {
            container.scrollLeft += cardWidth;

            // 🔁 Infinite Loop
            if (container.scrollLeft >= totalWidth) {
                container.scrollLeft = 0;
            }
        }, 3000);

        return () => clearInterval(autoPlay);
    }, []);
    useEffect(() => {
        const handleScroll = () => {
            // Check if tabs should be sticky
            const tabContainer = tabContainerRef.current;
            if (tabContainer) {
                const offset = tabContainer.offsetTop;
                setIsSticky(window.scrollY > offset);
            }

            // Auto-highlight tabs based on scroll position
            const sections = tabs.map(tab => ({
                id: tab.id,
                element: document.getElementById(tab.id),
            }));

            const scrollPosition = window.scrollY + 100;

            for (let i = sections.length - 1; i >= 0; i--) {
                const section = sections[i];
                if (section.element && scrollPosition >= section.element.offsetTop) {
                    setActiveTab(section.id);
                    break;
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (tabId) => {
        setActiveTab(tabId);
        const element = document.getElementById(tabId);
        if (!element) return;

        const stickyHeight = tabContainerRef.current?.offsetHeight || 100;

        const top =
            element.getBoundingClientRect().top +
            window.pageYOffset -
            stickyHeight -
            10; // small gap

        window.scrollTo({
            top,
            behavior: "smooth",
        });
    };


    const scrollTabs = (direction) => {
        const container = document.getElementById("scrollBox");
        if (container) {
            const scrollAmount = direction === 'left' ? -200 : 200;
            container.scrollLeft += scrollAmount;
        }
    };
    const [openReview, setOpenReview] = useState(null);

    return (
        <div className="mt-10">
            <section className="relative w-full h-[60vh]   overflow-hidden mt-8">

                {/* Background Image */}
                <div className="absolute inset-0">
                    <img
                        src={heroCar}
                        alt="car"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Overlay */}
                {/* <div className="absolute inset-0 bg-black/70"></div> */}

                {/* Content */}
               
            </section>

            <motion.div
                className="w-full  px-1 py-6"
                initial="hidden"
                animate="show"
                variants={fadeIn}
            >
                {/* Brand Partners Marquee */}
                <motion.div
                    className="  w-full  p-2"
                    variants={fadeUp}
                >
                    <div className="brand-bar flex flex-col sm:flex-row items-center   px-4 sm:px-6 py-4 lg:mb-3 overflow-hidden">

                        {/* TITLE */}
                        <motion.div
                            className="shrink-0 mb-3 sm:mb-0  text-center sm:text-left"
                            variants={fadeLeft}
                        >
                            <h4 className="text-white font-bold text-base sm:text-lg">
                                OUR BRAND <span className="text-red-600">PARTNERS</span>
                            </h4>
                        </motion.div>

                        {/* SCROLLER */}
                        <motion.div
                            className="relative w-full overflow-hidden"
                            variants={fadeRight}
                        >
                            <div className="flex items-center gap-8 animate-scroll">
                                <motion.img
                                    src={blacknadd}
                                    className="h-8 sm:h-10 object-contain"
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.3 }}
                                />
                                <motion.img
                                    src={gys}
                                    className="h-8 sm:h-10 object-contain"
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.3 }}
                                />
                                <motion.img
                                    src={Hogert}
                                    className="h-8 sm:h-10 object-contain"
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.3 }}
                                />
                                <motion.img
                                    src={bluepoint}
                                    className="h-8 sm:h-10 object-contain"
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.3 }}
                                />
                                <motion.img
                                    src={Bosch}
                                    className="h-8 sm:h-10 object-contain"
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.3 }}
                                />
                                <motion.img
                                    src={cromax}
                                    className="h-8 sm:h-10 object-contain"
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.3 }}
                                />

                                {/* duplicate for infinite scroll */}
                                <motion.img
                                    src={blacknadd}
                                    className="h-8 sm:h-10 object-contain"
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.3 }}
                                />
                                <motion.img
                                    src={gys}
                                    className="h-8 sm:h-10 object-contain"
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.3 }}
                                />
                                <motion.img
                                    src={Hogert}
                                    className="h-8 sm:h-10 object-contain"
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.3 }}
                                />
                                <motion.img
                                    src={bluepoint}
                                    className="h-8 sm:h-10 object-contain"
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.3 }}
                                />
                                <motion.img
                                    src={Bosch}
                                    className="h-8 sm:h-10 object-contain"
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.3 }}
                                />
                                <motion.img
                                    src={cromax}
                                    className="h-8 sm:h-10 object-contain"
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.3 }}
                                />
                            </div>
                        </motion.div>
                    </div>

                </motion.div>

                {/* Sticky Tabs Navigation */}

                <motion.div
                    ref={tabContainerRef}
                    className={`hidden sm:block sticky top-0 z-50  transition-all duration-300 px-3 ${isSticky ? '  ' : ''}`}
                    variants={fadeUp}
                >
                    <div className="relative bg-[#003399] py-4  sm:justify-center shadow-md flex  max-w-5xl overflow-y-auto px-8 select-none rounded-full">

                        <motion.button
                            className="absolute left-4 text-white text-xl  hover:scale-110 transition z-50"
                            onClick={() => scrollTabs('left')}
                            whileHover={{ scale: 1.2, x: -3 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <i className="fa-solid fa-chevron-left"></i>
                        </motion.button>

                        <div
                            id="scrollBox"
                            className="flex  overflow-x-auto scroll-smooth  hide-scrollbar"
                        >
                            {tabs.map((tab) => (
                                <motion.button
                                    key={tab.id}
                                    className={`text-sm font-semibold whitespace-nowrap transition-all pb-2 px-2
                                    ${activeTab === tab.id
                                            ? "text-white"
                                            : "text-white/70 hover:text-white"
                                        }`}
                                    onClick={() => scrollToSection(tab.id)}
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {tab.label}
                                    {activeTab === tab.id && (
                                        <motion.div
                                            className="w-full h-0.75 bg-white mt-1.5"
                                            layoutId="activeTabIndicator"
                                            transition={{ duration: 0.3 }}
                                        ></motion.div>
                                    )}
                                </motion.button>
                            ))}
                        </div>

                        <motion.button
                            className="absolute right-4 text-white text-xl hover:scale-110 transition z-50"
                            onClick={() => scrollTabs('right')}
                            whileHover={{ scale: 1.2, x: 3 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <i className="fa-solid fa-chevron-right"></i>
                        </motion.button>
                    </div>
                </motion.div>

                {/* Main Content Sections */}
                <div className="space-y-16">
                    {/* Our Services Section */}
                    <section className="relative">
                        <div className="container mx-auto">
                            <div className="relative flex gap-8">

                                <div className="w-full lg:w-[80%]  p-4">

                                    <div className="bg-linear-to-br from-gray-50 to-gray-100 min-h-screen py-10">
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
                                                                <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 "></div>
                                                                <img
                                                                    src={service.icon}
                                                                    alt={service.name}
                                                                    className="w-full h-full object-cover transform transition-all duration-700 group-hover:scale-110"
                                                                />

                                                                {/* Floating Badge */}
                                                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-red-600 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300 ">
                                                                    Premium
                                                                </div>
                                                            </div>

                                                            {/* Content */}
                                                            <div className="relative p-6">
                                                                {/* Service Name */}
                                                                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-white transition-colors duration-300 whitespace-nowrap">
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
                                                                    <button className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold transform transition-all duration-300 hover:scale-105 hover:bg-red-700 hover:text-white group-hover:bg-white group-hover:text-red-600 ">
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


                                </div>
                               <div className="hidden md:block md:w-full lg:w-[35%]">
                                    <Hero />

                                </div>

                            </div>
                        </div>
                        <motion.div
                            className="border-b-2 w-65 mt-10 ml-3 text-[#003399]"
                            initial={{ width: 0 }}
                            whileInView={{ width: "16.25rem" }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        ></motion.div>
                    </section>
                    {/* Curated Custom Services Section */}
                    <div className="w-full bg-gray-50 py-8 px-4">
                        <motion.section
                            id="custom-services"
                            className="scroll max-w-7xl mx-auto"
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.3 }}
                            variants={fadeUp}
                        >
                            {/* Simple Header */}
                            <motion.div className="text-center md:text-left mb-8" variants={fadeLeft}>
                                <motion.h2
                                    className="text-3xl md:text-4xl font-bold text-black"
                                    variants={fadeLeft}
                                >
                                    CURATED <span className="text-red-600">CUSTOM SERVICES</span>
                                </motion.h2>
                                <motion.div
                                    className="w-20 h-1 bg-red-600 mt-2 mx-auto md:mx-0"
                                    initial={{ width: 0 }}
                                    whileInView={{ width: 80 }}
                                    transition={{ duration: 0.4 }}
                                />
                            </motion.div>

                            {/* Carousel Container */}
                            <div className="relative group">
                                {/* Left Button */}
                                <motion.button
                                    onClick={() => {
                                        const scroll = document.getElementById("customScroll");
                                        scroll.scrollLeft -= 280;
                                        setCurrentIndex((prev) => Math.max(prev - 1, 0));
                                    }}
                                    className="absolute -left-3 top-1/2 -translate-y-1/2 z-50 bg-white w-8 h-8 rounded-full shadow-md flex items-center justify-center hover:bg-red-600 hover:text-white transition-all opacity-0 group-hover:opacity-100"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    <i className="fa-solid fa-chevron-left text-sm"></i>
                                </motion.button>

                                {/* Scrollable Cards */}
                                <motion.div
                                    id="customScroll"
                                    onScroll={handleScroll}
                                    className="flex gap-6 overflow-x-auto scroll-smooth hide-scrollbar px-2 py-4"
                                    variants={stagger}
                                >
                                    {curatedServices.map((item, index) => (
                                        <motion.div
                                            key={item.name}
                                            className="min-w-50  bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-500 hover:bg-red-500 hover:-translate-y-4 hover:shadow-2xl "
                                            variants={scaleUp}
                                            whileHover={{ y: -4 }}
                                        >

                                            <div className="p-4">
                                                {/* Image */}
                                                <div className="bg-gray-50 rounded-lg p-4 mb-3 flex justify-center ">
                                                    <img
                                                        src={item.img}
                                                        alt={item.name}
                                                        className="h-24 w-24 object-contain"
                                                    />
                                                </div>

                                                {/* Title */}
                                                <p className="font-bold text-gray-900 mb-2 hover:text-white transition-colors duration-300  text-center text-sm">
                                                    {item.name}
                                                </p>

                                                {/* Optional: Simple indicator */}

                                            </div>
                                        </motion.div>
                                    ))}
                                </motion.div>

                                {/* Right Button */}
                                <motion.button
                                    onClick={() => {
                                        const scroll = document.getElementById("customScroll");
                                        scroll.scrollLeft += 280;
                                        setCurrentIndex((prev) =>
                                            Math.min(prev + 1, curatedServices.length - 1)
                                        );
                                    }}
                                    className="absolute -right-3 top-1/2 -translate-y-1/2 z-50 bg-white w-8 h-8 rounded-full shadow-md flex items-center justify-center hover:bg-red-600 hover:text-white transition-all opacity-0 group-hover:opacity-100"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    <i className="fa-solid fa-chevron-right text-sm"></i>
                                </motion.button>
                            </div>

                            {/* Simple Dots Indicator */}
                            <motion.div
                                className="flex justify-center gap-2 mt-6"
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.3 }}
                            >
                                {curatedServices.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => {
                                            const scroll = document.getElementById("customScroll");
                                            scroll.scrollLeft = index * 280;
                                            setCurrentIndex(index); // ✅ IMPORTANT
                                        }}
                                        className={`w-2 h-2 rounded-full transition-all ${currentIndex === index
                                            ? "bg-red-600 w-4"
                                            : "bg-gray-300 hover:bg-gray-400"
                                            }`}
                                    />
                                ))}
                            </motion.div>

                            {/* Simple Bottom Border */}

                        </motion.section>
                        <motion.div
                            className="border-b-2 w-65 mt-10 ml-3 text-[#003399]"
                            initial={{ width: 0 }}
                            whileInView={{ width: "16.25rem" }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        ></motion.div>
                    </div>

                    {/* Session Services Section */}
                    <div className="w-full bg-linear-to-br from-gray-50 to-white py-8 px-4 md:px-8 ">
                        <motion.section
                            id="session-services"
                            className="scroll-mt-24 max-w-7xl mx-auto"
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.3 }}
                            variants={fadeUp}
                        >
                            {/* Header with decorative elements */}
                            <motion.div className="text-center md:text-left mb-12 relative" variants={fadeRight}>
                                <motion.span
                                    className="text-red-600 font-semibold text-sm tracking-wider uppercase block mb-2"
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 }}
                                >
                                    Premium Collection
                                </motion.span>

                                <motion.h2
                                    className="text-4xl md:text-5xl font-black text-black mb-4 relative inline-block"
                                    whileInView={{ y: 0, opacity: 1 }}
                                    initial={{ y: 30, opacity: 0 }}
                                >
                                    SESSION <span className="text-red-600 relative">
                                        SERVICES
                                        <motion.span
                                            className="absolute -bottom-2 left-0 w-full h-1 bg-linear-to-r from-red-600 to-red-400 rounded-full"
                                            initial={{ width: 0 }}
                                            whileInView={{ width: "100%" }}
                                            transition={{ delay: 0.4, duration: 0.8 }}
                                        ></motion.span>
                                    </span>
                                </motion.h2>

                                <motion.p
                                    className="text-gray-600 max-w-2xl text-lg"
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                >
                                    Explore our exclusive range of professional services tailored for you
                                </motion.p>

                                {/* Decorative background element */}
                                <motion.div
                                    className="absolute -top-10 -right-10 w-40 h-40 bg-red-100 rounded-full filter blur-3xl opacity-30 "
                                    animate={{
                                        scale: [1, 1.2, 1],
                                        rotate: [0, 90, 0]
                                    }}
                                    transition={{ duration: 10, repeat: Infinity }}
                                ></motion.div>
                            </motion.div>

                            {/* Main carousel container */}
                            <div className="relative group">
                                {/* Custom navigation buttons with enhanced design */}
                                <motion.button
                                    onClick={() => document.getElementById("summerScroll").scrollLeft -= 380}
                                    className="absolute -left-5 md:-left-6 top-1/2 -translate-y-1/2 z-10 bg-white w-12 h-12 rounded-full shadow-xl flex items-center justify-center hover:shadow-2xl transition-all duration-300 border-2 border-red-600 text-red-600 opacity-0 group-hover:opacity-100 group-hover:left-0"
                                    whileHover={{ scale: 1.15, backgroundColor: "#dc2626", color: "#ffffff" }}
                                    whileTap={{ scale: 0.9 }}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5 }}
                                >
                                    <i className="fa-solid fa-chevron-left text-xl"></i>
                                </motion.button>

                                {/* Scrollable content with gradient masks */}
                                <div className="relative">
                                    {/* Left gradient mask */}

                                    <motion.div
                                        id="summerScroll"
                                        className="flex gap-6 overflow-x-auto scroll-smooth hide-scrollbar px-4 py-6"
                                        variants={staggerSlow}
                                        style={{
                                            scrollbarWidth: 'none',
                                            msOverflowStyle: 'none'
                                        }}
                                    >
                                        {summerServices.map((item, index) => (
                                            <motion.div
                                                key={item.name}
                                                className="min-w-70 md:min-w-75"
                                                variants={scaleUp}
                                                custom={index}
                                            >
                                                <motion.div
                                                    className="relative group/card"
                                                    whileHover={{ y: -10 }}
                                                    transition={{ type: "spring", stiffness: 300 }}
                                                >
                                                    {/* Card with enhanced design */}
                                                    <motion.div
                                                        className="bg-white rounded-2xl p-4 flex flex-col items-center cursor-pointer relative overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100"
                                                        whileHover={{
                                                            boxShadow: "0 30px 40px -15px rgba(220, 38, 38, 0.3)"
                                                        }}
                                                    >
                                                        {/* Animated background gradient on hover */}
                                                        <motion.div
                                                            className="absolute inset-0 bg-linear-to-br from-red-50 via-white to-red-50 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"
                                                        ></motion.div>

                                                        {/* Image container with floating animation */}
                                                        <motion.div
                                                            className="relative w-full h-56 rounded-xl overflow-hidden mb-4"
                                                            whileHover={{ scale: 1.02 }}
                                                        >
                                                            {/* Image with overlay effect */}
                                                            <motion.img
                                                                src={item.img}
                                                                alt={item.name}
                                                                className="w-full h-full object-cover rounded-xl"
                                                                whileHover={{ scale: 1.1 }}
                                                                transition={{ duration: 0.6 }}
                                                            />

                                                            {/* Overlay gradient */}
                                                            <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300"></div>

                                                            {/* Quick view button */}
                                                            <motion.button
                                                                className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white text-red-600 px-4 py-2 rounded-full text-sm font-semibold opacity-0 group-hover/card:opacity-100 transition-all duration-300 hover:bg-red-600 hover:text-white shadow-lg"
                                                                whileHover={{ scale: 1.05 }}
                                                                whileTap={{ scale: 0.95 }}
                                                            >
                                                                Quick View
                                                            </motion.button>
                                                        </motion.div>

                                                        {/* Content section */}
                                                        <div className="relative  w-full text-center">
                                                            <motion.h3
                                                                className="text-xl font-bold text-gray-800 mb-2 group-hover/card:text-red-600 transition-colors duration-300"
                                                            >
                                                                {item.name}
                                                            </motion.h3>

                                                            {/* Rating stars */}
                                                            <div className="flex justify-center gap-1 mb-3">
                                                                {[1, 2, 3, 4, 5].map((star) => (
                                                                    <motion.i
                                                                        key={star}
                                                                        className="fa-solid fa-star text-yellow-400 text-sm"
                                                                        initial={{ opacity: 0, scale: 0 }}
                                                                        animate={{ opacity: 1, scale: 1 }}
                                                                        transition={{ delay: index * 0.1 + star * 0.05 }}
                                                                    ></motion.i>
                                                                ))}
                                                                <span className="text-gray-500 text-sm ml-2">(4.8)</span>
                                                            </div>

                                                            {/* Price tag */}
                                                            <motion.div
                                                                className="flex items-center justify-center gap-2"
                                                                initial={{ opacity: 0 }}
                                                                animate={{ opacity: 1 }}
                                                                transition={{ delay: index * 0.1 + 0.3 }}
                                                            >
                                                                <span className="text-2xl font-bold text-red-600">$99</span>
                                                                <span className="text-gray-400 line-through text-sm">$149</span>
                                                                <span className="bg-green-100 text-green-600 text-xs px-2 py-1 rounded-full">30% off</span>
                                                            </motion.div>

                                                            {/* Book button */}
                                                            <motion.button
                                                                className="mt-4 w-full bg-linear-to-r from-red-600 to-red-500 text-white py-2 rounded-xl font-semibold opacity-0 group-hover/card:opacity-100 transition-all duration-300 transform translate-y-2 group-hover/card:translate-y-0 hover:from-red-700 hover:to-red-600"
                                                                whileHover={{ scale: 1.02 }}
                                                                whileTap={{ scale: 0.98 }}
                                                            >
                                                                Book Now
                                                            </motion.button>
                                                        </div>

                                                        {/* Decorative badge */}
                                                        {index === 0 && (
                                                            <motion.div
                                                                className="absolute top-4 left-4 bg-linear-to-r from-yellow-400 to-yellow-500 text-white text-xs px-3 py-1 rounded-full font-semibold "
                                                                animate={{
                                                                    scale: [1, 1.1, 1],
                                                                    rotate: [0, 5, -5, 0]
                                                                }}
                                                                transition={{ duration: 2, repeat: Infinity }}
                                                            >
                                                                🔥 Best Seller
                                                            </motion.div>
                                                        )}
                                                    </motion.div>
                                                </motion.div>
                                            </motion.div>
                                        ))}
                                    </motion.div>
                                </div>

                                {/* Right navigation button */}
                                <motion.button
                                    onClick={() => document.getElementById("summerScroll").scrollLeft += 380}
                                    className="absolute -right-5 md:-right-6 top-1/2 -translate-y-1/2  bg-white w-12 h-12 rounded-full shadow-xl flex items-center justify-center hover:shadow-2xl transition-all duration-300 border-2 border-red-600 text-red-600 opacity-0 group-hover:opacity-100 group-hover:right-0"
                                    whileHover={{ scale: 1.15, backgroundColor: "#dc2626", color: "#ffffff" }}
                                    whileTap={{ scale: 0.9 }}
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5 }}
                                >
                                    <i className="fa-solid fa-chevron-right text-xl"></i>
                                </motion.button>
                            </div>
                        </motion.section>
                        <motion.div
                            className="border-b-2 w-65 mt-10 ml-3 text-[#003399]"
                            initial={{ width: 0 }}
                            whileInView={{ width: "16.25rem" }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        ></motion.div>
                    </div>

                    {/* How It Works Section */}
                    <div className="w-full bg-white py-3">
                        <motion.section
                            id="how-it-works"
                            className="scroll-mt-24 max-w-6xl mx-auto px-4"
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.3 }}
                            variants={fadeUp}
                        >
                            {/* Simple Header */}
                            <motion.div
                                className="text-center mb-12"
                                variants={fadeLeft}
                            >
                                <motion.h2
                                    className="text-3xl md:text-4xl font-bold"
                                    variants={fadeLeft}
                                >
                                    HOW <span className="text-red-600">IT WORKS</span>
                                </motion.h2>
                                <motion.div
                                    className="w-20 h-1 bg-red-600 mx-auto mt-3"
                                    initial={{ width: 0 }}
                                    whileInView={{ width: 80 }}
                                    transition={{ duration: 0.5 }}
                                />
                            </motion.div>

                            {/* Simple Steps Grid */}
                            <motion.div
                                className="grid md:grid-cols-4 gap-8"
                                variants={stagger}
                            >
                                {steps.map((step, index) => (
                                    <motion.div
                                        key={index}
                                        className="group bg-gray-50 hover:bg-red-500 rounded-xl p-6 hover:shadow-lg transition-shadow"
                                        variants={fadeRight}
                                        whileHover={{ y: -4 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        {/* Step Number */}
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-8 h-8 bg-red-600 text-white rounded-lg flex items-center justify-center font-bold">
                                                {index + 1}
                                            </div>
                                            {index < steps.length - 1 && (
                                                <div className="hidden md:block flex-1 h-0.5 bg-gray-200"></div>
                                            )}
                                        </div>

                                        {/* Icon */}
                                        <div className="mb-4">
                                            <img
                                                src={step.icon}
                                                alt={step.title}
                                                className="w-16 h-16 object-contain"
                                            />
                                        </div>

                                        {/* Content */}
                                        <h3 className="text-xl font-semibold  group-hover:text-white mb-2">{step.title}</h3>
                                        <p className="text-gray-600  group-hover:text-white text-sm leading-relaxed">{step.desc}</p>
                                    </motion.div>
                                ))}
                            </motion.div>

                            {/* Optional: Simple CTA */}
                            <motion.div
                                className="text-center mt-10"
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.3 }}
                            >
                                <button className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                                    Get Started
                                </button>
                            </motion.div>
                        </motion.section>
                    </div>
                    <motion.div
                        className="border-b-2 w-65 mt-10 ml-3 text-[#003399]"
                        initial={{ width: 0 }}
                        whileInView={{ width: "16.25rem" }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    ></motion.div>

                    {/* Reviews Section */}
                    <section id="price-list" className="scroll py-12 bg-gray-50">
                        {/* Price List Content */}
                        <div className="w-full max-w-6xl mx-auto px-4 lg:px-6">
                            <motion.section
                                className="w-full"
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.3 }}
                                variants={fadeUp}
                            >
                                {/* Simple Header */}
                                <motion.div className="text-center mb-8" variants={fadeLeft}>
                                    <motion.h2
                                        className="text-3xl md:text-4xl font-bold text-black uppercase tracking-wide"
                                        variants={fadeLeft}
                                    >
                                        AD <span className="text-red-600">BANNER</span>
                                    </motion.h2>
                                    <motion.div
                                        className="w-16 h-1 bg-red-600 mx-auto mt-2"
                                        initial={{ width: 0 }}
                                        whileInView={{ width: 64 }}
                                        transition={{ duration: 0.4 }}
                                    />
                                </motion.div>

                                {/* Card Style Swiper */}
                                <div className="relative">
                                    {/* Cards Container */}
                                    <motion.div
                                        ref={swiperRef}
                                        className="flex gap-6 overflow-x-auto pb-6 hide-scrollbar snap-x snap-mandatory"
                                        variants={scaleUp}
                                        style={{ scrollBehavior: "smooth" }}
                                        id="bannerSwiper"
                                    >

                                        {infiniteBanners.map((banner, index) => (
                                            <motion.div
                                                key={index}
                                                className="min-w-75 md:min-w-100 lg:min-w-125 snap-start"
                                                initial={{ opacity: 0, x: 50 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.1 }}
                                                viewport={{ once: true }}
                                            >
                                                {/* Banner Card */}
                                                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                                                    {/* Banner Image */}
                                                    <div className="relative overflow-hidden group">
                                                        <img
                                                            src={banner}
                                                            alt={`Car Service Ad ${index + 1}`}
                                                            className="w-full h-48 md:h-56 object-cover group-hover:scale-110 transition duration-500"
                                                        />

                                                        {/* Badge */}
                                                        <div className="absolute top-3 left-3">
                                                            <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                                                                {index === 0 ? 'HOT DEAL' : index === 1 ? 'SPECIAL OFFER' : 'LIMITED TIME'}
                                                            </span>
                                                        </div>

                                                        {/* Discount Badge */}
                                                        <div className="absolute top-3 right-3">
                                                            <span className="bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold shadow-md">
                                                                {index === 0 ? '-30%' : index === 1 ? '-25%' : '-20%'}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    {/* Card Content */}

                                                </div>
                                            </motion.div>
                                        ))}
                                    </motion.div>

                                    {/* Navigation Buttons */}
                                    <motion.button
                                        onClick={() => {
                                            setCurrent(prev => {
                                                const next = prev === 0 ? banners.length - 1 : prev - 1;
                                                swiperRef.current.scrollTo({
                                                    left: next * CARD_WIDTH,
                                                    behavior: "smooth",
                                                });
                                                return next;
                                            });
                                        }}

                                        className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors z-10"
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        <i className="fa-solid fa-chevron-left text-sm"></i>
                                    </motion.button>

                                    <motion.button
                                        onClick={() => {
                                            setCurrent(prev => {
                                                const next = prev + 1 >= banners.length ? 0 : prev + 1;
                                                swiperRef.current.scrollTo({
                                                    left: next * CARD_WIDTH,
                                                    behavior: "smooth",
                                                });
                                                return next;
                                            });
                                        }}

                                        className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors z-10"
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        <i className="fa-solid fa-chevron-right text-sm"></i>
                                    </motion.button>
                                </div>

                                {/* Custom Dots Navigation */}
                                <motion.div
                                    className="flex items-center justify-center gap-3 mt-6"
                                    variants={fadeUp}
                                >
                                    {banners.map((_, index) => (
                                        <motion.button
                                            key={index}
                                            onClick={() => {
                                                setCurrent(index);
                                                swiperRef.current.scrollTo({
                                                    left: index * CARD_WIDTH,
                                                    behavior: "smooth",
                                                });
                                            }}>

                                            <div className={`h-2 rounded-full transition-all duration-300 ${current === index ? 'w-8 bg-red-600' : 'w-2 bg-gray-300 group-hover:bg-gray-400'
                                                }`} />
                                        </motion.button>
                                    ))}
                                </motion.div>

                                {/* Active Slide Counter */}
                                <motion.div className="text-center mt-3">
                                    <span className="text-sm text-gray-500">
                                        Slide {current + 1} of {banners.length}
                                    </span>
                                </motion.div>
                            </motion.section>
                        </div>

                        {/* Bottom Border */}
                        <motion.div
                            className="border-b-2 w-65 mt-10 ml-3 text-[#003399]"
                            initial={{ width: 0 }}
                            whileInView={{ width: "16.25rem" }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        />


                        {/* Add other sections similarly */}
                        <section id="faq" className="scroll-mt-24">
                            {/* FAQ Content */}
                        </section>

                        <motion.section
                            id="service-guide"
                            className="scroll-mt-24"
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            {/* Service Guide Content */}
                            <div className="w-full max-w-6xl mx-auto px-4 lg:px-6">
                                <motion.h2
                                    className="text-3xl font-bold mb-8 text-center text-black"
                                    variants={fadeUp}
                                >
                                    HOW TO <span className="text-red-600">BOOK A SERVICE</span>
                                </motion.h2>

                                <motion.div
                                    className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100"
                                    variants={scaleUp}
                                    whileHover={{ boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
                                >
                                    {/* Video with Thumbnail */}
                                    <motion.div
                                        className="relative"
                                        whileHover={{ scale: 1.02 }}
                                        transition={{ duration: 0.4 }}
                                    >
                                        <div className="aspect-video bg-gray-900">
                                            <iframe
                                                className="w-full h-full"
                                                src="https://www.youtube.com/embed/your_video_id"
                                                title="Service Booking Guide"
                                                allowFullScreen
                                            ></iframe>
                                        </div>

                                        {/* Quick Tips Overlay */}
                                        <motion.div
                                            className="absolute top-4 left-4"
                                            initial={{ x: -20, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ delay: 0.3 }}
                                        >
                                            <motion.span
                                                className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold"
                                                whileHover={{ scale: 1.1 }}
                                            >
                                                TUTORIAL
                                            </motion.span>
                                        </motion.div>
                                    </motion.div>

                                    {/* Content Section */}


                                </motion.div>
                            </div>
                        </motion.section>

                        <motion.div
                            className="border-b-2 w-65 mt-10 ml-3 text-[#003399]"
                            initial={{ width: 0 }}
                            whileInView={{ width: "16.25rem" }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        ></motion.div>



                    </section>
                </div>

                <style jsx>{`
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .hide-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>

            </motion.div>
            <Footer />
        </div>
    );
}