import React, { Component } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { connect } from 'react-redux';
import NavigationService from '../common/NavigationService';
import platformConfig from '../config/platform';
import { router } from './pageConfig';

const Stack = createStackNavigator()
class AppNavigation extends Component {
    render() {
        return(
            <NavigationContainer ref={navigatorRef => {
                NavigationService.setTopLevelNavigator(navigatorRef);
            }}>
                <Stack.Navigator
                    initialRouteName="Tabs"
                    screenOptions={{
                        headerTintColor: '#344054',
                        headerTitleStyle: {
                            fontWeight: 'bold'
                        },
                        headerBackTitle: '',
                    }}>
                    {router.routes && router.routes.map((route:any) => route.component ? (
                        <Stack.Screen name={route.name} component={route.component} options={route.options} key={route.name} />
                    ) : (
                        <Stack.Screen name={route.name} getComponent={route.getComponent!} options={route.options} key={route.name} />
                    ))}
                </Stack.Navigator>
            </NavigationContainer>
        )
    }
}

// export default connect(mapStateToProps, mapDispatchToProps)(AppNavigation);
export default AppNavigation
