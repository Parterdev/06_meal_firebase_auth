import React, {useState} from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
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
import {AuthFormErrors, AuthFormValues} from '../types';
import {
  getFirstAuthFormError,
  hasAuthFormErrors,
  validateRegisterForm,
} from '../utils';

type RegisterScreenProps = NativeStackScreenProps<
  AuthStackParamList,
  'Register'
>;

const initialFormValues: AuthFormValues = {
  email: '',
  password: '',
  confirmPassword: '',
};

export function RegisterScreen({
  navigation,
}: RegisterScreenProps): React.JSX.Element {
  const {register} = useAuth();

  const [formValues, setFormValues] =
    useState<AuthFormValues>(initialFormValues);
  const [errors, setErrors] = useState<AuthFormErrors>({});
  const [loading, setLoading] = useState(false);

  const updateField = (
    field: keyof AuthFormValues,
    value: string,
  ): void => {
    setFormValues(currentValues => ({
      ...currentValues,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors(currentErrors => ({
        ...currentErrors,
        [field]: undefined,
      }));
    }
  };

  const handleRegister = async (): Promise<void> => {
    const validationErrors = validateRegisterForm(formValues);

    if (hasAuthFormErrors(validationErrors)) {
      setErrors(validationErrors);
      Alert.alert('Formulario inválido', getFirstAuthFormError(validationErrors));
      return;
    }

    try {
      setLoading(true);

      await register(formValues.email, formValues.password);
    } catch (error) {
      Alert.alert(
        'Error al registrar',
        error instanceof Error
          ? error.message
          : 'No se pudo crear la cuenta. Inténtalo nuevamente.',
      );
    } finally {
      setLoading(false);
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
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.goBack()}
            style={styles.backButton}>
            <Text style={styles.backText}>← Volver</Text>
          </TouchableOpacity>

          <Text style={styles.icon}>👨‍🍳</Text>

          <Text style={styles.label}>REGISTRO</Text>

          <Text style={styles.title}>Crear cuenta</Text>

          <Text style={styles.description}>
            Crea una cuenta con Firebase Authentication para acceder al catálogo de recetas.
          </Text>

          <View style={styles.form}>
            <AppTextInput
              label="Correo electrónico"
              required
              value={formValues.email}
              placeholder="correo@ejemplo.com"
              keyboardType="email-address"
              error={errors.email}
              onChangeText={text => updateField('email', text)}
            />

            <AppTextInput
              label="Contraseña"
              required
              value={formValues.password}
              placeholder="Mínimo 6 caracteres"
              secureTextEntry
              error={errors.password}
              onChangeText={text => updateField('password', text)}
            />

            <AppTextInput
              label="Confirmar contraseña"
              required
              value={formValues.confirmPassword}
              placeholder="Repite tu contraseña"
              secureTextEntry
              error={errors.confirmPassword}
              onChangeText={text => updateField('confirmPassword', text)}
            />

            <AppButton
              title="Registrar cuenta"
              loading={loading}
              disabled={loading}
              onPress={handleRegister}
            />

            <AppButton
              title="Ya tengo cuenta"
              variant="secondary"
              disabled={loading}
              onPress={() => navigation.goBack()}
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
    paddingTop: spacing.lg,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: spacing.lg,
  },
  backText: {
    color: colors.primary,
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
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