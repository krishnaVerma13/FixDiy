import React from "react";

function Dants() {
    return (
        <div>
            <div className="max-w-3xl mx-auto p-6 bg-white shadow-xl rounded-2xl space-y-6 text-gray-800 text-base sm:text-lg">
                <h2 className="text-2xl sm:text-3xl font-bold text-green-700">For Dents in Wooden Furniture</h2>
                <p>Dents are compressed wood fibers that can often be raised back to their original shape.</p>

                <h3 className="text-xl font-semibold text-green-600 mt-4">Method 1: Steam Treatment (For Unfinished or Lightly Finished Wood)</h3>
                <ol className="list-decimal pl-6 space-y-1">
                    <li><span className="font-medium">Dampen the Dent –</span> Place a few drops of water on the dent and let it soak in for a minute.</li>
                    <li><span className="font-medium">Cover with a Cloth –</span> Use a clean, damp cotton cloth or paper towel over the dent.</li>
                    <li><span className="font-medium">Apply Heat –</span> Press a warm iron (set to medium heat) over the cloth in circular motions for 10–20 seconds.</li>
                    <li><span className="font-medium">Repeat if Needed –</span> Check the dent and repeat the process if necessary.</li>
                    <li><span className="font-medium">Sand & Refinish –</span> Once the dent rises, lightly sand the area and apply matching polish or finish.</li>
                </ol>

                <h2 className="text-2xl sm:text-3xl font-bold text-blue-700 mt-6">For Light Scratches</h2>
                <p>If the scratch is shallow and does not penetrate deep into the wood:</p>

                <h3 className="text-xl font-semibold text-blue-600 mt-4">Method 1: Olive Oil & Vinegar</h3>
                <ul className="list-disc pl-6 space-y-1">
                    <li>Mix equal parts olive oil and white vinegar.</li>
                    <li>Apply it to the scratch using a soft cloth and rub it in.</li>
                    <li>Let it sit for a few minutes and buff it with a dry cloth.</li>
                </ul>

                <h3 className="text-xl font-semibold text-blue-600 mt-4">Method 2: Walnut or Almond Rub</h3>
                <ul className="list-disc pl-6 space-y-1">
                    <li>Take a walnut or almond and rub it over the scratch.</li>
                    <li>The natural oils will darken the scratch, making it less visible.</li>
                </ul>

                <h3 className="text-xl font-semibold text-blue-600 mt-4">Method 3: Commercial Wood Markers or Crayons</h3>
                <ul className="list-disc pl-6 space-y-1">
                    <li>Use a furniture touch-up marker or crayon that matches the wood color.</li>
                    <li>Fill in the scratch and buff with a soft cloth.</li>
                </ul>

                <h2 className="text-2xl sm:text-3xl font-bold text-red-700 mt-6">For Deep Scratches</h2>
                <p>If the scratch exposes raw wood beneath:</p>

                <h3 className="text-xl font-semibold text-red-600 mt-4">Method 1: Wood Filler or Wax</h3>
                <ul className="list-disc pl-6 space-y-1">
                    <li>Use wood filler or wax crayon in a matching color.</li>
                    <li>Apply it to the scratch and smooth it out.</li>
                    <li>Let it dry, then buff the surface.</li>
                </ul>

                <h3 className="text-xl font-semibold text-red-600 mt-4">Method 2: Sanding & Refinishing</h3>
                <ul className="list-disc pl-6 space-y-1">
                    <li>Lightly sand the area around the scratch.</li>
                    <li>Apply wood stain or polish that matches the rest of the furniture.</li>
                    <li>Let it dry and buff for a smooth finish.</li>
                </ul>
            </div>

        </div>
    )
}
export default Dants;