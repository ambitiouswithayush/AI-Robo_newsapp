import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { Text, View, StyleSheet } from 'react-native';
import { RootStackParamList, TopTabParamList, Category } from '../types';
import ArticleDetailScreen from '../screens/ArticleDetailScreen';
import CategoryTabScreen from '../screens/CategoryTabScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const TopTab = createMaterialTopTabNavigator<TopTabParamList>();

const categories: Category[] = ['AI', 'Robotics'];

const HomeTabs: React.FC = () => {
  return (
    <TopTab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#999999',
        tabBarIndicatorStyle: {
          backgroundColor: '#007AFF',
          height: 3,
          borderRadius: 2,
        },
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: '#E0E0E0',
        },
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: '600',
          textTransform: 'none',
        },
        tabBarPressColor: 'rgba(0, 122, 255, 0.1)',
      }}
    >
      {categories.map((category) => (
        <TopTab.Screen
          key={category}
          name={category}
          options={{
            tabBarLabel: category,
          }}
        >
          {() => <CategoryTabScreen category={category} />}
        </TopTab.Screen>
      ))}
    </TopTab.Navigator>
  );
};

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#FFFFFF',
          },
          headerTintColor: '#007AFF',
          headerTitleStyle: {
            fontWeight: '700',
            fontSize: 18,
          },
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: '#F5F5F5',
          },
        }}
      >
        <Stack.Screen
          name="HomeTabs"
          options={{
            title: 'AI News',
            headerTitleAlign: 'center',
          }}
          component={HomeTabs}
        />
        <Stack.Screen
          name="ArticleDetail"
          options={{
            title: 'Article',
            headerTransparent: false,
          }}
          component={ArticleDetailScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

