import { StyleSheet, Text, View, ActivityIndicator,Animated, TouchableOpacity, ImageBackground, Image } from 'react-native';
import React, { useState, useEffect,useRef } from 'react';
import * as Progress from 'react-native-progress';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { StatusBar } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from '@react-navigation/native';



export default  function App(){
     const [loading, setLoading] = useState(true);
     const [progress, setProgress] = useState(0);
     const [selectedImage, setSelectedImage] = useState(null);

    const rotation = useRef(new Animated.Value(0)).current;
    const [permission, requestPermission] = useCameraPermissions();
    const [cameraActive, setCameraActive] = useState(false);
    const [type, setType] = useState("back");
    const [cameraRef, setCameraRef] = useState(null);

    const navigation = useNavigation();

    const images = [
        'https://picsum.photos/id/1018/1000/600',
        'https://picsum.photos/id/1025/1000/600',
        'https://picsum.photos/id/1035/1000/600',
        'https://picsum.photos/id/1040/1000/600',
        'https://picsum.photos/id/1050/1000/600',
    ];
    const handleLogin = ()=>{
        navigation.navigate('Home')
    }
     useEffect(()=>{
        const intervalId = setInterval(() => 
        {
            setProgress((prev) => {
            if (prev >= 1) {
                clearInterval(intervalId);
                setLoading(false);
                return 1;
            }
            return prev + 0.01;
      });
    }, 30);
        return () => clearInterval(intervalId);
     },[])

     if(loading)
    {
        return(
              <ImageBackground
            source={{
                  uri: 'https://itq.edu.ec/wp-content/uploads/2023/02/Recurso-6.png',
                }}
            style={styles.background}
            blurRadius={5}
            >
                  <View style={styles.splash}>
                    <Text style={styles.title}>Esto es un ProgressBar</Text>
                    <Progress.Bar progress={progress} width={200} color="blue" />
                    <StatusBar style="auto"/>
                </View>
            </ImageBackground>
           
        );
    }

      const openImagePickerAsync = async () => {
        let result = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!result.granted) {
            alert("Se necesitan permisos de galería");
            return;
        }
        let picker = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: [ImagePicker.MediaType.IMAGE],
            quality: 1,
            });

            if (!picker.canceled) {
            setSelectedImage({ uri: picker.assets[0].uri });
            }
        };
          // PERMISOS DE CÁMARA
  if (!permission) return <View />;
  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text>No hay permiso para la cámara</Text>
        <TouchableOpacity onPress={requestPermission} style={styles.button}>
          <Text style={styles.buttonText}>Dar permiso</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // CÁMARA ACTIVADA
  if (cameraActive) {
    return (
      <View style={{ flex: 1 }}>
        {/* Cámara */}
        <CameraView
          style={{ flex: 1 }}
          facing={type}
          ref={setCameraRef}
        />

        {/* Controles */}
        <View style={styles.cameraControls}>

          <TouchableOpacity
            onPress={() => setType(type === "back" ? "front" : "back")}
            style={styles.flipButton}
          >
            <Text style={styles.flipText}>Flip</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.captureButton}
            onPress={async () => {
              if (cameraRef) {
                const foto = await cameraRef.takePictureAsync();
                setSelectedImage({ uri: foto.uri });
                setCameraActive(false);
              }
            }}
          >
            <Text style={styles.captureText}>Tomar Foto</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setCameraActive(false)}
          >
            <Text style={styles.closeText}>Cerrar</Text>
          </TouchableOpacity>

        </View>
      </View>
    );
  }

    return(
        
        <View>
            <ImageBackground
             source={{
                  uri: 'https://itq.edu.ec/wp-content/uploads/2023/02/Recurso-6.png',
                }}
            style={styles.background}
            blurRadius={5}
            >
                <View style={styles.Box}>
                    <Text style={styles.Texttitle}>Editar Foto</Text>
                    <Text style={styles.innerText}>Clase: Lenguaje de Programación IV</Text>
                </View>
                        <Image
          source={selectedImage ? { uri: selectedImage.uri } : { uri: images[0] }}
          style={styles.image}
        />

                <TouchableOpacity
                onPress={() => setCameraActive(true)}
                style={[styles.button, { backgroundColor: '#0096c7' }]}
                >
                <Text style={styles.buttonText}>Abrir Cámara</Text>
                </TouchableOpacity>

                   <TouchableOpacity onPress={handleLogin}>
                        <Text style={styles.linkText}>Siguiente</Text>
                    </TouchableOpacity>

                <TouchableOpacity
                onPress={openImagePickerAsync}
                style={[styles.button, { backgroundColor: '#00b4d8' }]}
                >
                <Text style={styles.buttonText}>Abrir Galería</Text>
                </TouchableOpacity>

                <StatusBar style="auto" />
        </ImageBackground>
        </View>
    )
}


const styles = StyleSheet.create({
  splash: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#222',
  },
  title: {
    color: 'white',
    fontSize: 40,
    marginBottom: 30,
  },
 title2: {
    color: '#333',
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'Times New Roman',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 180,
    height: 180,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: '#0077b6',
    marginVertical: 20
  },

  button: {
    backgroundColor: '#0077b6',
    padding: 12,
    paddingHorizontal: 30,
    borderRadius: 30,
    marginTop: 10
  },

  buttonText: { color: 'white', fontSize: 18 },

  cameraControls: {
    position: 'absolute',
    bottom: 40,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  flipButton: {
    position: 'absolute',
    top: -520,
    left: 20,
  },

  flipText: { color: 'white', fontSize: 20 },

  captureButton: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 40,
  },

  captureText: { fontSize: 18, color: 'black' },

  closeButton: { marginTop: 15 },
  closeText: { color: 'white', fontSize: 18 },

  Box: {
    marginTop: 30,
    backgroundColor: '#eaf9ff',
    borderRadius: 15,
    paddingVertical: 20,
    paddingHorizontal: 30,
    width: '85%',
    alignItems: 'center',
    elevation: 5,
  },

  Texttitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#f15a8a',
    textAlign: 'center',
  },

  innerText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginVertical: 5,
  },
});