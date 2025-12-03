import React, { Component } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
} from 'react-native';
import {
    Card,
    ListItem,
    SearchBar,
    Avatar,
    Badge,
    Icon,
    Header,
} from 'react-native-elements';
import publicStyles from '../../styles/publicStyles';

// 模拟数据
const mockPoetryData = [
    {
        id: 1,
        title: '水调歌头·明月几时有',
        author: '苏轼',
        dynasty: '宋',
        content: '明月几时有？把酒问青天...',
        cipai: '水调歌头'
    },
    {
        id: 2,
        title: '水调歌头·游览',
        author: '黄庭坚',
        dynasty: '宋',
        content: '瑶草一何碧，春入武陵溪...',
        cipai: '水调歌头'
    },
    {
        id: 3,
        title: '念奴娇·赤壁怀古',
        author: '苏轼',
        dynasty: '宋',
        content: '大江东去，浪淘尽...',
        cipai: '念奴娇'
    },
    {
        id: 4,
        title: '念奴娇·中秋',
        author: '苏轼',
        dynasty: '宋',
        content: '凭高眺远，见长空万里...',
        cipai: '念奴娇'
    },
    {
        id: 5,
        title: '蝶恋花·春景',
        author: '苏轼',
        dynasty: '宋',
        content: '花褪残红青杏小...',
        cipai: '蝶恋花'
    },
    {
        id: 6,
        title: '蝶恋花·庭院深深深几许',
        author: '欧阳修',
        dynasty: '宋',
        content: '庭院深深深几许...',
        cipai: '蝶恋花'
    },
    {
        id: 7,
        title: '浣溪沙·一曲新词酒一杯',
        author: '晏殊',
        dynasty: '宋',
        content: '一曲新词酒一杯...',
        cipai: '浣溪沙'
    }
];

interface Props {
    theme: any,
    navigation: any,
    route: any,
}

interface State {
    title: any,
    search: any,
    selectedCipai: any,
    poetryData: any,
    filteredData: any,
}

class SearchPoetryList extends Component<Props, State>  {
    constructor(props: Props) {
        super(props);
        this.state = {
            title: '诗词搜索',
            search: this.props.route && this.props.route.params && this.props.route.params.content ? this.props.route.params.content : '',
            selectedCipai: null,
            poetryData: [],
            filteredData: []
        };
    }

    componentDidMount() {
        // this.setState({
        //     poetryData: mockPoetryData,
        //     filteredData: mockPoetryData,
        // });
    }

    // 处理搜索
    handleSearch = (text:any) => {
        this.setState({ search: text });

        const filtered = this.state.poetryData.filter((item:any) =>
            item.author.toLowerCase().includes(text.toLowerCase()) ||
            item.title.toLowerCase().includes(text.toLowerCase())
        );

        this.setState({ filteredData: filtered });
    };

    // 渲染每个列表项
    renderItem = ({ item }:any) => {
        return (
            <ListItem
                bottomDivider
                onPress={() => {
                    // 点击项目时的处理
                    console.log('点击了:', item.title, item.author);
                }}
            >
                <ListItem.Content>
                    <ListItem.Title style={styles.title}>
                        {item.title}
                    </ListItem.Title>
                    <ListItem.Subtitle style={styles.subtitle}>
                        {item.dynasty} · {item.author}
                    </ListItem.Subtitle>
                </ListItem.Content>
                <ListItem.Chevron />
            </ListItem>
        );
    }

    // 渲染分隔线
    renderSeparator = () => {
        return <View style={styles.separator} />;
    }

    // 渲染空列表
    renderEmpty = () => {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>暂无数据</Text>
            </View>
        );
    }
    
    render() {
        return (
            <View style={styles.mainContainer}>
                <View style={styles.container}>
                    <Header
                        placement="left"
                        leftComponent={{
                            icon: 'arrow-back',
                            color: '#fff',
                            onPress: () => this.props.navigation?.goBack()
                        }}
                        centerComponent={{
                            text: this.state.title,
                            style: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
                        }}
                        backgroundColor="#8B4513"
                    />
                    <SearchBar
                        placeholder="搜索诗词、标题或作者..."
                        onChangeText={this.handleSearch}
                        value={this.state.search}
                        platform="default"
                        containerStyle={styles.searchContainer}
                        inputContainerStyle={styles.searchInput}
                        inputStyle={{ color: '#333' }}
                        lightTheme
                        round
                    />

                    <FlatList
                        data={this.state.filteredData}
                        renderItem={this.renderItem}
                        keyExtractor={(item, index) => item.name + index}
                        ItemSeparatorComponent={this.renderSeparator}
                        ListEmptyComponent={this.renderEmpty}
                        showsVerticalScrollIndicator={false}
                    />
                </View>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    ...publicStyles,
    mainContainer: {
        flex: 1,
        backgroundColor: '#f8f9fa'
    },
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    avatar: {
        backgroundColor: '#4A90E2',
    },
    avatarTitle: {
        color: 'white',
        fontWeight: 'bold',
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    subtitle: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    separator: {
        height: 1,
        backgroundColor: '#eee',
        marginLeft: 60,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    emptyText: {
        fontSize: 16,
        color: '#999',
    },
    searchContainer: {
        backgroundColor: 'transparent',
        borderBottomWidth: 0,
        borderTopWidth: 0,
    },
    searchInput: {
        backgroundColor: '#eee',
        borderRadius: 10,
        paddingLeft: 8,
    },
});

export default SearchPoetryList;