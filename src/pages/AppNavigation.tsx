import React, { Component } from 'react';
import { View, StatusBar, StyleSheet } from 'react-native';
import { ThemeProvider  } from 'react-native-elements';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { connect } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import NavigationService from '../common/NavigationService';
import { router } from './pageConfig';
import { THEMES } from '../constant/constants';

const Stack = createStackNavigator();

interface Props {
    theme: string; // 主题名称，如 'light', 'dark'
}

interface State {
    // 可以根据需要添加状态
}

class AppNavigation extends Component<Props, State>  {
    constructor(props: Props) {
        super(props);
        this.state = {
            // 初始化状态
        };
    }

    componentDidMount() {
        console.log('AppNavigation mounted with theme:', this.props.theme);
    }

    // 获取当前主题配置
    getCurrentTheme = () => {
        const { theme } = this.props;
        return THEMES[theme] || THEMES.light; // 默认使用浅色主题
    }

    render() {
        const currentTheme = this.getCurrentTheme();
        console.log("=======")
        console.log(currentTheme)
        console.log("=======")


        return (
            <ThemeProvider theme={currentTheme}>
                <StatusBar
                    backgroundColor={currentTheme.colors.primary}
                    barStyle={currentTheme.colors.statusBarStyle || 'light-content'}
                />
                <LinearGradient
                    colors={[currentTheme.colors.backgroundColor || '#667eea', currentTheme.colors.footBackground || '#764ba2']}
                    style={styles.container}
                >    
                    <SafeAreaView style={[styles.container, { backgroundColor: currentTheme.colors.backgroundColor }]}>
                        
                        <NavigationContainer
                            ref={navigatorRef => {
                                NavigationService.setTopLevelNavigator(navigatorRef);
                            }}
                            theme={{
                                fonts: {
                                    regular: {
                                        fontFamily: currentTheme.fonts.regular.fontFamily,
                                        fontWeight: currentTheme.fonts.regular.fontWeight,
                                    },
                                    medium: {
                                        fontFamily: currentTheme.fonts.medium.fontFamily,
                                        fontWeight: currentTheme.fonts.medium.fontWeight,
                                    },
                                    bold: {
                                        fontFamily: currentTheme.fonts.bold.fontFamily,
                                        fontWeight: currentTheme.fonts.bold.fontWeight,
                                    },
                                    heavy: {
                                        fontFamily: currentTheme.fonts.heavy.fontFamily,
                                        fontWeight: currentTheme.fonts.heavy.fontWeight,
                                    }   
                                },
                                colors: {
                                    background: currentTheme.colors.background,
                                    card: currentTheme.colors.cardBackground,
                                    text: currentTheme.colors.text,
                                    border: currentTheme.colors.border || '#ccc',
                                    primary: currentTheme.colors.primary,
                                    notification: currentTheme.colors.primary,
                                },
                                dark: currentTheme.dark || false,
                            }}
                        >
                            <Stack.Navigator
                                initialRouteName="Tabs"
                                screenOptions={{
                                    headerTintColor: currentTheme.colors.headerText || '#344054',
                                    headerTitleStyle: {
                                        fontWeight: currentTheme.fonts.bold.fontWeight,
                                        color: currentTheme.colors.headerText || '#344054',
                                    },
                                    headerStyle: {
                                        backgroundColor: currentTheme.colors.primary,
                                    },
                                    headerBackTitle: '',
                                    cardStyle: {
                                        backgroundColor: currentTheme.colors.background,
                                    },
                                }}
                            >
                                {router.routes && router.routes.map((route: any) => route.component ? (
                                    <Stack.Screen
                                        name={route.name}
                                        component={route.component}
                                        options={route.options}
                                        key={route.name}
                                    />
                                ) : (
                                    <Stack.Screen
                                        name={route.name}
                                        getComponent={route.getComponent!}
                                        options={route.options}
                                        key={route.name}
                                    />
                                ))}
                            </Stack.Navigator>
                        </NavigationContainer>
                    </SafeAreaView>
                </LinearGradient>
            </ThemeProvider>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});

// 映射Redux状态到组件props
const mapStateToProps = (state: any) => ({
    theme: state.settings.theme,
});

// 映射Redux actions到组件props（如果需要的话）
const mapDispatchToProps = (dispatch: any) => ({
    // 可以在这里添加需要派发的actions
});

export default connect(mapStateToProps, mapDispatchToProps)(AppNavigation);