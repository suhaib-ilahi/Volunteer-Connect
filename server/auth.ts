import {  createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import {auth} from "./index.ts"

const registerUser = (email:string,password:string) => {
    return createUserWithEmailAndPassword(auth, email, password);
}
const loginUser = (email:string,password:string) => {
    return signInWithEmailAndPassword(auth, email, password)
}

const signoutUser = () => {
    return auth.signOut();
}

export {registerUser, loginUser, signoutUser};