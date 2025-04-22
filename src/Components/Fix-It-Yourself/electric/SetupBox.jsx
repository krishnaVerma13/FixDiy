import React from 'react';

function SetupBox(){
    return (
        <div>
           <div className="max-w-5xl mx-auto p-6 bg-white rounded-2xl shadow-lg space-y-8 text-gray-800">
  {/* Tools Required */}
  <section>
    <h2 className="text-2xl font-bold text-indigo-700 mb-4">🧰 Tools Required</h2>
    <ul className="list-disc list-inside space-y-1 ml-4">
      <li>Screwdriver (Phillips and Flathead)</li>
      <li>Cable Tester (optional, to ensure signal integrity)</li>
      <li>Wire Strippers</li>
      <li>Measuring Tape</li>
      <li>Drill and Drill Bits (if wall mounting is required)</li>
      <li>Wall Brackets/Mounting Kit (if installing the setup box on a wall)</li>
      <li>HDMI or AV Cables (for connecting to TV and other devices)</li>
      <li>Power Extension Cord (if required)</li>
      <li>RCA Cables (if connecting via older connectors)</li>
      <li>Tuner or Satellite Cables (for satellite or cable setups)</li>
      <li>Surge Protector (optional but recommended for electrical safety)</li>
    </ul>
  </section>

  {/* Steps */}
  <section>
    <h2 className="text-2xl font-bold text-indigo-700 mb-4">🔧 Setup Steps</h2>
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-2">1. Unbox the Set-Top Box</h3>
        <p>Carefully unpack the set-top box and check for accessories:</p>
        <ul className="list-disc list-inside ml-4 mt-2">
          <li>The set-top box</li>
          <li>Power cable</li>
          <li>HDMI or AV cables</li>
          <li>Remote control</li>
          <li>Batteries</li>
          <li>User manual or quick start guide</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-2">2. Connect the Set-Top Box to Your TV</h3>
        <p className="font-medium">For HDMI (Modern TVs):</p>
        <ul className="list-disc list-inside ml-4">
          <li>Connect HDMI from set-top box to TV.</li>
          <li>Use HDMI 1/2 input on your TV accordingly.</li>
        </ul>
        <p className="font-medium mt-2">For AV (Older TVs):</p>
        <ul className="list-disc list-inside ml-4">
          <li>Use red, yellow, and white RCA cables.</li>
          <li>Match color ports from box to TV.</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-2">3. Connect to Power</h3>
        <p>Plug in the adapter and ensure the set-top box has power (LED indicator).</p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-2">4. Connect to the Internet (for Smart Boxes)</h3>
        <p className="font-medium">Wired:</p>
        <ul className="list-disc list-inside ml-4">
          <li>Connect Ethernet cable to router and box.</li>
        </ul>
        <p className="font-medium mt-2">Wireless:</p>
        <ul className="list-disc list-inside ml-4">
          <li>Go to settings → Wi-Fi → Select & enter password.</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-2">5. Activate and Pair the Remote</h3>
        <ul className="list-disc list-inside ml-4">
          <li>Insert batteries (if not pre-installed).</li>
          <li>Pairing may happen automatically, or use manual pairing as per manual.</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-2">6. Set TV to the Correct Input</h3>
        <p>Use your TV remote to switch input source (e.g., HDMI 1, AV).</p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-2">7. Complete the On-Screen Setup</h3>
        <ul className="list-disc list-inside ml-4">
          <li>Select language</li>
          <li>Set region and time zone</li>
          <li>Connect or log in to your provider or streaming account</li>
          <li>Allow firmware updates</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-2">8. Activate or Subscribe</h3>
        <p>If required, activate through service provider website or customer care.</p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-2">9. Test the Setup</h3>
        <ul className="list-disc list-inside ml-4">
          <li>Navigate menus</li>
          <li>Check apps/channels</li>
          <li>Test remote functionality</li>
          <li>Adjust picture/sound</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-2">10. Enjoy!</h3>
        <p>Your set-top box is ready for entertainment 🎉</p>
      </div>
    </div>
  </section>

  {/* Tips */}
  <section className="bg-indigo-50 p-4 rounded-xl border border-indigo-200">
    <h3 className="text-xl font-bold text-indigo-700 mb-2">💡 Extra Tips</h3>
    <ul className="list-disc list-inside ml-4 space-y-1 text-indigo-800">
      <li>Use cable ties for neat cable management.</li>
      <li>Ensure proper ventilation around the box.</li>
      <li>Keep your software/firmware up to date.</li>
    </ul>
  </section>

  {/* Safety Tips */}
  <section className="bg-red-50 p-4 rounded-xl border border-red-200">
    <h3 className="text-xl font-bold text-red-600 mb-2">⚠️ Safety Tips</h3>
    <ul className="list-disc list-inside ml-4 space-y-1 text-red-700">
      <li>Turn off power before setup</li>
      <li>Use a voltage tester</li>
      <li>Wear insulated gloves</li>
      <li>Check for overheating</li>
      <li>Keep cables tidy and untangled</li>
      <li>Inspect all electrical connections</li>
      <li>Avoid any contact with water</li>
      <li>Use surge protection</li>
      <li>Ensure grounding</li>
      <li>Use correct tools for each step</li>
      <li>Check TV’s voltage rating</li>
    </ul>
  </section>
</div>

        </div>
    )
}

export default SetupBox;