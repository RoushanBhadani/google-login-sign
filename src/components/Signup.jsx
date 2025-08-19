import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { auth, db } from "./firebase";
import { setDoc, doc } from "firebase/firestore";
const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      const user = auth.currentUser;
      console.log(user);
      if (user) {
        await setDoc(doc(db, "Users", user.uid), {
          email: user.email,
          firstName: fname,
          lastName: lname,
          photo:""
        });
      }
      console.log("User registered Successfully");
    } catch (error) {
      console.log(error.message);
    }
  };
  return (
    <form onSubmit={handleRegister}>
      <div>
        <label>First name : </label>
        <input
          placeholder="First name"
          value={fname}
          type="text"
          onChange={(e) => setFname(e.target.value)}
        />
      </div>
      <div>
        <label>Last name : </label>
        <input
          placeholder="Last name"
          value={lname}
          type="text"
          onChange={(e) => setLname(e.target.value)}
        />
      </div>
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
        Have account <a href="/login">Login</a>
      </p>
      <button type="submit">Login</button>
    </form>
  );
};

export default Signup;
