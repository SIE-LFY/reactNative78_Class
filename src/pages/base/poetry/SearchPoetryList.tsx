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
import {
    CLASSIC_POETRY,
    TANG_POETRY,
    TANG_CI, 
    SONG_CI,
    SONG_POETRY,
    QIN_ARTICLE
} from '../../../constant/constants';

interface Props {
    theme: any,
    navigation: any,
    route: any,
}

interface State {
    title: any,
    search: any,
    dynasty?: string,
    poetryData: any,
    filteredData: any,
}

class SearchPoetryList extends Component<Props, State>  {
    constructor(props: Props) {
        super(props);
        this.state = {
            title: '诗词歌赋搜索',
            search: this.props.route && this.props.route.params && this.props.route.params.content ? this.props.route.params.content : '',
            dynasty: this.props.route && this.props.route.params && this.props.route.params.dynasty ? this.props.route.params.dynasty : '',
            poetryData: [],
            filteredData: []
        };
    }

    componentDidMount() {
      const poetryData = [...TANG_POETRY, ...TANG_CI, ...SONG_CI, ...SONG_POETRY, ...QIN_ARTICLE, ...CLASSIC_POETRY];
        this.setState({
            poetryData: poetryData,
        },()=>{
            this.handleSearch(this.state.search)
        });
    }

    // 处理搜索
    handleSearch = (text:any) => {
        this.setState({ search: text });

        const filtered = this.state.poetryData.filter((poetry: any) =>
            poetry.title.toLowerCase().includes(text.toLowerCase()) ||
            (poetry.detail_author && poetry.detail_author.some((author: string) =>
                author.toLowerCase().includes(text.toLowerCase())
            )) ||
            (poetry.detail_text && poetry.detail_text.includes(text.toLowerCase()))
        );

        this.setState({ filteredData: filtered });
    };

    // 获取朝代颜色
    getDynastyColor = (dynasty: string) => {
        const colorMap: { [key: string]: string } = {
            '先秦': '#8B4513',  // 古典棕色
            '西汉': '#B8860B',    // 暗金色
            '东汉': '#B8860B',    // 暗金色
            '魏晋': '#8B4513',  // 石板灰 2F4F4F
            '唐代': '#CD5C5C',    // 印度红
            '宋代': '#228B22',    // 森林绿
            '元朝': '#8B7355',    // 褐石色
            '明朝': '#8B3A3A',    // 砖红色
            '清朝': '#4A708B',    // 天空蓝灰
        };
        return colorMap[dynasty] || '#8B4513';
    };

    // 渲染每个列表项
    renderItem = ({ item }:any) => {
        return (
            <ListItem
                bottomDivider
                onPress={() => {
                    this.props.navigation.navigate('PoetryDetail', {
                        poetryInfo: item,
                    });
                }}
            >
                <ListItem.Content>
                    <ListItem.Title style={styles.title}>
                        {item.title}
                    </ListItem.Title>
                    <ListItem.Subtitle style={styles.subtitle}>
                        <View style={[styles.metaInfo]}>
                            <View style={[styles.dynastyBadge, {
                                backgroundColor: this.getDynastyColor(item.detail_dynasty) + '20',
                                borderColor: this.getDynastyColor(item.detail_dynasty)
                            }]}>
                                <Text style={[styles.dynastyText, {
                                    color: this.getDynastyColor(item.detail_dynasty)
                                }]}>
                                    {item.detail_dynasty}
                                </Text>
                            </View>
                            <Text style={[styles.author, { color: this.getDynastyColor(item.detail_dynasty) }]}>
                                {item.detail_author && item.detail_author.length > 0 ? item.detail_author[0] : "佚名"}
                            </Text>
                        </View>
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
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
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
    metaInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    dynastyText: {
        fontSize: 12,
        fontWeight: '600',
    },
    author: {
        fontSize: 14,
        color: '#795548',
        fontStyle: 'italic',
    },
    dynastyBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        borderWidth: 1,
        marginRight: 8,
        marginBottom: 4,
    },
});

export default SearchPoetryList;