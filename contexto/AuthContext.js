// AuthContext.js

import React, {createContext, useState} from 'react';

//Criando o contexto
export const AuthContext = createContext({});

//Criando po provedor
export function AuthProvider({children}){
    //Estado global que armazenara os dados
    const [usuario, setUsuario] = useState(null);

    function signIn(email, senha){
        if(email === 'juca@aluno.com' && senha === '123456'){
            setUsuario({ nome: 'juca', email : email });
        }else{
            alert('E-mail ou senha inválidos');
        }
    }

    function signOut(){ 
        setUsuario(null);
    }

    return(
        //Tudo o que for passado no VALUE estará disponivel globalmente
        <AuthContext.Provider value={{usuario, signIn, signOut}}>
            {children}
        </AuthContext.Provider>
    )
}