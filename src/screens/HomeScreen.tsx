import { StyleSheet, Text, View } from 'react-native'
import {Button} from '@react-navigation/elements'

const HomeScreen = ({route}:any) => {
  const {username}=route.params
  return (
    <View>
      <Text>{route.username}</Text>
      {/* @ts-ignore */}
      <Button screen={"Details"}>Go to details</Button>
      <Text>{username}</Text>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({})