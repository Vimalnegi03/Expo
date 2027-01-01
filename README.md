# React Native – Class Notes

# Class 4: Core Components in Expo

## 1. View

- `View` acts as a container in React Native.
- It is similar to a `div` in web development.
- It is used to group and organize other components.

**Important:** Text strings must always be rendered inside a `Text` component.

❌ Incorrect:
```jsx
<View>
  This is text
</View>
```

✅ Correct:
```jsx
<View>
  <Text>This is text</Text>
</View>
```

## 2. Text

- The `Text` component is used to display text in React Native.
- All text content must be wrapped inside this component.

**Important prop:**

- `numberOfLines`: Limits the number of lines displayed. If the text exceeds the specified number of lines, the remaining text is truncated with `...`.

Example:
```jsx
<Text numberOfLines={3}>
  This is a very long text that will be
  displayed in a maximum of three lines.
</Text>
```

## 3. Image

- The `Image` component is used to display images in React Native.
- It is a self-closing component.

There are two common ways to provide an image source:

**Case 1: Network Images**

When fetching an image from the internet, use the `uri` property.

```jsx
<Image
  source={{ uri: 'https://example.com/image.png' }}
  style={{ width: 200, height: 200 }}
/>
```

**Important:** Always provide height and width when displaying network images.

**Case 2: Local Images**

When an image is stored locally in your project, use `require()`.

```jsx
<Image
  source={require('./assets/image.png')}
  style={{ width: 200, height: 200 }}
/>
```

**Important props:**

- `blurRadius`: Used to blur an image. A higher value produces more blur.

```jsx
<Image
  source={require('./assets/image.png')}
  blurRadius={5}
  style={{ width: 200, height: 200 }}
/>
```

## 4. TextInput

- `TextInput` is used to accept user input.
- It is similar to an HTML input element.

**Important props:**

- `placeholder`: Displays a prompt inside the input field.
- `onChangeText`: Callback that receives the updated text whenever the user types.
- `placeholderTextColor`: Changes the color of the placeholder text.

Example:

```jsx
<TextInput
  placeholder="Enter your value"
  placeholderTextColor="gray"
  onChangeText={(text) => console.log(text)}
/>
```

## 5. Pressable

- `Pressable` is used to create interactive elements that users can tap.
- It is useful for creating custom buttons and clickable components.

Example:

```jsx
<Pressable>
  <Text>Press Me!</Text>
</Pressable>
```

**Important events and props:**

- `onPress`: Executes when the user presses the component.
- `onLongPress`: Executes when the user holds the component.
- `onPressIn`: Executes when the user initially presses the component.
- `onPressOut`: Executes when the user releases the component.
- `hitSlop`: Increases the touchable area around the component.

**Dynamic styling:**

The `style` prop can accept a callback that provides two states:

- `pressed`: Indicates whether the component is currently pressed.
- `hovered`: Indicates whether the component is being hovered over on supported platforms.

Example:

```jsx
<Pressable
  style={({ pressed }) => ({
    backgroundColor: pressed ? 'gray' : 'blue',
    padding: 10
  })}
>
  <Text>Press Me!</Text>
</Pressable>
```

## 6. ScrollView

- `ScrollView` is used to make content scrollable.
- By default, a `View` component does not provide scrolling functionality.
- `ScrollView` renders all its children, so it is not recommended for very large datasets.

**Important prop:**

- `contentContainerStyle`: Used to style the inner content container. It supports Flexbox properties.

Example:

```jsx
<ScrollView
  contentContainerStyle={{
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }}
>
  <Text>First Item</Text>
  <Text>Second Item</Text>
</ScrollView>
```

## 7. Button

- The `Button` component is used to create basic buttons.
- It offers limited customization compared to `Pressable`.

**Important props:**

- `title`: Defines the button's text.
- `color`: Changes the button's color (platform-dependent).
- `onPress`: Defines the action to perform when the button is pressed.

Example:

```jsx
<Button
  title="Click Me"
  color="blue"
  onPress={() => console.log('Button Pressed')}
/>
```

## 8. Switch

- `Switch` is used to create toggle functionality.
- It is commonly used for enabling or disabling settings.

**Important props:**

- `value`: Controls whether the switch is ON or OFF.
- `onValueChange`: Callback triggered when the switch value changes.
- `trackColor`: Changes the color of the switch track.
- `thumbColor`: Changes the color of the circular toggle button.

Example:

```jsx
<Switch
  value={isEnabled}
  onValueChange={setIsEnabled}
  trackColor={{
    false: 'gray',
    true: 'green'
  }}
  thumbColor="white"
/>
```

## 9. FlatList

- `FlatList` is used to render lists efficiently.
- It supports optimized rendering through virtualization.
- Unlike `ScrollView`, it does not need to render every item at once.
- It also acts as a scrollable container.

**Important props:**

1. `data`: Contains the array of data to be displayed.
2. `keyExtractor`: Provides a unique key for each item.
3. `renderItem`: Defines how each item should be rendered.
4. `contentContainerStyle`: Controls the styling of the list's inner container.
5. `ItemSeparatorComponent`: Used to add separators between list items.
6. `horizontal`: Arranges list items horizontally instead of vertically.

Example:

```jsx
<FlatList
  data={USERS}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <Text>{item.name}</Text>
  )}
  ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: 'gray' }} />}
  contentContainerStyle={{ padding: 10 }}
/>
```

Horizontal list:

```jsx
<FlatList
  data={USERS}
  horizontal
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <Text>{item.name}</Text>
  )}
/>
```

## 10. KeyboardAvoidingView

- `KeyboardAvoidingView` is used to prevent the keyboard from covering input fields and other UI elements.
- It adjusts the layout when the keyboard appears.

**Important prop:**

- `behavior`: Defines how the component should adjust when the keyboard appears.

It commonly takes three values:

1. `height`
2. `position`
3. `padding`

Example:

```jsx
<KeyboardAvoidingView behavior="padding">
  <TextInput placeholder="Enter your name" />
</KeyboardAvoidingView>
```

## 11. Platform

- `Platform` is an API provided by React Native.
- It helps identify which operating system the application is running on.

It can identify platforms such as:
- Android
- iOS
- Web

Example:

```jsx
import { Platform } from 'react-native';

console.log(Platform.OS);
```

It returns the platform name, such as `android` or `ios`.

---

# Class 5: Safe Areas, Status Bar & Styling

## 1. Status Bar and Navigation Bar

- **Status Bar:** The top bar of a mobile screen that displays information such as battery percentage, network connectivity and time.
- **Navigation Bar:** The bottom system navigation area used for navigating the device.

**Usable screen height:**

Usable Screen Height = Total Screen Height − (Status Bar Height + Navigation Bar Height)

## 2. SafeAreaView

- `SafeAreaView` helps prevent application content from overlapping with system UI elements such as notches, status bars and screen edges.
- React Native's built-in `SafeAreaView` has limitations, particularly on Android.
- Therefore, we commonly use the `react-native-safe-area-context` package.

Installation:

```bash
npx expo install react-native-safe-area-context
```

Example:

```jsx
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from 'react-native';

function UnsafeScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text>This is my mobile number</Text>
    </SafeAreaView>
  );
}

const Index = () => {
  return <UnsafeScreen />;
};

export default Index;
```

**Important:** Just like web development, we can create separate components and reuse them inside other components.

### Edges Prop

- The `edges` prop specifies which sides of the screen should respect safe-area insets.
- It accepts an array containing directions.

Available directions:
- `top`
- `bottom`
- `left`
- `right`

Example:

```jsx
<SafeAreaView edges={['bottom', 'left']}>
  <Text>Hello World</Text>
</SafeAreaView>
```

## 3. useSafeAreaInsets Hook

- If we don't want to use the `SafeAreaView` component, we can use the `useSafeAreaInsets()` hook.
- This hook returns the safe-area inset values for all four directions.

The returned values are:
- `top`
- `bottom`
- `left`
- `right`

Example:

```jsx
import { View, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const HomeScreen = () => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flex: 1,
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
        paddingRight: insets.right
      }}
    >
      <Text>First</Text>
    </View>
  );
};

export default HomeScreen;
```

**Important points:**

- `useSafeAreaInsets()` is a hook.
- It provides read-only inset values.
- The values can be used to dynamically adjust padding and margins.
- Insets may update asynchronously when the window or device configuration changes.

### Initial Window Metrics

- To avoid an initial layout delay or jump when safe-area values are loaded, we can use `initialWindowMetrics`.
- It provides the initial safe-area inset values.

Example:

```jsx
import {
  SafeAreaProvider,
  initialWindowMetrics
} from 'react-native-safe-area-context';

<SafeAreaProvider initialMetrics={initialWindowMetrics}>
  <App />
</SafeAreaProvider>
```

## 4. StatusBar Component

- The `StatusBar` component is used to customize the appearance of the device's status bar.

**Important prop:**

- `barStyle`: Controls the color scheme of the status bar content.

It supports:
- `dark-content`
- `light-content`
- `default`

Example:

```jsx
import { StatusBar } from 'react-native';

<StatusBar barStyle="dark-content" />
```

## 5. Conditional Styling

- We can apply styles conditionally based on a variable or state.
- One way to achieve this is by using an array of styles.

Example:

```jsx
const isActive = true;

return (
  <View style={[
    styles.button,
    isActive && styles.activeButton
  ]}>
    <Text>First</Text>
  </View>
);
```

Here:
- `styles.button` is always applied.
- `styles.activeButton` is applied only when `isActive` is true.

## 6. StyleSheet.compose()

- `StyleSheet.compose()` combines two styles into a single style.
- It accepts two arguments.

Example:

```jsx
const buttonStyle = StyleSheet.compose(
  styles.button,
  isActive ? styles.activeButton : null
);
```

Now we can directly use the combined style:

```jsx
<View style={buttonStyle}>
  <Text>First</Text>
</View>
```

## 7. StyleSheet.flatten()

- `StyleSheet.flatten()` converts an array of styles into a single style object.
- It is useful when we want to combine multiple styles and access their properties as one object.

Example:

```jsx
import { StyleSheet, Text, View } from 'react-native';

const styleA = StyleSheet.create({
  text: {
    color: 'red',
    fontSize: 16
  }
});

const styleB = StyleSheet.create({
  text: {
    fontSize: 24,
    fontWeight: 'bold'
  }
});

const flat = StyleSheet.flatten([
  styleA.text,
  styleB.text
]);

const HomeScreen = () => {
  return (
    <View>
      <Text style={flat}>First</Text>
    </View>
  );
};

export default HomeScreen;
```

**Important:** When multiple styles contain the same property, the later style takes precedence.

### @ts-ignore

- `@ts-ignore` is a TypeScript directive.
- It tells TypeScript to ignore the error on the following line.

Example:

```tsx
// @ts-ignore
<View style={flat}>
  <Text>First</Text>
</View>
```

Use it carefully because it can hide genuine TypeScript errors.

## 8. useWindowDimensions Hook

- `useWindowDimensions()` is a React Native hook.
- It provides the current window's height and width.
- It automatically updates when the window dimensions change, such as during orientation changes.

Example:

```jsx
import { useWindowDimensions, View, Text } from 'react-native';

const HomeScreen = () => {
  const { width, height } = useWindowDimensions();

  return (
    <View>
      <Text>Width: {width}</Text>
      <Text>Height: {height}</Text>
    </View>
  );
};
```

## 9. useColorScheme Hook

- `useColorScheme()` is used to detect the device's current color scheme.
- It helps us implement light and dark themes in our application.

It generally returns:
- `light`
- `dark`
- `null` (when unavailable)

Example:

```jsx
import { useColorScheme } from 'react-native';

const HomeScreen = () => {
  const theme = useColorScheme();

  console.log(theme);

  return null;
};
```

**Use case:** Based on the returned value, we can conditionally apply light or dark theme styles to our application.

Example:

```jsx
const theme = useColorScheme();

const backgroundColor =
  theme === 'dark' ? '#000000' : '#FFFFFF';
```

---

# Quick Revision – Important Components & Hooks

| Component / Hook | Purpose |
|---|---|
| View | Container for UI elements |
| Text | Displays text |
| Image | Displays images |
| TextInput | Accepts user input |
| Pressable | Creates interactive elements |
| ScrollView | Makes content scrollable |
| Button | Creates basic buttons |
| Switch | Creates toggle functionality |
| FlatList | Optimized list rendering |
| KeyboardAvoidingView | Adjusts UI when keyboard appears |
| Platform | Identifies the operating system |
| SafeAreaView | Handles safe screen boundaries |
| useSafeAreaInsets | Gets safe-area inset values |
| StatusBar | Customizes the status bar |
| useWindowDimensions | Gets window width and height |
| useColorScheme | Detects light/dark theme |
| StyleSheet.compose | Combines two styles |
| StyleSheet.flatten | Flattens multiple styles |

**End of Class 5 Notes**


# React Native – Class 6: Navigation

## 1. What is Navigation?

- Navigation refers to switching between different screens in a mobile application.
- For example, moving from the Home screen to the Details screen.

**React Navigation** is a popular library for handling navigation in React Native applications.

It provides:
- Routing logic for mobile and web applications.
- UI components commonly used in mobile applications.
- Screen transitions and navigation management.
- Support for deep linking and universal links.
- Type-safe navigation when used with TypeScript.

## 2. Installing React Navigation

**Step 1: Install the React Navigation package**

```bash
npm install @react-navigation/native
```

**Step 2: Install the dependencies used by most navigators**

```bash
npx expo install react-native-screens react-native-safe-area-context
```

**Step 3: Install the Native Stack Navigator**

```bash
npm install @react-navigation/native-stack
```

**Step 4: Install React Navigation Elements**

```bash
npm install @react-navigation/elements
```

## 3. Setting Up React Navigation

When using React Navigation, we configure navigators inside our application.

Navigators handle:
- Transitions between screens.
- Which screen should be displayed.
- Navigation headers.
- Tab bars and other navigation UI.
- Back navigation behaviour.

### What is a Navigator?

A Navigator is responsible for managing navigation between different screens.

It decides:

1. Which screen should be displayed.
2. How navigation between screens should work.
3. How the back button should behave.
4. Whether headers and other navigation UI should be displayed.

## 4. Static vs Dynamic Navigation

React Navigation provides two approaches to configuring navigation.

### Static Navigation

- All screens are declared inside a configuration object.
- The navigator automatically creates the navigation structure from this configuration.
- Suitable for applications where the navigation structure is known in advance.
- Provides a consistent architecture.

### Dynamic Navigation

- Navigators and screens are configured using React components.
- We use components such as `NavigationContainer`, `Stack.Navigator` and `Stack.Screen`.
- Useful when navigation configuration needs to be created dynamically.

**Difference:**

| Static Navigation | Dynamic Navigation |
|---|---|
| Uses a configuration object | Uses React components |
| Screens declared together | Screens declared using JSX |
| Less boilerplate | More flexibility |
| Configuration known in advance | Can use dynamic configuration |

## 5. Types of Navigators

There are three commonly used navigators:

### A. Stack Navigator

- In Stack Navigation, screens are placed one above another.
- When we navigate to a new screen, it gets pushed onto the stack.
- When we press the back button, the current screen is removed from the stack and the previous screen becomes visible.

Example flow:

Home → Details → Profile

Back navigation:

Profile → Details → Home

### B. Tab Navigator

- Tab Navigation displays tabs, commonly at the bottom of the mobile screen.
- Users can switch between different screens by selecting the respective tabs.

Example:

Home | Search | Profile

### C. Drawer Navigator

- Drawer Navigation provides a sidebar-style navigation menu.
- Users can open the drawer and select the screen they want to visit.

Example:

- Home
- Profile
- Settings
- About

---

# 6. Implementing Static Stack Navigation

For static stack navigation, we use two important imports.

```jsx
import { createStaticNavigation } from '@react-navigation/native';

import {
  createNativeStackNavigator
} from '@react-navigation/native-stack';
```

### Step 1: Create a Stack Navigator

```jsx
const Stack = createNativeStackNavigator({
  screens: {
    Home: HomeScreen,
    Details: DetailsScreen
  }
});
```

**Understanding the code:**

- `createNativeStackNavigator()` creates a native stack navigator.
- `screens` contains all the screens registered in the navigator.
- `Home` and `Details` are route names.
- `HomeScreen` and `DetailsScreen` are the corresponding React components.

**Important:** The route name is the key, and the component is the value.

### Step 2: Create the Navigation Component

```jsx
const Navigation = createStaticNavigation(Stack);
```

- `createStaticNavigation()` creates a navigation component from the navigator configuration.
- This component manages navigation between the registered screens.

### Step 3: Render the Navigation Component

This is how our main `index.js` or entry component will look:

```jsx
import * as React from 'react';

import { createStaticNavigation } from '@react-navigation/native';

import {
  createNativeStackNavigator
} from '@react-navigation/native-stack';

import HomeScreen from '@/screens/HomeScreen';
import DetailsScreen from '@/screens/DetailsScreen';

const Stack = createNativeStackNavigator({
  screens: {
    Home: HomeScreen,
    Details: DetailsScreen
  }
});

const Navigation = createStaticNavigation(Stack);

function FirstScreen() {
  return <Navigation />;
}

export default FirstScreen;
```

**Important:** We render `<Navigation />` instead of rendering `<HomeScreen />` directly because the Navigation component manages the complete navigation structure.

---

# 7. Navigating Between Screens Using Button

React Navigation provides a Button component through:

```jsx
import { Button } from '@react-navigation/elements';
```

This Button supports navigation-related props.

### Important: screen Prop

- The `screen` prop specifies the route name to navigate to.
- The value must exactly match the screen name registered inside the navigator's `screens` configuration.

For example, if we have registered:

```jsx
const Stack = createNativeStackNavigator({
  screens: {
    Home: HomeScreen,
    Details: DetailsScreen
  }
});
```

We can navigate to the Details screen using:

```jsx
<Button screen="Details">
  Go to details
</Button>
```

### Complete HomeScreen Code

```jsx
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@react-navigation/elements';

const HomeScreen = () => {
  return (
    <View>
      <Text>First text hii!</Text>

      <Button screen="Details">
        Go to details
      </Button>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
```

**Note:** The `screen` prop is supported by the React Navigation Elements Button when used with its static navigation integration. It is not a general navigation prop for every Button component. If TypeScript reports a type error, don't automatically suppress it with `@ts-ignore`; check the installed React Navigation version and Button typings.

---

# 8. Complete Navigation Flow

The overall navigation structure works like this:

1. Install React Navigation and its dependencies.
2. Create a Native Stack Navigator.
3. Register the screens inside the `screens` configuration.
4. Create the Navigation component using `createStaticNavigation()`.
5. Render the Navigation component in the main entry component.
6. Use the Button component to navigate between registered screens.

1. Using the Link Component

Another component that provides navigation functionality is the Link component, imported from @react-navigation/native.

It allows us to navigate between screens without using the navigation object directly.

Syntax:

import { Link } from '@react-navigation/native';

<Link screen="Home">Go to Home</Link>

screen specifies the name of the destination screen.

The screen name must match the name defined in the navigator configuration.

This is useful for simple navigation between screens.

2. Using useNavigation with Button

Another way to navigate is by using the useNavigation() hook along with the Button component.

This approach is useful when we want to perform navigation programmatically, pass parameters, or execute additional logic before navigating.

Example:

import { StyleSheet, Text, View } from 'react-native';
import { Link, useNavigation } from '@react-navigation/native';
import { Button } from '@react-navigation/elements';

const DetailsScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <View>
      <Text>First</Text>

      <Link screen="Home">
        Go to Home
      </Link>

      <Button
        onPress={() => {
          navigation.navigate('Home');
        }}
      >
        Go to Home
      </Button>
    </View>
  );
};

export default DetailsScreen;

const styles = StyleSheet.create({});

Explanation:

useNavigation() gives access to the navigation object.

navigation.navigate("Home") navigates to the Home screen.

onPress executes the navigation function when the button is pressed.

useNavigation<any>() disables TypeScript's navigation type checking. In a proper application, define your route types instead of using any.

3. Passing Parameters Between Screens

We can use navigation.navigate() to pass values from one screen to another.

Example:

navigation.navigate('Details', {
  userId: 101,
  userName: 'Vimal',
});

On the Details screen, we can access these values using the route prop or useRoute().

import { useRoute } from '@react-navigation/native';

const route = useRoute<any>();

console.log(route.params);

This is useful when we want to send information such as user IDs, names, product IDs, or other data between screens.

4. Going Back to the Previous Screen

We can use navigation.goBack() to return to the previous screen in the navigation stack.

<Button onPress={() => navigation.goBack()}>
  Go Back
</Button>

Explanation:

goBack() takes us to the previous screen.

It removes the current screen from the active navigation stack.

5. Navigating Back to a Particular Screen – popTo()

We can use navigation.popTo() to return to a particular screen already present in the stack.

<Button
  onPress={() => navigation.popTo('Home')}
>
  Go to Home
</Button>

Explanation:

popTo("Home") removes screens above Home from the stack.

It returns the user to the Home screen.

6. Navigating to the First Screen – popToTop()

We can use navigation.popToTop() to return directly to the first screen of the current stack.

<Button
  onPress={() => navigation.popToTop()}
>
  First Screen
</Button>

Explanation:

Removes all screens above the first screen.

Takes the user back to the initial screen of the stack.

7. Replacing the Current Screen – replace()

We can use navigation.replace() to replace the current screen with another screen.

<Button
  onPress={() => navigation.replace('Home')}
>
  Replace with Home
</Button>

Explanation:

The current screen is removed.

The new screen takes its place.

The user cannot return to the replaced screen using the normal back navigation.

Important: replace() does not clear the entire navigation stack. It only replaces the current screen. To reset the whole stack, use navigation.reset().


The screen name must match one of the routes defined inside screens.

2. Passing Data Between Screens

We can pass data from one screen to another using the navigation.navigate() method.

It accepts two main arguments:

First argument: The name of the destination screen.

Second argument: An object containing the parameters we want to pass.

Example:

<Button
  onPress={() => {
    navigation.navigate('Home', {
      username: 'Vimal',
    });
  }}
>
  Go to Home
</Button>

Explanation:

'Home' is the destination screen.

{ username: 'Vimal' } is the parameter object.

The username value will be passed to the Home screen.

3. Receiving Data on Another Screen

We can receive the passed data using the route prop.

Example:

const HomeScreen = ({ route }: any) => {
  return (
    <View>
      <Text>{route.params.username}</Text>

      <Button screen="Details">
        Go to Details
      </Button>
    </View>
  );
};

Explanation:

route contains information about the current screen.

route.params contains the parameters passed from the previous screen.

route.params.username accesses the username value.

Destructuring Parameters

Instead of writing route.params.username every time, we can directly destructure the value.

const HomeScreen = ({ route }: any) => {
  const { username } = route.params;

  return (
    <View>
      <Text>{username}</Text>
    </View>
  );
};

This makes the code cleaner and easier to read.

Note: If parameters are optional, use safe access:

const username = route.params?.username ?? 'Guest';

4. Assignment – Passing Initial Values

Task: Find out how to pass initial values to a screen.

Explore the following:

How to provide initial parameters to a screen.

How to use initialParams in React Navigation.

How to access initial parameters using route.params.

What happens when we pass parameters through navigation.navigate() after defining initialParams.

const Stack = createNativeStackNavigator({
  initialRouteName: 'Home',
  screens: {
    Home: HomeScreen,
    Details: {
      screen: DetailsScreen,
      initialParams: {
        username: 'Guest',
        age: 18,
      },
    },
  },
});


When to use Stack Navigator ??
- You want screen to screen navigation
- You need back button support
- You want push/pop navigation flow

- Used in Authentication flow
- Multistep form
- E-commerce app
- Social media app


Dynamic Stack Navigator in React Navigation

React Navigation provides two approaches to configure navigation:

Static API

Dynamic API

In the Dynamic API, we define screens using JSX components inside the Stack.Navigator.

1. Installing Required Packages

npm install @react-navigation/native
npm install @react-navigation/native-stack

For Expo, install the required native dependencies:

npx expo install react-native-screens react-native-safe-area-context

2. Creating a Dynamic Stack Navigator

Example:

import { StyleSheet } from 'react-native';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import {
  NavigationContainer,
} from '@react-navigation/native';

import HomeScreen from '@/app/react-native-component';
import ProfileScreen from '@/screens/ProfileScreen';

const Stack = createNativeStackNavigator();

function MyStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
      />

      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
      />
    </Stack.Navigator>
  );
}

export default function DynamicStackNavigator() {
  return (
    <NavigationContainer>
      <MyStack />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({});

3. Explanation of Each Component

A. createNativeStackNavigator()

const Stack = createNativeStackNavigator();

It creates a native stack navigator.

A stack navigator manages navigation between different screens.

It provides native navigation features such as transitions and headers.

B. Stack.Navigator

<Stack.Navigator>
  {/* Screens go here */}
</Stack.Navigator>

It acts as the container for all the screens in the stack.

We define all the screens that we want to use inside it.

It also manages the navigation history.

C. Stack.Screen

<Stack.Screen
  name="Home"
  component={HomeScreen}
/>

It defines an individual screen in the navigator.

It accepts two important properties:

name: The route name used to identify the screen during navigation.

component: The React component that should render when the screen is opened.

For example:

<Stack.Screen
  name="Profile"
  component={ProfileScreen}
/>

Here, Profile is the route name and ProfileScreen is the component displayed on that route.

D. NavigationContainer

<NavigationContainer>
  <MyStack />
</NavigationContainer>

It manages the navigation state of the application.

It connects the navigation tree with the navigation system.

In a standard React Navigation application, the root navigation tree is wrapped inside NavigationContainer.

E. Creating a Separate Stack Component

function MyStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
      />

      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
      />
    </Stack.Navigator>
  );
}

We create a separate component called MyStack to keep the navigation configuration organized and reusable.

4. Navigating Between Screens

We can use the useNavigation() hook to navigate between the registered screens.

import { useNavigation } from '@react-navigation/native';

const navigation = useNavigation();

navigation.navigate('Profile');

This navigates from the current screen to the Profile screen.

5. Setting the Initial Screen

By default, the first screen defined inside Stack.Navigator is displayed initially.

In our example, the Home screen is the first screen.

We can also explicitly specify the initial route:

<Stack.Navigator initialRouteName="Home">

This ensures that Home is the initial screen.

6. Important Difference: Static vs Dynamic API

Static API

Dynamic API

Uses navigator configuration objects.

Uses JSX components.

Uses createNativeStackNavigator({...}).

Uses createNativeStackNavigator().

Screens are defined inside the configuration.

Screens are defined using Stack.Screen.

Uses createStaticNavigation().

Uses NavigationContainer.

Remember:

Static API: Configure navigation using an object.

Dynamic API: Configure navigation using JSX.


```
function FirstScreen(){
  return(
     <DynamicStackNavigator/>
  )
}

<Stack.Screen name='Home' component={HomeScreen} options={{
    title:"My home page"
}}/>

```
1. Changing the Screen Title Using Dynamic Stack

We can change the title of a screen using the options property inside Stack.Screen.

Example:

```
<Stack.Screen
  name="Home"
  component={HomeScreen}
  options={{
    title: 'My Home Page',
  }}
/>
```

The title displayed in the navigation header will be My Home Page.

We can also dynamically change the title using navigation.setOptions() inside a screen component.

2. What is Tab Navigation?

Tab Navigation allows users to switch between different screens using tabs.

It is commonly used in mobile applications to provide easy access to different sections.

There are two main types of Tab Navigation:

Bottom Tab Navigation: Tabs are displayed at the bottom of the screen.

Top Tab Navigation: Tabs are displayed at the top of the screen.

```
<AsyncImageGroup query={["React Native bottom tab navigation home profile mobile app example","React Native top tab navigation material top tabs mobile app example"]} aspectRatio="5:4" layout="carousel"/>
```

3. Bottom Tab Navigation

To use Bottom Tab Navigation, install the following package:


```
npm install @react-navigation/bottom-tabs
```

For Expo projects, the recommended installation command is:

```
npx expo install @react-navigation/bottom-tabs
```

4. Static Tab Navigation

In the Static API, we define the screens using a configuration object.

Example:

```
import * as React from 'react';
import { Text, View } from 'react-native';

import {
  createStaticNavigation,
  useNavigation,
} from '@react-navigation/native';

import { Button } from '@react-navigation/elements';

import {
  createBottomTabNavigator,
  createBottomTabScreen,
} from '@react-navigation/bottom-tabs';

function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={{
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <Text>Home Screen</Text>

      <Button onPress={() => navigation.navigate('Profile')}>
        Go to Profile
      </Button>
    </View>
  );
}

function ProfileScreen() {
  const navigation = useNavigation();

  return (
    <View style={{
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <Text>Profile Screen</Text>

      <Button onPress={() => navigation.navigate('Home')}>
        Go to Home
      </Button>
    </View>
  );
}

const MyTabs = createBottomTabNavigator({
  screens: {
    Home: createBottomTabScreen({
      screen: HomeScreen,
    }),

    Profile: createBottomTabScreen({
      screen: ProfileScreen,
    }),
  },
});

const Navigation = createStaticNavigation(MyTabs);

export default function App() {
  return <Navigation />;
}

```
Explanation

createBottomTabNavigator() creates a bottom tab navigator.

createBottomTabScreen() defines an individual screen in the static configuration.

screens contains all the screens that we want to display in the tab navigator.

createStaticNavigation() creates the navigation component from the navigator configuration.

useNavigation() allows us to navigate between screens.

5. Dynamic Tab Navigation

In the Dynamic API, we define screens using JSX components inside Tab.Navigator.

Example:

```
import * as React from 'react';
import { Text, View } from 'react-native';

import {
  useNavigation,
  NavigationContainer,
} from '@react-navigation/native';

import { Button } from '@react-navigation/elements';

import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

function HomeScreen() {
  const navigation = useNavigation<any>();

  return (
    <View style={{
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <Text>Home Screen</Text>

      <Button onPress={() => navigation.navigate('Profile')}>
        Go to Profile
      </Button>
    </View>
  );
}

function ProfileScreen() {
  const navigation = useNavigation<any>();

  return (
    <View style={{
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <Text>Profile Screen</Text>

      <Button onPress={() => navigation.navigate('Home')}>
        Go to Home
      </Button>
    </View>
  );
}

const Tab = createBottomTabNavigator();

function MyTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
}

export default function DynamicTabNavigator() {
  return (
    <NavigationContainer>
      <MyTabs />
    </NavigationContainer>
  );
}
```

Explanation

A. createBottomTabNavigator()

const Tab = createBottomTabNavigator();

Creates a bottom tab navigator.

B. Tab.Navigator

```
<Tab.Navigator>
  {/* Screens */}
</Tab.Navigator>
```

Acts as the parent container for all tab screens.

C. Tab.Screen

```
<Tab.Screen
  name="Home"
  component={HomeScreen}
/>
```

Defines an individual tab screen.

name: Name of the route.

component: Component displayed when the tab is selected.

D. NavigationContainer

Wraps the navigation tree and manages its navigation state.

6. Setting the Initial Route

We can use initialRouteName to specify which tab should be selected initially.

Example:

```
<Tab.Navigator initialRouteName="Search">
  <Tab.Screen
    name="Home"
    component={HomeScreen}
  />

  <Tab.Screen
    name="Search"
    component={SearchScreen}
  />

  <Tab.Screen
    name="Profile"
    component={ProfileScreen}
  />
</Tab.Navigator>
```

Explanation:

initialRouteName specifies the initially selected tab.

In this example, Search will be selected when the tab navigator loads.

The route name must match one of the registered screens.

7. Adding Icons to Bottom Tabs

We can add icons to our bottom tabs using the popular @expo/vector-icons library.

Install it using:

npx expo install @expo/vector-icons

Example: Adding Ionicons

Import the Ionicons library:

```
import { Ionicons } from '@expo/vector-icons';
```

Use the tabBarIcon property inside options:

```
<Tab.Screen
  name="Home"
  component={HomeScreen}
  options={{
    tabBarIcon: ({ color, size }) => (
      <Ionicons
        name="home"
        size={size}
        color={color}
      />
    ),
  }}
/>
```

For the Profile screen:

``` 
<Tab.Screen
  name="Profile"
  component={ProfileScreen}
  options={{
    tabBarIcon: ({ color, size }) => (
      <Ionicons
        name="person"
        size={size}
        color={color}
      />
    ),
  }}
/>
```

Explanation

tabBarIcon is used to display an icon in the tab bar.

color automatically provides the icon color based on whether the tab is focused or unfocused.

size provides the icon size.

Ionicons is an icon set provided by Expo Vector Icons.

use <b>npx expo install @expo/vector-icons<b>

### Drawer Navigation

 ```
 <b>npm install @react-navigation/drawer<b>
 ```
  use this command

``` import * as React from 'react';
import { Text, View } from 'react-native';
import {
  createStaticNavigation,
  useNavigation,
} from '@react-navigation/native';
import { Button } from '@react-navigation/elements';
import {
  createDrawerNavigator,
  createDrawerScreen,
} from '@react-navigation/drawer';

function HomeScreen() {
  const navigation = useNavigation<any>();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Home Screen</Text>
      <Button onPress={() => navigation.navigate('Profile')}>
        Go to Profile
      </Button>
    </View>
  );
}

function ProfileScreen() {
  const navigation = useNavigation<any>();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Profile Screen</Text>
      <Button onPress={() => navigation.navigate('Home')}>Go to Home</Button>
    </View>
  );
}

const MyDrawer = createDrawerNavigator({
  screens: {
    Home: createDrawerScreen({
      screen: HomeScreen,
    }),
    Profile: createDrawerScreen({
      screen: ProfileScreen,
    }),
  },
});

const Navigation = createStaticNavigation(MyDrawer);

export default function App() {
  return <Navigation />;
}
 ```
