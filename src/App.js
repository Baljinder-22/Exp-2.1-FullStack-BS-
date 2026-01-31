import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const maxLength = 100;

  const getCountClass = () => {
    if (text.length > maxLength) {
      return "count danger";
    } else if (text.length >= maxLength * 0.7) {
      return "count warning";
    } else {
      return "count safe";
    }
  };

  return (
    <div className="container">
      <h2>Live Character Counter</h2>

      <textarea
        placeholder="Start typing..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <p className={getCountClass()}>
        {text.length} / {maxLength} characters
      </p>
    </div>
  );
}

export default App;
