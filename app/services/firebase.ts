import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

/**
 * CONFIGURAÇÃO DO FIREBASE
 * Aqui conectamos nosso aplicativo ao projeto que você criou no Google Firebase.
 * Cada credencial abaixo identifica seu banco de dados e sistema de autenticação.
 */
const firebaseConfig = {
  apiKey: "AIzaSyDn8l0PnA4PmQXR_p-90FOj_GaONPg8tPs",
  authDomain: "fir-alpha-b0c62.firebaseapp.com",
  projectId: "fir-alpha-b0c62",
  storageBucket: "fir-alpha-b0c62.firebasestorage.app",
  messagingSenderId: "460498718707",
  appId: "1:460498718707:web:f27740a6d0d169a968cc86"
};

// Inicializamos o app do Firebase com as configurações acima
const app = initializeApp(firebaseConfig);

// Exportamos o 'auth' (para login) e o 'db' (para o banco de dados de alunos)
export const auth = getAuth(app);
export const db = getFirestore(app);
