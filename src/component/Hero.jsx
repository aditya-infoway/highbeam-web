import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import SelectGridModal from "../component/SelectgridModal";
import { carBrands } from "../data/carBrands";
import { carModels, fuelIcons } from "../data/carModels";

import petrolImg from "../assets/images/car/petrol.png";
import dieselImg from "../assets/images/car/diesel.png";
import cngImg from "../assets/images/car/cng.png";
export default function Hero({ mode = "sticky" }) {

  const {
    selectedCity,
    openCityModal,

    selectedBrand,
    setSelectedBrand,
    selectedCar,
    setSelectedCar,
    selectedFuel,
    setSelectedFuel,

    openHeroModal,
    setOpenHeroModal,
  } = useOutletContext();


  // const [isSticky, setIsSticky] = useState(false);

  // modal states
  const [showBrandModal, setShowBrandModal] = useState(false);
  const [showModelModal, setShowModelModal] = useState(false);
  const [showFuelModal, setShowFuelModal] = useState(false);
  const [step, setStep] = useState(null);
  // null | "brand" | "model" | "fuel"

  // selected values



  //  const fuelIcons = {
  //    Petrol: petrolImg,
  //    Diesel: dieselImg,
  //    CNG: cngImg,
  //  };
  // sticky on scroll
//  useEffect(() => {
//   const handleScroll = () => {
//     // Get the hero section element
//     const heroElement = document.querySelector('.relative');
//     if (heroElement) {
//       const heroBottom = heroElement.getBoundingClientRect().bottom;
//       // Only make sticky when hero section is almost out of view
//       setIsSticky(heroBottom < 100);
//     }
//   };

//   // Add a slight delay to ensure DOM is ready
//   setTimeout(() => {
//     handleScroll();
//   }, 100);

//   window.addEventListener("scroll", handleScroll);
//   return () => window.removeEventListener("scroll", handleScroll);
// }, []);
const positionClass =
  mode === "fixed"
    ? "fixed top-35 right-0 z-50"
    : "sticky top-24 ";

  return (
    <div className={positionClass} >
      {/* HERO */}
      <div
        className=""
      // style={{ backgroundImage: `url('/hero.png')` }}
      >
        <div className="absolute  text-black " />

        <div className=" relative h-full flex items-center justify-end px-10 text-black ">
          {/* FORM */}
           <div className="bg-white p-6 border-2 border-dashed border-red-500 rounded-xl w-full max-w-sm hidden sm:block">

            <h2 className="text-2xl font-bold">
              <span className="text-red-600">Experience The Best</span><br />
              <span className="text-[#003399]">Car Services</span>
            </h2>

            <p className="mt-3">Get instant quotes for your car service</p>

            <div className="mt-5 space-y-3">
              {/* CITY */}
              <div
                onClick={openCityModal}
                className="w-full border p-3 rounded-lg flex justify-between cursor-pointer"
              >
                <span>{(selectedCity || "Rajkot").toUpperCase()}</span>
                <i className="fa-solid fa-chevron-down" />
              </div>

              {/* BRAND → MODEL → FUEL */}
              <button
                onClick={() => setShowBrandModal(true)}
                className="w-full border p-3 rounded-lg flex justify-between items-center cursor-pointer"
              >
                <span className="flex items-center gap-2 text-gray-800">
                  {selectedCar?.img && (
                    <img
                      src={selectedCar.img}
                      alt={selectedCar.name}
                      className="w-6 h-6 object-contain"
                    />
                  )}

                  {selectedBrand
                    ? `${selectedBrand} • ${selectedCar?.name || ""}${selectedFuel ? " • " + selectedFuel : ""
                    }`
                    : "SELECT YOUR CAR"}
                </span>
                <i className="fa fa-angle-down" />
              </button>

              {/* MOBILE */}
              <input
                type="text"
                placeholder="ENTER MOBILE NUMBER"
                className="w-full border p-3 rounded-lg"
              />

              <button className="w-full bg-red-600 text-black py-3 rounded-lg font-semibold">
                CHECK PRICES FOR FREE
              </button>
            </div>
            <div className="flex justify-between mt-6 text-sm border-t pt-4">
              <div className="text-center">
                <p className="font-bold">⭐ 4.0/5</p>
                <p className="text-xs">150000+ Reviews</p>
              </div>
              <div className="text-center">
                <p className="font-bold">2 Million+</p>
                <p className="text-xs">Happy Customers</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 1️⃣ BRAND MODAL */}
      <SelectGridModal
        open={showBrandModal}
        onClose={() => setShowBrandModal(false)}
        title="Select Manufacturer"
        items={carBrands}
        selectedValue={{ name: selectedBrand }}
        onSelect={(brand) => {
          setSelectedBrand(brand.name);
          setSelectedCar(null);
          setSelectedFuel("");
          setShowBrandModal(false);
          setTimeout(() => setShowModelModal(true), 0);
        }}
      />

      {/* 2️⃣ MODEL MODAL */}
      <SelectGridModal
        open={showModelModal}
        onClose={() => setShowModelModal(false)}
        title={`Select ${selectedBrand} Model`}
        items={carModels[selectedBrand] || []}
        selectedValue={selectedCar}
        onSelect={(model) => {
          setSelectedCar(model);
          setSelectedFuel("");
          setShowModelModal(false);
          setTimeout(() => setShowFuelModal(true), 0);
        }}
      />

      {/* 3️⃣ FUEL MODAL */}
      <SelectGridModal
        open={showFuelModal}
        onClose={() => setShowFuelModal(false)}
        title="Select Fuel Type"
        showSearch={false}
        items={(selectedCar?.fuels || []).map((fuel) => ({
          name: fuel,
          img: fuelIcons[fuel],
        }))}
        selectedValue={{ name: selectedFuel }}
        onSelect={(fuel) => {
          setSelectedFuel(fuel.name);
          setShowFuelModal(false);
        }}
      />
      {/* 🔥 MOBILE HERO FORM MODAL */}
      {/* 🔥 MOBILE HERO FORM MODAL */}
      {openHeroModal && (
        <div className="md:hidden fixed inset-0 z-50 text-black ">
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

    </div>

  );
}
