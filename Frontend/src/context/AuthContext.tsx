import { useState, type ReactNode} from 'react';
import {loginUser} from '../api/authApi';
import type {AuthUser, LoginRequest} from '../types/auth';
import  { AuthContext} from './AuthContextType';



interface AuthProviderProps{
    children: ReactNode;
}

export const AuthProvider =({children}:AuthProviderProps)=>{

    const [token, setToken] = useState<string | null>(()=>
        sessionStorage.getItem("token")
    );
    const [user, setUser] =useState<AuthUser |null>(()=>{
    try{
        const savedUser = sessionStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser): null;
    }
    catch{
        sessionStorage.removeItem("user");
        sessionStorage.removeItem("token");
        return null;
    }
    });
    const login = async (credentials: LoginRequest):Promise<void>=>{
     
            const response= await loginUser(credentials);
            sessionStorage.setItem("token", response.token);
            sessionStorage.setItem("user", JSON.stringify(response.user));
            setToken(response.token);
            setUser(response.user);
       
    }
    const logout=()=>{
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");
        setToken(null);
        setUser(null);
    }
    const isAuthenticated = !!token && !!user;
    return(
        <AuthContext.Provider value={{user, token, isAuthenticated, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
};
