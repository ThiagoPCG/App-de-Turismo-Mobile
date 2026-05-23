import React, { createContext, useState } from 'react';

// Cria o contexto
export const FavoritesContext = createContext();

// O "Provider" é o componente que vai envelopar o app e fornecer os dados
export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  // Função para adicionar ou remover dos favoritos
  const toggleFavorite = (place) => {
    setFavorites((favoritosAtuais) => {
      const jaExiste = favoritosAtuais.find(item => item.id === place.id);
      
      if (jaExiste) {
        // Se já é favorito, remove da lista
        return favoritosAtuais.filter(item => item.id !== place.id);
      } else {
        // Se não é, adiciona à lista
        return [...favoritosAtuais, place];
      }
    });
  };

  // Função para checar se a estrela deve ficar pintada ou vazia
  const isFavorite = (id) => {
    return favorites.some(item => item.id === id);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};