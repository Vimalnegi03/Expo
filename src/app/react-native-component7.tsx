import { StyleSheet, Text, View } from 'react-native'

const HomeScreen = () => {
  const isActive=true;
  const buttonStyle=StyleSheet.compose(
    styles.button,
    isActive?styles.activeButton:null

  )
  return (
    <View style={[styles.button,isActive && styles.activeButton]}>
      <Text>first</Text>
    </View>
  ) 
}

export default HomeScreen

const styles = StyleSheet.create({
  button:{

  },
  activeButton:{

  }
})