import React from "react";

function Dants() {
    return (
        <div>
            <div className="max-w-5xl mx-auto px-4 py-10 text-gray-800 space-y-10 font-sans">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-3 text-black">🧰 Tools Required</h1>
        <p className="text-lg text-gray-600 mb-4">Gather these items before you start:</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {["Cloth or Paper Towel", "Iron", "Olive Oil & Vinegar", "Walnut or Almond", "Wood Markers or Crayons",
            "Wood Filler or Wax Crayon", "Sanding Block (120-grit)", "Wood Stain or Polish", "Putty Knife",
            "Soft Cloth", "Paintbrush (Optional)"]
            .map((tool, i) => (
              <span key={i} className="bg-black text-white text-sm rounded-full px-3 py-1 text-center">
                {tool}
              </span>
          ))}
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-8">
        <div className="bg-gray-100 p-5 rounded-lg shadow-sm border-l-4 border-black">
          <h2 className="text-xl font-semibold text-black mb-2">🪵 For Dents in Wooden Furniture</h2>
          <p className="mb-2">Dents are compressed wood fibers that can often be raised back.</p>
          <p className="font-semibold mb-1">Method 1: Steam Treatment</p>
          <ul className="list-disc list-inside ml-4 space-y-1 text-gray-700">
            <li>Place a few drops of water on the dent, let it soak for a minute.</li>
            <li>Cover the dent with a damp cloth or paper towel.</li>
            <li>Use a warm iron (medium heat) over the cloth in circular motion for 10–20 seconds.</li>
            <li>Repeat as needed. Check progress.</li>
            <li>Once raised, sand lightly and apply polish or finish.</li>
          </ul>
        </div>

        <div className="bg-gray-100 p-5 rounded-lg shadow-sm border-l-4 border-black">
          <h2 className="text-xl font-semibold text-black mb-2">✍️ For Light Scratches</h2>
          <p className="font-semibold mb-1">Method 1: Olive Oil & Vinegar</p>
          <ul className="list-disc list-inside ml-4 text-gray-700">
            <li>Mix equal parts olive oil and white vinegar.</li>
            <li>Rub mixture into the scratch using a soft cloth.</li>
            <li>Let sit for a few minutes, then buff dry.</li>
          </ul>

          <p className="font-semibold mt-4 mb-1">Method 2: Walnut or Almond</p>
          <ul className="list-disc list-inside ml-4 text-gray-700">
            <li>Rub a walnut or almond directly over the scratch.</li>
            <li>Natural oils help conceal the mark.</li>
          </ul>

          <p className="font-semibold mt-4 mb-1">Method 3: Commercial Markers or Crayons</p>
          <ul className="list-disc list-inside ml-4 text-gray-700">
            <li>Choose a color that matches your wood.</li>
            <li>Fill in the scratch and gently buff.</li>
          </ul>
        </div>

        <div className="bg-gray-100 p-5 rounded-lg shadow-sm border-l-4 border-black">
          <h2 className="text-xl font-semibold text-black mb-2">🪚 For Deep Scratches</h2>
          <p className="font-semibold mb-1">Method 1: Wood Filler or Wax</p>
          <ul className="list-disc list-inside ml-4 text-gray-700">
            <li>Use a filler or wax that matches the wood.</li>
            <li>Fill the scratch, smooth it out, let dry, and buff.</li>
          </ul>

          <p className="font-semibold mt-4 mb-1">Method 2: Sanding & Refinishing</p>
          <ul className="list-disc list-inside ml-4 text-gray-700">
            <li>Lightly sand the scratch area.</li>
            <li>Apply wood stain or polish to match furniture.</li>
            <li>Let dry and buff smooth.</li>
          </ul>
        </div>
      </div>

      {/* Safety Tips */}
      <div className="bg-black text-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-white">🦺 Safety Tips</h2>
        <ul className="list-disc list-inside space-y-1 text-gray-100 pl-4">
          <li>Wear Safety Glasses</li>
          <li>Use Gloves</li>
          <li>Work in a Well-Ventilated Area</li>
          <li>Avoid Hot Surfaces</li>
          <li>Test Products First</li>
          <li>Keep Tools and Materials Organized</li>
          <li>Properly Dispose of Used Cloths</li>
          <li>Use Appropriate Sanding Techniques</li>
        </ul>
      </div>
    </div>
        </div>
    )
}
export default Dants;