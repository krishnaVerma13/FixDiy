import React from "react";

function CreakingSound() {
    return (
        <div>
            <div className="max-w-5xl mx-auto px-4 py-10 text-gray-800 space-y-10 font-sans">
      {/* Tools Section */}
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-3 text-black">🛠️ Tools Required</h1>
        <p className="text-lg text-gray-600 mb-4">Here's what you'll need to stop furniture from creaking:</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {["Screwdriver or Wrench", "Toothpicks", "Wood Glue", "Larger Screws", "Beeswax / Candle Wax / Bar Soap", "WD-40 / Machine Oil / Silicone Spray", "Talcum / Baby Powder / Cornstarch", "Furniture Wax or Polish", "Wood Shims or Wedges", "Clamps", "Felt Pads or Rubber Caps", "Rug or Carpet", "Measuring Tape (Optional)"].map((tool, i) => (
            <span key={i} className="bg-black text-white text-sm rounded-full px-3 py-1 text-center">
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* Steps Section */}
      <div className="space-y-8">
        {[{
          title: "1️⃣ Identify the Source of the Creaking",
          content: (
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>Sit, move, or apply pressure to different parts of the furniture to locate the noise.</li>
              <li>Focus on joints, screws, nails, and wooden connections.</li>
            </ul>
          )
        }, {
          title: "2️⃣ Tighten Loose Screws or Nails",
          content: (
            <>
              <p>Use a screwdriver or wrench to tighten any loose screws.</p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li><strong>Toothpick & Glue Trick:</strong> Insert glue-coated toothpicks into the hole, trim, and reinsert the screw.</li>
                <li><strong>Larger Screw:</strong> Replace the old screw with a slightly thicker or longer one.</li>
              </ul>
            </>
          )
        }, {
          title: "3️⃣ Lubricate Moving Parts",
          content: (
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li><strong>Wood Joints:</strong> Use beeswax, candle wax, or bar soap to lubricate rubbing wooden parts.</li>
              <li><strong>Metal Hinges or Screws:</strong> Apply WD-40, machine oil, or silicone spray to stop metal-on-metal friction.</li>
            </ul>
          )
        }, {
          title: "4️⃣ Reduce Wood-on-Wood Friction",
          content: (
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>Apply talcum powder, baby powder, or cornstarch between joints.</li>
              <li>Use wax or furniture polish on areas that rub together.</li>
            </ul>
          )
        }, {
          title: "5️⃣ Fix Gaps in Joints",
          content: (
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>Apply wood glue into the joint and clamp it until dry.</li>
              <li>Use wood shims or wedges to fill in small gaps.</li>
              <li>Reinforce weak joints with brackets or screws.</li>
            </ul>
          )
        }, {
          title: "6️⃣ Cushion Contact Points",
          content: (
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>Add felt pads or rubber caps under legs to prevent uneven pressure.</li>
              <li>Place a rug or carpet under heavy furniture to absorb vibrations.</li>
            </ul>
          )
        }, {
          title: "7️⃣ Test & Maintain",
          content: (
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>After fixing, test the furniture by applying weight.</li>
              <li>Regularly tighten screws, lubricate parts, and check joints to prevent future creaking.</li>
            </ul>
          )
        }].map((step, i) => (
          <div key={i} className="bg-gray-100 p-5 rounded-lg shadow-sm border-l-4 border-black">
            <h2 className="text-xl font-semibold text-black mb-2">{step.title}</h2>
            <div className="text-gray-700 text-base">{step.content}</div>
          </div>
        ))}
      </div>

      {/* Safety Tips */}
      <div className="bg-black text-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-white">⚠️ Safety Tips</h2>
        <ul className="list-disc list-inside space-y-1 text-gray-100 pl-4">
          <li>Wear Safety Glasses</li>
          <li>Use Gloves (When handling lubricants, oils, or wood glue)</li>
          <li>Work in a Well-Ventilated Area (Especially when using WD-40 or machine oils)</li>
          <li>Check for Splinters (When working with wooden furniture)</li>
          <li>Use Tools Properly (Ensure screws or bolts are tightened correctly)</li>
          <li>Avoid Over-Tightening</li>
          <li>Test Lubricants on a Small Area First</li>
          <li>Keep Work Area Clean and Dry</li>
          <li>Use a Dust Mask (When applying powders or sanding)</li>
          <li>Secure Furniture Properly</li>
        </ul>
      </div>
    </div>

        </div>
    )
}

export default CreakingSound;   