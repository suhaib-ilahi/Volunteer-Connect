import { createContext, useContext } from "react";
import type{ AuthUser } from "../../server/interface";

export const AuthContext = createContext<AuthUser | string>("");

export const useAuth = () => {
    return useContext(AuthContext);
}