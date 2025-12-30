import { RouteConfig, NavigationState, EventMapBase } from '@react-navigation/native'
import { StackNavigationOptions } from '@react-navigation/stack';
import Tabs from '../tabs/Tabs';
import RNWebView from '../public/RNWebView';
import Login from '../login/Login';
import MyProfile from '../my/MyProfile';
import DynastyList from '../dynasty/DynastyList';
import DynastySong from '../dynasty/DynastySong';

import PoetryGrid from '../poetry/PoetryGrid';
import PoetryList from '../poetry/PoetryList';
import LyricPoetryList from '../poetry/LyricPoetryList';
import PoetryDetail from '../poetry/PoetryDetail';
import SearchPoetryList from '../poetry/SearchPoetryList';
import PoetList from '../poetry/PoetList';
import PoetDetail from '../poetry/PoetDetail';

import StoryList from '../stories/StoryList';
import IdiomStoriesList from '../stories/IdiomStoriesList'
import IdiomStoryDetail from '../stories/IdiomStoryDetail';
import FairyTaleList from '../stories/FairyTaleList';
import FairyTaleDetail from '../stories/FairyTaleDetail';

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
    {
        name: 'LyricPoetryList',
        component: LyricPoetryList,
        options: {
            headerShown: false,
        }
    },
    {
        name: 'PoetryGrid',
        component: PoetryGrid,
        options: {
            headerShown: false,
        }
    },
    {
        name: 'PoetryList',
        component: PoetryList,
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
        name: 'SearchPoetryList',
        component: SearchPoetryList,
        options: {
            headerShown: false,
        }
    },
    {
        name: 'PoetList',
        component: PoetList,
        options: {
            headerShown: false,
        }
    },
    {
        name: 'PoetDetail',
        component: PoetDetail,
        options: {
            headerShown: false,
        }
    },
    {
        name: 'StoryList',
        component: StoryList,
        options: {
            headerShown: false,
        }
    },
    {
        name: 'IdiomStoriesList',
        component: IdiomStoriesList,
        options: {
            headerShown: false,
        }
    },
    {
        name: 'IdiomStoryDetail',
        component: IdiomStoryDetail,
        options: {
            headerShown: false,
        }
    },
    {
        name: 'FairyTaleList',
        component: FairyTaleList,
        options: {
            headerShown: false,
        }
    },
    {
        name: 'FairyTaleDetail',
        component: FairyTaleDetail,
        options: {
            headerShown: false,
        }
    },
]

export default {
    routes
};
