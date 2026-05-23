import React,{ useContext } from 'react';
import { ScrollView, Text, StyleSheet, Switch, View,FlatList } from 'react-native';
import { FavoritesContext } from '../Context/FavoritesContext';
import PlaceCard from '../components/PlacesCard';

export default function ProfileScreen({ navigation }) {
  const { favorites, toggleFavorite, isFavorite } = useContext(FavoritesContext);
  const [isEnabled, setIsEnabled] = React.useState(false);
  const toggleSwitch = () => setIsEnabled(previousState => !previousState);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meus Favoritos</Text>
      
      {/* Se não houver favoritos, mostra uma mensagem. Se houver, mostra a lista */}
      {favorites.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Você ainda não favoritou nenhum lugar!</Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <PlaceCard 
              place={item} 
              onPress={() => navigation.navigate('Explore', { screen: 'Details', params: { place: item }})} 
              isFavorited={isFavorite(item.id)} 
              onToggleFavorite={() => toggleFavorite(item)} // Permite desfavoritar pela tela de perfil
            />
          )}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', margin: 20, color: '#333' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  emptyText: { fontSize: 16, color: '#666', textAlign: 'center' }
});