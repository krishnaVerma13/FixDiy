import React from "react";

function Furnitures() {
    return (
        <div>
            <div className="max-w-4xl mx-auto p-6 bg-white shadow-2xl rounded-2xl space-y-6 text-gray-800 text-base sm:text-lg leading-relaxed">
                <h2 className="text-3xl font-bold text-indigo-700">Fixing Peeling Paint or Veneer</h2>
                <p>If your furniture’s paint or veneer is peeling, follow these steps:</p>

                <h3 className="text-xl font-semibold text-indigo-600 mt-4">For Painted Furniture:</h3>
                <ol className="list-decimal pl-6 space-y-2">
                    <li>
                        <span className="font-medium">Remove Loose Paint –</span> Use a scraper or sandpaper (120–180 grit) to remove peeling areas.
                    </li>
                    <li>
                        <span className="font-medium">Smooth the Surface –</span> Sand the entire area to blend the edges. Wipe off dust with a damp cloth.
                    </li>
                    <li>
                        <span className="font-medium">Apply Primer (If Necessary) –</span> Use a wood primer if repainting, especially for high-moisture areas.
                    </li>
                    <li>
                        <span className="font-medium">Repaint & Seal –</span> Apply matching paint in thin layers, letting each layer dry. Use a clear polyurethane or wax sealant for protection.
                    </li>
                </ol>

                <h3 className="text-xl font-semibold text-indigo-600 mt-4">For Peeling Veneer or Laminate:</h3>
                <ol className="list-decimal pl-6 space-y-2">
                    <li>
                        <span className="font-medium">Re-glue Loose Veneer –</span> Apply wood glue under the loose veneer and press it down. Use a heavy book or clamp to hold it in place until dry.
                    </li>
                    <li>
                        <span className="font-medium">Replace Missing Veneer –</span> Cut a matching piece of veneer and glue it in place. Sand and stain the area to blend.
                    </li>
                </ol>

                <h2 className="text-3xl font-bold text-emerald-700 mt-8">Fixing Fading Wood Furniture</h2>
                <p>Sunlight and wear can cause wood to fade. Here’s how to restore the color:</p>

                <h3 className="text-xl font-semibold text-emerald-600 mt-4">For Faded Stained Wood:</h3>
                <ol className="list-decimal pl-6 space-y-2">
                    <li>
                        <span className="font-medium">Clean the Surface –</span> Use mild soap and water to remove dirt. Dry with a clean cloth.
                    </li>
                    <li>
                        <span className="font-medium">Apply Wood Restorer or Oil –</span> Use wood restorer (for minor fading) or a natural oil (like tung or linseed oil). Rub it in with a cloth and let it absorb.
                    </li>
                    <li>
                        <span className="font-medium">Re-stain If Needed –</span> If fading is severe, sand lightly and apply a matching stain. Let it dry, then seal with a polyurethane or wax finish.
                    </li>
                </ol>

                <h3 className="text-xl font-semibold text-emerald-600 mt-4">For Faded Painted Furniture:</h3>
                <ol className="list-decimal pl-6 space-y-2">
                    <li>
                        <span className="font-medium">Clean the Surface –</span> Use a damp cloth to remove dust and grime.
                    </li>
                    <li>
                        <span className="font-medium">Buff with a Polish or Wax –</span> Apply furniture wax to revive shine.
                    </li>
                    <li>
                        <span className="font-medium">Repaint If Necessary –</span> Lightly sand, apply primer, and repaint with matching color.
                    </li>
                </ol>
            </div>

        </div>
    )
}

export default Furnitures;