// 🔗 EJEMPLOS DE INTEGRACIÓN DE APIs - NutrEats MVP

// ============================================
// 1. GOOGLE VISION API - Escaneo de Tickets
// ============================================

// src/services/visionApi.js
import { Vision } from '@google-cloud/vision';
import axios from 'axios';

const GOOGLE_VISION_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_VISION_API_KEY;

export async function scanTicketWithVision(base64Image) {
  try {
    const response = await axios.post(
      `https://vision.googleapis.com/v1/images:annotate?key=${GOOGLE_VISION_API_KEY}`,
      {
        requests: [
          {
            image: {
              content: base64Image,
            },
            features: [
              {
                type: 'DOCUMENT_TEXT_DETECTION',
                maxResults: 10,
              },
              {
                type: 'LABEL_DETECTION',
                maxResults: 10,
              },
            ],
          },
        ],
      }
    );

    const textAnnotations = response.data.responses[0].textAnnotations || [];
    const fullText = textAnnotations[0]?.description || '';

    // Parsear el ticket para extraer productos
    const products = parseTicketText(fullText);

    return {
      success: true,
      products,
      rawText: fullText,
    };
  } catch (error) {
    console.error('Vision API Error:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

function parseTicketText(text) {
  // Lógica para parsear ticket y extraer productos
  // Esto es una versión simplificada
  const lines = text.split('\n');
  const products = [];

  lines.forEach((line) => {
    // Regex para buscar patrones de productos
    const match = line.match(/^(.+?)\s+(\$?\d+\.?\d*)/);
    if (match) {
      products.push({
        name: match[1].trim(),
        price: parseFloat(match[2].replace('$', '')),
      });
    }
  });

  return products;
}

// ============================================
// 2. CLAUDE API - Análisis Nutricional
// ============================================

// src/services/claudeApi.js
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: process.env.EXPO_PUBLIC_CLAUDE_API_KEY,
});

export async function analyzeNutritionWithClaude(foodDescription) {
  try {
    const message = await client.messages.create({
      model: 'claude-opus-4-6',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: `Analiza la nutrición de este alimento: "${foodDescription}"
          
          Proporciona la respuesta en JSON con este formato:
          {
            "name": "Nombre del alimento",
            "portion": "Porción estimada",
            "calories": número,
            "protein": número,
            "carbs": número,
            "fat": número,
            "health_rating": número de 1 a 5,
            "recommendations": ["recomendación 1", "recomendación 2"],
            "ingredients_detected": ["ingrediente 1", "ingrediente 2"]
          }`,
        },
      ],
    });

    const responseText = message.content[0].text;
    const nutritionData = JSON.parse(responseText);

    return {
      success: true,
      data: nutritionData,
    };
  } catch (error) {
    console.error('Claude API Error:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

// ============================================
// 3. NUTRITIONIX API - Base de Datos de Alimentos
// ============================================

// src/services/nutritionApi.js
import axios from 'axios';

const NUTRITIONIX_API_KEY = process.env.EXPO_PUBLIC_NUTRITIONIX_API_KEY;
const NUTRITIONIX_URL = 'https://www.nutritionix.com/api/v2';

export async function searchFood(foodName) {
  try {
    const response = await axios.get(`${NUTRITIONIX_URL}/search/instant`, {
      params: {
        query: foodName,
        limit: 5,
      },
      headers: {
        'x-app-id': NUTRITIONIX_API_KEY,
        'x-app-key': process.env.EXPO_PUBLIC_NUTRITIONIX_APP_KEY,
      },
    });

    return {
      success: true,
      results: response.data.common || [],
    };
  } catch (error) {
    console.error('Nutritionix API Error:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function getFoodNutrition(foodId) {
  try {
    const response = await axios.post(
      `${NUTRITIONIX_URL}/natural/nutrients`,
      {
        query: foodId,
      },
      {
        headers: {
          'x-app-id': NUTRITIONIX_API_KEY,
          'x-app-key': process.env.EXPO_PUBLIC_NUTRITIONIX_APP_KEY,
        },
      }
    );

    return {
      success: true,
      nutrition: response.data,
    };
  } catch (error) {
    console.error('Nutritionix API Error:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

// ============================================
// 4. CUSTOM HOOK - Usar APIs Fácilmente
// ============================================

// src/hooks/useFoodAnalysis.js
import { useState } from 'react';
import { scanTicketWithVision } from '../services/visionApi';
import { analyzeNutritionWithClaude } from '../services/claudeApi';

export function useFoodAnalysis() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const analyzeFromPhoto = async (imageBase64) => {
    setLoading(true);
    setError(null);

    try {
      // Paso 1: Escanear con Vision
      const visionResult = await scanTicketWithVision(imageBase64);
      if (!visionResult.success) throw new Error(visionResult.error);

      // Paso 2: Analizar con Claude
      const claudeResult = await analyzeNutritionWithClaude(
        visionResult.rawText
      );
      if (!claudeResult.success) throw new Error(claudeResult.error);

      setLoading(false);
      return claudeResult.data;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return null;
    }
  };

  return { analyzeFromPhoto, loading, error };
}

// ============================================
// 5. USO EN COMPONENTE
// ============================================

// Ejemplo de uso en ScanScreen.js
import { useFoodAnalysis } from '../hooks/useFoodAnalysis';

function ScanScreen() {
  const { analyzeFromPhoto, loading, error } = useFoodAnalysis();

  const handlePhotoTaken = async (imageBase64) => {
    const result = await analyzeFromPhoto(imageBase64);
    
    if (result) {
      // Mostrar resultado
      console.log('Nutritional Info:', result);
      // Actualizar UI con el resultado
    } else {
      // Mostrar error
      console.error('Error:', error);
    }
  };

  return (
    // ... JSX
  );
}

// ============================================
// 6. CONFIGURACIÓN DE AXIOS - Interceptores
// ============================================

// src/services/api.js
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = process.env.EXPO_PUBLIC_API_URL;

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// Interceptor para agregar token
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('userToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor para manejar errores
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expiró, logout
      await AsyncStorage.removeItem('userToken');
    }
    return Promise.reject(error);
  }
);

export default api;

// ============================================
// 7. STORE GLOBAL CON ZUSTAND
// ============================================

// src/store/useStore.js
import create from 'zustand';

const useStore = create((set) => ({
  // Estado
  user: null,
  pantryItems: [],
  scansRemaining: 5,
  todayNutrition: {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
  },

  // Acciones
  setUser: (user) => set({ user }),
  
  addPantryItem: (item) =>
    set((state) => ({
      pantryItems: [...state.pantryItems, item],
    })),

  removePantryItem: (itemId) =>
    set((state) => ({
      pantryItems: state.pantryItems.filter((item) => item.id !== itemId),
    })),

  updateNutrition: (nutrition) =>
    set((state) => ({
      todayNutrition: {
        ...state.todayNutrition,
        ...nutrition,
      },
    })),

  decrementScans: () =>
    set((state) => ({
      scansRemaining: Math.max(0, state.scansRemaining - 1),
    })),
}));

export default useStore;

// ============================================
// 8. USO EN COMPONENTE CON STORE
// ============================================

// Ejemplo de uso
import useStore from '../store/useStore';

function MyComponent() {
  const user = useStore((state) => state.user);
  const pantryItems = useStore((state) => state.pantryItems);
  const addPantryItem = useStore((state) => state.addPantryItem);

  return (
    <View>
      <Text>Usuario: {user?.name}</Text>
      <Text>Ingredientes: {pantryItems.length}</Text>
      <Button
        title="Agregar Tomate"
        onPress={() => addPantryItem({ id: 1, name: 'Tomate' })}
      />
    </View>
  );
}

// ============================================
// 9. AUTENTICACIÓN CON GOOGLE
// ============================================

// src/services/auth.js
import * as GoogleSignIn from 'expo-google-sign-in';
import AsyncStorage from '@react-native-async-storage/async-storage';

export async function signInWithGoogle() {
  try {
    await GoogleSignIn.initAsync({
      clientId: process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID,
    });

    const result = await GoogleSignIn.signInAsync();

    // Guardar token
    await AsyncStorage.setItem('userToken', result.authentication.accessToken);
    await AsyncStorage.setItem('user', JSON.stringify(result.user));

    return {
      success: true,
      user: result.user,
    };
  } catch (error) {
    console.error('Google Sign In Error:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function logout() {
  try {
    await GoogleSignIn.signOutAsync();
    await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('user');
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// ============================================
// INSTALACIÓN DE DEPENDENCIAS NECESARIAS
// ============================================

/*
npm install @anthropic-ai/sdk
npm install @google-cloud/vision
npm install axios
npm install zustand
npm install expo-google-sign-in
npm install @react-native-async-storage/async-storage
*/

// ============================================
// VARIABLES DE ENTORNO REQUERIDAS (.env)
// ============================================

/*
EXPO_PUBLIC_GOOGLE_VISION_API_KEY=tu_clave
EXPO_PUBLIC_CLAUDE_API_KEY=tu_clave
EXPO_PUBLIC_NUTRITIONIX_API_KEY=tu_clave
EXPO_PUBLIC_API_URL=https://api.nutreats.app
EXPO_PUBLIC_GOOGLE_CLIENT_ID=tu_client_id
*/

// ============================================
// FLUJO COMPLETO: De Foto a Nutrición
// ============================================

/*
1. Usuario toma foto del alimento
   ↓
2. ScanScreen captura imagen → base64
   ↓
3. Google Vision API: OCR de ingredientes
   ↓
4. Claude API: Análisis nutricional
   ↓
5. Store Zustand: Guarda datos
   ↓
6. UI: Muestra resultados
   ↓
7. Backend: Sincroniza con servidor
*/

export default {}; // Archivo de referencia
