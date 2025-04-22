import React from 'react';

function FanInstall() {
    return(
        <div>
           <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-md space-y-8 text-gray-800">
  {/* Tools Needed */}
  <section>
    <h2 className="text-2xl font-bold text-blue-700 mb-4">🧰 Tools Needed:</h2>
    <h3 className="font-semibold text-lg mb-2">1. For a Ceiling Fan Installation:</h3>
    <ul className="list-disc list-inside space-y-1 ml-4">
      <li>Screwdriver (Phillips and flathead)</li>
      <li>Ladder</li>
      <li>Power Drill</li>
      <li>Wire Strippers</li>
      <li>Wire Connectors</li>
      <li>Voltage Tester</li>
      <li>Pliers</li>
      <li>Measuring Tape</li>
      <li>Ceiling Fan Mounting Bracket</li>
    </ul>
  </section>

  {/* Steps */}
  <section>
    <h2 className="text-2xl font-bold text-blue-700 mb-4">⚙️ Installation Steps:</h2>
    <div className="space-y-4">
      <div>
        <p className="font-semibold">Step 1: Turn Off Power</p>
        <ul className="list-disc list-inside ml-4">
          <li>Switch off the main power from the circuit breaker.</li>
          <li>Use a voltage tester to confirm that no current is flowing to the wires.</li>
        </ul>
      </div>

      <div>
        <p className="font-semibold">Step 2: Remove the Old Fixture (If Replacing a Light/Fan)</p>
        <ul className="list-disc list-inside ml-4">
          <li>Unscrew and remove the old fan or light fixture.</li>
          <li>Disconnect the wires by loosening the wire connectors.</li>
          <li>Ensure the ceiling electrical box is strong enough to support the new fan.</li>
        </ul>
      </div>

      <div>
        <p className="font-semibold">Step 3: Install the Mounting Bracket</p>
        <ul className="list-disc list-inside ml-4">
          <li>Attach the mounting bracket to the ceiling electrical box using screws.</li>
          <li>Make sure it is firmly secured since it will support the fan’s weight.</li>
        </ul>
      </div>

      <div>
        <p className="font-semibold">Step 4: Assemble the Fan (If Required)</p>
        <ul className="list-disc list-inside ml-4">
          <li>Assemble the fan blades, motor, and downrod if needed.</li>
          <li>Tighten all screws to avoid wobbling after installation.</li>
        </ul>
      </div>

      <div>
        <p className="font-semibold">Step 5: Connect the Wires</p>
        <ul className="list-disc list-inside ml-4">
          <li>Match the wires from the fan to the ceiling wires:</li>
          <ul className="list-[circle] ml-6">
            <li>Black (Live) → Black (Fan Motor Power)</li>
            <li>White (Neutral) → White (Neutral from Ceiling)</li>
            <li>Green/Bare Copper (Ground) → Green/Bare Copper (Ground from Ceiling)</li>
          </ul>
          <li>Use wire connectors or electrical tape to secure the connections.</li>
        </ul>
      </div>

      <div>
        <p className="font-semibold">Step 6: Attach the Fan to the Ceiling</p>
        <ul className="list-disc list-inside ml-4">
          <li>Lift the fan and attach it to the mounting bracket.</li>
          <li>Secure it with screws and make sure it’s balanced.</li>
        </ul>
      </div>

      <div>
        <p className="font-semibold">Step 7: Install the Fan Blades and Light Kit (If Applicable)</p>
        <ul className="list-disc list-inside ml-4">
          <li>Attach fan blades to the motor using screws.</li>
          <li>If your fan has a light kit, connect the wires and install the bulbs.</li>
        </ul>
      </div>

      <div>
        <p className="font-semibold">Step 8: Restore Power and Test</p>
        <ul className="list-disc list-inside ml-4">
          <li>Turn on the power from the circuit breaker.</li>
          <li>Use the fan’s pull chain or wall switch to test functionality.</li>
        </ul>
      </div>
    </div>
  </section>

  {/* Safety Tips */}
  <section className="bg-blue-50 p-4 rounded-md border border-blue-200">
    <h3 className="text-xl font-bold text-blue-600 mb-2">✅ Safety Tips:</h3>
    <ul className="list-disc list-inside space-y-1 text-blue-800">
      <li>✔️ Always turn off the power before starting.</li>
      <li>✔️ Use a strong ceiling box designed for fans.</li>
      <li>✔️ Make sure all screws are tightly secured.</li>
      <li>✔️ If the fan wobbles, check if the blades are balanced.</li>
    </ul>
  </section>
</div>

        </div>
    )
}

export default FanInstall;