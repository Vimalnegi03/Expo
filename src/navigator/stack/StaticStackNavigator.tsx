import * as React from 'react';
import { View, Text } from 'react-native';
import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '@/screens/HomeScreen';
import DetailsScreen from '@/screens/DetailsScreen';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfileScreen from '@/screens/ProfileScreen';
import DynamicStackNavigator from '@/navigator/stack/DynamicStackNavigator';


const stack=createNativeStackNavigator({
  initialRouteName:"Home",
  screens:{
    Home:HomeScreen,
     Details: {
      screen: DetailsScreen,
      initialParams: {
        username: 'Guest',
        age: 18,
      },
    },
    Profile:ProfileScreen
  }
})

const Navigation=createStaticNavigation(stack)

function firstScreen(){
    return(
        <Navigation/>
    )
}