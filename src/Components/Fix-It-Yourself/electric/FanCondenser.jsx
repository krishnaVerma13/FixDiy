import React from "react";

function FunCondenser() {
    return (
        <div>
            <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-lg text-gray-800 space-y-6">
  <h2 className="text-2xl font-bold text-blue-700">🔧 Fan Capacitor Replacement Guide</h2>

  <div>
    <h3 className="text-lg font-semibold text-blue-600">🛠 Tools and Materials Needed:</h3>
    <ul className="list-disc list-inside mt-2 space-y-1">
      <li>Replacement capacitor (match fan specifications)</li>
      <li>Screwdriver (Phillips or flathead)</li>
      <li>Wrench or pliers (if required for wiring)</li>
      <li>Electrical tape or wire nuts</li>
      <li>Multimeter (optional, for testing the old capacitor)</li>
    </ul>
  </div>

  <div className="space-y-4">
    {[
      "Turn Off Power",
      "Access the Capacitor",
      "Locate the Capacitor",
      "Discharge the Capacitor (Safety First!)",
      "Remove the Old Capacitor",
      "Install the New Capacitor",
      "Check for Proper Installation",
      "Reassemble the Fan",
      "Test the Fan"
    ].map((step, index) => (
      <div key={index}>
        <h4 className="font-semibold text-blue-500">{index + 1}. {step}</h4>
        <p className="text-gray-700 mt-1">
          {{
            0: "Unplug the fan or turn off the breaker. Make sure there is no power before working.",
            1: "Open the fan's casing using a screwdriver. You may need to remove blades depending on the model.",
            2: "Locate the small cylindrical or oval-shaped capacitor attached to the motor.",
            3: "Safely discharge the capacitor by shorting the terminals with an insulated-handled screwdriver. Wait a few minutes afterward.",
            4: "Note wire connections, then disconnect and remove the old capacitor using a screwdriver.",
            5: "Install the new capacitor in the same spot, connect wires properly (check labels like C, F, H), and secure it.",
            6: "Ensure wires are tightly connected and insulated—no loose or exposed wires.",
            7: "Reattach any removed components and close the casing securely.",
            8: "Power on the fan and verify smooth operation. If it doesn’t start, recheck connections."
          }[index]}
        </p>
      </div>
    ))}
  </div>

  <div>
    <h3 className="text-lg font-semibold text-blue-600 mt-6">💡 Additional Tips:</h3>
    <ul className="list-disc list-inside mt-2 space-y-1">
      <li>Check the old capacitor for ratings like voltage and µF (microfarads) to match replacements.</li>
      <li>Take a photo of the original wiring for reference before disconnecting.</li>
      <li>If you're unsure, it's best to contact a certified electrician for safety.</li>
    </ul>
  </div>
</div>

        </div>
    );
}

export default FunCondenser;