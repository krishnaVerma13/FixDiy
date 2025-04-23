import React from "react";

function LooseNails() {
    return (
        <div>
              <div className="max-w-5xl mx-auto px-4 py-10 text-gray-800 space-y-10 font-sans">
      {/* Tools Section */}
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-3 text-black">🛠️ Tools Required for Fixing Loose Nails or Screws</h1>
        <p className="text-lg text-gray-600 mb-4">Here's what you'll need for the repair:</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {["Toothpicks or Matchsticks", "Wood Glue", "Screwdriver", "Wood Filler or Epoxy", "Drill", "Larger or Thicker Screws", "Threaded Insert or Dowel", "Hammer", "Larger Nails", "Measuring Tape (Optional)", "Clamps (Optional)"].map((tool, i) => (
            <span key={i} className="bg-black text-white text-sm rounded-full px-3 py-1 text-center">
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* Methods Section */}
      <div className="space-y-8">
        <div className="bg-gray-100 p-5 rounded-lg shadow-sm border-l-4 border-black">
          <h2 className="text-xl font-semibold text-black mb-2">🔩 Fixing Loose Screws</h2>
          <div className="text-gray-700 text-base space-y-4">
            <div>
              <h3 className="font-semibold">Method 1: Toothpick & Glue Trick (For Small Holes)</h3>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Remove the screw and clean the hole.</li>
                <li>Insert wooden toothpicks or matchsticks into the hole with wood glue.</li>
                <li>Let it dry completely, then trim off the excess.</li>
                <li>Reinsert the screw and tighten it.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Method 2: Use a Bigger or Longer Screw</h3>
              <p>If the hole is too worn out, replace the screw with a slightly thicker or longer one for a better grip.</p>
            </div>
            <div>
              <h3 className="font-semibold">Method 3: Use Wood Filler or Epoxy</h3>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Fill the hole with wood filler or epoxy and let it dry.</li>
                <li>Drill a pilot hole, then reinstall the screw.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Method 4: Add a Metal Insert</h3>
              <p>If it's a frequently used joint, insert a threaded insert or a dowel to make the connection stronger.</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-100 p-5 rounded-lg shadow-sm border-l-4 border-black">
          <h2 className="text-xl font-semibold text-black mb-2">🔨 Fixing Loose Nails</h2>
          <div className="text-gray-700 text-base space-y-4">
            <div>
              <h3 className="font-semibold">Method 1: Reinforce with Wood Glue</h3>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Remove the loose nail.</li>
                <li>Apply wood glue to the hole.</li>
                <li>Reinsert the nail and gently hammer it back.</li>
                <li>Let it dry for extra hold.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Method 2: Use a Larger Nail</h3>
              <p>If the nail keeps coming loose, replace it with a slightly thicker or longer nail.</p>
            </div>
            <div>
              <h3 className="font-semibold">Method 3: Angle the Nail</h3>
              <p>Hammer the nail in at a slight angle for a stronger grip.</p>
            </div>
            <div>
              <h3 className="font-semibold">Method 4: Use Screws Instead</h3>
              <p>If nails keep loosening, replace them with screws for a more secure hold.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Safety Tips Section */}
      <div className="bg-black text-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-white">⚠️ Safety Tips</h2>
        <ul className="list-disc list-inside space-y-1 text-gray-100 pl-4">
          <li>Wear Safety Glasses</li>
          <li>Use Gloves</li>
          <li>Work in a Well-Ventilated Area (Especially when using wood filler or epoxy)</li>
          <li>Ensure Proper Lighting</li>
          <li>Use Tools Correctly (Avoid using the wrong size screwdriver or hammer)</li>
          <li>Check for Splinters or Sharp Edges</li>
          <li>Ensure Screws or Nails Are Properly Sized</li>
          <li>Avoid Over-Tightening</li>
          <li>Wear a Dust Mask</li>
          <li>Keep Work Area Clean and Organized</li>
        </ul>
      </div>
    </div>

        </div>
    )
}

export default LooseNails;