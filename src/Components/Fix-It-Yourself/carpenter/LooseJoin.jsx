import React from "react";

function LooseJoin() {
    return (
        <div>
            <div className="max-w-3xl mx-auto p-6 bg-white shadow-xl rounded-2xl space-y-6 text-gray-800 text-base sm:text-lg">
                <h2 className="text-2xl sm:text-3xl font-bold text-indigo-600 mb-4">Step 1: Inspect the Joint</h2>
                <ul className="list-disc pl-6 space-y-1">
                    <li>Open and close the door to identify the loose joint.</li>
                    <li>Check if the screws in the hinges or frame are loose.</li>
                </ul>

                <h2 className="text-2xl sm:text-3xl font-bold text-indigo-600 mt-6">Step 2: Tighten Screws</h2>
                <ul className="list-disc pl-6 space-y-1">
                    <li>Use a screwdriver to tighten any loose screws in the hinges or joint.</li>
                    <li>If screws keep spinning without tightening, move to the next step.</li>
                </ul>

                <h2 className="text-2xl sm:text-3xl font-bold text-indigo-600 mt-6">Step 3: Reinforce Screw Holes (If Needed)</h2>
                <p className="font-semibold">If screws are loose because the hole is worn out:</p>
                <ol className="list-decimal pl-6 space-y-2">
                    <li>
                        <span className="font-medium">Toothpick & Glue Method</span>
                        <ul className="list-disc pl-6 mt-1 space-y-1">
                            <li>Remove the screw.</li>
                            <li>Insert wooden toothpicks (or matchsticks) coated with wood glue into the hole.</li>
                            <li>Let it dry, then trim off the excess and reinsert the screw.</li>
                        </ul>
                    </li>
                    <li>
                        <span className="font-medium">Use Larger Screws</span>
                        <ul className="list-disc pl-6 mt-1 space-y-1">
                            <li>Replace the loose screw with a slightly longer or thicker one for a better grip.</li>
                        </ul>
                    </li>
                </ol>

                <h2 className="text-2xl sm:text-3xl font-bold text-indigo-600 mt-6">Step 4: Apply Wood Filler (If Joint is Cracked)</h2>
                <ul className="list-disc pl-6 space-y-1">
                    <li>If the joint itself is damaged, apply wood glue or wood filler into the cracks.</li>
                    <li>Clamp the joint tightly and let it dry for a few hours.</li>
                </ul>

                <h2 className="text-2xl sm:text-3xl font-bold text-indigo-600 mt-6">Step 5: Replace Hinges or Brackets (If Necessary)</h2>
                <ul className="list-disc pl-6 space-y-1">
                    <li>If hinges are damaged, replace them with new ones.</li>
                    <li>Add L-brackets or corner braces for extra support if required.</li>
                </ul>

                <h2 className="text-2xl sm:text-3xl font-bold text-indigo-600 mt-6">Step 6: Test the Door</h2>
                <ul className="list-disc pl-6 space-y-1">
                    <li>Open and close the door to check if the joint is firm.</li>
                    <li>Make any final adjustments if necessary.</li>
                </ul>
            </div>


        </div>
    )
}

    export default LooseJoin;