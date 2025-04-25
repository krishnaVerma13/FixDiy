import React from "react";

function CloggedShower (){
    return(<>
    <div>
    <div className="p-6 bg-gradient-to-r from-blue-100 to-blue-50 rounded-2xl shadow-lg max-w-4xl mx-auto mt-10">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">🚿 Showerhead Cleaning Guide</h1>

      <section>
        <h2 className="text-2xl font-semibold mb-4">🛠 Tools Required</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Pliers or Wrench</li>
          <li>Cloth (To protect the showerhead and avoid scratches)</li>
          <li>Bowl (For soaking the showerhead in vinegar)</li>
          <li>White Vinegar</li>
          <li>Plastic Bag (If the showerhead cannot be removed)</li>
          <li>Rubber Band (To secure the plastic bag)</li>
          <li>Old Toothbrush (For scrubbing)</li>
          <li>Needle or Pin (For unclogging the nozzles)</li>
          <li>Warm Water (For rinsing the showerhead)</li>
          <li>Adjustable Wrench (Optional, for tightening the showerhead)</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">🛠 1. Remove the Showerhead</h2>
        <ol className="list-decimal list-inside space-y-2 text-gray-700">
          <li>Turn off the water supply.</li>
          <li>Use pliers or a wrench to unscrew the showerhead from the pipe.
            <p className="ml-4">• Wrap a cloth around the nut to avoid scratches.</p>
          </li>
        </ol>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">🧼 2. Soak in Vinegar (Best for Limescale)</h2>
        <ol className="list-decimal list-inside space-y-2 text-gray-700">
          <li>Fill a bowl with white vinegar (enough to submerge the showerhead).</li>
          <li>Soak for 30 minutes to a few hours (or overnight for heavy buildup).</li>
          <li>If the showerhead can’t be removed, tie a plastic bag filled with vinegar around it using a rubber band.</li>
        </ol>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">🪥 3. Scrub & Unclog Nozzles</h2>
        <ol className="list-decimal list-inside space-y-2 text-gray-700">
          <li>Use an old toothbrush to scrub away loosened deposits.</li>
          <li>Use a needle or pin to poke clogged holes.</li>
        </ol>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">🚰 4. Rinse & Reattach</h2>
        <ol className="list-decimal list-inside space-y-2 text-gray-700">
          <li>Rinse the showerhead with warm water.</li>
          <li>Screw it back onto the pipe tightly but not too tight.</li>
          <li>Turn on the water to flush out any remaining debris.</li>
        </ol>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">✅ Prevention Tips</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Clean your showerhead every few months with vinegar.</li>
          <li>Use a water softener if you have hard water.</li>
          <li>Wipe the nozzles weekly to prevent buildup.</li>
        </ul>
      </section>

      <div className="my-8 ">
          <p className="text-2xl font-semibold">Lost in the process? Let our step-by-step videos light the way!</p>
          <a 
          href="https://youtu.be/J7uwCSF8Ym0?si=QteQIiPlOi5nKQi2" 
          className="text-blue-500 text-lg font-semibold hover:underline " >
           https://youtu.be/J7uwCSF8Ym0?si=QteQIiPlOi5nKQi2
           </a>
        </div>

    </div>
    </div>
    </>)
}

export default CloggedShower;