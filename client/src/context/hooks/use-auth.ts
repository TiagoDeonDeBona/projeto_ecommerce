import { useContext } from "react";
import { AuthContext } from "@/context/AuthContext";

export const useAuth = () => {

    // aqui basicamente vamos usar todo o contexto que criamos do AuthContext que possui os providers
    /*
        {
            authenticated: true,
            initializing: false,
            authenticatedUser: {
                username: "admin",
                email: "admin@email.com",
                authorities: []
            },
            handleLogin:  referência da função ,
            handleLogout:  referência da função 
        }
    */
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth precisa estar dentro de AuthProvider");
    }

    return context;
};