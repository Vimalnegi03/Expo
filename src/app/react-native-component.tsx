import { useState } from "react"
import { View,Text,Image, TextInput, Pressable } from "react-native"

export default function HomeScreen(){
  const [name,setName]=useState('Vimal')
  return(
<View>
  <Text numberOfLines={3}>
   Hi ! Vimal this side .
  </Text>
   {/* // remote image from the internet  */}
  <Image source={{uri:"https://content.pexels.com/aigc-bundle/images/ed87ecc7-6500-47c5-8ca9-73441ed3a352.jpg"}} 
  width={200} height={200}/>
  {/* local image */}
  <Image source={require('@/assets/expo.icon/Assets/logo.png')} style={{
    height:20,
    width:40
  }} blurRadius={10}/>
  <TextInput placeholder="Enter your name" value={name} 
  onChangeText={setName} placeholderTextColor={'blue'}
  style={
    {
      borderWidth:1,
      borderColor:"#ddd",
      marginTop:10,
      fontSize:24
    }
  }/>
  <Pressable onPress={()=>alert("Pressed")} style={
    ({pressed})=>({
    backgroundColor:pressed?"#4a42d4":"#FFFF"
    })}
    hitSlop={{
      top:2,
      bottom:1
    }}>
   
    <Text>
      Press Me !
    </Text>
  </Pressable>
</View>

  )
}