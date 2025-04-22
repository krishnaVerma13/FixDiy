import React from "react";

function LooseNails() {
    return (
        <div>
            <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-xl space-y-6 text-gray-800 text-base sm:text-lg leading-relaxed">
                <h2 className="text-3xl font-bold text-orange-600">🔩 Fixing Loose Screws</h2>
                <p>If a screw is loose because the hole is stripped or enlarged:</p>

                <h3 className="text-xl font-semibold text-orange-500 mt-4">Method 1: Toothpick & Glue Trick (For Small Holes)</h3>
                <ol className="list-decimal pl-6 space-y-1">
                    <li>Remove the screw and clean the hole.</li>
                    <li>Insert wooden toothpicks or matchsticks into the hole with wood glue.</li>
                    <li>Let it dry completely, then trim off the excess.</li>
                    <li>Reinsert the screw and tighten it.</li>
                </ol>

                <h3 className="text-xl font-semibold text-orange-500 mt-4">Method 2: Use a Bigger or Longer Screw</h3>
                <ul className="list-disc pl-6 space-y-1">
                    <li>If the hole is too worn out, replace the screw with a slightly thicker or longer one for a better grip.</li>
                </ul>

                <h3 className="text-xl font-semibold text-orange-500 mt-4">Method 3: Use Wood Filler or Epoxy</h3>
                <ol className="list-decimal pl-6 space-y-1">
                    <li>Fill the hole with wood filler or epoxy and let it dry.</li>
                    <li>Drill a pilot hole, then reinstall the screw.</li>
                </ol>

                <h3 className="text-xl font-semibold text-orange-500 mt-4">Method 4: Add a Metal Insert</h3>
                <ul className="list-disc pl-6 space-y-1">
                    <li>If it's a frequently used joint, insert a threaded insert or a dowel to make the connection stronger.</li>
                </ul>

                <h2 className="text-3xl font-bold text-blue-600 mt-8">🔨 Fixing Loose Nails</h2>
                <p>If a nail is loose and won’t stay in place:</p>

                <h3 className="text-xl font-semibold text-blue-500 mt-4">Method 1: Reinforce with Wood Glue</h3>
                <ol className="list-decimal pl-6 space-y-1">
                    <li>Remove the loose nail.</li>
                    <li>Apply wood glue to the hole.</li>
                    <li>Reinsert the nail and gently hammer it back.</li>
                    <li>Let it dry for extra hold.</li>
                </ol>

                <h3 className="text-xl font-semibold text-blue-500 mt-4">Method 2: Use a Larger Nail</h3>
                <ul className="list-disc pl-6 space-y-1">
                    <li>If the nail keeps coming loose, replace it with a slightly thicker or longer nail.</li>
                </ul>

                <h3 className="text-xl font-semibold text-blue-500 mt-4">Method 3: Angle the Nail</h3>
                <ul className="list-disc pl-6 space-y-1">
                    <li>Hammer the nail in at a slight angle for a stronger grip.</li>
                </ul>

                <h3 className="text-xl font-semibold text-blue-500 mt-4">Method 4: Use Screws Instead</h3>
                <ul className="list-disc pl-6 space-y-1">
                    <li>If nails keep loosening, replace them with screws for a more secure hold.</li>
                </ul>
            </div>


        </div>
    )
}

export default LooseNails;