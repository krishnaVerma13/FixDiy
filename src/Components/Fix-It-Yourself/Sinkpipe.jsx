import React from "react";

function Sinkpipe(){
    return(<>
     <div className="p-6 bg-gradient-to-r from-blue-100 to-blue-50 rounded-2xl shadow-lg max-w-4xl mx-auto mt-10">
      <h1 className="text-3xl font-bold text-blue-800 mb-6 text-center">🛠️ How to Change Sink Pipes</h1>
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-blue-700 mb-4">🔧 Tools Required</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          {[
            "Adjustable Wrench or Pliers",
            "Bucket (To catch water from the P-trap)",
            "Rag or Towel (For cleaning pipe connections)",
            "New P-Trap Pipe (Replacement pipe)",
            "Slip Nuts and Washers (For the new pipe connections)",
            "Plumber's Tape (Optional, for sealing leaks)",
            "Screwdriver (Optional, for loosening screws on other pipe connections)",
            "Gloves (For protection and cleanliness)"
          ].map((item, index) => (
            <li key={index}>✔ {item}</li>
          ))}
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-blue-700 mb-4">🛠️ Step-by-Step Instructions</h2>
        {[  
          "Turn Off the Water Supply: While it’s not always necessary, it’s a good precaution to turn off the water supply under the sink.",
          "Place a Bucket Under the Pipe: The P-trap (the U-shaped pipe) holds water, so place a bucket underneath to catch any spills.",
          "Loosen & Remove the Old Pipe: Use an adjustable wrench or pliers to unscrew the slip nuts (plastic or metal rings) on both ends of the P-trap. Tip: If the nuts are stuck, gently wiggle the pipe while unscrewing. Remove the pipe and pour out any trapped water.",
          "Clean the Pipe Connection: Wipe the sink drain and wall pipe opening with a rag to remove debris or buildup.",
          "Install the New Pipe: Align the new P-trap with the sink drain and the waste pipe. Slide the slip nuts and washers back in place.",
          "Hand-Tighten the Connections: Secure the slip nuts by hand first, then use a wrench to gently tighten (avoid over-tightening).",
          "Check for Leaks: Turn on the water and let it run for a few minutes. Check for leaks at the joints—if you see drips, tighten slightly or apply plumber’s tape for a better seal."
        ].map((step, index) => (
          <p key={index} className="mb-4"><span className="font-bold">{index + 1}️⃣ </span>{step}</p>
        ))}
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-blue-700 mb-4">✅ Extra Tips:</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          {[
            "Match the size and type (PVC or metal) of the new pipe to the old one.",
            "If replacing a metal pipe, consider switching to PVC for easier maintenance.",
            "Clean your P-trap every few months to prevent clogs."
          ].map((tip, index) => (
            <li key={index}>✔ {tip}</li>
          ))}
        </ul>
      </section>
      <div className="my-8 ">
          <p className="text-2xl font-semibold">Lost in the process? Let our step-by-step videos light the way!</p>
          <a 
          href="https://youtu.be/c7UmMN9_Bys?si=ph5By2gkOUXenUm-" 
          className="text-blue-500 text-lg font-semibold hover:underline " >
           https://youtu.be/c7UmMN9_Bys?si=ph5By2gkOUXenUm-</a>
        </div>
    </div>
    </>)
}

export default Sinkpipe;