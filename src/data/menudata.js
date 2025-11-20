import Filet from "../assets/Filet.jpg";
import Classi from "../assets/Classi.jpg";
import Blanc from "../assets/Blanc.jpg";
import nachos from "../assets/nachos.jpg";
import pancakes from "../assets/pancakes.jpg";
import omelette from "../assets/omelette.jpg";
import avocadoToast from "../assets/avocado-toast.jpg";
import chapel from "../assets/chapel.jpg";

// ✅ Just export the data directly (no function needed)
const menuData = [
  { id: 1, name: "Classic Pancakes", price: 9.5, image: pancakes },
  { id: 2, name: "Cheese Omelette", price: 8.2, image: omelette },
  { id: 3, name: "Avocado Toast", price: 10.0, image: avocadoToast },
  { id: 4, name: "French Toast", price: 11.5, image: Classi },
  { id: 5, name: "Supreme Nachos", price: 12.75, image: nachos },
  { id: 6, name: "Assiette De Fromages", price: 14.95, image: Blanc },
  { id: 7, name: "Filet De Saumon", price: 15.95, image: Filet },
  { id: 8, name: "Chicken Caesar Salad", price: 12.5, image: chapel },
  { id: 9, name: "Beef Burger Deluxe", price: 13.95, image: nachos },
  { id: 10, name: "Margherita Pizza", price: 11.75, image: Classi },
  { id: 11, name: "Shrimp Pasta", price: 16.2, image: Filet },
  { id: 12, name: "Grilled Sandwich", price: 10.5, image: pancakes },
  { id: 13, name: "Ribeye Steak", price: 22.0, image: Filet },
  { id: 14, name: "Lobster Risotto", price: 25.5, image: Blanc },
  { id: 15, name: "Seafood Paella", price: 20.75, image: chapel },
  { id: 16, name: "Grilled Chicken & Wine", price: 18.5, image: Classi },
  { id: 17, name: "Stuffed Bell Peppers", price: 15.2, image: nachos },
  { id: 18, name: "Mushroom Alfredo", price: 14.0, image: avocadoToast },
];

export default menuData;
