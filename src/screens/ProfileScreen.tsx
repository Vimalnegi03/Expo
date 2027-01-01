import { StyleSheet, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { Button } from 'react-native'
const ProfileScreen = () => {
    const navigation=useNavigation<any>()
  return (
    <View>
      <Text>Profile</Text>
      <Button title='Go to Home' onPress={()=>navigation.popTo("Home")}/>
    </View>
  )
}

export default ProfileScreen

const styles = StyleSheet.create({})