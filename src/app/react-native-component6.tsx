import { StatusBar, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets,initialWindowMetrics } from 'react-native-safe-area-context'

const HomeScreen= () => {
  const insets=useSafeAreaInsets()
  return (
    <><View style={{
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      paddingLeft: insets.left
    }}>
      <Text style={styles.card}>first</Text>
    </View>
    <StatusBar barStyle={'dark-content'}/>
    </>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  card:{},
  title:{},
  heading:{}
})