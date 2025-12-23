import golf from "../assets/cars/golf.jpg";
import peugeot208 from "../assets/cars/peugeot208.jpg";
import seat1 from "../assets/cars/seat3.jpg";
import dacia from "../assets/cars/dacia.jpg";
import tucson from "../assets/cars/tucson.jpg";
import clio from "../assets/cars/clio.jpg"; 

export const cars = [
  {
    id: 1,
    name: "Volkswagen Golf",
    category: "Sport",
    price: "Sur demande",
    features: ["Clim", "Confort", "Économique"],
    img: golf,
  },
  {
    id: 2,
    name: "Peugeot 208",
    category: "Berline",
    price: "Sur demande",
    features: ["Clim", "Ville", "Économique"],
    img: peugeot208,
  },
  {
    id: 3,
    name: "SEAT",
    category: "Sport",
    price: "Sur demande",
    features: ["Clim", "Confort"],
    img: seat1,
  },
  {
  id: 4,
  name: "Dacia Sandero",
  category: "Berline",
  price: "Sur demande",
  features: ["Clim", "Économique", "Confort"],
  img: dacia,
},
{
  id: 5,
  name: "Hyundai Tucson",
  category: "SUV",
  price: "Sur demande",
  features: ["Clim", "SUV", "Confort", "Familiale"],
  img: tucson,
},
{
  id: 6,
  name: "Renault Clio",
  category: "Berline",
  price: "Sur demande",
  features: ["Clim", "Économique", "Ville"],
  img: clio,
},

];
