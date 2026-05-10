// src/screens/Home/index.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  RefreshControl,
} from 'react-native';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';

import { COLORS, SPACING } from '../../assets/colors';

const HomeScreen = ({ navigation }) => {
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({
    calories: 1620,
    caloriesGoal: 2000,
    protein: 72,
    proteinGoal: 80,
    scansRemaining: 3,
  });

  const onRefresh = () => {
    setRefreshing(true);
    // Simular carga de datos
    setTimeout(() => setRefreshing(false), 1000);
  };

  const progressPercent = (stats.calories / stats.caloriesGoal) * 100;

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Bienvenido</Text>
          <Text style={styles.subGreeting}>Tu nutrición hoy</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {stats.scansRemaining} escaneos
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* CARD DE CALORÍAS */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Calorías Hoy</Text>

          {/* Barra de progreso */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${Math.min(progressPercent, 100)}%` },
                ]}
              />
            </View>
            <Text style={styles.progressText}>
              {stats.calories} / {stats.caloriesGoal} kcal
            </Text>
          </View>

          {/* Macros rápida */}
          <View style={styles.macroGrid}>
            <View style={styles.macroItem}>
              <Text style={styles.macroValue}>{stats.protein}g</Text>
              <Text style={styles.macroLabel}>Proteína</Text>
            </View>
            <View style={styles.macroItem}>
              <Text style={styles.macroValue}>185g</Text>
              <Text style={styles.macroLabel}>Carbos</Text>
            </View>
            <View style={styles.macroItem}>
              <Text style={styles.macroValue}>45g</Text>
              <Text style={styles.macroLabel}>Grasas</Text>
            </View>
          </View>
        </View>

        {/* ACCIONES RÁPIDAS */}
        <Text style={styles.sectionTitle}>Acciones Rápidas</Text>

        <View style={styles.actionsGrid}>
          {/* Escanear Ticket */}
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Scan')}
          >
            <View style={styles.actionIconContainer}>
              <FontAwesome6 name="receipt" size={24} color={COLORS.bgWhite} />
            </View>
            <Text style={styles.actionLabel}>Escanear{'\n'}Ticket</Text>
          </TouchableOpacity>

          {/* Foto de Comida */}
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Scan')}
          >
            <View style={styles.actionIconContainer}>
              <FontAwesome6 name="image" size={24} color={COLORS.bgWhite} />
            </View>
            <Text style={styles.actionLabel}>Foto de{'\n'}Comida</Text>
          </TouchableOpacity>

          {/* Ver Recetas */}
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Recipes')}
          >
            <View style={styles.actionIconContainer}>
              <FontAwesome6 name="utensils" size={24} color={COLORS.bgWhite} />
            </View>
            <Text style={styles.actionLabel}>Ver{'\n'}Recetas</Text>
          </TouchableOpacity>

          {/* Mi Alacena */}
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Pantry')}
          >
            <View style={styles.actionIconContainer}>
              <FontAwesome6 name="jar" size={24} color={COLORS.bgWhite} />
            </View>
            <Text style={styles.actionLabel}>Mi{'\n'}Alacena</Text>
          </TouchableOpacity>
        </View>

        {/* RECETAS SUGERIDAS */}
        <Text style={styles.sectionTitle}>Recetas Sugeridas</Text>

        <TouchableOpacity style={styles.recipeCard}>
          <View style={styles.recipeContent}>
            <Text style={styles.recipeName}>Ensalada Mediterránea</Text>
            <View style={styles.recipeInfo}>
              <Text style={styles.recipeTime}>⏱️ 15 min</Text>
              <Text style={styles.recipeCalories}>180 kcal</Text>
              <View style={styles.recipeDifficulty}>
                <Text style={styles.difficultyText}>Fácil</Text>
              </View>
            </View>
          </View>
          <FontAwesome6 
            name="chevron-right" 
            size={16} 
            color={COLORS.primary}
            style={styles.recipeArrow}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.recipeCard}>
          <View style={styles.recipeContent}>
            <Text style={styles.recipeName}>Pollo al Horno con Brócoli</Text>
            <View style={styles.recipeInfo}>
              <Text style={styles.recipeTime}>⏱️ 30 min</Text>
              <Text style={styles.recipeCalories}>320 kcal</Text>
              <View style={[styles.recipeDifficulty, { backgroundColor: '#E3F2FD' }]}>
                <Text style={[styles.difficultyText, { color: '#1976D2' }]}>
                  Proteína
                </Text>
              </View>
            </View>
          </View>
          <FontAwesome6 
            name="chevron-right" 
            size={16} 
            color={COLORS.primary}
            style={styles.recipeArrow}
          />
        </TouchableOpacity>

        {/* ESPACIADO INFERIOR */}
        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgWhite,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.primary,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.bgWhite,
  },
  subGreeting: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
  },
  badge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
  },
  badgeText: {
    color: COLORS.bgWhite,
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
  },
  card: {
    backgroundColor: COLORS.bgLight,
    borderRadius: 16,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  progressContainer: {
    marginBottom: SPACING.md,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: SPACING.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.secondary,
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  macroGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: SPACING.md,
  },
  macroItem: {
    alignItems: 'center',
  },
  macroValue: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
  },
  macroLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
    marginTop: SPACING.lg,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: SPACING.xl,
  },
  actionButton: {
    width: '48%',
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: SPACING.md,
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  actionIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  actionLabel: {
    color: COLORS.bgWhite,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 16,
  },
  recipeCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.greenLight,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  recipeContent: {
    flex: 1,
  },
  recipeName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  recipeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  recipeTime: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  recipeCalories: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  recipeDifficulty: {
    backgroundColor: '#F0F4E8',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 6,
  },
  difficultyText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.primary,
  },
  recipeArrow: {
    marginLeft: SPACING.md,
  },
});

export default HomeScreen;
