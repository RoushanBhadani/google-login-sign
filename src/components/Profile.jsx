import React, { useEffect, useState } from 'react'
import { auth, db } from './firebase';
import { doc, getDoc } from 'firebase/firestore';

const Profile = () => {
    const[userDetails, setUserDetails] = useState(null);
    const fetchUserData = async () => {
        auth.onAuthStateChanged(async (user)=>{
            console.log(user)
            const docRef=doc(db, "Users",user.uid)
            const docSnap = await getDoc(docRef)

            if(docSnap.exists()){
                setUserDetails(docSnap?.data())
                console.log(docSnap?.data())
            }else{
                console.log("User not logged in")
            }
        })
    }

    useEffect(()=>{
        fetchUserData()
    },[])

    const handleLogout = async () => {
        try {
            await auth.signOut();
            window.location.href = "/login"
            console.log("logout successfully")
        } catch (error) {
            console.log(error.message)
        }
    }
  return (
    <div>
        {
            userDetails ? (
                <>
                <image src={userDetails?.photo} style={{height:"50px", width:"50px", borderRadius:"50%"}}/>
                <h3>First Name {userDetails?.firstName}</h3>
                {/* <h3>Last Name{userDetails?.lastName}</h3> */}
                <h3>Email {userDetails?.email}</h3>
                <button onClick={handleLogout}>Logout</button>
                </>
            ) : (
                <p>Loading....</p>
            )
        }
    </div>
  )
}

export default Profile