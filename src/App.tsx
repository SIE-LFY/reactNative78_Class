// App.js - 主应用组件
import React, { Component } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistentStorage } from './store';
import AppNavigator from './pages/AppNavigation';
import './locales/index';

class App extends Component {
    render() {
        return (
            <SafeAreaProvider> 
                <Provider store={store}>
                    <PersistGate loading={null} persistor={persistentStorage}>
                        <AppNavigator />
                    </PersistGate>
                </Provider>
            </SafeAreaProvider >
        );
    }
}

export default App;

// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
// import { ThemeProvider, Button, Header, Card } from 'react-native-elements';

// // 定义主题
// const themes = {
//     light: {
//         colors: {
//             primary: '#397afc',
//             background: '#ffffff',
//             text: '#000000',
//             cardBackground: '#ffffff',
//             headerText: '#ffffff',
//         },
//         name: '浅色主题',
//     },
//     dark: {
//         colors: {
//             primary: '#000000',
//             background: '#121212',
//             text: '#ffffff',
//             cardBackground: '#1e1e1e',
//             headerText: '#ffffff',
//         },
//         name: '深色主题',
//     },
//     blue: {
//         colors: {
//             primary: '#2196f3',
//             background: '#e3f2fd',
//             text: '#0d47a1',
//             cardBackground: '#bbdefb',
//             headerText: '#ffffff',
//         },
//         name: '蓝色主题',
//     },
//     green: {
//         colors: {
//             primary: '#4caf50',
//             background: '#e8f5e9',
//             text: '#1b5e20',
//             cardBackground: '#c8e6c9',
//             headerText: '#ffffff',
//         },
//         name: '绿色主题',
//     },
// };

// // 主题上下文
// const ThemeContext = React.createContext();

// // 主题提供者组件（Class写法）
// class ThemeProviderWrapper extends React.Component {
//     constructor(props) {
//         super(props);
//         this.state = {
//             themeName: 'light',
//         };
//     }

//     toggleTheme = (selectedTheme) => {
//         this.setState({ themeName: selectedTheme });
//     };

//     render() {
//         const { themeName } = this.state;
//         const theme = themes[themeName];

//         return (
//             <ThemeContext.Provider value={{
//                 theme,
//                 toggleTheme: this.toggleTheme,
//                 themeName,
//                 themes
//             }}>
//                 <ThemeProvider theme={theme}>
//                     {this.props.children}
//                     <StatusBar backgroundColor={theme.colors.primary} />
//                 </ThemeProvider>
//             </ThemeContext.Provider>
//         );
//     }
// }

// // 主题切换器组件（Class写法）
// class ThemeSwitcher extends React.Component {
//     static contextType = ThemeContext;

//     render() {
//         const { themeName, themes, toggleTheme } = this.context;
//         const currentTheme = themes[themeName];

//         return (
//             <Card containerStyle={[styles.card, { backgroundColor: currentTheme.colors.cardBackground }]}>
//                 <Card.Title style={{ color: currentTheme.colors.text }}>选择主题</Card.Title>
//                 <Card.Divider />
//                 <View style={styles.themeButtons}>
//                     {Object.keys(themes).map((key) => (
//                         <TouchableOpacity
//                             key={key}
//                             style={[
//                                 styles.themeButton,
//                                 { backgroundColor: themes[key].colors.primary },
//                                 themeName === key && styles.selectedTheme,
//                             ]}
//                             onPress={() => toggleTheme(key)}
//                         >
//                             <Text style={styles.themeButtonText}>{themes[key].name}</Text>
//                         </TouchableOpacity>
//                     ))}
//                 </View>
//             </Card>
//         );
//     }
// }

// // 主应用组件（Class写法）
// class AppContent extends React.Component {
//     static contextType = ThemeContext;

//     render() {
//         const { theme } = this.context;

//         return (
//             <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
//                 <Header
//                     centerComponent={{
//                         text: '主题切换示例 (Class写法)',
//                         style: { color: theme.colors.headerText, fontSize: 20 }
//                     }}
//                     backgroundColor={theme.colors.primary}
//                 />

//                 <ScrollView style={styles.content}>
//                     <Text style={[styles.title, { color: theme.colors.text }]}>
//                         当前主题: {theme.name}
//                     </Text>

//                     <Card containerStyle={[styles.card, { backgroundColor: theme.colors.cardBackground }]}>
//                         <Card.Title style={{ color: theme.colors.text }}>示例卡片</Card.Title>
//                         <Card.Divider />
//                         <Text style={{ color: theme.colors.text }}>
//                             React Native Elements提供了强大的主题支持，可以轻松实现应用主题切换。
//                             这是使用Class类组件写法的实现。
//                         </Text>
//                         <Button
//                             title="主要按钮"
//                             buttonStyle={{ backgroundColor: theme.colors.primary, marginTop: 15 }}
//                             onPress={() => console.log('按钮点击')}
//                         />
//                     </Card>

//                     <ThemeSwitcher />

//                     <View style={[styles.sampleSection, { backgroundColor: theme.colors.cardBackground }]}>
//                         <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>示例内容</Text>
//                         <Text style={{ color: theme.colors.text }}>
//                             这是一个使用react-native-elements实现主题切换的示例应用。您可以通过上方的主题选择器切换不同的主题。
//                         </Text>
//                         <View style={styles.sampleButtons}>
//                             <Button
//                                 title="操作一"
//                                 type="outline"
//                                 buttonStyle={[styles.sampleButton, { borderColor: theme.colors.primary }]}
//                                 titleStyle={{ color: theme.colors.primary }}
//                             />
//                             <Button
//                                 title="操作二"
//                                 buttonStyle={[styles.sampleButton, { backgroundColor: theme.colors.primary }]}
//                             />
//                         </View>
//                     </View>

//                     <View style={[styles.sampleSection, { backgroundColor: theme.colors.cardBackground }]}>
//                         <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Class组件说明</Text>
//                         <Text style={{ color: theme.colors.text }}>
//                             这个示例使用React Class组件写法实现，包括：
//                             {"\n"}• 使用constructor初始化状态
//                             {"\n"}• 使用this.state管理组件状态
//                             {"\n"}• 使用箭头函数避免this绑定问题
//                             {"\n"}• 使用static contextType访问Context
//                         </Text>
//                     </View>
//                 </ScrollView>
//             </View>
//         );
//     }
// }

// // 应用入口
// export default class App extends React.Component {
//     render() {
//         return (
//             <ThemeProviderWrapper>
//                 <AppContent />
//             </ThemeProviderWrapper>
//         );
//     }
// }

// // 样式
// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//     },
//     content: {
//         flex: 1,
//         padding: 10,
//     },
//     title: {
//         fontSize: 24,
//         fontWeight: 'bold',
//         textAlign: 'center',
//         marginVertical: 20,
//     },
//     card: {
//         borderRadius: 10,
//         marginBottom: 20,
//     },
//     themeButtons: {
//         flexDirection: 'row',
//         flexWrap: 'wrap',
//         justifyContent: 'space-between',
//     },
//     themeButton: {
//         padding: 10,
//         borderRadius: 5,
//         margin: 5,
//         minWidth: '45%',
//         alignItems: 'center',
//     },
//     selectedTheme: {
//         borderWidth: 3,
//         borderColor: '#ffeb3b',
//     },
//     themeButtonText: {
//         color: 'white',
//         fontWeight: 'bold',
//     },
//     sampleSection: {
//         padding: 15,
//         borderRadius: 10,
//         marginBottom: 30,
//     },
//     sectionTitle: {
//         fontSize: 18,
//         fontWeight: 'bold',
//         marginBottom: 10,
//     },
//     sampleButtons: {
//         flexDirection: 'row',
//         justifyContent: 'space-around',
//         marginTop: 15,
//     },
//     sampleButton: {
//         paddingHorizontal: 20,
//     },
// });
