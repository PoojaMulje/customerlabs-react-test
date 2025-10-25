import React, { useState } from "react";
import Popup from "./components/Popup";
import "./App.css";

function App() {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="App">
      <button className="save-btn" onClick={() => setShowPopup(true)}>
        Save Segment
      </button>

      {showPopup && <Popup onClose={() => setShowPopup(false)} />}
    </div>
  );
}

export default App;

