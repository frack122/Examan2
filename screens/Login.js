import React,{ useState } from 'react';
import { StyleSheet, Text, View,TextInput,Button,Image,TouchableOpacity} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ImageBackground } from 'react-native';
function Login(){
    const [Nombre, setNombret] = React.useState('Ingrese su Nombre');
    const [Apellido,setApellido]=React.useState('Ingrese su Apellido');
    const[email,setEmail]=useState("");
    const[Contra,setContra]=useState("");
    const navigation = useNavigation();
    const blurhash =
  '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';

    const handleLogin = ()=>{
    console.log('Intentando iniciar sesion con:', email,Contra);
    if (Nombre==='Rpy'&&Contra==='1234'){
      navigation.navigate('Editarfoto')
    }else{
      alert('Credenciales incorrectas')
    }
  }


   return (
      <View style={styles.bodyContainer}>
        <ImageBackground
          source={require('../assets/Fondo_Itq.png')}
          style={styles.background}
          blurRadius={5}
          >
          <View borderColor={10} style={styles.container}>
            <View style={styles.card}>
                  <Image
                source={{
                  uri: 'https://itq.edu.ec/wp-content/uploads/2023/02/Recurso-6.png',
                }}
                style={styles.logo}
                placeholder={{ blurhash }}
                contentFit="contain"
                transition={1000}
              />
              <Text>Nombre:</Text>
                    <TextInput
                    style={styles.input}
                    onChangeText={setNombret}
                    value={Nombre}
                  />
                   <Text>apellido:</Text>
                   <TextInput
                    style={styles.input}
                    onChangeText={setApellido}
                    value={Apellido}
                  />
                  <Text style={styles.label}>Contraseña</Text>
                  <TextInput 
                    style={styles.input}
                    value={Contra}
                    onChangeText={setContra}
                    placeholder='Ingrese su contrasenia'
                    secureTextEntry
                  />
           <TouchableOpacity onPress={handleLogin}>
        <Text style={styles.linkText}>Acceder</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => alert("Recuperación...")}>
        <Text style={styles.linkText}>¿Olvidó su nombre de usuario o contraseña?</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => alert("Entrando como invitado...")}>
        <Text style={styles.linkText}>Entrar como invitado</Text>
      </TouchableOpacity>

            </View>
          </View>
        </ImageBackground>
      </View>    
    );
}

const styles = StyleSheet.create({
  bodyContainer: {
    flex: 1,
  },

  background: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "100%",
  },

  container: {
    width: "100%",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  card: {
    width: 320,
    backgroundColor: "rgba(255,255,255,0.95)",
    padding: 25,
    borderRadius: 5,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },

  logo: {
    width: 230,
    height: 80,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: 15,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "left",
    marginBottom: 20,
    color: "#000",
  },

  label: {
    marginTop: 10,
    fontSize: 15,
    color: "#333",
    fontWeight: "600",
  },

  input: {
    height: 40,
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 3,
    paddingHorizontal: 10,
    marginTop: 5,
    backgroundColor: "#fff",
  },

  linkText: {
    color: "#0645AD",
    textAlign: "left",
    marginTop: 12,
    fontSize: 14,
  },
});

 
export default Login;