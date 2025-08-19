import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Profile from "./components/Profile";
import { useEffect, useState } from "react";
import { auth } from "./components/firebase";

function App() {
  const [user, setUser] = useState();

  useEffect(()=>{
    auth.onAuthStateChanged((user)=>{
      setUser(user)
    })
  })
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={user? <Navigate to="/profile"/> :<Login/>}/>
          <Route path="/login" element={user? <Navigate to="/profile"/> :<Login/>}/>
          <Route path="/signup" element={<Signup/>}/>
          <Route path="/profile" element={<Profile/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
