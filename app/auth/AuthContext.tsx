import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '../services/firebase';

/**
 * CONTEXTO DE AUTENTICAÇÃO
 * Este arquivo funciona como um "vigia" em todo o app. Ele monitora se o 
 * professor está logado ou não e compartilha essa informação com todas as telas.
 */

interface AuthContextType {
  user: User | null; // Informações do usuário logado
  loading: boolean;  // Indica se ainda estamos verificando o login
}

const AuthContext = createContext<AuthContextType>({ user: null, loading: true });

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Ouve as mudanças de estado de login (logou ou saiu)
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false); // Já sabemos se o usuário existe, paramos de carregar
    });

    // Limpa o observador quando o app é fechado
    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Atalho para usar as informações de login em outras telas
export const useAuth = () => useContext(AuthContext);
