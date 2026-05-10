# 🚀 NUTREATS MVP - SETUP & ESTRUCTURA

**Versión:** 1.0 MVP  
**Framework:** React Native + Expo  
**Fecha:** Mayo 2026

---

## 📋 ÍNDICE

1. [Quick Start](#quick-start)
2. [Estructura de Carpetas](#estructura)
3. [Dependencias](#dependencias)
4. [Variables de Entorno](#env)
5. [Próximos Pasos](#proximos)

---

## 🚀 QUICK START {#quick-start}

### Paso 1: Crear proyecto

```bash
# Opción A: Con Expo (RECOMENDADO para MVP)
npx create-expo-app NutrEats
cd NutrEats

# Opción B: Con React Native CLI
npx react-native init NutrEats
cd NutrEats
```

### Paso 2: Instalar dependencias

```bash
npm install

# Navegación
npm install @react-navigation/native @react-navigation/bottom-tabs @react-navigation/native-stack
npm install react-native-screens react-native-safe-area-context react-native-gesture-handler

# UI & Componentes
npm install react-native-elements @react-native-community/hooks

# Cámara & Foto
npm install expo-camera expo-image-picker expo-file-system

# APIs & HTTP
npm install axios react-query

# Auth
npm install @react-native-async-storage/async-storage

# Estado global
npm install zustand

# Notificaciones
npm install expo-notifications

# Íconos
npm install @react-native-vector-icons/fontawesome6
```

### Paso 3: Estructura inicial

```bash
mkdir -p src/{screens,components,services,hooks,utils,navigation,assets/{colors,fonts}}
```

### Paso 4: Ejecutar

```bash
npx expo start
# En móvil: Scannea QR con Expo Go app
```

---

## 📁 ESTRUCTURA DE CARPETAS {#estructura}

```
NutrEats/
├── assets/
│   ├── colors/
│   │   └── index.js          # Paleta de colores
│   ├── fonts/
│   ├── images/
│   └── logo.png
│
├── src/
│   ├── screens/
│   │   ├── Home/
│   │   │   ├── index.js      # Pantalla principal
│   │   │   └── styles.js
│   │   ├── Scan/
│   │   │   ├── ScanTicket.js
│   │   │   ├── ScanNutrition.js
│   │   │   └── styles.js
│   │   ├── FoodPhoto/
│   │   │   ├── index.js
│   │   │   └── styles.js
│   │   ├── Pantry/
│   │   │   ├── index.js
│   │   │   └── styles.js
│   │   ├── Recipes/
│   │   │   ├── index.js
│   │   │   ├── RecipeDetail.js
│   │   │   └── styles.js
│   │   ├── Auth/
│   │   │   ├── Login.js
│   │   │   ├── Signup.js
│   │   │   └── styles.js
│   │   └── Profile/
│   │       ├── index.js
│   │       └── styles.js
│   │
│   ├── components/
│   │   ├── Button/
│   │   │   ├── PrimaryButton.js
│   │   │   ├── SecondaryButton.js
│   │   │   └── styles.js
│   │   ├── Card/
│   │   │   ├── RecipeCard.js
│   │   │   ├── NutritionCard.js
│   │   │   └── styles.js
│   │   ├── Header/
│   │   │   ├── index.js
│   │   │   └── styles.js
│   │   ├── Input/
│   │   │   ├── TextInput.js
│   │   │   └── styles.js
│   │   └── LoadingSpinner/
│   │       └── index.js
│   │
│   ├── navigation/
│   │   ├── RootNavigator.js
│   │   ├── AuthNavigator.js
│   │   ├── AppNavigator.js
│   │   └── BottomTabNavigator.js
│   │
│   ├── services/
│   │   ├── api.js              # Configuración Axios
│   │   ├── visionApi.js        # Google Vision API
│   │   ├── nutritionApi.js     # APIs de nutrición
│   │   ├── claudeApi.js        # Claude API para IA
│   │   ├── auth.js             # Autenticación
│   │   └── storage.js          # Local storage
│   │
│   ├── hooks/
│   │   ├── useCamera.js
│   │   ├── useNutrition.js
│   │   ├── useRecipes.js
│   │   └── useAuth.js
│   │
│   ├── utils/
│   │   ├── constants.js
│   │   ├── helpers.js
│   │   └── validators.js
│   │
│   └── App.js                  # Root component
│
├── app.json
├── package.json
├── .env.example
└── README.md
```

---

## 📦 DEPENDENCIAS PRINCIPALES {#dependencias}

```json
{
  "dependencies": {
    "expo": "^50.0.0",
    "react": "^18.2.0",
    "react-native": "^0.73.0",
    "@react-navigation/native": "^6.1.0",
    "@react-navigation/bottom-tabs": "^6.5.0",
    "@react-navigation/native-stack": "^6.9.0",
    "react-native-screens": "^3.27.0",
    "react-native-safe-area-context": "^4.7.0",
    "expo-camera": "^13.4.0",
    "expo-image-picker": "^13.7.0",
    "axios": "^1.6.0",
    "react-query": "^3.39.0",
    "zustand": "^4.4.0",
    "@react-native-async-storage/async-storage": "^1.21.0",
    "expo-notifications": "^0.20.0",
    "@react-native-vector-icons/fontawesome6": "^10.0.0"
  }
}
```

---

## 🔐 VARIABLES DE ENTORNO {#env}

Crea archivo `.env` en la raíz:

```env
# APIs
EXPO_PUBLIC_GOOGLE_VISION_API_KEY=tu_clave_aqui
EXPO_PUBLIC_CLAUDE_API_KEY=tu_clave_aqui
EXPO_PUBLIC_NUTRITIONIX_API_KEY=tu_clave_aqui

# Backend
EXPO_PUBLIC_API_URL=https://api.nutreats.app
EXPO_PUBLIC_AUTH_URL=https://auth.nutreats.app

# Firebase (opcional)
EXPO_PUBLIC_FIREBASE_API_KEY=tu_clave_aqui
EXPO_PUBLIC_FIREBASE_APP_ID=tu_app_id_aqui
```

---

## 🎨 PALETA DE COLORES

Crear `assets/colors/index.js`:

```javascript
export const COLORS = {
  // Primarios
  primary: '#5B9F7E',      // Verde NutrEats
  secondary: '#D4906B',    // Naranja NutrEats
  
  // Verdes
  greenDark: '#4A8067',
  greenLight: '#E8F3ED',
  
  // Naranjas
  orangeDark: '#B8764F',
  orangeLight: '#FFF3E0',
  
  // Neutrales
  textPrimary: '#1A1A1A',
  textSecondary: '#666666',
  textTertiary: '#999999',
  bgWhite: '#FFFFFF',
  bgLight: '#F5F5F5',
  
  // Estados
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  info: '#2196F3',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const FONTS = {
  small: 12,
  regular: 14,
  medium: 16,
  large: 20,
  xlarge: 24,
  xxlarge: 32,
};
```

---

## ✅ CHECKLIST DE SETUP

- [ ] Crear proyecto Expo
- [ ] Instalar dependencias
- [ ] Crear estructura de carpetas
- [ ] Configurar `.env`
- [ ] Configurar colores
- [ ] Crear componentes base
- [ ] Setup navegación
- [ ] Integrar APIs
- [ ] Testing en dispositivo

---

## 🚀 PRÓXIMOS PASOS {#proximos}

1. **Pantalla de Login** - Implementar autenticación
2. **Pantalla Home** - Dashboard con estadísticas
3. **Pantalla de Cámara** - Escaneo de tickets
4. **Servicios API** - Conectar backends
5. **Testing** - QA en dispositivos reales

---

**¡Listo para empezar! 🎉**

Siguiente: Voy a crear los componentes principales y pantallas del MVP.
