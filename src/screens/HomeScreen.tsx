import React from 'react';
import {
  Alert,
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  EmptyState,
  MealCard,
  SearchBar,
} from '../components';
import { useAuth } from '../context';
import { useMeals } from '../hooks';
import { AppStackParamList } from '../navigation/types';
import {
  colors,
  fontSize,
  fontWeight,
  radius,
  spacing,
} from '../styles/appStyles';

type HomeScreenProps = NativeStackScreenProps<AppStackParamList, 'Home'>;

export function HomeScreen({
  navigation,
}: HomeScreenProps): React.JSX.Element {
  const { logout, user } = useAuth();

  const {
    loading,
    error,
    searchText,
    filteredMeals,
    setSearchText,
    reloadMeals,
  } = useMeals();

  const hasMeals = filteredMeals.length > 0;
  const isSearching = searchText.trim().length > 0;

  const confirmLogout = (): void => {
    Alert.alert(
      'Cerrar sesión',
      '¿Seguro que deseas salir de la aplicación?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Salir',
          style: 'destructive',
          onPress: logout,
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={colors.background} barStyle="dark-content" />

      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerTextWrapper}>
            <Text style={styles.label}>THE MEAL DB</Text>
            <Text style={styles.title}>Recetas del mundo</Text>
            <Text style={styles.description} numberOfLines={2}>
              Explora recetas conectadas con Axios y Firebase Auth.
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.logoutButton}
            onPress={confirmLogout}>
            <Text style={styles.logoutText}>Salir</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.userCard}>
          <Text style={styles.userLabel}>SESIÓN ACTIVA</Text>
          <Text style={styles.userEmail} numberOfLines={1}>
            {user?.email ?? 'Usuario autenticado'}
          </Text>
        </View>

        <SearchBar
          value={searchText}
          placeholder="Buscar receta por nombre..."
          onChangeText={setSearchText}
          onClear={() => setSearchText('')}
        />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {isSearching ? 'RESULTADOS DE BÚSQUEDA' : 'RECETAS DISPONIBLES'}
          </Text>

          <Text style={styles.counterText}>
            {filteredMeals.length} items
          </Text>
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={styles.loadingText}>Cargando recetas...</Text>
          </View>
        ) : null}

        {!loading && error ? (
          <EmptyState
            icon="⚠️"
            title="No se pudieron cargar las recetas"
            description={error}
          />
        ) : null}

        {!loading && !error && !hasMeals ? (
          <EmptyState
            icon="🔍"
            title="No se encontraron recetas"
            description={
              isSearching
                ? `No existen resultados para "${searchText}". Intenta buscar otra receta.`
                : 'No hay recetas disponibles en este momento.'
            }
          />
        ) : null}

        {!loading && !error && hasMeals ? (
          <FlatList
            data={filteredMeals}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <MealCard
                meal={item}
                onPress={() =>
                  navigation.navigate('Detail', {
                    mealId: item.id,
                  })
                }
              />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            refreshControl={
              <RefreshControl
                refreshing={loading}
                colors={[colors.primary]}
                tintColor={colors.primary}
                onRefresh={reloadMeals}
              />
            }
          />
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    padding: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  headerTextWrapper: {
    flex: 1,
    paddingRight: spacing.md,
  },
  label: {
    color: colors.primary,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    letterSpacing: 3,
    marginBottom: spacing.xs,
  },
  title: {
    color: colors.text,
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.xs,
  },
  description: {
    color: colors.textMuted,
    fontSize: fontSize.sm,
    lineHeight: 20,
  },
  logoutButton: {
    backgroundColor: colors.danger,
    borderRadius: radius.round,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  logoutText: {
    color: colors.textLight,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
  },
  userCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  userLabel: {
    color: colors.textMuted,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    letterSpacing: 2,
    marginBottom: spacing.xs,
  },
  userEmail: {
    color: colors.text,
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    color: colors.textMuted,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    letterSpacing: 2,
  },
  counterText: {
    color: colors.primary,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
  },
  loadingContainer: {
    paddingVertical: spacing.xxl,
    alignItems: 'center',
  },
  loadingText: {
    color: colors.textMuted,
    fontSize: fontSize.sm,
    marginTop: spacing.md,
  },
  listContent: {
    paddingBottom: spacing.xxl,
  },
});