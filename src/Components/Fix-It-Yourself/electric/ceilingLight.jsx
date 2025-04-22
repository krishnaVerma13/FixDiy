import React from 'react';

function CeilingLight() {
    return(
        <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md text-gray-800 space-y-6">
  <h2 className="text-2xl font-bold text-blue-600 mb-4">1. Installing a Ceiling Light Fixture</h2>

  <div>
    <h3 className="text-xl font-semibold text-gray-700 mb-2">🛠️ Tools Needed:</h3>
    <ul className="list-disc list-inside space-y-1">
      <li>Screwdriver</li>
      <li>Wire strippers</li>
      <li>Voltage tester</li>
      <li>Electrical tape</li>
      <li>Ladder</li>
    </ul>
  </div>

  <div>
    <h3 className="text-xl font-semibold text-gray-700 mb-2">📋 Steps:</h3>

    <div className="space-y-4">
      <div>
        <h4 className="font-semibold text-lg text-blue-500">Step 1: Turn Off Power</h4>
        <ul className="list-disc list-inside pl-4 text-gray-700">
          <li>Switch off the main power from the circuit breaker to avoid electric shock.</li>
          <li>Use a voltage tester to check if the wires are dead.</li>
        </ul>
      </div>

      <div>
        <h4 className="font-semibold text-lg text-blue-500">Step 2: Remove the Old Fixture</h4>
        <ul className="list-disc list-inside pl-4 text-gray-700">
          <li>Unscrew the existing light fixture and carefully disconnect the wires.</li>
          <li>If there is a mounting bracket, remove it unless it is compatible with the new fixture.</li>
        </ul>
      </div>

      <div>
        <h4 className="font-semibold text-lg text-blue-500">Step 3: Connect the Wires</h4>
        <p className="text-gray-700">Match the same color wires from the ceiling to the fixture:</p>
        <ul className="list-disc list-inside pl-6 text-gray-700">
          <li>Black (Live) → Black</li>
          <li>White (Neutral) → White</li>
          <li>Green/Bare Copper (Ground) → Green/Bare Copper</li>
        </ul>
        <p className="mt-1">Twist the wires together and secure with wire connectors or electrical tape.</p>
      </div>

      <div>
        <h4 className="font-semibold text-lg text-blue-500">Step 4: Mount the Fixture</h4>
        <ul className="list-disc list-inside pl-4 text-gray-700">
          <li>Attach the mounting bracket if needed.</li>
          <li>Align the fixture with the bracket and screw it into place.</li>
        </ul>
      </div>

      <div>
        <h4 className="font-semibold text-lg text-blue-500">Step 5: Install the Light Bulb and Cover</h4>
        <ul className="list-disc list-inside pl-4 text-gray-700">
          <li>Screw in the bulb(s) and attach the fixture cover.</li>
        </ul>
      </div>

      <div>
        <h4 className="font-semibold text-lg text-blue-500">Step 6: Restore Power and Test</h4>
        <ul className="list-disc list-inside pl-4 text-gray-700">
          <li>Turn on the circuit breaker and test the light switch.</li>
        </ul>
      </div>
    </div>
  </div>

  <h2 className="text-2xl font-bold text-blue-600 mt-8 mb-4">2. Installing a Light Bulb</h2>
  <div className="space-y-4">
    <div>
      <h4 className="font-semibold text-lg text-blue-500">Step 1: Turn Off the Switch</h4>
      <p className="text-gray-700">Make sure the switch is off before installing.</p>
    </div>
    <div>
      <h4 className="font-semibold text-lg text-blue-500">Step 2: Remove the Old Bulb</h4>
      <p className="text-gray-700">Unscrew the old bulb counterclockwise and dispose of it properly.</p>
    </div>
    <div>
      <h4 className="font-semibold text-lg text-blue-500">Step 3: Screw in the New Bulb</h4>
      <p className="text-gray-700">Insert the new bulb into the socket and turn it clockwise until snug. Avoid over-tightening.</p>
    </div>
    <div>
      <h4 className="font-semibold text-lg text-blue-500">Step 4: Turn On the Switch and Test</h4>
    </div>
  </div>

  <h2 className="text-2xl font-bold text-blue-600 mt-8 mb-4">3. Installing a Tube Light</h2>

  <div>
    <h3 className="text-xl font-semibold text-gray-700 mb-2">🛠️ Tools Needed:</h3>
    <ul className="list-disc list-inside space-y-1">
      <li>Screwdriver</li>
      <li>Ladder</li>
      <li>Wire cutters (if wiring is required)</li>
    </ul>
  </div>

  <div className="space-y-4 mt-4">
    <div>
      <h4 className="font-semibold text-lg text-blue-500">Step 1: Turn Off Power</h4>
      <p className="text-gray-700">Switch off the main power or the light switch.</p>
    </div>
    <div>
      <h4 className="font-semibold text-lg text-blue-500">Step 2: Remove the Old Tube Light</h4>
      <p className="text-gray-700">If replacing an old tube, rotate it slightly to unlock from the holders and pull it out.</p>
    </div>
    <div>
      <h4 className="font-semibold text-lg text-blue-500">Step 3: Install the New Tube Light</h4>
      <p className="text-gray-700">Insert the tube into the holders on both ends. Rotate it slightly until it locks in place.</p>
    </div>
    <div>
      <h4 className="font-semibold text-lg text-blue-500">Step 4: Turn On Power and Test</h4>
      <p className="text-gray-700">Switch on the power and check if the tube light works properly.</p>
    </div>
  </div>

  <div className="mt-8 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
    <h3 className="text-xl font-semibold text-blue-700 mb-2">🔹 Safety Tips:</h3>
    <ul className="list-disc list-inside space-y-1 text-gray-700">
      <li>✅ Always turn off the power before installation.</li>
      <li>✅ Use insulated tools to avoid electric shock.</li>
      <li>✅ If unsure, consult an electrician.</li>
    </ul>
  </div>
</div>

    )
}

export default CeilingLight;