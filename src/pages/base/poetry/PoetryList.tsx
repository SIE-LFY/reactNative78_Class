import React, { Component } from 'react';
import {
    View,
    StyleSheet,
    FlatList,
    Text,
    Image,
    ScrollView,
    Dimensions,
    Alert,
    TouchableOpacity,
} from 'react-native';
import {
    Header,
    SearchBar,
    Card,
    ListItem,
    Button,
    Icon,
    Divider,
} from 'react-native-elements';
import { CLASSIC_POETRY, LUN_YU, DA_XUE } from '../../../constant/constants';

interface Props {
    navigation: any,
    route: any,
}

interface State {
    searchText: any,
    poetryList: any,
    category: any,
}

class PoetryList extends Component<Props, State>  {
    constructor(props: Props) {
        super(props);
        this.state = {
            searchText: '',
            poetryList: [],
            category: this.props.route && this.props.route.params && this.props.route.params.category ? this.props.route.params.category : {},
        };
    }

    componentDidMount() {
        let poetryList:any = [];
        if (this.state.category.title=='诗经') {
            poetryList = CLASSIC_POETRY
        } else if (this.state.category.title == '论语') {
            poetryList = LUN_YU
        } else if (this.state.category.title == '大学') {
            poetryList = DA_XUE
        }
        this.setState({
            poetryList: poetryList,
        })
        console.log(poetryList)
    }

    // 搜索功能
    handleSearch = (text: any) => {
        this.setState({ searchText: text });

        // if (text.trim() === '') {
        //     this.setState({ poetryList: poetryList });
        //     return;
        // }

        // const filteredIdioms = poetryList.filter((poetry: any) =>
        //     poetry.title.toLowerCase().includes(text.toLowerCase())
        // );

        // this.setState({ poetryList: filteredIdioms });
    };

    // 显示详情
    showPoetryDetail = (poetry: any) => {
        this.props.navigation.navigate('PoetryDetail', {
            poetryInfo: poetry,
        });
    };

    // 渲染列表项
    renderPoetryItem = ({ item }: any,) => {
        return (
            <TouchableOpacity
                key={item.title}
                activeOpacity={0.7}
                onPress={() => this.showPoetryDetail(item)}
            >
                <Card containerStyle={styles.card}>
                    <View style={styles.cardHeader}>
                        <View style={styles.titleContainer}>
                            <Text style={styles.poemTitle}>{item.title}</Text>
                        </View>
                    </View>

                    <Text style={styles.chapter}>{item.chapter} · {item.section}</Text>

                    <Divider style={styles.divider} />

                    <Text style={styles.content} numberOfLines={2}>
                        {item.detail_text}
                    </Text>

                    <Text style={styles.translation} numberOfLines={2}>
                        {item.detail_background_text}
                    </Text>

                    <View style={styles.cardFooter}>
                        <View style={styles.metaInfo}>
                            <View style={styles.metaItem}>
                                <Icon name="eye" type="font-awesome" size={14} color="#7F8C8D" />
                                <Text style={styles.metaText}>{item.views}</Text>
                            </View>
                            <View style={styles.metaItem}>
                                <Icon name="star" type="font-awesome" size={14} color="#F39C12" />
                                <Text style={styles.metaText}>{item.rating}</Text>
                            </View>
                            <Text style={styles.dynasty}>{item.detail_dynasty}</Text>
                        </View>

                        <Button
                            title="阅读全文"
                            type="clear"
                            titleStyle={styles.readButtonText}
                            buttonStyle={styles.readButton}
                            onPress={() => this.showPoetryDetail(item)}
                        />
                    </View>
                </Card>
            </TouchableOpacity>
        );
    };

    render() {
        const { searchText } = this.state;

        return (
            <View style={styles.container}>
                <Header
                    placement="left" 
                    leftComponent={{
                        icon: 'arrow-back',
                        color: '#fff',
                        onPress: () => this.props.navigation?.goBack()
                    }}
                    centerComponent={{
                        text: this.state.category.title || "诗词歌赋",
                        style: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
                    }}
                    backgroundColor="#8B4513"
                />
                {/* 搜索栏 */}
                <SearchBar
                    placeholder="搜索..."
                    onChangeText={this.handleSearch}
                    value={searchText}
                    containerStyle={styles.searchContainer}
                    inputContainerStyle={styles.searchInputContainer}
                    lightTheme
                    round
                />

                {/* 诗词列表 */}
                <FlatList
                    data={this.state.poetryList}
                    renderItem={this.renderPoetryItem}
                    keyExtractor={(item, index) => item.title + index}
                    contentContainerStyle={styles.listContainer}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyText}>
                                没有找到相关内容
                            </Text>
                        </View>
                    }
                />
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFAF0', // 柔和的米白色背景
    },
    searchContainer: {
        backgroundColor: 'transparent',
        borderTopWidth: 0,
        borderBottomWidth: 0,
        paddingHorizontal: 10,
        marginTop: 5,
    },
    searchInputContainer: {
        backgroundColor: '#fff',
    },
    listContainer: {
        paddingBottom: 20,
    },
    card: {
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        marginHorizontal: 10,
        marginVertical: 5,
        padding: 0,
        overflow: 'hidden',
    },
    listItem: {
        borderRadius: 10,
        padding: 15,
        overflow: 'hidden',
    },
    itemContainer: {
        flexDirection: 'row',
        flex: 1,
    },
    imageContainer: {
        marginRight: 15,
    },
    contentContainer: {
        flex: 1,
        flexDirection: 'column',
    },
    idiomTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 3,
    },
    pinyin: {
        fontSize: 14,
        color: '#666',
        marginBottom: 5,
        fontStyle: 'italic',
    },
    meaning: {
        fontSize: 14,
        color: '#555',
        marginBottom: 6,
        lineHeight: 20,
    },
    source: {
        fontSize: 12,
        color: '#888',
        marginBottom: 8,
    },
    viewDetail: {
        fontSize: 12,
        color: '#4A90E2',
        marginTop: 5,
        fontWeight: '500',
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 40,
    },
    emptyText: {
        fontSize: 16,
        color: '#999',
        textAlign: 'center',
    },

    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    poemTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#2C3E50',
        marginRight: 10,
    },
    typeBadge: {
        height: 22,
        borderRadius: 11,
        backgroundColor: '#E8F4FC',
    },
    typeBadgeText: {
        fontSize: 11,
        color: '#3498DB',
        fontWeight: '600',
    },
    chapter: {
        fontSize: 14,
        color: '#7F8C8D',
        fontStyle: 'italic',
        marginBottom: 10,
    },
    divider: {
        backgroundColor: '#ECF0F1',
        marginVertical: 8,
    },
    content: {
        fontSize: 16,
        color: '#34495E',
        lineHeight: 22,
        marginBottom: 8,
        fontWeight: '500',
    },
    translation: {
        fontSize: 14,
        color: '#7F8C8D',
        lineHeight: 20,
        marginBottom: 12,
        fontStyle: 'italic',
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 5,
    },
    metaInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 15,
    },
    metaText: {
        fontSize: 13,
        color: '#7F8C8D',
        marginLeft: 4,
    },
    dynasty: {
        fontSize: 13,
        color: '#27AE60',
        backgroundColor: '#E8F6F3',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
        fontWeight: '500',
    },
    readButton: {
        paddingHorizontal: 0,
        paddingVertical: 0,
    },
    readButtonText: {
        fontSize: 14,
        color: '#3498DB',
        fontWeight: '500',
    },
});

export default PoetryList;