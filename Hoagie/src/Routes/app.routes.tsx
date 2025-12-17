import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import React, { FC } from 'react';
import { CommunityPage } from '../Pages/App/Community/community.page';
import { MyHogiesPage } from '../Pages/App/Hogies/MyHogies/my-hogies.page';
import { HogieFormPage } from '../Pages/App/Hogies/HogieForm/hogie-form.page';
import { HogieDetailsPage } from '../Pages/App/Hogies/HogieDetails/hoagie-details.page';
import { colors } from '../Styles/colors';
import { Hamburger, Users } from 'lucide-react-native';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();


const HogiesStack: FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MyHogiesList" component={MyHogiesPage} />
      <Stack.Screen name="HogieForm" component={HogieFormPage} />
      <Stack.Screen name="HogieDetails" component={HogieDetailsPage} />
    </Stack.Navigator>
  );
};

const CommunityStack: FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CommunityList" component={CommunityPage} />
      <Stack.Screen name="CommunityHogieDetails" component={HogieDetailsPage} />
    </Stack.Navigator>
  );
};

const AppRoutes: FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.brown[50],
        },
        tabBarActiveTintColor: colors.yellow[100],
        tabBarInactiveTintColor: colors.white[100],
      }}>
      <Tab.Screen name="MyHogies" component={HogiesStack} options={{
        title: 'My Hogies',
        tabBarIcon: ({ color, size }) => (
          <Hamburger color={color} size={size} />
        ),
      }} />
      <Tab.Screen name="Community" component={CommunityStack} options={{
        tabBarIcon: ({ color, size }) => (
          <Users color={color} size={size} />
        ),
      }} />
    </Tab.Navigator>
  );
};

export { AppRoutes };

