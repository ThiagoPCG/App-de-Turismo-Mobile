import React from 'react';
import { ScrollView, Text, StyleSheet, View,ImageBackground, TouchableOpacity  } from 'react-native';
import { placesData } from '../components/Data/Place';

export default function HomeScreen({ navigation }) {

  // Escolhendo 3 lugares específicos do seu placesData para serem os destaques
  // Exemplo: Índice 0 (Cristo), Índice 4 (Cataratas) e Índice 7 (Noronha)
  const destaques = [placesData[0], placesData[4], placesData[7]];

 const irParaDetalhes = (lugar) => {
    if (!lugar) return;
    // Navega direto para os Detalhes da própria pilha da Home
    navigation.navigate('Details', { place: lugar });
  };
  return (
    // ScrollView garante a rolagem em telas pequenas
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Bem-vindo ao GuiaTur!</Text>
      <Text style={styles.text}>Descubra os melhores lugares do Brasil.</Text>
      {/* Elementos extras para simular necessidade de scroll */}
      <Text style={styles.sectionTitle}>Principais Destaques</Text>

      {destaques.map((lugar, index) => (
        // Verificação de segurança caso o array não tenha os índices
        lugar ? (
          <TouchableOpacity 
            key={lugar.id} 
            style={styles.cardDestaque}
            onPress={() => irParaDetalhes(lugar)}
            activeOpacity={0.85}
          >
            <ImageBackground 
              source={{ uri: lugar.image }} 
              style={styles.imageBackground}
              imageStyle={{ borderRadius: 12 }} // Arredonda a imagem interna
            >
              {/* O overlay escurece um pouco a imagem para o texto ficar legível */}
              <View style={styles.overlay}>
                <Text style={styles.tagText}>DESTAQUE {index + 1}</Text>
                <Text style={styles.placeTitle}>{lugar.name}</Text>
                <Text style={styles.placeCity}>{lugar.city}</Text>
              </View>
            </ImageBackground>
          </TouchableOpacity>
        ) : null
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexGrow: 1, 
    padding: 20, 
    backgroundColor: '#f5f5f5' 
  },
  header: { 
    fontSize: 26, 
    fontWeight: 'bold', 
    textAlign: 'center',
    color: '#333',
    marginTop: 10
  },
  text: { 
    fontSize: 16, 
    textAlign: 'center', 
    color: '#666',
    marginBottom: 25 
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#444',
    marginBottom: 15,
    alignSelf: 'flex-start'
  },
  cardDestaque: { 
    width: '100%', 
    height: 200, 
    marginVertical: 10,
    borderRadius: 12,
    elevation: 4, // Sombra Android
    shadowColor: '#000', // Sombra iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  imageBackground: {
    flex: 1,
    justifyContent: 'flex-end', // Empurra o texto para a parte de baixo do card
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.45)', // Filtro escuro transparente
    padding: 15,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    justifyContent: 'flex-end',
    height: '100%', // Oculta o card todo com o filtro suave
    borderRadius: 12,
  },
  tagText: {
    color: '#ffb300',
    fontSize: 11,
    fontWeight: 'bold',
    marginBottom: 2
  },
  placeTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold'
  },
  placeCity: {
    color: '#ddd',
    fontSize: 14
  }
});