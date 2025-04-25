import React from "react";

function CloggedSink (){
    return(<>
    <div className="p-6 bg-gradient-to-r from-blue-100 to-blue-50 rounded-2xl shadow-lg max-w-4xl mx-auto mt-10">
      <h1 className="text-3xl md:text-4xl font-bold mb-8 text-blue-600">🛠 Fixing a Clogged Sink</h1>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">🔧 Tools Required</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 list-disc pl-6">
          {["Gloves or Tweezers", "Baking Soda", "White Vinegar", "Boiling Water", "Plunger", "Chemical Drain Cleaner (Non-corrosive, if needed)", "Drain Snake", "Wire Hanger (DIY drain snake)", "Bucket (For catching water from the P-trap)", "Wrench or Pliers (For removing the P-trap)", "Towel or Rag (For cleaning up water spills)", "Container or Jar (To collect debris from the P-trap)"].map((item, index) => (
            <li key={index} className="text-lg">{item}</li>
          ))}
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">🛠 1. Remove Visible Debris</h2>
        <p className="text-lg leading-relaxed">If the clog is near the drain opening, use gloved hands or tweezers to remove any food particles or hair. Run hot water to check if the blockage is cleared.</p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">🧼 2. Use Baking Soda & Vinegar (Natural Method)</h2>
        <ol className="list-decimal pl-6 text-lg leading-relaxed">
          <li>Pour ½ cup of baking soda down the drain.</li>
          <li>Add 1 cup of vinegar and cover the drain for 10–15 minutes (it will fizz).</li>
          <li>Flush with boiling water to dissolve grease and debris.</li>
        </ol>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">🪠 3. Plunge the Sink (For Moderate Clogs)</h2>
        <ol className="list-decimal pl-6 text-lg leading-relaxed">
          <li>Fill the sink with enough water to cover the plunger’s base.</li>
          <li>Place the plunger over the drain and plunge up and down forcefully.</li>
          <li>Repeat several times, then check if the water drains.</li>
        </ol>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">🧪 4. Use a Chemical Drain Cleaner (For Stubborn Clogs)</h2>
        <p className="text-lg leading-relaxed">Choose a safe, non-corrosive drain cleaner from a hardware store. Follow instructions carefully, and don’t mix different chemicals.</p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">🔧 5. Use a Drain Snake or Wire Hanger (For Deep Clogs)</h2>
        <ol className="list-decimal pl-6 text-lg leading-relaxed">
          <li>Insert a drain snake or straighten a wire hanger.</li>
          <li>Push it into the drain and twist to break up the clog.</li>
          <li>Pull out any debris and flush with hot water.</li>
        </ol>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">🔩 6. Clean the P-Trap (If Drain Is Still Clogged)</h2>
        <ol className="list-decimal pl-6 text-lg leading-relaxed">
          <li>Place a bucket under the P-trap (the U-shaped pipe under the sink).</li>
          <li>Unscrew the trap and remove any trapped debris.</li>
          <li>Reattach the trap and run water to check for leaks.</li>
        </ol>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">✅ Prevention Tips</h2>
        <ul className="list-disc pl-6 text-lg leading-relaxed">
          <li>Use a sink strainer to catch food and debris.</li>
          <li>Avoid pouring grease or oil down the drain.</li>
          <li>Flush with boiling water weekly to prevent buildup.</li>
        </ul>
      </section>

      <div className="my-8 ">
          <p className="text-2xl font-semibold">Lost in the process? Let our step-by-step videos light the way!</p>
          <a 
          href="https://youtu.be/IbTsimyaW5g?si=wPhIHK2__iCWUrh4" 
          className="text-blue-500 text-lg font-semibold hover:underline " >
           https://youtu.be/IbTsimyaW5g?si=wPhIHK2__iCWUrh4</a>
        </div>
    </div>
    </>)
}

export default CloggedSink;