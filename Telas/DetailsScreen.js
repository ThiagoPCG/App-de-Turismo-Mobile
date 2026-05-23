import React,{useState,useEffect} from 'react';
import { ScrollView, Text, StyleSheet, View,ActivityIndicator } from 'react-native';
import * as Location from 'expo-location';

// Função matemática para calcular distância (Haversine)
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Raio da Terra em km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.sin(dLon / 2) * Math.sin(dLon / 2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)); 
  return R * c; // Retorna a distância em km
};

export default function DetailsScreen({ route }) {
  const { place } = route.params;
  const [distance, setDistance] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    (async () => {
      // Verifica se o lugar tem as coordenadas cadastradas ANTES de calcular
      if (!place.latitude || !place.longitude) {
        setErrorMsg('Coordenadas do destino indisponíveis.');
        return; // Para a execução aqui para não gerar o NaN
      }
      // 1. Pede permissão ao usuário para usar o GPS
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permissão de localização negada');
        return;
      }

      // 2. Pega a localização atual do smartphone
      let currentLocation = await Location.getCurrentPositionAsync({});
      
      // 3. Calcula a distância entre o usuário e o destino
      const dist = calculateDistance(
        currentLocation.coords.latitude,
        currentLocation.coords.longitude,
        place.latitude,
        place.longitude
      );
      // O isNaN é uma redundância de segurança do JavaScript
      if (isNaN(dist)) {
        setErrorMsg('Erro ao calcular a distância.');
      } else {
        setDistance(dist.toFixed(1));
      }
    })();
  }, [place]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
    {/* ... Sua imagem do topo aqui ... */}
      <Text style={styles.title}>{place.name}</Text>
      <Text style={styles.city}>{place.city}</Text>
      {/* Exibição da Distância */}
      <View style={styles.distanceContainer}>
        {errorMsg ? (
          <Text style={styles.errorText}>{errorMsg}</Text>
        ) : distance ? (
          <Text style={styles.distanceText}>📍 A {distance} km de você</Text>
        ) : (
          <ActivityIndicator size="small" color="#0000ff" />
        )}
      </View>
      <Text style={styles.description}>{place.description}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
 container: { flexGrow: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#333' },
  city: { fontSize: 18, color: '#666', marginBottom: 10 },
  distanceContainer: { backgroundColor: '#e3f2fd', padding: 10, borderRadius: 8, marginBottom: 15, alignSelf: 'flex-start' },
  distanceText: { fontSize: 16, color: '#1976d2', fontWeight: 'bold' },
  errorText: { fontSize: 14, color: 'red' },
  description: { fontSize: 16, lineHeight: 24, color: '#444' },
});