import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from './screens/Login';
import Home from './screens/Home';
import Editarfoto from './screens/Editarfoto'

const Stack=createNativeStackNavigator();

export default function App() {

  
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name='Login' component={Login} options={{headerShown:false}}/>
        <Stack.Screen name='Editarfoto' component={Editarfoto} options={{title:'Inicio'}}/>
        <Stack.Screen name='Home' component={Home} options={{title:'Siguiente'}}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}


