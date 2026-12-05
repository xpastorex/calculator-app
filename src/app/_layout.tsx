import { useFonts } from 'expo-font'
import { Slot } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { Platform, View } from 'react-native'
import { globalStyles } from '../../styles/global-styles'

import { NavigationBar } from 'expo-navigation-bar'

const isAndroid = Platform.OS === 'android';


const RootLayout = () => {

  const [loaded] = useFonts({
    Lato : require('../../assets/fonts/Lato-Regular.ttf')
  })

  if (!loaded){
    return null
  }
  return (
    <View style={globalStyles.background}>
      <Slot/>
      <StatusBar style='light'></StatusBar>
      {isAndroid ? <NavigationBar style="auto" /> : null}
    </View>
  )
}

export default RootLayout  