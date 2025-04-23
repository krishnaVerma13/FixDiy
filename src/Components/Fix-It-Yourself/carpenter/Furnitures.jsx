import React from "react";

function Furnitures() {
    return (
        <div>
               <div className="max-w-4xl mx-auto px-4 py-8 text-black space-y-6">
      {/* Tools Section */}
      <div className="text-start">
        <h1 className="text-3xl font-bold text-center mb-6">Fixing Peeling Paint or Fading Furniture</h1>
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4">🛠️ Tools Required</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>Scraper or Sandpaper (120–180 grit)</li>
            <li>Damp Cloth</li>
            <li>Wood Primer (If repainting)</li>
            <li>Matching Paint</li>
            <li>Clear Polyurethane or Wax Sealant</li>
            <li>Wood Glue</li>
            <li>Heavy Book or Clamp</li>
            <li>Matching Veneer (For replacement)</li>
            <li>Wood Stain</li>
            <li>Wood Restorer or Natural Oil (Tung or Linseed Oil)</li>
            <li>Furniture Wax</li>
            <li>Paintbrush</li>
            <li>Sanding Block or Sandpaper (For re-staining)</li>
            <li>Clean Cloth</li>
          </ul>
        </div>
      </div>

      {/* Steps Section */}
      <div className="space-y-8">
        <div className="bg-gray-100 p-5 rounded-lg shadow-sm border-l-4 border-black">
          <h2 className="text-xl font-semibold text-black mb-2">🎨 Fixing Peeling Paint or Veneer</h2>
          <h3 className="text-xl font-semibold">For Painted Furniture:</h3>
          <ol className="list-decimal list-inside space-y-1">
            <li>Remove Loose Paint using scraper or sandpaper (120–180 grit).</li>
            <li>Sand the area smooth and wipe with a damp cloth.</li>
            <li>Apply Primer if repainting.</li>
            <li>Repaint in thin layers and seal with polyurethane or wax.</li>
          </ol>
          <h3 className="text-xl font-semibold">For Peeling Veneer or Laminate:</h3>
          <ol className="list-decimal list-inside space-y-1">
            <li>Apply glue under loose veneer and clamp.</li>
            <li>Replace missing veneer, sand, and stain to match.</li>
          </ol>
        </div>

        <div className="bg-gray-100 p-5 rounded-lg shadow-sm border-l-4 border-black">
          <h2 className="text-xl font-semibold text-black mb-2">🌞 Fixing Fading Wood Furniture</h2>
          <h3 className="text-xl font-semibold">For Faded Stained Wood:</h3>
          <ol className="list-decimal list-inside space-y-1">
            <li>Clean the surface with mild soap and water.</li>
            <li>Apply wood restorer or oil and let absorb.</li>
            <li>If needed, sand lightly and apply a matching stain, then seal.</li>
          </ol>
          <h3 className="text-xl font-semibold">For Faded Painted Furniture:</h3>
          <ol className="list-decimal list-inside space-y-1">
            <li>Clean with a damp cloth.</li>
            <li>Buff with furniture wax.</li>
            <li>Repaint if necessary after sanding and priming.</li>
          </ol>
        </div>
      </div>

      {/* Safety Tips */}
      <div className="bg-black text-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-white">⚠️ Safety Tips</h2>
        <ul className="list-disc list-inside space-y-1 text-gray-100 pl-4">
          <li>Wear Safety Glasses</li>
          <li>Use Gloves</li>
          <li>Work in a Well-Ventilated Area</li>
          <li>Avoid Inhalation of Dust</li>
          <li>Handle Chemicals Carefully</li>
          <li>Ensure Proper Ventilation</li>
          <li>Test Products in Hidden Area</li>
          <li>Keep Area Clean & Organized</li>
          <li>Use Drop Cloth</li>
          <li>Allow Drying Time</li>
        </ul>
      </div>
    </div>
         </div>
    )
}

export default Furnitures;