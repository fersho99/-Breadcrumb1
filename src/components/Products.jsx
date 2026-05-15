import { useState } from "react";
import Breadcrumb from "./Breadcrumb";

export default function Products() {
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");

  const dogsArray = [
    { size: "S", color: "white", image: "/small-white-dog.jpg", name: "Gigi", age: 1 },
    { size: "M", color: "white", image: "/medium-white-dog.jpg", name: "Tom", age: 2 },
    { size: "L", color: "white", image: "/big-white-dog.jpg", name: "Jake", age: 3 },
    { size: "S", color: "black", image: "/small-black-dog.jpg", name: "Hill", age: 1 },
    { size: "M", color: "black", image: "/medium-black-dog.jpg", name: "Jack", age: 2 },
    { size: "L", color: "black", image: "/big-black-dog.jpg", name: "Jones", age: 3 },
    { size: "S", color: "brown", image: "/small-brown-dog.jpg", name: "Herbert", age: 1 },
    { size: "M", color: "brown", image: "/medium-brown-dog.jpg", name: "Coco", age: 2 },
    { size: "L", color: "brown", image: "/big-brown-dog.jpg", name: "Benny", age: 3 },
  ];

  const filteredDogs = dogsArray.filter((dog) => {
    return (
      (size === "" || dog.size === size) &&
      (color === "" || dog.color === color)
    );
  });

  return (
    <div className="flex flex-col items-center p-2">
      <h1 className="p-4 text-3xl font-bold">Adopt Page</h1>
      <Breadcrumb size={size} color={color} />
      
      <main className="w-full max-w-275 mt-4">
        <div className="relative grid grid-cols-5 gap-4 justify-items-center">
          {filteredDogs.map((dog) => (
            <div key={dog.name} className="w-47.5">
              <div className="w-full h-60 rounded-md overflow-hidden bg-gray-200 shadow-md">
                <img className="w-full h-full object-cover" src={dog.image} alt={dog.name} />
              </div>
              <div className="grid items-center grid-cols-2 gap-1 mt-2 text-xs font-bold">
                <div className="flex items-center gap-1">
                  <span>Name:</span>
                  <p className="text-center text-white bg-orange-900 border rounded p-1 flex-1">{dog.name}</p>
                </div>
                <div className="flex items-center gap-1">
                  <span>Size:</span>
                  <p className="text-center text-orange-900 flex-1">{dog.size}</p>
                </div>
              </div>
            </div>
          ))}

          <div className="absolute -bottom-30 left-0 p-1 text-sm">
            <h2 className="mb-2 font-bold">Filter by</h2>
            <div className="flex items-center mb-4">
              <h3 className="w-12 font-bold">Size:</h3>
              <div className="flex gap-2">
                {["", "S", "M", "L"].map((s) => (
                  <button key={s} onClick={() => setSize(s)} className={`px-3 py-1 rounded-md shadow-sm ${size === s ? "bg-[#b572d6] text-white" : "bg-white"}`}>
                    {s || "All"}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center">
              <h3 className="w-12 font-bold">Color:</h3>
              <div className="flex gap-2">
                {["", "white", "brown", "black"].map((c) => (
                  <button key={c} onClick={() => setColor(c)} className={`px-3 py-1 rounded-md shadow-sm capitalize ${color === c ? "bg-[#b572d6] text-white" : "bg-white"}`}>
                    {c || "All"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}