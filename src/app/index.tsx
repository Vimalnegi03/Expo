// import * as React from 'react';
// import { View, Text } from 'react-native';
// import { createStaticNavigation } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import HomeScreen from '@/screens/HomeScreen';
// import DetailsScreen from '@/screens/DetailsScreen';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import ProfileScreen from '@/screens/ProfileScreen';
// import DynamicStackNavigator from '@/navigator/stack/DynamicStackNavigator';


// const stack=createNativeStackNavigator({
//   initialRouteName:"Home",
//   screens:{
//     Home:HomeScreen,
//      Details: {
//       screen: DetailsScreen,
//       initialParams: {
//         username: 'Guest',
//         age: 18,
//       },
//     },
//     Profile:ProfileScreen
//   }
// })

// const Navigation=createStaticNavigation(stack)

// function FirstScreen(){
//   return(
//      <DynamicStackNavigator/>
//   )
// }

// export default FirstScreen;

// The above one is for stack navigation


import * as React from 'react';
import { Text, View } from 'react-native';
import {
  createStaticNavigation,
  useNavigation,
} from '@react-navigation/native';
import { Button } from '@react-navigation/elements';
import {
  createBottomTabNavigator,
  createBottomTabScreen,
} from '@react-navigation/bottom-tabs';

function HomeScreen() {
  const navigation = useNavigation<any>();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Home Screen</Text>
      <Button onPress={() => navigation.navigate('Profile')}>
        Go to Profile
      </Button>
    </View>
  );
}

function ProfileScreen() {
  const navigation = useNavigation<any>();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Profile Screen</Text>
      <Button onPress={() => navigation.navigate('Home')}>Go to Home</Button>
    </View>
  );
}

const MyTabs = createBottomTabNavigator({
  screens: {
    Home: createBottomTabScreen({
      screen: HomeScreen,
    }),
    Profile: createBottomTabScreen({
      screen: ProfileScreen,
    }),
  },
});

const Navigation = createStaticNavigation(MyTabs);

export default function App() {
  return <Navigation />;
}