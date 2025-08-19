import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { auth } from "./firebase";
import SigninWithGoogle from "./SigninWithGoogle";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      window.location.href = "/profile";
      console.log("User logged in successfully");
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <div>
        <label>Email : </label>
        <input
          placeholder="Email"
          value={email}
          type="email"
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div>
        <label>Password : </label>
        <input
          placeholder="Password"
          value={password}
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <p>
        New user <a href="/signup">Sign Up</a>
      </p>

      <button type="submit">Login</button>

      <SigninWithGoogle/>
    </form>
  );
};

export default Login;
