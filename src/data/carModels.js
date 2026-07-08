import swift from "../assets/images/car/swift.png"
import baleno from "../assets/images/car/baleno.png"
import dzire from "../assets/images/car/dzire.png"
import wagonr from "../assets/images/car/wagonr.png"
import brezza from "../assets/images/car/brezza.png"
import ertiga from "../assets/images/car/ertiga.png"


import i10 from "../assets/images/car/i10.png"
import i20 from "../assets/images/car/i20.png"
import creta from "../assets/images/car/creta.png"
import verna from "../assets/images/car/verna.png"
import tuscon from "../assets/images/car/tucson.png"

import city from "../assets/images/car/city.png"
import civic from "../assets/images/car/civic.png"
import jazz from "../assets/images/car/jazz.png"
import hrv from "../assets/images/car/hrv.png"

import nexon from "../assets/images/car/nexon.png"
import hexa from "../assets/images/car/hexa.png"
import altroz from "../assets/images/car/altroz.png"
import Tiago from "../assets/images/car/tiago.png"

import petrolImg from "../assets/images/car/petrol.png";
import dieselImg from "../assets/images/car/diesel.png";
import cngImg from "../assets/images/car/cng.png";

export const fuelIcons = {
  Petrol: petrolImg,
  Diesel: dieselImg,
  CNG: cngImg,
};

export const carModels = {
"Maruti Suzuki": [
    { name: "Swift",img:swift,fuels: ["Petrol", "Diesel", "CNG"],fuelIcons},
    { name: "Baleno",img:baleno,fuels: ["Petrol", "Diesel", "CNG"],fuelIcons },
    { name: "Dzire",img:dzire,fuels: ["Petrol", "Diesel", "CNG"],fuelIcons  },
    { name: "WagonR",img:wagonr,fuels: ["Petrol", "Diesel", "CNG"],fuelIcons  },
    { name: "Ertiga",img:ertiga,fuels: ["Petrol", "Diesel", "CNG"] ,fuelIcons },
    { name: "Brezza",img:brezza,fuels: ["Petrol", "Diesel", "CNG"],fuelIcons  },
  ],

  Hyundai: [
    { name: "i10",img:i10,fuels: ["Petrol", "Diesel", "CNG"],fuelIcons  },
    { name: "i20",img:i20,fuels: ["Petrol", "Diesel", "CNG"],fuelIcons  },
    { name: "Creta",img:creta,fuels: ["Petrol", "Diesel", "CNG"],fuelIcons  },
    { name: "Verna",img:verna,fuels: ["Petrol", "Diesel", "CNG"] ,fuelIcons },
    { name: "Tuscon",img:tuscon,fuels: ["Petrol", "Diesel", "CNG"],fuelIcons  },
  ],

  Honda: [
    { name: "City",img:city,fuels: ["Petrol", "Diesel", "CNG"] ,fuelIcons },
    { name: "Civic",img:civic,fuels: ["Petrol", "Diesel", "CNG"] ,fuelIcons },
    { name: "Jazz",img:jazz,fuels: ["Petrol", "Diesel", "CNG"] ,fuelIcons },
    { name: "HR-V",img:hrv,fuels: ["Petrol", "Diesel", "CNG"],fuelIcons  },
  ],

  Tata: [
    { name: "Nexon",img:nexon,fuels: ["Petrol", "Diesel", "CNG"],fuelIcons  },
    { name: "Hexa",img:hexa,fuels: ["Petrol", "Diesel", "CNG"] ,fuelIcons },
    
    { name: "Tiago",img:Tiago,fuels: ["Petrol", "Diesel", "CNG"],fuelIcons  },
    { name: "Altroz",img:altroz,fuels: ["Petrol", "Diesel", "CNG"] ,fuelIcons},
  ],

  Ford: [
    { name: "EcoSport" },
    { name: "Endeavour" },
    { name: "Figo" },
  ],

  Volkswagen: [
    { name: "Polo" },
    { name: "Vento" },
    { name: "Taigun" },
    { name: "Virtus" },
  ],

  Mahindra: [
    { name: "Thar" },
    { name: "XUV300" },
    { name: "XUV700" },
    { name: "Scorpio" },
  ],

  Renault: [
    { name: "Kwid" },
    { name: "Triber" },
    { name: "Kiger" },
  ],

  Chevrolet: [
    { name: "Beat" },
    { name: "Cruze" },
    { name: "Spark" },
  ],

  Audi: [
    { name: "A4" },
    { name: "A6" },
    { name: "Q3" },
    { name: "Q5" },
  ],

  "Hindustan Motors": [
    { name: "Ambassador" },
  ],

  "Force Motors": [
    { name: "Traveller" },
    { name: "Gurkha" },
  ],

  Kia: [
    { name: "Seltos" },
    { name: "Sonet" },
    { name: "Carens" },
  ],

  "Mercedes-Benz": [
    { name: "C-Class" },
    { name: "E-Class" },
    { name: "GLA" },
    { name: "GLE" },
  ],

  Mitsubishi: [
    { name: "Pajero" },
    { name: "Outlander" },
  ],

  Nissan: [
    { name: "Magnite" },
    { name: "Kicks" },
  ],

  Volvo: [
    { name: "XC40" },
    { name: "XC60" },
  ],

  Mini: [
    { name: "Cooper" },
    { name: "Countryman" },
  ],

  Porsche: [
    { name: "911" },
    { name: "Cayenne" },
    { name: "Macan" },
  ],

  "Rolls-Royce": [
    { name: "Phantom" },
    { name: "Ghost" },
  ],

  MG: [
    { name: "Hector" },
    { name: "Astor" },
    { name: "ZS EV" },
  ],

  Lexus: [
    { name: "ES" },
    { name: "NX" },
  ],

  "Land Rover": [
    { name: "Defender" },
    { name: "Discovery" },
  ],

  Lamborghini: [
    { name: "Huracan" },
    { name: "Urus" },
  ],

  Isuzu: [
    { name: "V-Cross" },
    { name: "S-Cab" },
  ],

  Jaguar: [
    { name: "XE" },
    { name: "XF" },
    { name: "F-Pace" },
  ],

  Fiat: [
    { name: "Punto" },
    { name: "Linea" },
  ],

  Ferrari: [
    { name: "Roma" },
    { name: "F8" },
  ],

  Citroen: [
    { name: "C3" },
    { name: "C5 Aircross" },
  ],

  BMW: [
    { name: "3 Series" },
    { name: "5 Series" },
    { name: "X1" },
    { name: "X5" },
  ],

  "Aston Martin": [
    { name: "DB11" },
    { name: "Vantage" },
  ],

  Bentley: [
    { name: "Continental GT" },
    { name: "Bentayga" },
  ],

  BYD: [
    { name: "Atto 3" },
    { name: "Seal" },
  ],

  Skoda: [
    { name: "Octavia" },
    { name: "Slavia" },
    { name: "Kushaq" },
  ],

  Toyota: [
    { name: "Innova" },
    { name: "Fortuner" },
    { name: "Glanza" },
  ],

  Bugatti: [
    { name: "Chiron" },
  ],
};
