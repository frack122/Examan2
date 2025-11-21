import React, { useEffect, useState, useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  View,
  StyleSheet,
  RefreshControl,
  Modal,
  Pressable,
  Switch,
  Image,
  ScrollView,
  Alert,
  SafeAreaView,
} from 'react-native';

// Cambia por tu API real de recetas
const API_URL = 'https://mkapi.up.railway.app/api/recipes';

const DEFAULT_IMAGE =
  'https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg';

const Home = () => {
  const [isLoading, setLoading] = useState(true);
  const [recipes, setRecipes] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const toggleSwitch = () => setIsEnabled(prev => !prev);

  const getRecipes = async () => {
    try {
      const response = await fetch(API_URL);
      const json = await response.json();

      // 🔤 Ordenar alfabéticamente de A–Z
      const sorted = json.sort((a, b) =>
        a.name.localeCompare(b.name)
      );

      setRecipes(sorted);
    } catch (error) {
      console.error('Error fetching recipes:', error);
      Alert.alert('Error', 'No se pudieron cargar las recetas. Inténtalo nuevamente.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    getRecipes();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    getRecipes();
  }, []);

  const renderRecipeItem = ({ item }) => (
    <View style={styles.card}>
      <Image
        source={{ uri: item.image || DEFAULT_IMAGE }}
        style={styles.avatar}
      />
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Pressable
          style={styles.detailsButton}
          onPress={() => {
            setSelectedRecipe(item);
            setModalVisible(true);
          }}>
          <Text style={styles.detailsButtonText}>Ver Detalles</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>

      {/* Switch */}
      <View style={styles.switchContainer}>
        <Text style={styles.switchLabel}>Mostrar detalles adicionales:</Text>
        <Switch
          trackColor={{ false: '#767577', true: '#81b0ff' }}
          thumbColor={isEnabled ? '#f5dd4b' : '#f4f3f4'}
          onValueChange={toggleSwitch}
          value={isEnabled}
        />
      </View>

      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007bff" />
          <Text style={styles.loadingText}>Cargando recetas...</Text>
        </View>
      ) : (
        <FlatList
          data={recipes}
          keyExtractor={item => item.id?.toString() || item.name}
          renderItem={renderRecipeItem}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={() => (
            <View style={styles.emptyListContainer}>
              <Text style={styles.emptyListText}>No hay recetas disponibles.</Text>
            </View>
          )}
          contentContainerStyle={styles.flatListContent}
        />
      )}

      {/* Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(false);
          setSelectedRecipe(null);
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            {selectedRecipe && (
              <ScrollView contentContainerStyle={{ alignItems: 'center' }}>

                <Image
                  source={{ uri: selectedRecipe.image || DEFAULT_IMAGE }}
                  style={styles.modalAvatar}
                />

                <Text style={styles.modalTitle}>{selectedRecipe.name}</Text>

                <Text style={styles.modalText}>
                  Tipo: {selectedRecipe.category || 'Desconocido'}
                </Text>

                {isEnabled && (
                  <>
                    <Text style={styles.modalText}>
                      Ingredientes: {selectedRecipe.ingredients || 'No disponible.'}
                    </Text>

                    <Text style={styles.modalText}>
                      Preparación: {selectedRecipe.instructions || 'No disponible.'}
                    </Text>
                  </>
                )}
              </ScrollView>
            )}

            <Pressable
              style={[styles.button, styles.buttonClose]}
              onPress={() => {
                setModalVisible(false);
                setSelectedRecipe(null);
              }}>
              <Text style={styles.textStyle}>Cerrar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 10,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#555',
  },
  flatListContent: {
    paddingBottom: 20,
    paddingTop: 10,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginVertical: 8,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    elevation: 3,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 10,
    marginRight: 16,
    backgroundColor: '#cfd8dc',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1976d2',
    marginBottom: 2,
  },
  detailsButton: {
    marginTop: 8,
    backgroundColor: '#1976d2',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  detailsButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  emptyListContainer: {
    alignItems: 'center',
    marginTop: 50,
  },
  emptyListText: {
    fontSize: 16,
    color: '#888',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalView: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    width: '90%',
    maxHeight: '80%',
  },
  modalAvatar: {
    width: 140,
    height: 140,
    borderRadius: 10,
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1976d2',
    marginBottom: 8,
  },
  modalText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 6,
    textAlign: 'center',
  },
  button: {
    borderRadius: 10,
    padding: 10,
    width: 120,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonClose: {
    backgroundColor: '#1976d2',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginVertical: 10,
  },
  switchLabel: {
    fontSize: 16,
    color: '#1976d2',
    fontWeight: 'bold',
  },
});

export default Home;
