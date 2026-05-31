import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {SafeAreaView} from 'react-native-safe-area-context';

import {EmptyState} from '../components';
import {getMealDetailById} from '../api';
import {AppStackParamList} from '../navigation/types';
import {
  colors,
  fontSize,
  fontWeight,
  radius,
  shadow,
  spacing,
} from '../styles/appStyles';
import {MealDetail} from '../types';

type DetailScreenProps = NativeStackScreenProps<AppStackParamList, 'Detail'>;

export function DetailScreen({
  navigation,
  route,
}: DetailScreenProps): React.JSX.Element {
  const {mealId} = route.params;

  const [meal, setMeal] = useState<MealDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    async function loadMealDetail(): Promise<void> {
      try {
        setLoading(true);
        setError(null);

        const detail = await getMealDetailById(mealId);

        if (!detail) {
          setError('No se encontró la receta seleccionada.');
          return;
        }

        setMeal(detail);
      } catch (requestError) {
        setError(
          requestError instanceof Error
            ? requestError.message
            : 'No se pudo cargar el detalle de la receta.',
        );
      } finally {
        setLoading(false);
      }
    }

    loadMealDetail();
  }, [mealId]);

  const showImage = Boolean(meal?.imageUrl) && !imageError;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={colors.background} barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Text style={styles.backText}>← Volver</Text>
        </TouchableOpacity>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={styles.loadingText}>Cargando receta...</Text>
          </View>
        ) : null}

        {!loading && error ? (
          <EmptyState
            icon="⚠️"
            title="No se pudo cargar la receta"
            description={error}
          />
        ) : null}

        {!loading && !error && meal ? (
          <>
            <View style={styles.imageContainer}>
              {showImage ? (
                <Image
                  source={{uri: meal.imageUrl}}
                  style={styles.image}
                  resizeMode="cover"
                  onError={() => setImageError(true)}
                />
              ) : (
                <View style={styles.imageFallback}>
                  <Text style={styles.fallbackIcon}>🥘</Text>
                </View>
              )}
            </View>

            <Text style={styles.label}>DETALLE DE RECETA</Text>
            <Text style={styles.title}>{meal.name}</Text>

            <View style={styles.badgeRow}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{meal.category}</Text>
              </View>

              <View style={styles.badge}>
                <Text style={styles.badgeText}>{meal.area}</Text>
              </View>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.fieldLabel}>Categoría</Text>
              <Text style={styles.fieldValue}>{meal.category}</Text>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.fieldLabel}>Origen</Text>
              <Text style={styles.fieldValue}>{meal.area}</Text>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.fieldLabel}>Ingredientes principales</Text>

              {meal.ingredients.slice(0, 8).map(item => (
                <Text
                  key={`${item.ingredient}-${item.measure}`}
                  style={styles.ingredientText}>
                  • {item.ingredient}
                  {item.measure ? ` - ${item.measure}` : ''}
                </Text>
              ))}
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.fieldLabel}>Instrucciones</Text>
              <Text style={styles.instructions}>{meal.instructions}</Text>
            </View>

            {meal.youtubeUrl ? (
              <View style={styles.infoCard}>
                <Text style={styles.fieldLabel}>Video de referencia</Text>
                <Text style={styles.linkText}>{meal.youtubeUrl}</Text>
              </View>
            ) : null}
          </>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: spacing.md,
  },
  backText: {
    color: colors.primary,
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  loadingText: {
    color: colors.textMuted,
    fontSize: fontSize.sm,
    marginTop: spacing.md,
  },
  imageContainer: {
    height: 260,
    borderRadius: radius.lg,
    backgroundColor: colors.primaryLight,
    overflow: 'hidden',
    marginBottom: spacing.lg,
    ...shadow.card,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackIcon: {
    fontSize: 64,
  },
  label: {
    color: colors.primary,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    letterSpacing: 3,
    marginBottom: spacing.sm,
  },
  title: {
    color: colors.text,
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.md,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  badge: {
    backgroundColor: colors.primaryLight,
    borderRadius: radius.round,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  badgeText: {
    color: colors.primaryDark,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    textTransform: 'uppercase',
  },
  infoCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  fieldLabel: {
    color: colors.textMuted,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  fieldValue: {
    color: colors.text,
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
  },
  ingredientText: {
    color: colors.text,
    fontSize: fontSize.sm,
    lineHeight: 22,
  },
  instructions: {
    color: colors.text,
    fontSize: fontSize.sm,
    lineHeight: 22,
  },
  linkText: {
    color: colors.primary,
    fontSize: fontSize.sm,
    lineHeight: 22,
  },
});