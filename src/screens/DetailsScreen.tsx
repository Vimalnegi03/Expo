import { StyleSheet, Text, View } from 'react-native'
import { Link,useNavigation} from '@react-navigation/native'
import { Button } from '@react-navigation/elements'

const DetailsScreen = () => {
  const navigation=useNavigation<any>()
  return (
    <View>
      <Text>first</Text>
      {/* @ts-ignore */}
      <Link screen={"Home"}>Go to Home</Link>
      <Button onPressIn={()=>{
        navigation.navigate(
          "Home",
          {username:"Vimal",}
        )
      }}>Go to ghar</Button>
      <Button onPress={()=>navigation.goBack()}>Go Back</Button>
      <Button onPress={()=>navigation.popToTop()}>First Screen</Button>
      <Button onPressIn={()=>navigation.replace()}>clear stack</Button>
    </View>
  )
}

export default DetailsScreen

const styles = StyleSheet.create({})