import { StyleSheet, Text, View } from 'react-native'

const styleA=StyleSheet.create({
  text:{
    color:'red',
    fontSize:16
  }
})
const styleB=StyleSheet.create({
  text:{
    fontSize:24,
    fontWeight:"bold"
  }
})

const flat =StyleSheet.flatten([
  styleA.text,styleB.text
])
const HomeScreen = () => {
  return (
    // @ts-ignore
    <View style={flat}>
      <Text style={styleA.text}>first</Text>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({})