import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import React from "react";
import { auth, db } from "./firebase";
import { doc, setDoc } from "firebase/firestore";

const SigninWithGoogle = () => {
  const googleLogin = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider).then(async (result) => {
      console.log(result);
      if (result.user) {
        //line 13 to 18 this is not part of signup with google this is the part of to store data to firestore 
        await setDoc(doc(db, "Users", result.user.uid), {
          email: result.user.email,
          firstName: result.user.displayName,
          lastName: "",
          photo: result.user.photoURL,
        });
        window.location.href = "/profile";
      }
    });
  };
  return (
    <div>
      <p>or continue with</p>
      <button onClick={googleLogin}>Google + </button>
    </div>
  );
};

export default SigninWithGoogle;
