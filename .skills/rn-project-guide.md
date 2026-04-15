# React Native 项目开发规范 Skill

> 本文档定义了 RN78ClassDemo 项目的开发规范，用于指导新功能的开发。

## 1. 项目概述

- **项目名称**: rn78Class
- **React Native版本**: 0.78.0
- **Node版本**: >= 18
- **主要技术栈**: React Native, TypeScript, Redux Toolkit, React Navigation, i18next

---

## 2. 目录结构规范

```
src/
├── App.tsx                    # 应用入口
├── assets/                    # 静态资源
│   ├── images/               # 图片资源
│   │   ├── home/             # 首页相关图片
│   │   ├── poetry/           # 诗词相关图片
│   │   └── story/            # 故事相关图片
│   └── svgs/                 # SVG图标
├── common/                    # 公共组件和服务
│   ├── HttpService.tsx        # HTTP服务封装
│   ├── NavigationService.tsx  # 导航服务
│   ├── CommonService.tsx      # 通用服务
│   └── SvgIcon.tsx           # SVG图标组件
├── config/                    # 配置
│   └── platform.tsx          # 平台配置
├── constant/                  # 常量定义
│   └── constants.tsx         # 应用常量
├── data/                      # JSON数据文件
│   ├── poetrySongsAndLiterary/
│   ├── poets/
│   ├── questions/
│   └── stories/
├── locales/                   # 国际化
│   ├── index.js              # i18n配置
│   └── languages/
│       ├── zhCN.json         # 中文
│       ├── enUS.json         # 英文
│       └── ...
├── pages/                      # 页面
│   ├── base/
│   │   ├── config/
│   │   │   ├── api.tsx       # API接口配置
│   │   │   ├── router.tsx    # 路由配置
│   │   │   └── index.tsx
│   │   ├── home/            # 首页
│   │   ├── tabs/            # 底部Tab导航
│   │   ├── poetry/          # 诗词页面
│   │   ├── stories/         # 故事页面
│   │   ├── my/              # 个人中心
│   │   └── ...
│   └── AppNavigation.tsx
├── store/                      # Redux状态管理
│   ├── index.tsx             # Store配置
│   └── slices/               # Redux slices
│       ├── userSlice.tsx
│       └── settingsSlice.tsx
└── styles/                     # 样式
    └── publicStyles.tsx
```

---

## 3. 命名规范

### 3.1 文件命名

| 类型 | 规范 | 示例 |
|------|------|------|
| 组件文件 | PascalCase + 组件类型后缀 | `Home.tsx`, `PoetryList.tsx`, `UserProfile.tsx` |
| 服务文件 | 功能名 + Service | `HttpService.tsx`, `NavigationService.tsx` |
| Slice文件 | 功能名 + Slice | `userSlice.tsx`, `settingsSlice.tsx` |
| 常量文件 | 功能名 + 复数或具体名称 | `constants.tsx` |

### 3.2 组件命名

- **组件名称**: 使用PascalCase
- **组件导出**: 使用 `export default` 命名导出
- **组件类型后缀**: Screen, List, Detail, Grid, Item

### 3.3 变量命名

| 类型 | 规范 | 示例 |
|------|------|------|
| 普通变量 | camelCase | `userInfo`, `isLoggedIn` |
| 常量 | UPPER_SNAKE_CASE | `API_HOST`, `MAX_RETRY` |
| 组件内state | camelCase | `refreshing`, `searchText` |
| 函数命名 | 动词/动词+名词 | `onRefresh`, `handleCategoryPress` |

---

## 4. TypeScript类型规范

### 4.1 Props和State定义

使用 `interface` 定义Props和State：

```typescript
interface Props { 
    theme: any,
    navigation: any,
}

interface State {
    refreshing: boolean,
    search: string,
    banners: any,
}
```

### 4.2 Redux Slice类型

```typescript
// store/slices/userSlice.tsx
interface UserState {
    userInfo: null | object,
    isLoggedIn: boolean,
    loading: boolean,
    error: string | null,
}

// 使用 createSlice
export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.userInfo = action.payload;
        },
        clearUser: (state) => {
            state.userInfo = null;
            state.isLoggedIn = false;
        },
    },
});
```

### 4.3 路由参数类型

```typescript
// 使用 any 或具体接口
interface PoetryParams {
    poetryInfo: any,
}

this.props.navigation.navigate('PoetryDetail', {
    poetryInfo: poetry,
})
```

---

## 5. 组件编写规范

### 5.1 Class组件结构

```typescript
import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props { }
interface State { }

class ComponentName extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { };
    }

    componentDidMount() { }

    handlePress = () => { }

    render() {
        return (
            <View>
                <Text>Content</Text>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: { },
});

export default ComponentName;
```

### 5.2 函数组件结构

```typescript
import React from 'react';
import { View, Text } from 'react-native';

interface Props {
    name?: string,
    size?: number,
}

const SvgIcon = ({ name = '', size = 24 }: Props) => {
    return (
        <View>
            <Text>{name}</Text>
        </View>
    );
};

export default SvgIcon;
```

### 5.3 Redux连接组件

```typescript
import { connect } from 'react-redux';

// 使用 connect 高阶组件
class Tabs extends React.Component<Props, States> {
    render() {
        return <View>{/* 组件内容 */}</View>;
    }
}

const mapStateToProps = (state: any) => ({
    userInfo: state.user.userInfo,
    theme: state.settings.theme,
});

export default connect(mapStateToProps)(Tabs);
```

---

## 6. 样式规范

### 6.1 样式文件结构

```typescript
// src/styles/publicStyles.tsx 或组件内
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
    card: {
        borderRadius: 8,
        padding: 16,
        marginVertical: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
});

export default styles;
```

### 6.2 主题颜色定义

在 `src/constant/constants.tsx` 中定义主题：

```typescript
export const THEMES: any = {
    light: {
        colors: {
            primary: '#397afc',
            background: '#ffffff',
            text: '#000000',
            cardBackground: '#ffffff',
            headerText: '#ffffff',
        },
        fonts: {
            regular: { fontFamily: 'System', fontWeight: '400' },
            medium: { fontFamily: 'System', fontWeight: '500' },
            bold: { fontFamily: 'System', fontWeight: '600' },
            heavy: { fontFamily: 'System', fontWeight: '700' },
        },
    },
    dark: { /* ... */ },
};
```

### 6.3 样式使用

- 优先使用 `StyleSheet.create()` 创建样式
- 避免使用内联样式（`react-native/no-inline-styles` 已关闭）
- 使用主题变量统一颜色管理

---

## 7. API调用规范

### 7.1 HTTP服务封装

```typescript
// src/common/HttpService.tsx
import axios from 'axios';

axios.defaults.timeout = 30000

export default class HttpService extends React.Component {
    // POST请求
    static async post(url: any, params = {}, headers?: any) {
        return new Promise<any>((resolve, reject) => {
            HttpService.postBasics(url, params, headers)
                .then(res => resolve(res))
                .catch(error => reject(error));
        });
    }

    // GET请求
    static async get(url: string, params = {}) {
        return new Promise<any>((resolve, reject) => {
            axios.get(url, params)
                .then(response => resolve(response.data))
                .catch(error => reject(error));
        });
    }
}
```

### 7.2 API配置

```typescript
// src/pages/base/config/api.tsx
import platform from '../../../config/platform';

let api = {
    api_brc_login: `/api/brc/login`,
    // 添加更多API端点
};

export default api;
```

### 7.3 API调用示例

```typescript
import HttpService from '../common/HttpService';

// 在组件中调用
async fetchData() {
    try {
        const result = await HttpService.get(url, params);
        this.setState({ data: result });
    } catch (error) {
        console.error('API Error:', error);
    }
}
```

---

## 8. 国际化规范

### 8.1 i18n配置

```javascript
// src/locales/index.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    en: { translation: en },
    zh: { translation: zh },
    th: { translation: th },
    es: { translation: es },
    id: { translation: id },
};

i18n.use(initReactI18next).init({
    compatibilityJSON: 'v3',
    resources,
    fallbackLng: 'zh',
    interpolation: { escapeValue: false },
});
```

### 8.2 语言文件结构

```json
// src/locales/languages/zhCN.json
{
    "home": "首页",
    "category": "类别",
    "profile": "个人",
    "login": "登录",
    "confirm": "确定",
    "cancel": "取消"
}
```

### 8.3 国际化使用

```typescript
import i18next from 'i18next';

// 在组件中使用
<Text>{i18next.t('home')}</Text>

// 配置Tab标签
options={{
    tabBarLabel: i18next.t('home'),
}}
```

---

## 9. 路由配置规范

### 9.1 路由配置结构

```typescript
// src/pages/base/config/router.tsx
import { StackNavigationOptions } from '@react-navigation/stack';
import Home from '../home/Home';
import PoetryList from '../poetry/PoetryList';

const routes = [
    {
        name: 'Tabs',
        getComponent: () => Tabs,
        options: { headerShown: false }
    },
    {
        name: 'PoetryList',
        component: PoetryList,
        options: { headerShown: false }
    },
];
```

### 9.2 页面配置汇总

```typescript
// src/pages/pageConfig.tsx
import baseConfig from './base/config/index';

let api = Object.assign({}, baseConfig.api);
let router = { routes: baseConfig.router.routes };
```

### 9.3 导航使用

```typescript
import NavigationService from '../common/NavigationService';

// 导航到新页面
NavigationService.navigate('PoetryDetail', { poetryInfo });

// 返回上一页
NavigationService.goBack();

// 压栈
NavigationService.push('PoetryDetail', params);

// 重置到首页
NavigationService.reset(0, 'Tabs');
```

---

## 10. Redux状态管理规范

### 10.1 Store配置

```typescript
// src/store/index.tsx
import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

const persistConfig = {
    key: 'root',
    storage: AsyncStorage,
    whitelist: ['user', 'settings'], // 持久化的slice
};

const rootReducer = combineReducers({
    user: userReducer,
    settings: settingsReducer,
});

export const store = configureStore({
    reducer: persistReducer(persistConfig, rootReducer),
});

export const persistentStorage = persistStore(store);
```

### 10.2 Slice创建

```typescript
// src/store/slices/userSlice.tsx
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    userInfo: null,
    isLoggedIn: false,
    loading: false,
};

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.userInfo = action.payload;
            state.isLoggedIn = true;
        },
        clearUser: (state) => {
            state.userInfo = null;
            state.isLoggedIn = false;
        },
    },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
```

---

## 11. ESLint代码规范

### 11.1 核心规则

```javascript
// .eslintrc.js
module.exports = {
    extends: [
        '@react-native-community',
        'eslint:recommended',
        'plugin:prettier/recommended',
    ],
    rules: {
        'import/no-duplicates': 'error',       // 同一文件只导入一次
        'import/no-namespace': 'error',       // 禁止使用通配符导入
        'import/first': 'error',              // import语句必须放在最前面
        'indent': ['error', 4],               // 使用4空格缩进
        'brace-style': 2,                    // 大括号风格
        'comma-spacing': ['error', { before: false, after: true }],
        'eqeqeq': ['off'],                   // 关闭强制使用===
        'react-native/no-inline-styles': 'off', // 允许内联样式
    }
};
```

### 11.2 禁止规则

- 禁止使用 `var`，使用 `let` 或 `const`
- 禁止重复导入同一模块
- 禁止使用通配符 `import *`
- 禁止在条件语句中进行赋值

---

## 12. npm脚本规范

```json
{
    "scripts": {
        "android": "react-native run-android",
        "ios": "react-native run-ios",
        "start": "react-native start",
        "test": "jest",
        "lint": "eslint .",
        "eslint:fix": "eslint --ext .tsx, --fix src/",
        "pod": "cd ios && pod deintegrate && pod install",
        "bundle-js": "react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle --assets-dest android/app/src/main/res/",
        "build-android": "cd android && ./gradlew clean && ./gradlew assembleRelease"
    }
}
```

---

## 13. SVG图标使用规范

```typescript
// src/common/SvgIcon.tsx
import { SvgXml } from 'react-native-svg';
import svgIcons from '../assets/svgs';

const SvgIcon = ({ name = '', size = 24, color = '#000' }) => {
    const svgXml = svgIcons[name];
    if (!svgXml) {
        console.warn(`SVG icon "${name}" not found`);
        return null;
    }
    
    // 替换颜色
    let coloredSvg = svgXml
        .replace(/fill="[^"]*"/g, `fill="${color}"`)
        .replace(/stroke="[^"]*"/g, `stroke="${color}"`);
    
    return <SvgXml xml={coloredSvg} width={size} height={size} />;
};

export default SvgIcon;
```

---

## 14. 常用组件库

| 组件库 | 用途 | 备注 |
|--------|------|------|
| react-native-elements | UI组件库 | Button, Avatar, Card等 |
| react-native-svg | SVG图标 | 矢量图形 |
| @react-navigation/native | 导航 | Stack, Tab, Drawer |
| react-native-safe-area-context | 安全区域 | 刘海屏适配 |
| react-native-gesture-handler | 手势 | 滑动、拖拽 |
| react-native-vector-icons | 字体图标 | Ionicons, MaterialIcons等 |

---

## 15. 开发注意事项

### 15.1 性能优化

- 使用 `React.memo` 包装纯组件
- 使用 `useCallback` 和 `useMemo` 避免不必要的重渲染
- 图片使用 `resizeMode: 'cover'` 或 `resizeMode: 'contain'`

### 15.2 兼容性

- 使用 `SafeAreaView` 处理刘海屏
- 使用 `Dimensions.get('window')` 获取屏幕尺寸
- 使用 `Platform.select()` 处理平台差异

### 15.3 调试

- Redux DevTools 已集成：`devTools: process.env.NODE_ENV !== 'production'`
- 使用 `console.warn` 输出警告信息
- 网络请求默认超时30秒