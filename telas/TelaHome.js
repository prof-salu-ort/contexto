// /telas/TelaHome.js

import {View, Text, Button, StyleSheet} from 'react-native';
import { AuthContext } from '../contexto/AuthContext';
import { useContext } from 'react';

export default function TelaHome(){

    const {usuario, signOut} = useContext(AuthContext);

    return(
        <View style={styles.container}>
            <Text style={styles.titulo}>Bem-vindo</Text>
            <Text style={styles.dados}>Usuário: {usuario.nome}</Text>    
            <Text style={styles.dados}>Email: {usuario.email}</Text>    
            <Button title='Sair' onPress={signOut}/>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1, justifyContent:'center', padding: 20,
    }, titulo: {
        fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center',
    }, dados: {
        marginBottom: 20, 
    }
})