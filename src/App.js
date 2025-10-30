import React, { useState } from "react";
import "./App.css";

function App() {
  const [showSurvey, setShowSurvey] = useState(false);
  const [response, setResponse] = useState(null);

  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw9sIa16YyQBSeo_5Mif0qBIp86d5YuB7U0rid-MdoKYKSk-gjRCbgxapoNomRRlaFVfw/exec";

  const handleResponse = async (answer) => {
    setResponse(answer);

 try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify({ answer }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("Response saved to Google Sheet!");
    } catch (error) {
      console.error("Error saving response:", error);
    }
  };

  return (
    <div className="App">
      <div className="landing">
        {!showSurvey ? (
          <button className="survey-btn" onClick={() => setShowSurvey(true)}>
            Take Survey
          </button>
        ) : (
          <div className="survey-box">
            <h2>Would you pay $50 to go to a new local gym?</h2>
            <div className="options">
              <button onClick={() => setResponse("Yes")}>Yes</button>
              <button onClick={() => setResponse("No")}>No</button>
            </div>
            {response && <p>You answered: {response}</p>}
          </div>
        )}
      </div>
    </div>
  );
}


export default App;
