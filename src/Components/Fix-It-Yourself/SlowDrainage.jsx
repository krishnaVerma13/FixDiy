import React from "react";

function SlowDrainage (){
    return(<>
      <div className="p-6 bg-gradient-to-r from-blue-100 to-blue-50 rounded-2xl shadow-lg max-w-4xl mx-auto mt-10">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">🛠 Slow Drainage Fix Guide</h1>

      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold mb-4">🧰 Tools Required</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 list-disc pl-5">
            {[
              "Gloves (For handling debris)",
              "Tweezers (For pulling out visible hair and debris)",
              "Drain Snake (For removing deeper clogs)",
              "Baking Soda",
              "White Vinegar",
              "Boiling Water",
              "Plunger",
              "Chemical Drain Cleaner (Non-corrosive, if needed)",
              "Wire Hanger (For a DIY drain snake)",
              "Bucket (To catch water from the P-trap)",
              "Wrench or Pliers (To remove and reattach the P-trap)",
              "Rag or Towel (To clean and dry connections)"
            ].map((item, index) => (
              <li key={index} className="text-gray-700">{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">🛠 1. Remove Surface Debris</h2>
          <p className="text-gray-700">If the drain cover is removable, take it off. Use gloved hands, tweezers, or a drain snake to pull out visible hair and debris.</p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">🧼 2. Use Baking Soda & Vinegar (Eco-Friendly Method)</h2>
          <ol className="list-decimal pl-5 text-gray-700">
            <li>Pour ½ cup of baking soda into the drain.</li>
            <li>Add 1 cup of vinegar and cover the drain (it will fizz).</li>
            <li>Wait 10–15 minutes, then flush with boiling water.</li>
          </ol>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">🪠 3. Plunge the Drain (For Partial Blockages)</h2>
          <ol className="list-decimal pl-5 text-gray-700">
            <li>Fill the sink or tub with a few inches of hot water.</li>
            <li>Place a plunger over the drain and plunge forcefully.</li>
            <li>Repeat until water drains faster.</li>
          </ol>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">🧪 4. Use a Drain Cleaner (For Grease & Soap Build-Up)</h2>
          <p className="text-gray-700">Choose a safe, non-corrosive drain cleaner. Follow instructions carefully, and avoid mixing chemicals.</p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">🔧 5. Snake the Drain (For Stubborn Clogs)</h2>
          <ol className="list-decimal pl-5 text-gray-700">
            <li>Insert a drain snake or straighten a wire hanger into the drain.</li>
            <li>Twist and pull out any blockages.</li>
            <li>Flush with hot water.</li>
          </ol>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">🔩 6. Check & Clean the P-Trap (For Persistent Slow Drainage)</h2>
          <ol className="list-decimal pl-5 text-gray-700">
            <li>Place a bucket under the P-trap (the U-shaped pipe under the sink).</li>
            <li>Unscrew the trap and clean out any debris.</li>
            <li>Reattach and run water to test drainage.</li>
          </ol>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">✅ Prevention Tips</h2>
          <ul className="list-disc pl-5 text-gray-700">
            <li>Use a drain cover to catch hair & debris.</li>
            <li>Avoid pouring grease or coffee grounds down the drain.</li>
            <li>Flush with boiling water weekly to prevent buildup.</li>
          </ul>
        </div>
      </section>

      <div className="my-8 ">
          <p className="text-2xl font-semibold">Lost in the process? Let our step-by-step videos light the way!</p>
          <a 
          href="https://youtu.be/rvJLLK8YQec?si=OpbsE-AqxkRhQoTv" 
          className="text-blue-500 text-lg font-semibold hover:underline " >
            https://youtu.be/rvJLLK8YQec?si=OpbsE-AqxkRhQoTv</a>
        </div>
    </div>
    </>)
}

export default SlowDrainage;