import axios from 'axios';

export const axiosClient = axios.create({
  baseURL: 'https://www.themealdb.com/api/json/v1/1/',
  timeout: 15000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use(
  config => {
    console.log(
      '[API Request]',
      config.method?.toUpperCase(),
      `${config.baseURL ?? ''}${config.url ?? ''}`,
      config.params ?? '',
    );

    return config;
  },
  error => {
    console.log('[API Request Error]', error);
    return Promise.reject(error);
  },
);

axiosClient.interceptors.response.use(
  response => {
    console.log('[API Response]', response.status, response.config.url);
    return response;
  },
  error => {
    console.log('[API Response Error Message]', error?.message);
    console.log('[API Response Error Code]', error?.code);
    console.log('[API Response Error Config]', error?.config?.url);
    console.log('[API Response Error Params]', error?.config?.params);

    if (error.response) {
      return Promise.reject(
        new Error(
          `Error ${error.response.status}: no se pudo obtener la información.`,
        ),
      );
    }

    if (error.request) {
      return Promise.reject(
        new Error(
          'No se recibió respuesta de TheMealDB. Revisa la conexión del emulador o los permisos de Internet.',
        ),
      );
    }

    return Promise.reject(
      new Error('No se pudo preparar la solicitud a la API.'),
    );
  },
);