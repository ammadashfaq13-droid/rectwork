import React, { useState } from "react";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signupUser = () => {
    const user = { name, email, password };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Signup successful!");
  };

  return (
    <div className="page">
      <div className="form-container">
        <h2>Signup</h2>

        <div>
          <label>Name</label>
          <input type="text" onChange={(e) => setName(e.target.value)} />
        </div>

        <div>
          <label>Email</label>
          <input type="email" onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div>
          <label>Password</label>
          <input type="password" onChange={(e) => setPassword(e.target.value)} />
        </div>

        <button onClick={signupUser}>Signup</button>
      </div>
    </div>
  );
}

export default Signup;