import { RouteConfig, NavigationState, EventMapBase } from '@react-navigation/native'
import { StackNavigationOptions } from '@react-navigation/stack';
import Tabs from '../tabs/Tabs';
import RNWebView from '../public/RNWebView';
import Login from '../login/Login';
import MyProfile from '../my/MyProfile';
import LyricPoetryList from '../poetry/LyricPoetryList';
import PoetryDetail from '../poetry/PoetryDetail';
import DynastyList from '../dynasty/DynastyList';
import DynastySong from '../dynasty/DynastySong';

const routes = [
    {
        name: 'Tabs',
        getComponent: () => Tabs,
        options: {
            headerShown: false
        }
    },
    {
        name: 'RNWebView',
        component: RNWebView,
        options: {
            headerShown: false,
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
    },
    {
        name: 'LyricPoetryList',
        component: LyricPoetryList,
        options: {
            headerShown: false,
        }
    },
    {
        name: 'PoetryDetail',
        component: PoetryDetail,
        options: {
            headerShown: false,
        }
    },
    {
        name: 'DynastyList',
        component: DynastyList,
        options: {
            headerShown: false,
        }
    },
    {
        name: 'DynastySong',
        component: DynastySong,
        options: {
            headerShown: false,
        }
    },
]

export default {
    routes
};
