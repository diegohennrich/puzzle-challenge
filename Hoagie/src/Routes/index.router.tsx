import React, { useEffect, useState } from 'react';
import { AuthRoutes } from './auth.routes';
import { AppRoutes } from './app.routes';
import { NavigationContainer } from '@react-navigation/native';
import { useAuthStore } from '../Stores/use-auth.store';
import { View, ActivityIndicator } from 'react-native';

const Router = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated())
  
  useEffect(() => {
    // Aguarda a hidratação do store do AsyncStorage
    const unsubscribe = useAuthStore.persist.onFinishHydration(() => {
      setIsHydrated(true);
    });
    
    // Se já estiver hidratado, atualiza imediatamente
    if (useAuthStore.persist.hasHydrated()) {
      setIsHydrated(true);
    }
    
    return unsubscribe;
  }, []);
  
  console.log("isHydrated:", isHydrated, "isAuthenticated:", isAuthenticated)

  // Mostra loading enquanto carrega o estado de autenticação
  if (!isHydrated) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <AppRoutes /> : <AuthRoutes />}
    </NavigationContainer>
  );
};

export default Router;