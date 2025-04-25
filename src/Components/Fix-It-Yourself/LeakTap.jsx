import React from "react";
import Wip from "../Work_in_progress/WorkInProgress.jsx";


function LeakTap() {
  return (<>
    <div className="mx-10">
      {/* <div className="flex  my-10">
                <p className="text-4xl font-semibold">Fixing a Leaky or Dripping Tap</p>
            </div> */}

      <div className="p-6 bg-gradient-to-r from-blue-100 to-blue-50 rounded-2xl shadow-lg max-w-4xl mx-auto mt-10">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">Fixing a Leaky or Dripping Tap</h1>

        <section>
          <h2 className="text-2xl font-semibold mb-4">🛠 Tools Required</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Screwdriver or Allen Key</li>
            <li>Wrench or Basin Wrench</li>
            <li>Pliers</li>
            <li>Replacement Washer or Cartridge</li>
            <li>Rubber Washer (Optional)</li>
            <li>Vinegar (For cleaning aerator)</li>
            <li>Cloth or Towel (To prevent water spills)</li>
            <li>Adjustable Spanner (Optional for tightening parts)</li>
            <li>Plumber’s Tape (Teflon Tape) (Optional for additional sealing)</li>
            <li>Bucket or Container (To catch water while disassembling)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">🔧 1. Fixing a Leaky or Dripping Tap</h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Turn Off the Water Supply
              <p className="ml-4">• Locate the stop valve (usually under the sink) and turn it off.</p>
              <p className="ml-4">• Open the tap to drain any remaining water.</p>
            </li>
            <li>Remove the Tap Handle
              <p className="ml-4">• Use a screwdriver or Allen key to remove the handle.</p>
              <p className="ml-4">• Unscrew the decorative cover (if present).</p>
            </li>
            <li>Take Out the Cartridge or Washer
              <p className="ml-4">• For Compression Taps: Remove the rubber washer at the bottom of the valve.</p>
              <p className="ml-4">• For Mixer Taps: Remove the ceramic disc cartridge inside.</p>
            </li>
            <li>Replace the Damaged Washer or Cartridge
              <p className="ml-4">• Get a new washer or cartridge of the same size from a hardware store.</p>
            </li>
            <li>Reassemble & Test
              <p className="ml-4">• Reinstall the parts, tighten everything, and turn the water supply back on.</p>
              <p className="ml-4">• Check if the leak is fixed.</p>
            </li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">🛠 2. Fixing a Loose Tap</h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Turn Off the Water Supply.</li>
            <li>Tighten the Fixing Nut
              <p className="ml-4">• Use a basin wrench to tighten the nut under the sink.</p>
              <p className="ml-4">• If it keeps loosening, add a rubber washer for better grip.</p>
            </li>
            <li>Test the Tap to make sure it's stable.</li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">🛠 3. Fixing Low Water Pressure in a Tap</h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Unscrew the Aerator using pliers.</li>
            <li>Clean the Mesh by soaking it in vinegar to remove limescale.</li>
            <li>Reattach the Aerator and check the water pressure.</li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">🛠 4. Fixing a Tap That Won’t Turn Off</h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Turn Off the Water Supply.</li>
            <li>Disassemble the Tap Handle.</li>
            <li>Replace the Tap Valve or Cartridge.</li>
            <li>Reassemble & Test.</li>
          </ol>
        </section>
        <p>-</p>
        <section>
          <h2 className="text-2xl font-semibold mb-4">✅ Pro Tips for Tap Maintenance</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Check & replace washers every few years.</li>
            <li>Avoid overtightening the tap, as it can damage the washer.</li>
            <li>Use plumber’s tape (Teflon tape) on threads to prevent leaks.</li>
          </ul>
        </section>
        
        <div className="my-8 ">
          <p className="text-2xl font-semibold">Lost in the process? Let our step-by-step videos light the way!</p>
          <a 
          href="https://youtu.be/oku-Nmwn4aU?si=HmqoY4-bbglV37hm" 
          className="text-blue-500 text-lg font-semibold hover:underline " >
            https://youtu.be/oku-Nmwn4aU?si=HmqoY4-bbglV37hm</a>
        </div>
      </div>
    </div>
  </>)
}

export default LeakTap;