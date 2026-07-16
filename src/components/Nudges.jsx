import { useState } from "react";
import "./Nudges.css";

function Nudges() {

  const [sent, setSent] = useState(false);


  function sendNudge() {
    setSent(true);
  }


  return (
    <div className="nudges-card">

      <div className="nudges-header">
        <h2>Recommended Nudges</h2>
        <p>Support learners who need attention</p>
      </div>


      <div className="nudge-item">

        <div>
          <h3>Aisha K.</h3>
          <p>Has been inactive for 5 days</p>
        </div>


        <button
          onClick={sendNudge}
          className={sent ? "sent" : ""}
          disabled={sent}
        >
          {sent ? "✓ Nudge Sent" : "Send Nudge"}
        </button>

      </div>


    </div>
  );
}


export default Nudges;