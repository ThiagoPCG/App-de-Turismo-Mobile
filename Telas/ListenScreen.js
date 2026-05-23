import React, { useContext } from 'react'; 
import { FlatList, StyleSheet, View } from 'react-native';
import { placesData } from '../components/Data/Place';
import PlaceCard from '../components/PlacesCard';

// CAMINHO E MAIÚSCULA CORRIGIDOS:
// Um único '../' sai de 'Telas' e 'Context' começa com C maiúsculo!
import { FavoritesContext } from '../Context/FavoritesContext'; 

export default function ListScreen({ navigation }) {
  const { isFavorite, toggleFavorite } = useContext(FavoritesContext);

  const handleFavoritePress = (item) => {
    toggleFavorite(item); // Adiciona ou remove dos favoritos
    navigation.navigate('Profile'); // Redireciona para o Perfil
  };

  const loadMoreData = () => {
    console.log("Chegou ao fim da lista. Carregando mais...");
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={placesData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PlaceCard 
            place={item} 
            onPress={() => navigation.navigate('Details', { place: item })} 
            isFavorited={isFavorite(item.id)} 
            onToggleFavorite={() => handleFavoritePress(item)} 
          />
        )}
        onEndReached={loadMoreData}
        onEndReachedThreshold={0.5} 
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
});