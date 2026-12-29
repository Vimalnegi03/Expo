### Components in expo -: 

- View -: This act as a container.
   <View> This is text <View>
   *** The above line will generate an error as Text strings must be rendered within <b>Text component<b>

- Text -: This component contains the text. All the text must be written inside this 
    *** Props in Text component -:
      - numberOfLines -: Basically if the number of lines is 3 . so when the text will be large so after 3 lines will see ... (three dots )

- Image -: To render image we use image component.It is self closing.Their are three ways in which source can be passed to this tag 
  ## when you are bringing the image from a network so then you use <Image source={{uri:''}}/> double curly braces please make sure to give height and width 

  ## Case 2-: When image is stored locally then we make use of require that is provided by Node 
  <Image source={require('path')}/>

  *** One of the best prop that this Image tag have is <b>blurRadius<b> this basically blurs the image

- TextInput -: This component is used to take inputs 
               It takes <b>placeholder as a prompt<b>
               <TextInput placeholder="enter your value "/>
               To change the value here instead of onChange we use <b>onChangeText<b>
               To change textColor of place holder we can use place holder text color 
- Pressable -: To create element that we can tap
               <Pressable>
                  <Text>
                     Press Me !
                  </Text>
               </Pressable>
               We have an event over this 
               In style of this we can have a callback on destructuring we have two option one is hovered another is pressed .
               Other Pressable events are onLongPress ,onPressIn and onPressOut
               <b>hitSlop<b>-: This prop basically gives us the area up to what will the pressable event works

- ScrollView -: It is for adding scroll inside our application by default View component is not scrollable .. 
      It is not recommended to use this for large array
      To design inner element of this container we use <b>contentContainerStyle<b> It contain the property of flex box 

- Button -: Button dont have much customisation
            It have <b>title<b> as a prop that contain name of button
            It have a prop color to change color of button
            and <b>onPress<b> event that basically describe what to do when a button is pressed 

- Switch -: used for toggling
            It takes a prop 
            and the event it uses is onValueChange
            We can also change color using this for this we use a prop known as <b>trackColor<b>
            <b>thumbColor<b> this prop is used to change the ball point of toggle 

- FlatList -: Helps in rendering in optimised way .. Here we dont need view .. it act as view .The first prop it take is <b>data<b> second thing is <b>keyExtractor<b> renderItem this prop basically allows to render item 
             <FlatList data={USERS} keyExtractor={(item)=>item.id} 
    renderItem={({item})=>(
    <Text>
      {item.name}
    </Text>
    )}/>
    - The one more prompt that it have is <b>contentContainerStyle<b> this basically controls the style of container  
   Another we have <b>itemSeparatorComponent<b>
   basically this one is used for separation among item..
   <b>horizontal <b>  to arrange data horizontally

- KeyboardAvoidingView -: Used when we want keyboard not to come above the ui
    It takes a prop <b>behavior<b>

- Their is one thing called Platform in react-native that basically tells whether the Platform is android or ios
behavior takes three values height,position,padding

- SafeAreaView -: SafeAreaView doesnt works well with android so we use another package that is <b>ReactNative Safe AreaContext<b> give this one style={{flex:1}} always





--------------- CLASS 5 -------------------


### The top bar in the mobile screen is known as <b>Status<b> bar and the bar at the bottom(footer) is called navigation bar or Home tab

## Useable screen height = Total screen height -( Navbar+ Statusbar)

- Safe area view doesnt work on android  thats why we use Safe Area from from Safe Area view context

function UnsafeScreen(){
  return(
    <View>
     <Text>This is my mobile number </Text> 
    </View>
  )
}
const Index = () => {
  return (
    <>
     <UnsafeScreen/>
    </>
  )
}

export default Index

 - Like in web here also we can create a component and use it in another component 

- SafeAreaView have a prop known as <b>edges<b> this basically help us to figure out from what direction (top ,bottom,left,right ) we want this safe area 
    <b>edges<b> prop basically takes an array  <SafeAreaView edges={["bottom","left"]}> that have directions 

- In case u dont want to use SafeAreaView component we can basically use a hook known as <b>useSafeAreaInsets<b>

    useSafeAreaInsets() -: This hook gives read only value ..
   if you will console you will see it have four values the four direction ["bottom","top","left","right"]

    const insets=useSafeAreaInsets()
  return (
    <View style={{
      paddingTop:insets.top,
      paddingBottom:insets.bottom,
      paddingLeft:insets.left
    }}>
      <Text>first</Text>
    </View>
  )
  Here also flex act as flexbox .. here we can make flex:1 for column flex

  *** This safe area insets runs asynchronously

 --- so to show everything without delay we use <b>initial window matrix<b>
 If you console this we get same "left","right","bottom","top".

 - Status Bar -: This component basically helps to show status bar
    It has a prop known as <b>barStyle<b>
    <StatusBar barStyle={'dark-content'}/>

--- We dont place this StyleSheet object inside export default because everytime the style will change the component re renders so to avoid so many re renders we do this 

-- const isActive=true;
  return (
    <View style={[styles.button,isActive && styles.activeButton]}>
      <Text>first</Text>
    </View>
  ) 
} 
This is how we basically deal with conditional css

-- The other way to do this is using <b>StyleSheet.compose<b>
    const buttonStyle=StyleSheet.compose(
    styles.button,
    isActive?styles.activeButton:null

  )
  It takes two variables (always) and now below in code we can directly use this css

- Flatten -: When you have arrays of styles and you want to convert it into single object of style 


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

-- Make use of @ts-ignore in comment to get rid of typescript error 

### For dimensions we have a hook called <b>useWindowDimensions <b>
    It gives height and width

--- useColorScheme hook -: 
  on console.log(useColorScheme()) basically gives the default theme 
  It have two values either light or dark