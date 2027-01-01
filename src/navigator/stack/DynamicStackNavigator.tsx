import { StyleSheet, Text, View } from 'react-native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer } from '@react-navigation/native'
import HomeScreen from '@/app/react-native-component'
import ProfileScreen from '@/screens/ProfileScreen'

const Stack=createNativeStackNavigator()

function Mystack(){
    return (
<Stack.Navigator>
<Stack.Screen name='Home' component={HomeScreen} options={{
    title:"My home page",
    headerStyle:{
        backgroundColor:"#111827"
    },
    headerTintColor:"blue",
    headerTitleStyle:{
        fontSize:12
    }
}}/>
<Stack.Screen name='Profile' component={ProfileScreen}/>
</Stack.Navigator>
    )
}


export default function DynamicStackNavigator(){
    return (
        <NavigationContainer>
            <Mystack/>
        </NavigationContainer>
    )
}

const styles = StyleSheet.create({})