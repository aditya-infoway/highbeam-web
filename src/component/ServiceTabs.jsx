import { useRef, useEffect } from "react";
import car from "../assets/images/Car.png"
import ac from "../assets/images/ac.png"
import battery from "../assets/images/battery.png"
import tyers from "../assets/images/vehicle.png"
import denting from "../assets/images/touchup.png"
import detailing from "../assets/images/Waxing.png"
import spa from "../assets/images/spa.png"
import inspection from "../assets/images/inspection.png"
import windshield from "../assets/images/windshield.png"
import suspension from "../assets/images/suspension.png"
import insurance from "../assets/images/insurance.png"
import sos from "../assets/images/sos.png"
import clutch from "../assets/images/clutch.png"
const tabs = [
    { id: "car-services", label: "Car Services", img: car },
    { id: "ac-service", label: "AC Service & Repair", img: ac },
    { id: "batteries", label: "Batteries", img: battery },
    { id: "tyres", label: "Tyres & Wheel Care", img: tyers },
    { id: "denting", label: "Denting & Painting", img: denting },
    { id: "detailing", label: "Detailing Services", img: detailing },
    { id: "car-spa-cleaning", label: "Car Spa & Cleaning", img: spa },
    { id: "car-inspections", label: "Car Inspections", img: inspection },
    { id: "windshields-lights", label: "Windshields & Lights", img: windshield },
    { id: "suspension-fitments", label: "Suspension & Fitments", img: suspension },
    { id: "clutch-body-parts", label: "Clutch & Body Parts", img: clutch },
    { id: "insurance-claims", label: "Insurance Claims", img: insurance },
    { id: "sos-service", label: "SOS Service", img: sos },
];

export default function ServiceTabs({ activeTab, setActiveTab }) {
    const scrollRef = useRef(null);
    const tabRefs = useRef({});
    const sidebarRef = useRef(null);
    useEffect(() => {
        if (!activeTab) return;

        const activeEl = tabRefs.current[activeTab];
        const container = sidebarRef.current;

        if (!activeEl || !container) return;

        const elTop = activeEl.offsetTop;
        const elHeight = activeEl.offsetHeight;
        const containerHeight = container.clientHeight;

        // 👇 ONLY sidebar scrolls
        container.scrollTo({
            top: elTop - containerHeight / 2 + elHeight / 2,
            behavior: "smooth",
        });
    }, [activeTab]);

    return (
        <div
            ref={sidebarRef}
            className=" md:sticky md:top-5  lg:w-48  overflow-y-auto md:bg-[#003399] bg-black  lg:bg-[#003399] md:h-[calc(110vh-6rem)] md:rounded-xl  h-80  ">

            <div ref={scrollRef} className="flex flex-col gap-2 overflow-y-auto  p-4" >
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        ref={(el) => (tabRefs.current[tab.id] = el)}
                        onClick={() => setActiveTab(tab.id)}
                        className={`
                            px-4 py-3 rounded-lg transition
                            flex items-center gap-3
                            text-left
                            md:flex-col md:text-center md:gap-1
                            ${activeTab === tab.id
                                ? "bg-red-600 text-white font-bold "
                                : "text-white hover:bg-white/10"
                            }
  `}
                    >
                        <img
                            src={tab.img}
                            className="w-8 h-8 object-contain"
                        />

                        <span className="whitespace-normal">
                            {tab.label}
                        </span>
                    </button>

                ))}
            </div>
        </div>
    );
}
