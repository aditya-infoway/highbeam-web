import { useState } from "react";
import india from "../assets/images/india.png";
import { cities } from "../data/cities";

export default function CityModal({ onClose, onSelectCity }) {
  const [search, setSearch] = useState("");

  const filteredCities = cities.filter((city) =>
    city.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3"
      onClick={onClose}
    >
      <div
        className="
          bg-white 
          w-[95%] sm:w-[90%] md:w-[80%] lg:w-[60%]
          max-h-[70vh] 
          md:max-h-[90vh] 
          rounded-xl 
          overflow-hidden 
          flex flex-col
          animate-[scaleIn_.50s_ease-out]
        "
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="px-6 py-4 border-b flex justify-between items-start">
          <div>
            <h3 className="text-2xl font-bold text-gray-800">Choose Your City</h3>
            <p className="text-gray-600 text-sm">
              This helps us provide faster service
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-2xl text-gray-700 hover:text-gray-900 transition"
          >
            ×
          </button>
        </div>

        {/* SEARCH */}
        <div className="px-6 pt-4">
          <input
            type="text"
            placeholder="Search city"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>

        {/* COUNTRY */}
        <h4 className="px-6 mt-2 flex items-center gap-2 font-semibold text-gray-700">
          <img src={india} className="w-6 h-6" />
          India
        </h4>

        {/* CITY GRID */}
        <div className="px-6 py-4 overflow-y-auto flex-1">
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
            {filteredCities.length ? (
              filteredCities.map((city) => (
                <button
                  key={city.name}
                  onClick={() => {
                    onSelectCity(city.name);
                    onClose();
                  }}
                  className="flex flex-col items-center hover:bg-gray-100 p-2 rounded transition"
                >
                  <img
                    src={city.img}
                    className="w-12 h-12 object-cover mb-1 rounded-full bg-red-500"
                  />
                  <span className="text-sm text-gray-800">{city.name}</span>
                </button>
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500">
                No city found
              </p>
            )}
          </div>
        </div>

        {/* FOOTER */}
        <div className="border-t py-4 flex justify-center">
          <button className="border px-6 py-2 rounded flex items-center gap-2 hover:bg-gray-100 transition">
            📍 Detect my location
          </button>
        </div>
      </div>
    </div>
  );
}
