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