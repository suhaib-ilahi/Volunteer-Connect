import {  useEffect, useState } from "react";
import {auth} from "../../server/index.ts"
import { onAuthStateChanged } from "firebase/auth";
import { AuthContext } from "./useAuth.tsx";
 import type{ ReactNode } from "react";

interface AuthProviderProps {
  children: ReactNode;
}

interface User {
  email: string;
  password: string;
}

const AuthProvider = ({children}:AuthProviderProps)  => {
 const [currentUser, setCurrentUser] = useState<User | null>(null);
 const [userLoggedIn, setUserLoggedIn] = useState<boolean>(false);
 const [loading,setLoading] = useState<boolean>(true);
 const initializeUser = async (user :User) => {
     if(user){
         setCurrentUser( { ...user});
         setUserLoggedIn(true);
     }
     else{
         setCurrentUser(null);
         setUserLoggedIn(false);
     }
     setLoading(false);
 }
 

    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth,initializeUser);
        return unSubscribe;
    })

    
    const value = {
        currentUser,
        userLoggedIn,
        loading
    }

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    )
}

export {AuthProvider}