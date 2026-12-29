import { StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

function UnsafeScreen(){
  return(
    <View>
     <Text>This is my mobile number </Text> 
    </View>
  )
}

function SafeScreenView(){
  return(
  <SafeAreaView edges={["bottom","left"]}>
    <UnsafeScreen/>
  </SafeAreaView>
  )
}
const Index = () => {
  return (
    <>
     <SafeScreenView/>
    </>
  )
}

export default Index

const styles = StyleSheet.create({})