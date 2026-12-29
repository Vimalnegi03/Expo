import { useState } from 'react'
import { Button, ScrollView, StyleSheet, Switch, Text, View } from 'react-native'

const Index = () => {
  const items=Array.from({length:20},(_,i)=>`Item ${i+1}`)
  const [isDarkMode,setIsDarkMode]=useState(false)
  return (
    <ScrollView style={{
      flex:1,
      backgroundColor:"#ccc"

    }} contentContainerStyle={
      {
        padding:16,
        alignItems:'center'
      }
    }>
      <Text>{
        items.map((item,index)=>(
        <Text key={index}>{item}</Text>  
        ))
        }</Text>
        <Button title={'This is button'} color={'green'} 
        onPress={()=>alert("This button is pressd")}/>
        <Switch value={isDarkMode} onValueChange={setIsDarkMode}
        trackColor={{false:"#ddd",true:"#aaaa"}}
        thumbColor={"yellow"}/>

        
    </ScrollView>
  )
}

export default Index

const styles = StyleSheet.create({})