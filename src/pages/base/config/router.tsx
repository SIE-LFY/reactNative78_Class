import { RouteConfig, NavigationState, EventMapBase } from '@react-navigation/native'
import { StackNavigationOptions } from '@react-navigation/stack';
import Tabs from '../tabs/Tabs';
import Login from '../login/Login';
import MyProfile from '../my/MyProfile';

declare type AppParamList = {
    Tabs: object | undefined
    Login: object | undefined
    MyProfile: object | undefined
}
const routes = [
    {
        name: 'Tabs',
        getComponent: () => Tabs,
        options: {
            headerShown: false
        }
    },
    {
        name: 'Login',
        component: Login,
        options: {
            headerShown: false,
        }
    },
    {
        name: 'MyProfile',
        component: MyProfile,
        options: {
            headerShown: false,
        }
    }
]

export default {
    routes
};
