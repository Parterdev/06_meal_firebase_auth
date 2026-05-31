import React, {useState} from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {SafeAreaView} from 'react-native-safe-area-context';

import {AppButton, AppTextInput} from '../components';
import {useAuth} from '../context';
import {AuthStackParamList} from '../navigation/types';
import {
  colors,
  fontSize,
  fontWeight,
  spacing,
} from '../styles/appStyles';
import {AuthFormErrors} from '../types';
import {
  getFirstAuthFormError,
  hasAuthFormErrors,
  validateLoginForm,
} from '../utils';

type LoginScreenProps = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({
  navigation,
}: LoginScreenProps): React.JSX.Element {
  const {login} = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<AuthFormErrors>({});
  const [loading, setLoading] = useState(false);

  const handleLogin = async (): Promise<void> => {
    const validationErrors = validateLoginForm({
      email,
      password,
    });

    if (hasAuthFormErrors(validationErrors)) {
      setErrors(validationErrors);
      Alert.alert('Formulario inválido', getFirstAuthFormError(validationErrors));
      return;
    }

    try {
      setLoading(true);
      await login(email, password);
    } catch (error) {
      Alert.alert(
        'Error al iniciar sesión',
        error instanceof Error
          ? error.message
          : 'No se pudo iniciar sesión. Inténtalo nuevamente.',
      );
    } finally {
      setLoading(false);
    }
  };

  const updateEmail = (value: string): void => {
    setEmail(value);

    if (errors.email) {
      setErrors(currentErrors => ({
        ...currentErrors,
        email: undefined,
      }));
    }
  };

  const updatePassword = (value: string): void => {
    setPassword(value);

    if (errors.password) {
      setErrors(currentErrors => ({
        ...currentErrors,
        password: undefined,
      }));
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={colors.background} barStyle="dark-content" />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}>
          <Text style={styles.icon}>🍽️</Text>

          <Text style={styles.label}>THE MEAL DB</Text>

          <Text style={styles.title}>Bienvenido</Text>

          <Text style={styles.description}>
            Inicia sesión para explorar recetas conectadas a TheMealDB.
          </Text>

          <View style={styles.form}>
            <AppTextInput
              label="Correo electrónico"
              required
              value={email}
              placeholder="correo@ejemplo.com"
              keyboardType="email-address"
              error={errors.email}
              onChangeText={updateEmail}
            />

            <AppTextInput
              label="Contraseña"
              required
              value={password}
              placeholder="Mínimo 6 caracteres"
              secureTextEntry
              error={errors.password}
              onChangeText={updatePassword}
            />

            <AppButton
              title="Iniciar sesión"
              loading={loading}
              disabled={loading}
              onPress={handleLogin}
            />

            <AppButton
              title="Crear cuenta"
              variant="secondary"
              disabled={loading}
              onPress={() => navigation.navigate('Register')}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: spacing.md,
    justifyContent: 'center',
  },
  icon: {
    fontSize: 64,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  label: {
    color: colors.primary,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    letterSpacing: 4,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  title: {
    color: colors.text,
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  description: {
    color: colors.textMuted,
    fontSize: fontSize.md,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  form: {
    marginTop: spacing.md,
  },
});