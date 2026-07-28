import TelaHome from './telas/TelaHome';
import TelaLogin from './telas/TelaLogin';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useContext } from 'react';
import { AuthContext, AuthProvider } from './contexto/AuthContext';

const Stack = createNativeStackNavigator();

function Rotas(){
  const {usuario} = useContext(AuthContext);

  return(
    <Stack.Navigator>
      {usuario === null ? 
        (<Stack.Screen name='Login' component={TelaLogin}/>)
      : (<Stack.Screen name='Home' component={TelaHome}/>)}
    </Stack.Navigator>
  )
}

export default function App() {
  return (
    <NavigationContainer>
      <AuthProvider>
        <Rotas />
      </AuthProvider>
    </NavigationContainer>
  );
}
