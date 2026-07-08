// import CityModal from "../component/citymodel.jsx";
// import SelectGridModal from "../component/SelectgridModal.jsx";
// import { carBrands } from "../data/carBrands";
// import { carModels } from "../data/carModels";
// import petrolImg from "../assets/images/car/petrol.png";
// import dieselImg from "../assets/images/car/diesel.png";
// import cngImg from "../assets/images/car/cng.png";
// // import { fuelIcons } from "../data/carModels";

// export default function ServiceStickyForm({
//   isSticky,
//   isOpen,
//   setIsOpen,
//   selectedCity,
//   setSelectedCity,
//   showBrandModal,
//   setShowBrandModal,
//   selectedBrand,
//   setSelectedBrand,
//   selectedCar,
//   setSelectedCar,
//   showModelModal,
//   setShowModelModal,
//   showFuelModal,
//   setShowFuelModal,
//   setSelectedFuel,
//   selectedFuel,
//   //  carModels,

// }) {
//   const fuelIcons = {
//     Petrol: petrolImg,
//     Diesel: dieselImg,
//     CNG: cngImg,
//   };
//   return (
//     <div className="relative lg:col-span-3">
//       <div
//         className={`
//     bg-white p-6 rounded-xl shadow-2xl transition-all duration-500
//     w-[360px]
//     ${isSticky ? "lg:fixed lg:top-34" : "relative"}
//   `}
//         style={
//           isSticky
//             ? { right: "calc((90vw - 1280px)/2)" }
//             : {}
//         }
//       >


//         <h2 className="text-2xl font-bold">
//           <span className="text-red-600">Experience The Best</span><br />
//           <span className="text-[#003399]">Car Services</span>
//         </h2>

//         <p className="mt-3">Get instant quotes for your car service</p>

//         {/* FORM */}
//         <div className="mt-5 space-y-3">

//           {/* CITY */}
//           <div className="relative">
//             <div
//               onClick={() => setIsOpen(true)}
//               className="w-full border p-3 rounded-lg flex justify-between items-center cursor-pointer"
//             >
//               <span className="text-gray-800">
//                 {(selectedCity || "Rajkot").toUpperCase()}
//               </span>
//               <i className="fa-solid fa-chevron-down"></i>
//             </div>
//           </div>

//           {isOpen && (
//             <CityModal
//               onClose={() => setIsOpen(false)}
//               onSelectCity={setSelectedCity}
//             />
//           )}

//           {/* SELECT CAR */}
//           <button
//             onClick={() => setShowBrandModal(true)}
//             className="w-full border p-3 rounded-lg flex justify-between items-center text-left"
//           >
//             <span className="flex items-center gap-2 text-gray-800">
//               {selectedCar?.img && (
//                 <img
//                   src={selectedCar.img}
//                   alt={selectedCar.name}
//                   className="w-6 h-6 object-contain"
//                 />
//               )}

//               {selectedBrand
//                 ? `${selectedBrand} • ${selectedCar?.name || ""}${selectedFuel ? " • " + selectedFuel : ""
//                 }`
//                 : "SELECT YOUR CAR"}
//             </span>

//             <i className="fa fa-angle-down" />
//           </button>


//           {/* MOBILE */}
//           <input
//             type="text"
//             placeholder="ENTER MOBILE NUMBER"
//             className="w-full border p-3 rounded-lg"
//           />

//           <button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold">
//             CHECK PRICES FOR FREE
//           </button>
//         </div>

//         {/* INFO */}
//         <div className="flex justify-between mt-6 text-sm border-t pt-4">
//           <div className="text-center">
//             <p className="font-bold">⭐ 4.0/5</p>
//             <p className="text-xs">150000+ Reviews</p>
//           </div>
//           <div className="text-center">
//             <p className="font-bold">2 Million+</p>
//             <p className="text-xs">Happy Customers</p>
//           </div>
//         </div>
//       </div>



//       {/* BRAND MODAL */}
//       <SelectGridModal
//         open={showBrandModal}
//         onClose={() => setShowBrandModal(false)}
//         title="Select Manufacturer"
//         items={carBrands}
//         selectedValue={selectedBrand}
//         placeholder="Search Brand"
//         onSelect={(brand) => {
//           setSelectedBrand(brand.name);
//           setSelectedCar(null);
//           setSelectedFuel("");
//           // reset model
//           setShowBrandModal(false);        // close brand modal

//           // 🔥 OPEN MODEL MODAL AFTER BRAND
//           setTimeout(() => {
//             setShowModelModal(true);
//           }, 0);
//         }}
//       />
//       <SelectGridModal
//         open={showModelModal}
//         onClose={() => setShowModelModal(false)}
//         title={`Select ${selectedBrand} Model`}
//         items={carModels[selectedBrand] || []}
//         selectedValue={selectedCar}
//         placeholder="Search Model"
//         onSelect={(model) => {
//           setSelectedCar(model);
//           setSelectedFuel("");
//           setShowModelModal(false);

//           // 🔥 OPEN FUEL MODAL
//           setTimeout(() => {
//             setShowFuelModal(true);
//           }, 0);
//         }}

//       />
//       <SelectGridModal
//         open={showFuelModal}
//         onClose={() => setShowFuelModal(false)}
//         title="Select Fuel Type"
//         items={(selectedCar?.fuels || []).map((f) => ({
//           name: f,
//           img: fuelIcons?.[f] || null,
//         }))}
//         selectedValue={selectedFuel}
//         showSearch={false}
//         onSelect={(fuel) => {
//           setSelectedFuel(fuel.name);
//           setShowFuelModal(false);
//         }}
//       />





//     </div>

//   );
// }
