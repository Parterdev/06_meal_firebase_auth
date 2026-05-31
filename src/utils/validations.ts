import {AuthFormErrors, AuthFormValues} from '../types';

export function validateLoginForm(
  values: Pick<AuthFormValues, 'email' | 'password'>,
): AuthFormErrors {
  const errors: AuthFormErrors = {};

  if (!values.email.trim()) {
    errors.email = 'El correo electrónico es obligatorio.';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'El correo electrónico no tiene un formato válido.';
  }

  if (!values.password.trim()) {
    errors.password = 'La contraseña es obligatoria.';
  }

  return errors;
}

export function validateRegisterForm(
  values: AuthFormValues,
): AuthFormErrors {
  const errors = validateLoginForm(values);

  if (values.password.trim().length > 0 && values.password.trim().length < 6) {
    errors.password = 'La contraseña debe tener al menos 6 caracteres.';
  }

  if (!values.confirmPassword.trim()) {
    errors.confirmPassword = 'Debes confirmar la contraseña.';
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = 'Las contraseñas no coinciden.';
  }

  return errors;
}

export function hasAuthFormErrors(errors: AuthFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function getFirstAuthFormError(errors: AuthFormErrors): string {
  return (
    errors.email ??
    errors.password ??
    errors.confirmPassword ??
    'Revisa los campos del formulario.'
  );
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}