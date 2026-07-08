// layout/Layout.jsx
import { Outlet } from "react-router-dom";
import { useState } from "react";
import Navbar from "../component/Navbar";
// import Footer from "../component/Footer";
import CityModal from "../component/citymodel.jsx";
import Hero from "../component/Hero.jsx";
import { ToastContainer } from "react-toastify";
export default function Layout() {
  const [selectedCity, setSelectedCity] = useState("Rajkot");
  const [isCityModalOpen, setIsCityModalOpen] = useState(false);
  
const [selectedBrand, setSelectedBrand] = useState("");
const [selectedCar, setSelectedCar] = useState(null);
const [selectedFuel, setSelectedFuel] = useState("");
const [openHeroModal, setOpenHeroModal] = useState(false);
  return (
   <div className=" min-h-screen flex flex-col overflow-x-hidden md:overflow-x-visible">
      {/* HEADER */}
      <Navbar
        selectedCity={selectedCity}
        openCityModal={() => setIsCityModalOpen(true)}
         openHeroModal={openHeroModal}
         setOpenHeroModal={setOpenHeroModal}
         selectedCar={selectedCar} 
         selectedBrand ={selectedBrand}
         selectedFuel={selectedFuel}
          setSelectedBrand={setSelectedBrand} 
           setSelectedCar={setSelectedCar} 
            setSelectedFuel={setSelectedFuel} 
         
      />

      {/* MAIN CONTENT (GROWS TO PUSH FOOTER DOWN) */}
      <main className="flex-1 ">
        
       <Outlet
  context={{
    // city
    selectedCity,
    setSelectedCity,
    openCityModal: () => setIsCityModalOpen(true),

    // hero modal
    openHeroModal,
    setOpenHeroModal,

    // car selection
    selectedBrand,
    setSelectedBrand,
    selectedCar,
    setSelectedCar,
    selectedFuel,
    setSelectedFuel,
  }}
/>

      </main>

      {/* FOOTER */}
      {/* <Footer /> */}
       {isCityModalOpen && (
        <CityModal
          onClose={() => setIsCityModalOpen(false)}
          onSelectCity={(city) => {
            setSelectedCity(city);
            setIsCityModalOpen(false);
          }}
          
        />
        
      )}
      
           {/* ✅ TOAST CONTAINER HERE */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
    
  );
}
