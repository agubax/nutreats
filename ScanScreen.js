// src/screens/Scan/index.js
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Modal,
  ActivityIndicator,
} from 'react-native';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import * as ImagePicker from 'expo-image-picker';

import { COLORS, SPACING } from '../../assets/colors';

const ScanScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const [scannedItems, setScannedItems] = useState([
    { id: 1, type: 'ticket', store: 'Mercadona', amount: 45.80, date: 'Hoy' },
    { id: 2, type: 'ticket', store: 'Carrefour', amount: 128.50, date: 'Ayer' },
  ]);

  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setLoading(true);
      // Simular procesamiento
      setTimeout(() => {
        setLoading(false);
        // Aquí iría la lógica de escaneo real
      }, 2000);
    }
  };

  const handleTakePhoto = async () => {
    // Requiere permisos de cámara
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setLoading(true);
      // Simular procesamiento
      setTimeout(() => {
        setLoading(false);
        // Aquí iría la lógica de escaneo real
      }, 2000);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Escanear</Text>
        <Text style={styles.subtitle}>Elige qué deseas escanear</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* OPCIONES DE ESCANEO */}
        <Text style={styles.sectionTitle}>Tipos de Escaneo</Text>

        {/* OPCIÓN 1: Ticket de Compra */}
        <TouchableOpacity 
          style={styles.scanOption}
          onPress={handlePickImage}
          activeOpacity={0.7}
        >
          <View style={styles.optionIconContainer}>
            <FontAwesome6 
              name="receipt" 
              size={32} 
              color={COLORS.secondary}
              solid
            />
          </View>
          <View style={styles.optionContent}>
            <Text style={styles.optionTitle}>Escanear Ticket</Text>
            <Text style={styles.optionDesc}>
              Fotografia tu ticket de compra. La app detectará todos los productos.
            </Text>
            <Text style={styles.optionBenefit}>
              ✓ Crea tu alacena virtual automáticamente
            </Text>
          </View>
          <FontAwesome6 
            name="chevron-right" 
            size={20} 
            color={COLORS.textTertiary}
          />
        </TouchableOpacity>

        {/* OPCIÓN 2: Nutrition Facts */}
        <TouchableOpacity 
          style={styles.scanOption}
          onPress={handlePickImage}
          activeOpacity={0.7}
        >
          <View style={styles.optionIconContainer}>
            <FontAwesome6 
              name="tag" 
              size={32} 
              color={COLORS.primary}
              solid
            />
          </View>
          <View style={styles.optionContent}>
            <Text style={styles.optionTitle}>Nutrition Facts</Text>
            <Text style={styles.optionDesc}>
              Escanea la tabla nutricional de un producto para conocer su valor.
            </Text>
            <Text style={styles.optionBenefit}>
              ✓ Conoce qué tan saludable es el producto
            </Text>
          </View>
          <FontAwesome6 
            name="chevron-right" 
            size={20} 
            color={COLORS.textTertiary}
          />
        </TouchableOpacity>

        {/* OPCIÓN 3: Foto de Comida */}
        <TouchableOpacity 
          style={styles.scanOption}
          onPress={handleTakePhoto}
          activeOpacity={0.7}
        >
          <View style={styles.optionIconContainer}>
            <FontAwesome6 
              name="image" 
              size={32} 
              color={COLORS.secondary}
              solid
            />
          </View>
          <View style={styles.optionContent}>
            <Text style={styles.optionTitle}>Foto de Comida</Text>
            <Text style={styles.optionDesc}>
              Toma una foto de tu platillo. La IA identificará qué es y su nutrición.
            </Text>
            <Text style={styles.optionBenefit}>
              ✓ Registra tu comida en segundos
            </Text>
          </View>
          <FontAwesome6 
            name="chevron-right" 
            size={20} 
            color={COLORS.textTertiary}
          />
        </TouchableOpacity>

        {/* ESCANEOS RECIENTES */}
        <Text style={[styles.sectionTitle, { marginTop: SPACING.xl }]}>
          Últimos Escaneos
        </Text>

        {scannedItems.map((item) => (
          <View key={item.id} style={styles.scanItem}>
            <View style={styles.scanItemIcon}>
              <FontAwesome6 
                name="receipt" 
                size={20} 
                color={COLORS.primary}
              />
            </View>
            <View style={styles.scanItemContent}>
              <Text style={styles.scanItemName}>{item.store}</Text>
              <Text style={styles.scanItemDate}>{item.date}</Text>
            </View>
            <Text style={styles.scanItemAmount}>${item.amount.toFixed(2)}</Text>
          </View>
        ))}

        {/* INFORMACIÓN */}
        <View style={styles.infoBox}>
          <FontAwesome6 name="info-circle" size={16} color={COLORS.info} />
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>Información</Text>
            <Text style={styles.infoText}>
              Tienes <Text style={styles.infoBold}>3 escaneos gratis</Text> este mes. 
              Suscríbete para acceso ilimitado por $3.99/mes.
            </Text>
          </View>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>

      {/* LOADING MODAL */}
      {loading && (
        <Modal
          transparent
          animationType="fade"
          visible={loading}
        >
          <View style={styles.loadingContainer}>
            <View style={styles.loadingBox}>
              <ActivityIndicator 
                size="large" 
                color={COLORS.primary} 
              />
              <Text style={styles.loadingText}>Procesando...</Text>
            </View>
          </View>
        </Modal>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgWhite,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.primary,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.bgWhite,
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  scanOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.bgLight,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderBottomWidth: 2,
    borderBottomColor: '#E8E8E8',
  },
  optionIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: COLORS.bgWhite,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  optionDesc: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
    lineHeight: 16,
  },
  optionBenefit: {
    fontSize: 11,
    color: COLORS.primary,
    fontWeight: '600',
  },
  scanItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.bgLight,
    borderRadius: 8,
    marginBottom: SPACING.sm,
  },
  scanItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: COLORS.bgWhite,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  scanItemContent: {
    flex: 1,
  },
  scanItemName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  scanItemDate: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  scanItemAmount: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: SPACING.md,
    marginTop: SPACING.xl,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.info,
  },
  infoContent: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.info,
    marginBottom: SPACING.xs,
  },
  infoText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 16,
  },
  infoBold: {
    fontWeight: '700',
    color: COLORS.info,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingBox: {
    backgroundColor: COLORS.bgWhite,
    borderRadius: 16,
    padding: SPACING.xl,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: SPACING.md,
    fontSize: 14,
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
});

export default ScanScreen;
