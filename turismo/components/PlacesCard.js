import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, useWindowDimensions, Image } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function PlaceCard({ place, onPress, isFavorited, onToggleFavorite }) {
  const { width } = useWindowDimensions();
  const isTablet = width > 600;

  return (
    <TouchableOpacity 
      style={[styles.card,{ width: isTablet ? '45%' : 'auto' }]} 
      onPress={onPress}
      activeOpacity={0.8}
    >
    <Image
     source={{ uri: place.image }} 
        style={styles.image} 
        resizeMode="cover"
    />
    {/* Botão de Favoritar posicionado no topo da imagem */}
      <TouchableOpacity style={styles.favoriteButton} onPress={onToggleFavorite}>
        <Ionicons 
          name={isFavorited ? 'star' : 'star-outline'} 
          size={28} 
          color={isFavorited ? '#ffb300' : '#fff'} // Amarelo se favorito, branco se não
        />
      </TouchableOpacity>

      <View style={styles.infoContainer}>
        <Text style={styles.title}>{place.name}</Text>
        <Text style={styles.subtitle}>{place.city}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 8,
    elevation: 3, // Sombra no Android
    shadowColor: '#000', // Sombra no iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  image: {
    width: '100%',
    height: 150, // Altura fixa para a imagem
    borderTopLeftRadius: 12, // Arredonda apenas o topo
    borderTopRightRadius: 12,
  },
  favoriteButton: {
    position: 'absolute', // Coloca por cima da imagem
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.3)', // Fundo redondinho escuro para destacar a estrela
    padding: 6,
    borderRadius: 20,
  }
});