// telas/TelaLogin.js

import {View, Text, Button, TextInput, StyleSheet} from 'react-native';
import { AuthContext } from '../contexto/AuthContext';
import { useContext, useState } from 'react';

export default function TelaLogin(){
    const {signIn} = useContext(AuthContext);

    function logar(){
        signIn(usuario, senha);
    }

    const [usuario, setUsuario] = useState('');
    const [senha, setSenha] = useState('');
    return(
        <View style={styles.container}>
            <Text style={styles.titulo}>Tela de login</Text>
            <TextInput 
                style={styles.input} placeholder='Usuário' 
                value={usuario} onChangeText={setUsuario}/>

            <TextInput 
                style={styles.input} placeholder='Senha' secureTextEntry
                value={senha} onChangeText={setSenha}/>

            <Button title='Login' onPress={logar}/>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1, justifyContent:'center', padding: 20,
    }, titulo: {
        fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center',
    }, input: {
        borderWidth: 1, padding: 20, marginBottom: 20, 
    }
})