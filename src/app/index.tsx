import { StyleSheet, Text, View,useWindowDimensions,useColorScheme } from 'react-native'

const HomeScreen = () => {
  const systemScheme=useColorScheme()
  const dimesnion=useWindowDimensions()
  return (
    <View>
      <Text>first</Text>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({})