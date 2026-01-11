import React, { useState } from "react";

function PasswordGenerator() {
  const [length, setLength] = useState(8);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [password, setPassword] = useState("");

  const generatePassword = () => {
    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    
    if (includeNumbers) {
      chars += "0123456789";
    }

    if (includeSymbols) {
      chars += "!@#$%^&*()_+";
    }

    let generatedPassword = "";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      generatedPassword += chars[randomIndex];
    }

    setPassword(generatedPassword);
  };

  return (
    <div className="container">
      <h2>🔐 Password Generator</h2>

      <label>
        Password Length:
        <input
          type="number"
          value={length}
          min="4"
          max="20"
          onChange={(e) => setLength(parseInt(e.target.value))}
        />
      </label>

      <label>
        <input
          type="checkbox"
          checked={includeNumbers}
          onChange={() => setIncludeNumbers(!includeNumbers)}
        />
        Include Numbers
      </label>

      <label>
        <input
          type="checkbox"
          checked={includeSymbols}
          onChange={() => setIncludeSymbols(!includeSymbols)}
        />
        Include Symbols
      </label>

      <button onClick={generatePassword}>Generate Password</button>

      {password && (
        <div className="output">
          <strong>Password:</strong>
          <p>{password}</p>
        </div>
      )}
    </div>
  );
}

export default PasswordGenerator;
