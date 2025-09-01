// /**
//  * Sample React Native App
//  * https://github.com/facebook/react-native
//  *
//  * @format
//  */

// import React, { Component } from 'react';
// import type {PropsWithChildren} from 'react';
// import {
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   useColorScheme,
//   View,
// } from 'react-native';

// import {
//   Colors,
//   DebugInstructions,
//   LearnMoreLinks,
//   ReloadInstructions,
// } from 'react-native/Libraries/NewAppScreen';

// import { SafeAreaProvider } from 'react-native-safe-area-context';
// import { Button, ThemeProvider,Header } from 'react-native-elements';
// import SvgIcon from './common/SvgIcon';
// import Home from './pages/base/home/Home';
// import AppGuideManager from './pages/base/appGuide/AppGuideManager';

// // type SectionProps = PropsWithChildren<{
// //   title: string;
// // }>;

// // function Section({children, title}: SectionProps): React.JSX.Element {
// //   const isDarkMode = useColorScheme() === 'dark';
// //   return (
// //     <View style={styles.sectionContainer}>
// //       <Text
// //         style={[
// //           styles.sectionTitle,
// //           {
// //             color: isDarkMode ? Colors.white : Colors.black,
// //           },
// //         ]}>
// //         {title}
// //       </Text>
// //       <Text
// //         style={[
// //           styles.sectionDescription,
// //           {
// //             color: isDarkMode ? Colors.light : Colors.dark,
// //           },
// //         ]}>
// //         {children}
// //       </Text>
// //     </View>
// //   );
// // }

// // function App(): React.JSX.Element {
// //   const isDarkMode = useColorScheme() === 'dark';

// //   const backgroundStyle = {
// //     backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
// //   };

// //   /*
// //    * To keep the template simple and small we're adding padding to prevent view
// //    * from rendering under the System UI.
// //    * For bigger apps the reccomendation is to use `react-native-safe-area-context`:
// //    * https://github.com/AppAndFlow/react-native-safe-area-context
// //    *
// //    * You can read more about it here:
// //    * https://github.com/react-native-community/discussions-and-proposals/discussions/827
// //    */
// //   const safePadding = '5%';

// //   return (
// //     <View style={backgroundStyle}>
// //       <StatusBar
// //         barStyle={isDarkMode ? 'light-content' : 'dark-content'}
// //         backgroundColor={backgroundStyle.backgroundColor}
// //       />
// //       <ScrollView
// //         style={backgroundStyle}>
// //         <View style={{paddingRight: safePadding}}>
// //           <Header/>
// //         </View>
// //         <View
// //           style={{
// //             backgroundColor: isDarkMode ? Colors.black : Colors.white,
// //             paddingHorizontal: safePadding,
// //             paddingBottom: safePadding,
// //           }}>
// //           <Section title="Step One">
// //             Edit <Text style={styles.highlight}>App.tsx</Text> to change this
// //             screen and then come back to see your edits.
// //           </Section>
// //           <Section title="See Your Changes">
// //             <ReloadInstructions />
// //           </Section>
// //           <Section title="Debug">
// //             <DebugInstructions />
// //           </Section>
// //           <Section title="Learn More">
// //             Read the docs to discover what to do next:
// //           </Section>
// //           <LearnMoreLinks />
// //         </View>
// //       </ScrollView>
// //     </View>
// //   );
// // }

// const styles = StyleSheet.create({
//   sectionContainer: {
//     marginTop: 32,
//     paddingHorizontal: 24,
//   },
//   sectionTitle: {
//     fontSize: 24,
//     fontWeight: '600',
//   },
//   sectionDescription: {
//     marginTop: 8,
//     fontSize: 18,
//     fontWeight: '400',
//   },
//   highlight: {
//     fontWeight: '700',
//   },
// });

// // export default App;

// interface Props { }
// export default class App extends Component<Props> {
//     render() {
//         return (
//             <SafeAreaProvider>
//                 <ThemeProvider>
//                     <Header
//                         leftComponent={{ icon: 'menu', color: '#fff', iconStyle: { color: '#fff' } }}
//                         centerComponent={{ text: 'MY TITLE', style: { color: '#fff' } }}
//                         rightComponent={{ icon: 'home', color: '#fff' }}
//                     />
//                     <Text>999sdahfjf</Text>
//                     <SvgIcon name="expressDelivery" size={30} color="#1890ff" />
//                     <Text>999sdahfjf</Text>
//                 </ThemeProvider>
//             </SafeAreaProvider>
//         )
//     }
// }
// App.js - 主应用组件
import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './store';
// import Counter from './components/Counter';
import UserProfile from './pages/base/userProfile/UserProfile';
import Settings from './pages/base/system/Settings';

class App extends Component {
    render() {
        return (
            <Provider store={store}>
                <PersistGate loading={null} persistor={persistor}>
                    <View style={styles.container}>
                        <Text style={styles.title}>Redux Toolkit + Redux-Persist 示例</Text>
                        {/* <Counter /> */}
                        <UserProfile />
                        <Settings />
                    </View>
                </PersistGate>
            </Provider>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f6fa',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 20,
        color: '#2c3e50',
    },
});

export default App;
