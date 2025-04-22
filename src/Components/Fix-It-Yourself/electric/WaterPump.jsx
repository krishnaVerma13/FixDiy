import React from "react";

function WaterPump() {
    return(
        <div>
          <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-md text-gray-800 space-y-6">
  <h2 className="text-2xl font-bold mb-4 text-blue-700">Water Pump Replacement Guide</h2>

  <div>
    <h3 className="text-lg font-semibold text-blue-600">🛠 Tools and Materials Needed:</h3>
    <ul className="list-disc list-inside mt-2 space-y-1">
      <li>Replacement water pump (correct size and model)</li>
      <li>Screwdriver (Phillips or flathead)</li>
      <li>Wrench or pliers</li>
      <li>Garden hose or water source</li>
      <li>Towel or cloth</li>
      <li>Bucket or container</li>
      <li>Gloves (optional)</li>
    </ul>
  </div>

  <div className="space-y-4">
    {[
      "Turn Off Power and Water Supply",
      "Drain the Water",
      "Remove the Cooler Cover",
      "Locate the Water Pump",
      "Disconnect the Water Pump",
      "Remove the Old Pump",
      "Install the New Water Pump",
      "Reconnect the Water Lines",
      "Test the New Pump",
      "Check for Leaks",
      "Reassemble the Cooler",
      "Test the Cooler",
    ].map((step, index) => (
      <div key={index}>
        <h4 className="font-semibold text-blue-500">{index + 1}. {step}</h4>
        <p className="text-gray-700 mt-1">
          {{
            0: "Turn off the cooler’s power and water supply to prevent leaks or electric shock.",
            1: "Drain the cooler’s tank and wipe up any spilled water.",
            2: "Remove screws or clips to access the internal parts.",
            3: "Find the pump near the bottom reservoir or on a stand.",
            4: "Detach hoses and power connections carefully. Remember wire positions.",
            5: "Use tools to remove the old pump’s fasteners, then lift it out.",
            6: "Mount the new pump in the same position and secure it properly.",
            7: "Reconnect hoses and wires, ensuring tight and correct placement.",
            8: "Turn on the water and power. Ensure the pump circulates water evenly.",
            9: "Inspect all connections for leaks and tighten if needed.",
            10: "Replace the cooler cover and dry any excess water.",
            11: "Let the cooler run and monitor its performance to ensure success."
          }[index]}
        </p>
      </div>
    ))}
  </div>

  <div>
    <h3 className="text-lg font-semibold text-blue-600 mt-6">💡 Additional Tips:</h3>
    <ul className="list-disc list-inside mt-2 space-y-1">
      <li>Check flow rate compatibility with your cooler model.</li>
      <li>Inspect water distribution pads for clogs or buildup.</li>
      <li>Clean the reservoir and internal parts during the replacement process.</li>
    </ul>
  </div>
</div>

        </div>
    )

}

export default WaterPump;