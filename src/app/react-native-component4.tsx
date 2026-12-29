import { Label } from 'expo-router'
import { KeyboardAvoidingView, StyleSheet, Text, View,Image, TextInput, Button } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const ReactNativeComponent4 = () => {
  return (
    <SafeAreaView>
        <KeyboardAvoidingView>
      <Image source={require('@/assets/expo.icon/Assets/logo.png')}height={30} width={30}/>
      <Text>Sign In</Text>
      <Text>Let's experience the joy of telecare AI.</Text>
      <Label>Email Address</Label>
      <TextInput placeholder='elementary221b@gmail.com' className='email' value=''/>
      <Label>Password</Label>
      <TextInput placeholder='Enter your password' className='password' value=''/>
      <Button title={'SignIn'}/>
      </KeyboardAvoidingView>  
    </SafeAreaView>
  )
}

export default ReactNativeComponent4

const styles = StyleSheet.create({})