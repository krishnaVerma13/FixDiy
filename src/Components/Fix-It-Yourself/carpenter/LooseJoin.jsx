import React from "react";

function LooseJoin() {
    return (
        <div>
             <div className="max-w-5xl mx-auto px-4 py-10 text-gray-800 space-y-10 font-sans">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-3 text-black">🛠️ Tools & Materials</h1>
        <p className="text-lg text-gray-600 mb-4">Here's what you'll need to fix a loose wooden joint:</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {[
            "Wood Glue", "Clamps", "Hammer", "Wood Screws", "Drill",
            "Screwdriver / Drill Driver", "Wood Filler (Optional)", "Saw (Optional)",
            "Sandpaper / Sanding Block", "Measuring Tape", "Wood Dowels (Optional)", "Safety Gear"
          ].map((tool, i) => (
            <span key={i} className="bg-black text-white text-sm rounded-full px-3 py-1 text-center">
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* Steps Section */}
      <div className="space-y-8">
        {[
          {
            title: "Step 1: Inspect the Joint",
            content: "Open and close the door to identify the loose joint. Check if the screws in the hinges or frame are loose."
          },
          {
            title: "Step 2: Tighten Screws",
            content: "Use a screwdriver to tighten any loose screws. If screws keep spinning, continue to the next step."
          },
          {
            title: "Step 3: Reinforce Screw Holes",
            content: (
              <>
                <p className="mb-2">If holes are worn out:</p>
                <ul className="list-disc list-inside ml-4 space-y-2">
                  <li><strong>Toothpick & Glue Method:</strong> Fill the hole with glue-coated toothpicks, let dry, trim excess, then reinsert screw.</li>
                  <li><strong>Larger Screws:</strong> Use longer or thicker screws for a stronger grip.</li>
                </ul>
              </>
            )
          },
          {
            title: "Step 4: Apply Wood Filler",
            content: "If the joint is cracked, apply wood glue or filler, clamp it tight, and let it dry fully."
          },
          {
            title: "Step 5: Replace Hinges/Brackets",
            content: "If damaged, replace the hinges. Use L-brackets or corner braces for added support if necessary."
          },
          {
            title: "Step 6: Test the Door",
            content: "Open and close the door to ensure the joint is fixed properly. Make any final tweaks needed."
          }
        ].map((step, index) => (
          <div key={index} className="bg-gray-100 p-5 rounded-lg shadow-sm border-l-4 border-black">
            <h2 className="text-xl font-semibold text-black mb-2">{step.title}</h2>
            <div className="text-gray-700 text-base">{step.content}</div>
          </div>
        ))}
      </div>

      {/* Safety Tips */}
      <div className="bg-black text-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-white">⚠️ Safety Tips</h2>
        <ul className="list-disc list-inside space-y-1 text-gray-100 pl-4">
          <li>Wear Protective Gear</li>
          <li>Work in a Well-Ventilated Area</li>
          <li>Ensure Proper Lighting</li>
          <li>Use Tools Correctly</li>
          <li>Keep Workspace Clean and Organized</li>
          <li>Check for Electrical Hazards</li>
          <li>Avoid Prolonged Exposure to Dust</li>
          <li>Secure the Workpiece Properly</li>
          <li>Handle Sharp Tools with Care</li>
          <li>Store Tools Safely After Use</li>
        </ul>
      </div>
    </div>


        </div>
    )
}

export default LooseJoin;