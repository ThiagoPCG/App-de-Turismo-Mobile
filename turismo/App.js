import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';

// Importação das telas
import HomeScreen from './Telas/HomeScreem';
import ListScreen from './Telas/ListenScreen';
import DetailsScreen from './Telas/DetailsScreen';
import ProfileScreen from './Telas/ProfileScreen';
import { FavoritesProvider } from './Context/FavoritesContext';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Pilha da Aba Home (NOVO)
function HomeStack() {
  return (
    <Stack.Navigator>
     <Stack.Screen name="HomeMain" component={HomeScreen} options={{ title: 'Início' }} />
      <Stack.Screen name="Details" component={DetailsScreen} options={({ route }) => ({ title: route.params.place.name })} />
    </Stack.Navigator>
  );
}

// Navegação em Pilha (Stack) para os Lugares Turísticos
function ExploreStack() {
  return (
    <Stack.Navigator>
     <Stack.Screen name="List" component={ListScreen} options={{ title: 'Lugares Turísticos' }} />
     <Stack.Screen name="Details" component={DetailsScreen} options={({ route }) => ({ title: route.params.  place.name })} />
    </Stack.Navigator>
  );
}

// Navegação Principal em Abas (Tabs)
export default function App() {
  return (
  <FavoritesProvider>
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false,
      tabBarActiveTintColor: '#1976d2',   // Cor quando clicado (Azul)
          tabBarInactiveTintColor: '#8e8e93', // Cor quando desmarcado (Cinza)
          tabBarStyle: { paddingBottom: 5, height: 60 },
       }}>
        <Tab.Screen 
          name="Home" 
          component={HomeStack} 
          options={{ title: 'Início',
          tabBarIcon: ({ focused, color, size }) => (
              <Ionicons 
                name={focused ? 'home' : 'home-outline'} // 'home' é a casa preenchida, 'home-outline' é o contorno
                size={size} 
                color={color} 
              />
            ) }} 
        />
        <Tab.Screen 
          name="Explore" 
          component={ExploreStack} 
          options={{ title: 'Explorar',
          tabBarIcon: ({ focused, color, size }) => (
              <Ionicons 
                name={focused ? 'compass' : 'compass-outline'} // 'compass' é a bússola
                size={size} 
                color={color} 
              />
            ) }} // Header do Stack gerencia isso
        />
        <Tab.Screen 
          name="Profile" 
          component={ProfileScreen} 
          options={{ title: 'Perfil',headerShown: true,
          tabBarIcon: ({ focused, color, size }) => (
              <Ionicons 
                name={focused ? 'person' : 'person-outline'} // 'person' é o bonequinho/usuário
                size={size} 
                color={color} 
              />
            )}} 
         
          
        />
      </Tab.Navigator>
    </NavigationContainer>
  </FavoritesProvider>
  );
}