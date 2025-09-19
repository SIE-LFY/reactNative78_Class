import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import i18next from 'i18next';
import { connect } from 'react-redux';
import SvgIcon from '../../../common/SvgIcon';
import Home from '../home/Home';
import MyProfile from '../my/MyProfile';
import AllCategoryList from '../category/AllCategoryList';

const Tab = createBottomTabNavigator();

interface Props {
    initAPP: Function
    userInfo: any,
    countryCodeInfo: any,
    localLanguage: any,
}

interface States { }

class Tabs extends React.Component<Props, States> {
    constructor(props: Props) {
        super(props);
    }

    componentDidMount() {
    }

    render() {
        return (
            <Tab.Navigator
                screenOptions={{
                    headerShown: false,
                    tabBarActiveTintColor: '#7ECB8C',
                    tabBarInactiveTintColor: '#344054',
                    tabBarLabelStyle: {
                        fontSize: 11,
                        marginTop: 29,
                        marginBottom: 1,
                    },
                    tabBarStyle: {
                        paddingTop: 13,
                        paddingBottom: 7,
                    },
                }}
                tabBar={(props) => <CustomTabBar {...props} />}
            >
                <Tab.Screen
                    name="Home"
                    component={Home}
                    options={{
                        tabBarLabel: i18next.t('home'),
                        tabBarIcon: ({ color }) => (
                            <SvgIcon name={'home'} size={22} color={color} />
                        ),
                    }}
                />
                <Tab.Screen
                    name="AllCategoryList"
                    component={AllCategoryList}
                    options={{
                        tabBarLabel: i18next.t('category'),
                        tabBarIcon: ({ color }) => (
                            <SvgIcon name={'category'} size={22} color={color} />
                        ),
                    }}
                />
                <Tab.Screen
                    name="MyProfile"
                    component={MyProfile}
                    options={{
                        tabBarLabel: i18next.t('profile'),
                        tabBarIcon: ({ color }) => (
                            <SvgIcon name={'my'} size={22} color={color} />
                        ),
                    }}
                />
            </Tab.Navigator>
        );
    }
}

function CustomTabBar({ state, descriptors, navigation }:any) {
    return (
        <View style={styles.tabBar}>
            {state.routes.map((route:any, index:any) => {
                const { options } = descriptors[route.key];
                const label =
                    options.tabBarLabel !== undefined
                        ? options.tabBarLabel
                        : options.title !== undefined
                            ? options.title
                            : route.name;

                const isFocused = state.index === index;

                const onPress = () => {
                    const event = navigation.emit({
                        type: 'tabPress',
                        target: route.key,
                    });

                    if (!isFocused && !event.defaultPrevented) {
                        navigation.navigate(route.name);
                    }
                };

                const tabBarIcon = options.tabBarIcon !== undefined ? options.tabBarIcon : null;

                return (
                    <TouchableOpacity
                        key={route.key}
                        onPress={onPress}
                        style={[
                            styles.tabItem,
                            {
                                borderTopWidth: isFocused ? 4 : 1,
                                borderTopColor: isFocused ? '#7ECB8C' : '#CCCCCC',
                            },
                        ]}
                    >
                        <View style={styles.tabContent}>
                            {tabBarIcon && tabBarIcon({ color: isFocused ? '#7ECB8C' : '#344054', size: 20 })}
                            <Text style={{ color: isFocused ? '#7ECB8C' : '#344054', fontSize: 10, fontWeight: '600', marginTop: 7 }}>
                                {label}
                            </Text>
                        </View>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    tabBar: {
        flexDirection: 'row',
        backgroundColor: '#fff',
    },
    tabItem: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 9,
    },
    tabContent: {
        flexDirection: 'column',
        alignItems: 'center',
    },
});

export default connect(
    (state: any) => ({
        userInfo: state.user.userInfo,
        countryCodeInfo: state.user.countryCodeInfo,
        localLanguage: state.user.localLanguage,
    }),
    (dispatch: any) => ({
    })
)(Tabs)
