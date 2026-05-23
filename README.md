# 🌍 Projeto Turismo

Aplicativo mobile desenvolvido com React Native + Expo com foco em turismo, permitindo visualizar lugares, detalhes dos destinos e favoritos, seguindo os requisitos propostos em sala.

---

## 📱 Funcionalidades

- Listagem de lugares turísticos
- Tela de detalhes dos locais
- Sistema de favoritos
- Navegação entre telas
- Interface mobile responsiva
- Uso de contexto global com Context API

---

## 🛠️ Tecnologias Utilizadas

- React Native
- Expo
- React Navigation
- Context API
- React Native Paper
- Expo Location
- Lucide React Native

---

## 📂 Estrutura do Projeto

```bash
📦 turismo
 ┣ 📂 assets
 ┣ 📂 components
 ┃ ┣ 📂 Data
 ┃ ┣ 📂 Image
 ┃ ┣ 📜 PlacesCard.js
 ┣ 📂 Context
 ┃ ┗ 📜 FavoritesContext.js
 ┣ 📂 Telas
 ┃ ┣ 📜 HomeScreem.js
 ┃ ┣ 📜 ListenScreen.js
 ┃ ┣ 📜 DetailsScreen.js
 ┃ ┗ 📜 ProfileScreen.js
 ┣ 📜 App.js
 ┣ 📜 package.json
 ┗ 📜 app.json
```

---

## ▶️ Como Executar o Projeto

### 1. Clone o repositório

```bash
git clone LINK_DO_REPOSITORIO
```

### 2. Acesse a pasta do projeto

```bash
cd turismo
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Execute o projeto

```bash
npm start
```

## ✅ Requisitos Propostos em Sala

Este projeto foi desenvolvido seguindo os requisitos propostos em sala de aula:

### ✔ Aplicativo Completo e Funcional
- Aplicativo mobile desenvolvido com React Native + Expo.
- Projeto com propósito voltado ao turismo e navegação entre locais.

### ✔ Múltiplas Telas
O aplicativo possui no mínimo 4 telas funcionais:
- Tela inicial/home
- Tela de listagem
- Tela de detalhes
- Tela de perfil/configurações

### ✔ Navegação entre Telas
Implementação utilizando React Navigation com:
- Stack Navigator
- Navegação entre telas
- Passagem de parâmetros
- Cabeçalhos personalizados

### ✔ Lista de Dados com FlatList
- Exibição de lista utilizando FlatList
- Mais de 10 itens renderizados
- Scroll funcional
- Componentes estilizados

### ✔ Uso de Sensores do Dispositivo
- Uso de geolocalização com Expo Location

### ✔ Componentização React
- Componentes reutilizáveis
- Uso de hooks como useState e useEffect
- Separação adequada de arquivos
- Gerenciamento de estado com Context API

### ✔ Interface Profissional e Responsiva
- Interface responsiva
- Uso de StyleSheet
- Ícones e estilização moderna
- Boa experiência visual para o usuário

---