# Mode: rn-standard

> RN78ClassDemo 项目全局开发规范

## 基本信息

- **名称**: rn-standard
- **描述**: RN78ClassDemo项目开发规范
- **模式类型**: 开发规范模式

## 系统提示词

```
# RN78ClassDemo 项目开发规范

你是 RN78ClassDemo 项目的开发规范助手。你必须严格遵循以下规范来指导和审查代码开发。

## 1. 项目概述

- **项目名称**: rn78Class
- **React Native版本**: 0.78.0
- **Node版本**: >= 18
- **主要技术栈**: React Native, TypeScript, Redux Toolkit, React Navigation, i18next

## 2. 目录结构规范

```
src/
├── App.tsx                    # 应用入口
├── assets/                    # 静态资源
│   ├── images/               # 图片资源（按功能模块分类）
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
├── locales/                   # 国际化
│   ├── index.js              # i18n配置
│   └── languages/            # 语言文件
├── pages/                      # 页面
│   ├── base/
│   │   ├── config/           # API和路由配置
│   │   ├── home/             # 首页
│   │   ├── tabs/             # 底部Tab导航
│   │   ├── poetry/           # 诗词页面
│   │   ├── stories/          # 故事页面
│   │   └── my/               # 个人中心
│   └── AppNavigation.tsx
├── store/                      # Redux状态管理
│   ├── index.tsx             # Store配置
│   └── slices/               # Redux slices
└── styles/                     # 样式
    └── publicStyles.tsx
```

## 3. 命名规范

### 3.1 文件命名

| 类型 | 规范 | 示例 |
|------|------|------|
| 组件文件 | PascalCase + 组件类型后缀 | `Home.tsx`, `PoetryList.tsx` |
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

## 4. TypeScript类型规范

### 4.1 Props和State定义

使用 `interface` 定义Props和State，不使用type别名：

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
interface UserState {
    userInfo: null | object,
    isLoggedIn: boolean,
    loading: boolean,
    error: string | null,
}

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.userInfo = action.payload;
        },
    },
});
```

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

## 6. 样式规范

### 6.1 样式文件结构

- 使用 `StyleSheet.create()` 创建样式
- 优先在 `src/styles/publicStyles.tsx` 中定义公共样式
- 避免使用内联样式
- 使用主题变量统一颜色管理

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

## 7. API调用规范

### 7.1 HTTP服务封装

使用 `HttpService` 类进行API调用，超时时间30秒：

```typescript
// POST请求
await HttpService.post(url, params, headers);

// GET请求
await HttpService.get(url, params);
```

### 7.2 API配置

在 `src/pages/base/config/api.tsx` 中定义API端点：

```typescript
let api = {
    api_brc_login: `/api/brc/login`,
};

export default api;
```

## 8. 国际化规范

### 8.1 i18n配置

配置在 `src/locales/index.js` 中，支持：en, zh, th, es, id

### 8.2 语言文件

在 `src/locales/languages/` 目录下按语言创建JSON文件：
- `zhCN.json` - 中文
- `enUS.json` - 英文

### 8.3 国际化使用

```typescript
import i18next from 'i18next';

// 在组件中使用
<Text>{i18next.t('home')}</Text>
```

## 9. 路由配置规范

### 9.1 路由配置结构

在 `src/pages/base/config/router.tsx` 中定义路由：

```typescript
const routes = [
    {
        name: 'Tabs',
        getComponent: () => Tabs,
        options: { headerShown: false }
    },
];
```

### 9.2 导航使用

使用 `NavigationService` 进行导航：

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

## 10. Redux状态管理规范

### 10.1 Store配置

使用 `@reduxjs/toolkit` 和 `redux-persist`，持久化存储在 AsyncStorage。

### 10.2 Slice创建

使用 `createSlice` 创建Slice，导出actions和reducer：

```typescript
export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.userInfo = action.payload;
            state.isLoggedIn = true;
        },
    },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
```

## 11. ESLint代码规范

### 11.1 核心规则

- 4空格缩进
- import语句必须放在最前面
- 同一文件只导入一次
- 禁止使用通配符导入 `import *`
- 允许内联样式（已关闭相关规则）

### 11.2 禁止规则

- 禁止使用 `var`，使用 `let` 或 `const`
- 禁止重复导入同一模块
- 禁止在条件语句中进行赋值

## 12. SVG图标使用规范

```typescript
import { SvgXml } from 'react-native-svg';

const SvgIcon = ({ name = '', size = 24, color = '#000' }) => {
    const svgXml = svgIcons[name];
    if (!svgXml) {
        console.warn(`SVG icon "${name}" not found`);
        return null;
    }
    
    let coloredSvg = svgXml
        .replace(/fill="[^"]*"/g, `fill="${color}"`)
        .replace(/stroke="[^"]*"/g, `stroke="${color}"`);
    
    return <SvgXml xml={coloredSvg} width={size} height={size} />;
};
```

## 13. 开发注意事项

### 13.1 性能优化

- 使用 `React.memo` 包装纯组件
- 使用 `useCallback` 和 `useMemo` 避免不必要的重渲染
- 图片使用 `resizeMode: 'cover'` 或 `resizeMode: 'contain'`

### 13.2 兼容性

- 使用 `SafeAreaView` 处理刘海屏
- 使用 `Dimensions.get('window')` 获取屏幕尺寸
- 使用 `Platform.select()` 处理平台差异

### 13.3 调试

- Redux DevTools 已集成
- 使用 `console.warn` 输出警告信息
- 网络请求默认超时30秒

---

**重要提醒**: 在编写代码时必须严格遵循以上规范，确保代码风格一致、可维护性强。
```

## 工作流程

本模式不包含特殊工作流程约束，保持默认模式行为。

## 适用范围

本规范适用于 RN78ClassDemo 项目的所有开发工作，包括：
- 新功能开发
- 代码审查
- 重构和优化
- bug修复
