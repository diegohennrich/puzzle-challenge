import { createStackNavigator } from '@react-navigation/stack';
import React, { FC } from 'react';
import { SignInPage } from '../Pages/Auth/SignIn/sign-in.page';
import { SignUpPage } from '../Pages/Auth/SignUp/sign-up.page';

const Stack = createStackNavigator();

const AuthRoutes: FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="SignIn" component={SignInPage} />
      <Stack.Screen name="SignUp" component={SignUpPage} />
    </Stack.Navigator>
  );
};

export { AuthRoutes };

