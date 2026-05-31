## Aplicación móvil Meal Firebase Auth - Semana 6

Aplicación móvil para consumir recetas desde TheMealDB API mediante Axios, integrando autenticación con Firebase Authentication y navegación entre pantallas.

- Ingeniería Informática - 7mo "A"
- Desarrollo de aplicaciones móviles con React Native
- Desarrollado con React Native CLI + TypeScript + Firebase Authentication + Axios + TheMealDB API + React Navigation

<p align="left">
  <img src="src/documents/mealdbhomescreen.png" alt="Pantalla principal de Meal Firebase Auth" width="320" />
</p>

## Descripción

Meal Firebase Auth es una aplicación móvil desarrollada con React Native CLI y TypeScript, enfocada en integrar autenticación de usuarios con Firebase Authentication y consumo de una API pública mediante Axios.

La aplicación permite registrar usuarios, iniciar sesión, mantener la sesión activa, cerrar sesión y consultar un catálogo de recetas obtenido desde TheMealDB API.

Además, implementa búsqueda de recetas por nombre, visualización de imágenes, pantalla de detalle con información ampliada y manejo de estados de carga, error y datos.

El proyecto fue desarrollado tomando como referencia la actividad práctica de la Semana 6, donde se solicita trabajar con Firebase Authentication, Axios, React Navigation, búsqueda, imágenes y una API pública gratuita.

## Funcionalidades

- Registro de usuario con Firebase Authentication.
- Inicio de sesión con email y contraseña.
- Logout funcional.
- Persistencia de sesión con AsyncStorage.
- Redirección automática según el estado de autenticación.
- Navegación separada entre AuthStack y AppStack.
- Consumo de TheMealDB API mediante Axios.
- Instancia centralizada de Axios con baseURL y timeout.
- Interceptores de request y response.
- Listado de recetas usando FlatList.
- Búsqueda de recetas por nombre en tiempo real.
- Mensaje visible cuando no existen resultados.
- Visualización de imágenes en las tarjetas de recetas.
- Visualización de imagen grande en la pantalla de detalle.
- Manejo de imagen por defecto cuando una imagen no carga.
- Pantalla de detalle con información completa de la receta.
- Manejo de estados loading, error y data.
- Código tipado con TypeScript.
- Estructura organizada por responsabilidades.

## Campos del formulario

Pantalla de Login:

- Correo electrónico.
- Contraseña.

Pantalla de Registro:

- Correo electrónico.
- Contraseña.
- Confirmar contraseña.

## Validaciones implementadas

- El correo electrónico es obligatorio.
- El correo debe tener un formato válido.
- La contraseña es obligatoria.
- La contraseña debe tener al menos 6 caracteres para el registro.
- La confirmación de contraseña es obligatoria.
- Las contraseñas deben coincidir.
- Se muestran alertas cuando el formulario es inválido.
- Se muestran mensajes de error cuando Firebase Authentication devuelve una respuesta no válida.
- Se controla el estado de carga durante login y registro.

## Datos de prueba utilizados para la demostración

Usuario de prueba creado desde la aplicación:

- Correo: litmeilateran@outlook.com
- Autenticación: Firebase Authentication
- Proveedor: Email/Password

Recetas consultadas desde TheMealDB:

- Flan
- Ezme
- Kabse
- Satee

Búsquedas probadas:

- Flan
- Chicken
- Texto sin coincidencias para validar el estado vacío.

## Resultados esperados

- Al abrir la aplicación sin sesión activa, se muestra la pantalla de Login.
- Desde Login se puede navegar a la pantalla de Registro.
- El usuario puede crear una cuenta usando Firebase Authentication.
- Al registrarse correctamente, la aplicación redirige automáticamente al Home.
- Si el usuario ya tiene una cuenta, puede iniciar sesión con email y contraseña.
- La sesión se mantiene activa mediante Firebase Auth y AsyncStorage.
- Al cerrar sesión, se limpia la sesión local y la aplicación vuelve al Login.
- En Home se cargan recetas desde TheMealDB API.
- La lista de recetas se muestra mediante FlatList.
- Cada receta muestra nombre, origen, categoría e imagen.
- El buscador filtra recetas por nombre en tiempo real.
- Si no existen resultados, se muestra un mensaje visible.
- Al seleccionar una receta, se navega a la pantalla de detalle.
- El detalle muestra imagen grande, nombre, categoría, origen, ingredientes, instrucciones y video si está disponible.
- Si una imagen no carga, se muestra una imagen por defecto.

## Evidencia de la base de datos

La aplicación utiliza Firebase Authentication para la gestión de usuarios.

Por seguridad, el archivo:

    src/config/firebaseConfig.ts

se encuentra en el repositorio con valores genéricos:

    const firebaseConfig = {
      apiKey: 'TU_API_KEY',
      authDomain: 'TU_AUTH_DOMAIN',
      projectId: 'TU_PROJECT_ID',
      storageBucket: 'TU_STORAGE_BUCKET',
      messagingSenderId: 'TU_MESSAGING_SENDER_ID',
      appId: 'TU_APP_ID',
    };

Para ejecutar la aplicación, se debe crear un proyecto propio en Firebase Console, habilitar Firebase Authentication con el proveedor Email/Password y reemplazar los valores del archivo de configuración.

Las evidencias de funcionamiento se encuentran en la carpeta:

    src/documents/

Dentro de esta carpeta se incluyen capturas de:

- Pantalla de Login.
- Pantalla de Registro.
- Usuario autenticado.
- Pantalla principal con recetas cargadas.
- Búsqueda de recetas.
- Estado sin resultados.
- Pantalla de detalle.
- Capturas de Postman probando los endpoints utilizados.
- Archivo de instrucciones de acceso al repositorio.

## Estructura principal del proyecto

- App.tsx
- index.js
- src/api/axiosClient.ts
- src/api/mealApi.ts
- src/components/AppButton.tsx
- src/components/AppTextInput.tsx
- src/components/EmptyState.tsx
- src/components/MealCard.tsx
- src/components/SearchBar.tsx
- src/config/firebaseConfig.ts
- src/context/AuthContext.tsx
- src/hooks/useMeals.ts
- src/navigation/AppStack.tsx
- src/navigation/AuthStack.tsx
- src/navigation/RootNavigator.tsx
- src/navigation/types.ts
- src/screens/LoginScreen.tsx
- src/screens/RegisterScreen.tsx
- src/screens/HomeScreen.tsx
- src/screens/DetailScreen.tsx
- src/services/authService.ts
- src/services/sessionService.ts
- src/styles/appStyles.ts
- src/types/auth.ts
- src/types/meal.ts
- src/utils/mealMapper.ts
- src/utils/validations.ts
- src/documents/instrucciones_meal_firebase_auth.txt

## Componentes de React Native utilizados

- View
- Text
- TextInput
- TouchableOpacity
- ScrollView
- FlatList
- Image
- ActivityIndicator
- Alert
- StatusBar
- KeyboardAvoidingView
- RefreshControl
- StyleSheet

## Librerias y dependencias utilizadas

- React Native CLI.
- TypeScript.
- Firebase.
- Firebase Authentication.
- Axios.
- React Navigation.
- Native Stack Navigator.
- React Native Screens.
- React Native Safe Area Context.
- AsyncStorage.

Dependencias principales instaladas:

    npm install firebase
    npm install axios
    npm install @react-navigation/native
    npm install @react-navigation/native-stack
    npm install react-native-screens react-native-safe-area-context
    npm install @react-native-async-storage/async-storage

## Requerimientos implementados

- Pantalla de Login con email y contraseña.
- Pantalla de Registro con validaciones.
- Logout funcional.
- Persistencia de sesión con AsyncStorage.
- AuthStack para Login y Registro.
- AppStack para Home y Detalle.
- Redirección automática según sesión.
- Instancia centralizada de Axios.
- baseURL configurada para TheMealDB.
- Timeout configurado en Axios.
- Interceptores de request y response.
- Interfaces TypeScript para autenticación.
- Interfaces TypeScript para recetas.
- Manejo de estados loading, error y data.
- FlatList con datos de la API.
- Barra de búsqueda en tiempo real por nombre.
- Mensaje visible cuando no hay resultados.
- Imágenes en tarjetas de lista.
- Imagen grande en pantalla de detalle.
- Manejo de imagen por defecto cuando una imagen no carga.
- Pantalla de detalle con más de 4 campos de información.
- Código organizado por responsabilidades.
- Uso de React Native CLI en lugar de Expo.

## Modelo de datos

Interface principal para el usuario autenticado:

    import {User} from 'firebase/auth';

    export interface AuthContextValue {
      user: User | null;
      initializing: boolean;
      login: (email: string, password: string) => Promise<void>;
      register: (email: string, password: string) => Promise<void>;
      logout: () => Promise<void>;
    }

Interface utilizada para formularios de autenticación:

    export interface AuthFormValues {
      email: string;
      password: string;
      confirmPassword: string;
    }

Interface utilizada para errores de autenticación:

    export interface AuthFormErrors {
      email?: string;
      password?: string;
      confirmPassword?: string;
    }

Interface base para recetas recibidas desde TheMealDB:

    export interface MealSummary {
      id: string;
      name: string;
      category: string;
      area: string;
      imageUrl: string;
    }

Interface utilizada para el detalle de una receta:

    export interface MealDetail extends MealSummary {
      instructions: string;
      youtubeUrl: string;
      sourceUrl: string;
      tags: string[];
      ingredients: MealIngredient[];
    }

Interface utilizada para ingredientes:

    export interface MealIngredient {
      ingredient: string;
      measure: string;
    }

## Flujo de autenticación

El flujo de autenticación implementado funciona de la siguiente manera:

1. El usuario abre la aplicación.
2. Si no existe sesión activa, se muestra AuthStack.
3. AuthStack contiene LoginScreen y RegisterScreen.
4. En RegisterScreen se crea una cuenta con Firebase Authentication.
5. En LoginScreen se inicia sesión con email y contraseña.
6. Si la autenticación es correcta, AuthContext actualiza el usuario.
7. RootNavigator detecta la sesión activa y muestra AppStack.
8. AppStack contiene HomeScreen y DetailScreen.
9. Al cerrar sesión, se ejecuta logout.
10. Se limpia la sesión local y la app vuelve al Login.

## Flujo de consumo de API

La aplicación consume TheMealDB API mediante una instancia centralizada de Axios.

La URL base configurada es:

    https://www.themealdb.com/api/json/v1/1/

Endpoint utilizado para búsqueda/listado:

    search.php?s=

Endpoint utilizado para detalle:

    lookup.php?i={mealId}

El flujo es el siguiente:

1. HomeScreen carga recetas desde TheMealDB.
2. La solicitud se ejecuta desde mealApi.ts.
3. Axios usa baseURL, timeout e interceptores.
4. La respuesta se transforma con mealMapper.ts.
5. Las recetas se almacenan en estado mediante useMeals.
6. FlatList renderiza las recetas.
7. SearchBar filtra los resultados en tiempo real por nombre.
8. Al seleccionar una receta, se navega a DetailScreen.
9. DetailScreen consulta el detalle por id usando lookup.php.
10. Se muestra la información completa de la receta.

## Flujo de búsqueda

La búsqueda se realiza en tiempo real sobre los datos cargados desde la API.

El usuario puede escribir el nombre de una receta en la barra de búsqueda:

    Buscar receta por nombre...

La aplicación filtra las recetas por el campo name.

Si existen coincidencias, se muestran en la lista.

Si no existen coincidencias, se muestra un estado vacío indicando que no se encontraron recetas.

## Manejo de imágenes

La aplicación muestra imágenes en dos niveles:

- Imagen pequeña en la tarjeta de la receta.
- Imagen grande en la pantalla de detalle.

Si una imagen no carga correctamente, se utiliza un fallback visual mediante emoji o imagen por defecto.

Esto permite que la interfaz no se rompa aunque la API no entregue una imagen válida o exista un error de carga.

## Instrucciones para ejecutar el proyecto

1. Clonar el repositorio:

        git clone https://github.com/Parterdev/06_meal_firebase_auth.git

2. Ingresar al proyecto:

        cd 06_meal_firebase_auth

3. Instalar dependencias:

        npm install

4. Configurar Firebase:

        Abrir el archivo:

        src/config/firebaseConfig.ts

        Reemplazar los valores por defecto por las credenciales reales del proyecto Firebase propio.

5. Habilitar Firebase Authentication:

        En Firebase Console:

        Build > Authentication > Sign-in method > Email/Password > Enable

6. Ejecutar Metro:

        npm run start

7. Ejecutar en Android:

        npm run android

8. Ejecutar en iOS:

        cd ios
        pod install
        cd ..
        npm run ios

## Nota

El archivo `src/config/firebaseConfig.ts` no contiene credenciales reales para evitar exposición pública del proyecto Firebase utilizado durante el desarrollo.

Para probar la aplicación, se debe configurar un proyecto propio en Firebase Console y habilitar Firebase Authentication con el proveedor Email/Password.

La aplicación consume TheMealDB API, una API pública gratuita para consultar recetas con imágenes e información de preparación.

Las evidencias del proyecto se encuentran en:

    src/documents/

El desarrollo fue realizado con React Native CLI, manteniendo compatibilidad con los requerimientos de la actividad académica de la Semana 6.

## Autor

Paúl Terán  
Ingeniería Informática - 7mo "A"