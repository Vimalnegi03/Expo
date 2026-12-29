import { FlatList, StyleSheet, Text, View } from 'react-native'

const Index = () => {
  const USERS =[
    {id:'1',name:'Vimal',role:'Developer'},
    {id:'2',name:'Ayush',role:'Developer'},
    {id:'3',name:'Aditi',role:'Designer'}
  ]
  return (
    <FlatList data={USERS} keyExtractor={(item)=>item.id} 
    horizontal
    contentContainerStyle={
      {
        padding:16,
        margin:16
      }
    }
    ItemSeparatorComponent={()=>(
      <View style={{
        height:1,
        backgroundColor:'#eee'
      }}></View>
    )}
    renderItem={({item})=>(
    <Text>
      {item.name}
    </Text>
    )}/>
     
  )
}

export default Index

const styles = StyleSheet.create({})