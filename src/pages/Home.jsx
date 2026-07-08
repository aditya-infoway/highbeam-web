// pages/Home.jsx
import { useNavigate } from "react-router-dom";
import { useState, useRef } from "react";
import Footer from "../component/Footer";
import heroCar from "../assets/images/hero-car.png";
import Bg from "../assets/images/Bg.png";
import small from "../assets/images/AntiRust.jpg";
import mechanic from "../assets/images/mechanic.png";
import men from "../assets/images/men.jpg"
import man from "../assets/images/man.png";
import cars from "../assets/images/cars.png";
import { CheckCircle, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import s1 from "../assets/images/s1.png";
import s2 from "../assets/images/s2.png";
import s3 from "../assets/images/s3.png";
import s4 from "../assets/images/s4.png";
import s5 from "../assets/images/s5.png";
import s6 from "../assets/images/s6.png";
import s7 from "../assets/images/s7.png";
import s8 from "../assets/images/s8.png";
import s9 from "../assets/images/s9.png";
import crash from "../assets/images/crash.png"
import New from "../assets/images/new.png"
import admin from "../assets/images/Admin1.png"
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
// import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
// import { Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import {
  ClipboardList,
  SearchCheck,
  UserCheck,
  Truck,
} from "lucide-react";
const faqs = [
  {
    q: "What’s included in a full car service?",
    a: "A full service includes oil change, brake inspection, fluid checks, tire rotation, and safety inspection."
  },
  {
    q: "Do you offer pick-up and drop-off service?",
    a: "Yes, we provide convenient pick-up and drop-off services for selected locations."
  },
  {
    q: "How long does a standard service take?",
    a: "Most standard services are completed within 2–3 hours while you relax in our waiting lounge."
  },
  {
    q: "Is your service covered by warranty?",
    a: "Absolutely. All services come with a limited warranty for peace of mind."
  },
  {
    q: "Do you provide emergency roadside assistance?",
    a: "Yes, 24/7 roadside assistance is available for breakdowns and emergencies."
  }
];
const steps = [
  {
    step: "01",
    title: "Appointment now",
    desc: "Choose your service, pick a time—book your car service or repair in just a few clicks.",
    icon: ClipboardList,
  },
  {
    step: "02",
    title: "Vehicle Inspection",
    desc: "Choose your service, pick a time—book your car service or repair in just a few clicks.",
    icon: SearchCheck,
  },
  {
    step: "03",
    title: "Expert Service",
    desc: "Choose your service, pick a time—book your car service or repair in just a few clicks.",
    icon: UserCheck,
  },
  {
    step: "04",
    title: "Doorstep Delivery",
    desc: "Choose your service, pick a time—book your car service or repair in just a few clicks.",
    icon: Truck,
  },
];
const blogs = [
  {
    id: 1,
    title: "Latest Trends In Car Repair & Service",
    desc: "Regular oil changes, tire rotation, and seasonal checks can save you thousands.",
    image: Bg,
    date: "10",
    month: "Nov",
  },
  {
    id: 2,
    title: "How Regular Car Servicing Saves You Money",
    desc: "Warning signs you shouldn't ignore – from squeaky noises to reduced responsiveness.",
    image: small,
    date: "15",
    month: "Aug",
  },
  {
    id: 3,
    title: "Why Your Car Deserves A Monthly Wash & Detailing",
    desc: "A clean car isn't just about looks! Discover how detailing protects value.",
    image: small,
    date: "25",
    month: "Mar",
  },
];

export default function Home() {
  const [active, setActive] = useState(2);

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [openReview, setOpenReview] = useState(null);
  const [position, setPosition] = useState(50);
  const navigate = useNavigate();

  const services = [
    { name: "Periodic Service", slug: "car-services", icon: s1 },
    { name: "Car Spa & Cleaning", slug: "car-spa-cleaning", icon: s2 },
    { name: "AC Service & Repair", slug: "ac-service", icon: s3 },
    { name: "Detailing Services", slug: "detailing", icon: s4 },
    { name: "Windshields & Lights", slug: "windshields-lights", icon: s5 },
    { name: "Batteries", slug: "batteries", icon: s6 },
    { name: "Car Inspections", slug: "car-inspections", icon: s7 },
    { name: "Clutch & Body Parts", slug: "clutch-body-parts", icon: s8 },
    { name: "Denting & Painting", slug: "denting", icon: s9 },
    { name: "Insurance Claims", slug: "insurance-claims", icon: s9 },
    { name: "Suspension & Fitments", slug: "suspension-fitments", icon: s9 },
    { name: "Tyres & Wheel Care", slug: "tyres", icon: s9 },
  ];
  // 🔥 Animation Variants

  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const fadeLeft = {
    hidden: { opacity: 0, x: -80 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 }
    }
  };

  const fadeRight = {
    hidden: { opacity: 0, x: 80 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 }
    }
  };
  const text = "Reliable Services for Every Car";
  const stagger = {
    show: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const scaleUp = {
    hidden: { opacity: 0, scale: 0.8 },
    show: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 }
    }
  };

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.04,
      },
    },
  };

  const letter = {
    hidden: { opacity: 0, x: 50 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 },
    },
  };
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

  return (
    <div className="Layout">

      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full min-h-screen bg-black text-white overflow-hidden mt-8">

        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroCar}
            alt="car"
            className="w-full h-full object-cover opacity-40"
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Content */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="relative z-10 max-w-7xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center justify-between"
        >

          {/* LEFT TEXT */}
          <motion.div variants={fadeLeft} className="max-w-xl">
            <p className="text-red-500 uppercase text-sm tracking-widest mb-3">
              Drive Smooth, Drive Safe
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
              Expert Car Repair & <br />
              Maintenance Services <br />
              <span className="text-red-600">You Can Trust</span>
            </h1>

            <p className="text-gray-300 mb-6">
              We offer everything from engine diagnostics to routine oil changes.
              Quality service by certified mechanics.
            </p>

            <button className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-full font-semibold transition flex items-center gap-2">
              Discover More →
            </button>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div variants={fadeRight} className="hidden lg:block">
            <img
              src={heroCar}
              alt="car"
              className="w-125 object-contain"
            />
          </motion.div>

        </motion.div>
      </section>


      {/* ================= ABOUT SECTION ================= */}
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={fadeUp}
        className="bg-gray-100 py-16 px-6"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">

          {/* LEFT IMAGES */}
          <motion.div variants={fadeLeft} className="relative">

            <img
              src={Bg}
              className="rounded-xl w-full h-87.5 object-cover"
              alt="service"
            />

            <img
              src={small}
              className="absolute bottom-0 right-0 w-60 h-40 rounded-xl border-4 border-white object-cover"
              alt="service"
            />

            <div className="absolute -bottom-6 left-0 bg-red-600 text-white px-6 py-4 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold">35+</h2>
              <p className="text-sm">Years of Experience</p>
            </div>
          </motion.div>


          {/* RIGHT CONTENT */}
          <motion.div variants={fadeRight}>

            <div className="flex items-center justify-center gap-6 mb-2">
              <div className="flex items-center">
                <span className="w-10 h-0.5 bg-red-600 mr-1"></span>
                <span className="w-2 h-2 bg-red-600 rounded-full"></span>
              </div>

              {/* CENTER TEXT */}
              <span className="text-red-600 text-sm font-semibold uppercase tracking-widest ">
                About Us
              </span>

              {/* RIGHT DECORATION */}
              <div className="flex items-center">
                <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                <span className="w-10 h-0.5 bg-red-600 ml-1"></span>
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Expertise Stands in{" "}
              <span className="text-red-600">Car Repair & Services</span>
            </h2>

            <p className="text-gray-600 mb-6">
              Deliver beautiful services that get your car running perfectly every time.
              Fully customizable solutions. Build trust with quality service.
            </p>

            {/* FEATURES */}
            <div className="grid grid-cols-2 gap-4 mb-6">

              <div className="flex items-start gap-3">
                <div className="bg-red-600 text-white w-10 h-10 flex items-center justify-center rounded-full">✔</div>
                <div>
                  <h4 className="font-semibold">Fast Service</h4>
                  <p className="text-sm text-gray-500">Quick & reliable</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-red-600 text-white w-10 h-10 flex items-center justify-center rounded-full">✔</div>
                <div>
                  <h4 className="font-semibold">24/7 Support</h4>
                  <p className="text-sm text-gray-500">Always available</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-red-600 text-white w-12 md:w-10 h-10 flex items-center justify-center rounded-full">✔</div>
                <div>
                  <h4 className="font-semibold">Affordable Cost</h4>
                  <p className="text-sm text-gray-500">Best pricing</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-red-600 text-white w-14 md:w-10 h-10 flex items-center justify-center rounded-full">✔</div>
                <div>
                  <h4 className="font-semibold">Quality Guarantee</h4>
                  <p className="text-sm text-gray-500">100% satisfaction</p>
                </div>
              </div>

            </div>

            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-semibold transition">
              Read More →
            </button>

          </motion.div>

        </div>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mt-10 mb-5">

            {/* TOP TAG */}

            <div className="flex items-center justify-center gap-6 mb-2">
              <div className="flex items-center">
                <span className="w-10 h-0.5 bg-red-600 mr-1"></span>
                <span className="w-2 h-2 bg-red-600 rounded-full"></span>
              </div>

              {/* CENTER TEXT */}
              <h6 className="text-red-600 text-sm font-semibold uppercase tracking-widest">
                Latest Service
              </h6>

              {/* RIGHT DECORATION */}
              <div className="flex items-center">
                <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                <span className="w-10 h-0.5 bg-red-600 ml-1"></span>
              </div>
            </div>
            {/* ANIMATED HEADING */}
            <motion.h2
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight flex flex-wrap justify-center"
            >
              {text.split("").map((char, index) => (
                <motion.span
                  key={index}
                  variants={letter}
                  className={char === " " ? "mx-1" : ""}
                >
                  {char}
                </motion.span>
              ))}
            </motion.h2>

          </div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6"
          >
            {services.map((service, index) => (
              <motion.div
                key={service.slug}
                onClick={() => navigate(`/services/${service.slug}`)}
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">

                  {/* IMAGE */}
                  <div className="relative overflow-hidden">
                    <img
                      src={service.icon}
                      alt={service.name}
                      className="w-full h-28 sm:h-36 md:h-40 object-cover group-hover:scale-110 transition duration-500"
                    />

                    {/* NUMBER */}
                    <div className="absolute top-2 left-2 bg-red-600 text-white text-[10px] sm:text-xs font-bold px-2 py-1 rounded">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="p-2 sm:p-3 text-center">

                    {/* NAME */}
                    <h3 className="text-xs sm:text-sm md:text-base font-semibold text-gray-800 leading-tight mb-1 line-clamp-2">
                      {service.name}
                    </h3>

                    {/* DESCRIPTION */}
                    <p className="hidden sm:block text-xs text-gray-500 mb-2 line-clamp-2">
                      Professional car service
                    </p>

                    {/* BUTTON */}
                    <span className="text-red-600 text-[15px] sm:text-xs font-medium group-hover:underline">
                      Read More →
                    </span>

                  </div>

                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
        <section className="py-16 px-4 md:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
            {/* ================= LEFT CONTENT ================= */}
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="space-y-6"
            >
              {/* SMALL TAG WITH DOTS */}
              <motion.div
                className="flex items-center justify-center gap-3 mb-2"
                variants={scaleUp}
              >


                <div className="flex items-center justify-center gap-6 mb-2">
                  <div className="flex items-center">
                    <span className="w-10 h-0.5 bg-red-600 mr-1"></span>
                    <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                  </div>

                  {/* CENTER TEXT */}
                  <span className="text-red-600 uppercase text-sm font-semibold tracking-wider">
                    Why Choose Us
                  </span>

                  {/* RIGHT DECORATION */}
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                    <span className="w-10 h-0.5 bg-red-600 ml-1"></span>
                  </div>
                </div>
              </motion.div>

              {/* HEADING */}
              <motion.h2
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight"
                variants={fadeLeft}
              >
                Exceptional Car Care <br />
                Backed by Experience, Trust, and a{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 text-red-600">Passion for Perfection.</span>
                  <motion.span
                    className="absolute bottom-1 left-0 w-full h-3 bg-red-200 z-0"
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                  />
                </span>
              </motion.h2>

              {/* DESCRIPTION */}
              <motion.p
                className="text-gray-600 text-lg leading-relaxed"
                variants={fadeLeft}
              >
                Expert cleaning with eco-friendly products, customized plans,
                reliable service, trained cleaners, transparent pricing, and
                100% satisfaction guarantee.
              </motion.p>

              {/* FEATURES GRID */}
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4"
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                {[
                  "Eco-Friendly Cleaning Products",
                  "Trained & Professional Team",
                  "100% Satisfaction Guarantee",
                  "Flexible Scheduling Options",
                  "Affordable & Transparent Pricing"
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center gap-3 group"
                    variants={scaleUp}
                    whileHover={{ x: 5 }}
                  >
                    <motion.div
                      className="w-7 h-7 bg-red-600 text-white flex items-center justify-center rounded-full text-sm shadow-md group-hover:shadow-lg"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                    >
                      <i className="fa-regular fa-thumbs-up"></i>
                    </motion.div>
                    <p className="text-gray-700 text-sm font-medium">{item}</p>
                  </motion.div>
                ))}
              </motion.div>

              {/* CONTACT PERSON */}
              <motion.div
                className="flex items-center gap-4 mt-6 p-4 bg-white rounded-xl shadow-md border border-gray-100"
                variants={fadeLeft}
                whileHover={{ scale: 1.02, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
              >
                <motion.img
                  src={men}
                  alt="Hardik Patel"
                  className="w-14 h-14 rounded-full border-2 border-red-600 p-0.5"
                  whileHover={{ scale: 1.1 }}
                />
                <div>
                  <p className="text-sm text-gray-500">Need assistance? Reach out to</p>
                  <p className="font-bold text-gray-900 text-lg">Rahul Sharma</p>
                  <div className="flex items-center gap-2 text-red-600">
                    <i className="fa-solid fa-phone"></i>
                    <span className="font-semibold">(+91)9656454879</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* ================= RIGHT IMAGE WITH STATS ================= */}
            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="relative"
            >
              {/* MAIN IMAGE */}
              <motion.div
                className="relative rounded-2xl overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={Bg}
                  alt="Car Service"
                  className="w-full h-125 object-cover"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent"></div>
              </motion.div>

              {/* STATS BOX - Positioned exactly like in the image */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                <div className="grid grid-cols-2 gap-4 w-full max-w-md px-4">
                  {[
                    { num: "120+", text: "Award Winning", icon: "🏆" },
                    { num: "50,000+", text: "Vehicles Repaired", icon: "🔧" },
                    { num: "4,800+", text: "Happy Customers", icon: "😊" },
                    { num: "35+", text: "Certified Experts", icon: "👨‍🔧" }
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      variants={scaleUp}
                      whileHover={{
                        scale: 1.05,
                        backgroundColor: "rgba(220, 38, 38, 0.8)",
                        transition: { duration: 0.2 }
                      }}
                      className="bg-black/70 text-white p-5 rounded-xl text-center backdrop-blur-md border border-white/10 shadow-xl"
                    >
                      <motion.span
                        className="text-2xl mb-1 block"
                        animate={{
                          rotate: [0, 10, -10, 0],
                          scale: [1, 1.1, 1]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.3
                        }}
                      >
                        {item.icon}
                      </motion.span>
                      <motion.h3
                        className="text-2xl md:text-3xl font-bold text-red-500"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 200,
                          damping: 15,
                          delay: 0.2 + (i * 0.1)
                        }}
                        viewport={{ once: true }}
                      >
                        {item.num}
                      </motion.h3>
                      <p className="text-xs md:text-sm text-gray-200 mt-1">{item.text}</p>

                      {/* Animated progress bar */}
                      <motion.div
                        className="w-full h-1 bg-white/20 rounded-full mt-2 overflow-hidden"
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                        viewport={{ once: true }}
                      >
                        <motion.div
                          className="h-full bg-linear-to-r from-red-500 to-red-600"
                          initial={{ width: 0 }}
                          whileInView={{ width: "100%" }}
                          transition={{ duration: 1.5, delay: 0.8 + (i * 0.1) }}
                          viewport={{ once: true }}
                        />
                      </motion.div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Floating Badge */}
              <motion.div
                className="absolute -top-4 -right-4 bg-red-600 text-white p-4 rounded-full shadow-xl"
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              >
                <i className="fa-solid fa-star text-xl"></i>
              </motion.div>

              {/* Decorative Elements */}
              <motion.div
                className="absolute -bottom-6 -left-6 w-24 h-24 bg-red-600/10 rounded-full blur-2xl"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity
                }}
              />
            </motion.div>
          </div>

          {/* Bottom Decorative Line */}
          <motion.div
            className="max-w-7xl mx-auto mt-12 h-1 bg-linear-to-r from-transparent via-red-600 to-transparent"
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: "100%", opacity: 1 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
          />
        </section>
        <section className="bg-gray-100 py-20">
          {/* ===== Heading ===== */}
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-6 mb-2">
              <div className="flex items-center">
                <span className="w-10 h-0.5 bg-red-600 mr-1"></span>
                <span className="w-2 h-2 bg-red-600 rounded-full"></span>
              </div>
              {/* CENTER TEXT */}
              <span className="text-sm font-semibold tracking-widest text-red-600 uppercase">
                Working Process
              </span>
              {/* RIGHT DECORATION */}
              <div className="flex items-center">
                <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                <span className="w-10 h-0.5 bg-red-600 ml-1"></span>
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-black mt-3">
              How To Work <span className="text-red-600">It</span>
            </h2>
          </div>

          {/* ===== Cards ===== */}
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative bg-[#0b0f14] rounded-2xl  p-6 shadow-xl overflow-hidden"
                >

                  {/* Step Number */}
                  <div className="absolute -top-1 -right-1 bg-red-600 text-white
                text-lg font-bold w-14 h-14 flex items-center justify-center rounded-xl">
                    {item.step}
                  </div>

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-red-600/10 flex items-center justify-center mb-5">
                    <Icon className="text-white w-7 h-7" />
                  </div>

                  {/* Title */}
                  <h3 className="text-white text-lg font-semibold mb-2">
                    {item.title}
                  </h3>

                  {/* Divider */}
                  <div className="w-full h-0.5 border border-dashed bg-red-600 mb-3"></div>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>
        <section className="py-20 bg-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

            {/* ================= LEFT : BEFORE AFTER SLIDER ================= */}
            {/* ================= LEFT : BEFORE AFTER SLIDER ================= */}
            <div className="relative w-full max-w-lg mx-auto ">

              {/* IMAGE CONTAINER */}
              <div className="relative aspect-4/3 bg-[#f2f2f2] overflow-hidden rounded-2xl ">

                {/* AFTER IMAGE (BOTTOM – FULL) */}

                {/* BEFORE IMAGE (TOP – CLIPPED) */}
                <div
                  className="absolute inset-0 bg-[#f2f2f2]  z-10"
                  style={{
                    clipPath: `inset(0 ${100 - position}% 0 0)`
                  }}
                />

                {/* BEFORE IMAGE */}
                <img
                  src={New}
                  alt="Before"
                  className="absolute inset-0 w-full h-full object-contain z-20"
                  style={{
                    clipPath: `inset(0 ${100 - position}% 0 0)`
                  }}
                />
                <img
                  src={crash}
                  alt="After"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* CENTER DIVIDER LINE */}
                <div
                  className="absolute top-0 h-full w-0.5 bg-red-600 z-20"
                  style={{ left: `${position}%` }}
                />

                {/* HANDLE */}
                <div
                  className="absolute top-1/2 z-30"
                  style={{ left: `${position}%`, transform: "translate(-50%, -50%)" }}
                >
                  <div className="w-10 h-10 rounded-full bg-red-600 border-4 border-white shadow-xl flex items-center justify-center gap-1 cursor-ew-resize">
                    <i className="fa-solid fa-caret-left text-white text-xs"></i>
                    <i className="fa-solid fa-caret-right text-white text-xs"></i>
                  </div>
                </div>

                {/* RANGE INPUT */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={position}
                  onChange={(e) => setPosition(Number(e.target.value))}
                  className="absolute inset-0 z-40 opacity-0 cursor-ew-resize"
                />
              </div>

              {/* LABELS */}
              <div className="flex justify-between mt-4 px-2">
                <span className="bg-red-600 text-white text-xs px-3 py-1 rounded">
                  Before
                </span>
                <span className="bg-red-600 text-white text-xs px-3 py-1 rounded">
                  After
                </span>
              </div>
            </div>


            {/* ================= RIGHT : CONTENT ================= */}
            <div>

              <div className="flex items-center justify-center gap-6 mb-2">
                <div className="flex items-center">
                  <span className="w-10 h-0.5 bg-red-600 mr-1"></span>
                  <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                </div>
                {/* CENTER TEXT */}
                <span className="text-sm font-semibold tracking-widest text-red-600 uppercase whitespace-nowrap">
                  From Worn To Wow
                </span>
                {/* RIGHT DECORATION */}
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                  <span className="w-10 h-0.5 bg-red-600 ml-1"></span>
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-black mt-4 mb-4 leading-tight">
                Watch How We Bring <br />
                Life Back To <span className="text-red-600">Your Car.</span>
              </h2>

              <p className="text-red-600  text-sm mb-4">
                “Real results that speak for themselves – see the magic of expert
                care restored to perfection.”
              </p>

              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Instead of pursuing premier testing, sustain high-payoff
                collaboration and idea sharing globally after viral solutions lead
                to edge mindshare. Professional customer service.
              </p>

              {/* Checklist */}
              <ul className="space-y-3 mb-8">
                {[
                  "Full body repair and detailing done",
                  "Dent repaired and polished",
                  "Engine repaired and restored",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-800">
                    <CheckCircle className="text-red-600 w-5 h-5" />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Buttons */}
              <div className="flex flex-wrap items-center gap-6">
                <button className="bg-red-600 hover:bg-red-700 transition text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2">
                  Get Started →
                </button>

                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-red-600 text-white flex items-center justify-center">
                    <Phone size={18} />
                  </div>
                  <div className="text-sm">
                    <p className="text-gray-500">Call Us Now</p>
                    <p className="font-semibold">(88) 574 7546 027</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>
        <section className="py-20 bg-gray-50 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

            {/* LEFT CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >

              <div className="flex items-center justify-center gap-6 mb-2">
                <div className="flex items-center">
                  <span className="w-10 h-0.5 bg-red-600 mr-1"></span>
                  <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                </div>
                {/* CENTER TEXT */}
                <span className="text-sm font-semibold tracking-widest text-red-600 uppercase whitespace-nowrap">
                  Common Questions
                </span>
                {/* RIGHT DECORATION */}
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                  <span className="w-10 h-0.5 bg-red-600 ml-1"></span>
                </div>
              </div>
              <h2 className="text-3xl font-bold mb-8">
                Find Answers To The Most <br />
                <span className="text-red-600">Common Customer Queries</span>
              </h2>

              <div className="space-y-4">
                {faqs.map((item, i) => (
                  <motion.div
                    key={i}
                    className="bg-white rounded-xl shadow-sm overflow-hidden"
                    layout
                  >
                    <button
                      onClick={() => setActive(active === i ? null : i)}
                      className="w-full flex justify-between items-center px-6  py-4 text-left font-medium "
                    >
                      {item.q}
                      <span className="w-12 h-8  lg:w-8 lg:h-8 flex items-center justify-center rounded-full bg-red-600 text-white">
                        {active === i ? "−" : "+"}
                      </span>
                    </button>

                    <AnimatePresence>
                      {active === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4 }}
                          className="px-6 pb-4 text-gray-600"
                        >
                          {item.a}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT IMAGE */}
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative hidden lg:block"
            >
              <img src={man} alt="Question Man" className="mx-auto relative z-10" />

              {/* QUESTION MARKS */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute -top-8 left-1/2 -translate-x-1/2 text-red-500 text-5xl font-bold"
              >
                ???
              </motion.div>

              {/* CARS */}
              <img
                src={cars}
                alt="Cars"
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full"
              />
            </motion.div>

          </div>
        </section>
        <div className="w-full  p-4  ">
          <motion.section
            id="reviews"
            className="scroll-mt-24"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="w-full py-1">
              <motion.h2
                className="text-3xl md:text-4xl font-bold text-center mb-10 md:mb-16 text-black"
                variants={fadeUp}
              >
                CUSTOMER <span className="text-red-600">REVIEW</span>
              </motion.h2>
              <motion.div
                className="relative max-w-7xl mx-auto px-4 md:px-8"
                variants={fadeUp}
              >
                {/* LEFT ARROW */}

                <Swiper

                  modules={[Navigation, Pagination, Autoplay]}
                  loop
                  autoplay={{ delay: 2500, disableOnInteraction: false }}
                  spaceBetween={30}
                  slidesPerView={1}
                  onBeforeInit={(swiper) => {
                    swiper.params.navigation.prevEl = prevRef.current;
                    swiper.params.navigation.nextEl = nextRef.current;
                  }}
                  navigation={{
                    prevEl: prevRef.current,
                    nextEl: nextRef.current,
                  }}
                  breakpoints={{
                    640: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                  }}
                >
                  {testimonials.map((item, index) => (
                    <SwiperSlide key={`${item.name}-${index}`} className="flex justify-center p-2">
                      <motion.div
                        className="testimonial-card h-full relative bg-gray-500 rounded-xl px-6 pt-14 pb-6 shadow-md max-w-sm w-full"
                        variants={scaleUp}
                        whileHover={{
                          scale: 1.03,
                          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {/* 🔴 RED CORNERS */}
                        <span className="corner tr"></span>
                        <span className="corner bl"></span>

                        {/* 👤 AVATAR */}
                        <motion.div
                          className="absolute -top-1 left-1/2 -translate-x-1/2"
                          initial={{ y: -20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <motion.img
                            src={item.image}
                            alt={item.name}
                            className="w-13 h-13 mt-3 rounded-full border-4 border-white shadow"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            transition={{ duration: 0.3 }}
                          />
                        </motion.div>

                        {/* NAME */}
                        <motion.h3
                          className="tell-name"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: index * 0.1 + 0.1 }}
                        >
                          {item.name}
                        </motion.h3>

                        {/* TEXT */}
                        <motion.p
                          className="tell-text"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: index * 0.1 + 0.2 }}
                        >
                          {item.short}
                        </motion.p>

                        {/* 👉 Read More / Less */}
                        <motion.button
                          onClick={() => setOpenReview(item)}
                          className="mt-3 text-sm text-red-600 font-medium hover:underline block mx-auto"
                          whileHover={{ scale: 1.05, x: 2 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          Read more
                        </motion.button>

                        {/* ⭐ STARS */}
                        <motion.div
                          className="tell-stars"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: index * 0.1 + 0.3 }}
                        >
                          {[...Array(5)].map((_, i) => (
                            <motion.span
                              key={i}
                              className={i < item.rating ? "" : "opacity-30"}
                              whileHover={{ scale: 1.2, color: "#fbbf24" }}
                            >
                              ★
                            </motion.span>
                          ))}
                        </motion.div>
                      </motion.div>
                    </SwiperSlide>
                  ))}
                </Swiper>

                {openReview && (
                  <motion.div
                    className="fixed inset-0 z-999 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* BACKDROP */}
                    <motion.div
                      className="absolute inset-0 bg-black/90"
                      onClick={() => setOpenReview(null)}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    />

                    {/* MODAL CARD */}
                    <motion.div
                      className="relative w-[90%] max-w-4xl bg-white border-2 border-gray-500 rounded-2xl px-10 py-12 text-black"
                      initial={{ scale: 0.8, opacity: 0, y: 50 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      transition={{ type: "spring", damping: 20 }}
                    >
                      {/* CLOSE */}
                      <motion.button
                        onClick={() => setOpenReview(null)}
                        className="absolute top-4 right-5 text-2xl hover:text-yellow-400"
                        whileHover={{ scale: 1.2, rotate: 90 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        ✕
                      </motion.button>

                      <span className="corner tr "></span>
                      <span className="corner bl"></span>

                      {/* TITLE */}
                      <h2 className="text-center text-gray-700 tracking-widest mb-6">
                        CUSTOMER <span className="text-red-500">REVIEW</span>
                      </h2>

                      {/* STARS */}
                      <motion.div
                        className="flex justify-center text-yellow-400 text-2xl mb-6"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring" }}
                      >
                        {[...Array(5)].map((_, i) => (
                          <motion.span
                            key={i}
                            className={i < openReview.rating ? "" : "opacity-30"}
                            whileHover={{ scale: 1.3, rotate: 5 }}
                          >
                            ★
                          </motion.span>
                        ))}
                      </motion.div>

                      {/* FULL TEXT */}
                      <motion.p
                        className="text-center text-lg leading-relaxed max-w-3xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        {openReview.full}
                        <motion.div
                          className="absolute -top-3  left-1/2 -translate-x-1/2"
                          initial={{ y: -20 }}
                          animate={{ y: 0 }}
                          transition={{ delay: 0.4 }}
                        >
                          <img
                            src={openReview.image}
                            alt={openReview.name}
                            className="w-13 h-13 mt-3 rounded-full border-4 border-white shadow"
                          />
                        </motion.div>
                      </motion.p>

                      {/* NAME */}
                      <motion.p
                        className="text-center mt-8 text-lg font-semibold"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        {openReview.name}
                      </motion.p>
                    </motion.div>
                  </motion.div>
                )}

                {/* BOTTOM ARROWS */}
                <motion.div
                  className="flex justify-center items-center gap-4 mt-8"
                  variants={fadeUp}
                >
                  <motion.button
                    ref={prevRef}
                    className="bg-white border border-red-600 text-red-600
                                                w-10 h-10 rounded-full shadow
                                                flex items-center justify-center
                                                hover:bg-red-600 hover:text-white transition"
                    whileHover={{ scale: 1.2, x: -3, backgroundColor: "#dc2626", color: "white" }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <i className="fa-solid fa-angle-left"></i>
                  </motion.button>

                  <motion.button
                    ref={nextRef}
                    className="bg-red-600 text-white
                                                w-10 h-10 rounded-full shadow
                                                flex items-center justify-center
                                                hover:scale-110 transition"
                    whileHover={{ scale: 1.2, x: 3 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <i className="fa-solid fa-angle-right"></i>
                  </motion.button>
                </motion.div>
              </motion.div>
            </div>
          </motion.section>
        </div>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-6 mb-2">
              <div className="flex items-center">
                <span className="w-10 h-0.5 bg-red-600 mr-1"></span>
                <span className="w-2 h-2 bg-red-600 rounded-full"></span>
              </div>
              {/* CENTER TEXT */}
              <span className="text-sm tracking-widest text-red-600 font-semibold uppercase">
                Our Blog
              </span>
              {/* RIGHT DECORATION */}
              <div className="flex items-center">
                <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                <span className="w-10 h-0.5 bg-red-600 ml-1"></span>
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-3 mb-14">
              Discover Tips & Trends In <br />
              Our Car <span className="text-red-600">Care Blog.</span>
            </h2>

            {/* BLOG GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

              {blogs.map((blog) => (
                <div
                  key={blog.id}
                  className="bg-white rounded-xl border shadow-sm overflow-hidden
                     hover:-translate-y-2 hover:shadow-xl transition duration-300"
                >

                  {/* IMAGE */}
                  <div className="relative">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-56 object-cover"
                    />

                    {/* DATE BADGE */}
                    <div className="absolute bottom-3 right-3 bg-red-600 text-white
                            rounded-md px-3 py-2 text-xs font-semibold leading-tight">
                      <span className="block text-lg">{blog.date}</span>
                      {blog.month}
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="p-6 text-left">

                    {/* META */}
                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                      <span className="flex items-center gap-1">
                        <i className="fa-solid fa-user text-red-600"></i> Admin
                      </span>
                      <span className="flex items-center gap-1">
                        <i className="fa-solid fa-comment text-red-600"></i> Comment
                      </span>
                    </div>

                    {/* TITLE */}
                    <h3 className="font-bold text-lg mb-3 leading-snug">
                      {blog.title}
                    </h3>

                    {/* DESCRIPTION */}
                    <p className="text-sm text-gray-600 mb-4">
                      {blog.desc}
                    </p>

                    {/* READ MORE */}
                    <button className="text-sm font-semibold text-black group">
                      Read More
                      <span className="inline-block ml-1 group-hover:translate-x-1 transition">
                        →
                      </span>
                    </button>

                  </div>
                </div>
              ))}

            </div>
          </div>
        </section>
        <section className="w-full flex flex-col items-center justify-center py-16 bg-gray-100">
          <div className="flex items-center justify-center gap-6 mb-8">
            <div className="flex items-center">
              <span className="w-10 h-0.5 bg-red-600 mr-1"></span>
              <span className="w-2 h-2 bg-red-600 rounded-full"></span>
            </div>
            {/* CENTER TEXT */}
            <span className="text-sm tracking-widest text-red-600 font-semibold uppercase">
              Book Appointment
            </span>
            {/* RIGHT DECORATION */}
            <div className="flex items-center">
              <span className="w-2 h-2 bg-red-600 rounded-full"></span>
              <span className="w-10 h-0.5 bg-red-600 ml-1"></span>
            </div>
          </div>
          {/* MAIN CARD */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative w-full max-w-6xl bg-red-600 rounded-2xl overflow-hidden shadow-2xl p-10"
          >

            {/* BACKGROUND DESIGN */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_left,white,transparent_60%)]"></div>

            <div className="relative grid md:grid-cols-2 gap-10 items-center">

              {/* LEFT IMAGE */}
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="hidden md:block"
              >
                <img
                  src={mechanic}
                  alt="Mechanic"
                  className="w-full max-h-105 object-contain"
                />
              </motion.div>

              {/* RIGHT FORM */}
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-white"
              >
                <p className="uppercase tracking-widest text-sm mb-2">
                  Book Appointment
                </p>

                <h2 className="text-3xl font-bold mb-6">
                  Book Now An Appointment
                </h2>

                <form className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  <input
                    type="text"
                    placeholder="Full Name"
                    className="p-3 rounded-lg bg-red-500 placeholder-white outline-none focus:ring-2 focus:ring-white"
                  />

                  <input
                    type="email"
                    placeholder="Email Address"
                    className="p-3 rounded-lg bg-red-500 placeholder-white outline-none focus:ring-2 focus:ring-white"
                  />

                  <input
                    type="text"
                    placeholder="Phone Number"
                    className="p-3 rounded-lg bg-red-500 placeholder-white outline-none focus:ring-2 focus:ring-white"
                  />

                  <input
                    type="date"
                    className="p-3 rounded-lg bg-red-500 text-white outline-none focus:ring-2 focus:ring-white"
                  />

                  <select
                    className="p-3 rounded-lg bg-red-500 text-white outline-none focus:ring-2 focus:ring-white md:col-span-2"
                  >
                    <option>Type Of Service</option>
                    <option>Oil Change</option>
                    <option>Car Repair</option>
                    <option>Car Wash</option>
                  </select>

                  {/* BUTTON */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="md:col-span-2 bg-black hover:bg-gray-900 transition text-white py-3 rounded-full font-semibold"
                  >
                    Appointment Now →
                  </motion.button>

                </form>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </motion.section>
      <Footer />
    </div>
  );
}
