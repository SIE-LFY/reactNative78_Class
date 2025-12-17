import React, { Component } from 'react';
import {
    View,
    StyleSheet,
    FlatList,
    Text,
    Image,
    ScrollView,
    Dimensions,
    Alert
} from 'react-native';
import {
    Header,
    SearchBar,
    Card,
    ListItem,
    Button,
    Icon
} from 'react-native-elements';
import StoryBgDecoration from './StoryBgDecoration'
import { IDIOM_STORY, IDIOM_STORY_IMG } from '../../../constant/constants';

const idiomsData = IDIOM_STORY;

interface Props {
    navigation: any,
}

interface State {
    searchText: any,
    idioms: any,
}

class IdiomStoriesList extends Component<Props, State>  {
    constructor(props: Props) {
        super(props);
        this.state = {
            searchText: '',
            idioms: [],
        };
    }

    componentDidMount() {
        // 添加图片
        idiomsData.forEach((item:any, index:number)=>{
            if (IDIOM_STORY_IMG[item.idiom]) {
                item.img_url = IDIOM_STORY_IMG[item.idiom]
            } else {
                item.img_url = require('../../../assets/images/story/idiom/default.jpg')
            } 
        });
        this.setState({
            idioms: idiomsData,
        })
    }

    // 搜索功能
    handleSearch = (text:any) => {
        this.setState({ searchText: text });

        if (text.trim() === '') {
            this.setState({ idioms: idiomsData });
            return;
        }

        const filteredIdioms = idiomsData.filter((idiom:any) =>
            idiom.idiom.toLowerCase().includes(text.toLowerCase()) ||
            idiom.pinyin.toLowerCase().includes(text.toLowerCase())
        );

        this.setState({ idioms: filteredIdioms });
    };

    // 显示详情
    showIdiomDetail = (idiom:any) => {
        this.props.navigation.navigate('IdiomStoryDetail', { 
            idiomStoryInfo: idiom,
        });
    };

    // 渲染列表项
    renderIdiomItem = ({ item }:any) => {
        return (
            <Card containerStyle={styles.card}>
                <ListItem
                    onPress={() => this.showIdiomDetail(item)}
                    containerStyle={styles.listItem}
                >
                    <View style={styles.itemContainer}>
                        {/* 左侧图片 */}
                        <View style={styles.imageContainer}>
                            <Image
                                source={item.img_url} 
                                style={styles.idiomImage}
                                resizeMode="cover"
                            />
                        </View>

                        {/* 右侧内容 */}
                        <View style={styles.contentContainer}>
                            <Text style={styles.idiomTitle}>{item.idiom}</Text>
                            <Text style={styles.pinyin}>{item.pinyin}</Text>
                            <Text style={styles.meaning} numberOfLines={2}>
                                {item.meaning}
                            </Text>
                            <Text style={styles.source}>
                                出处：{item.source_dynasty}
                            </Text>
                            <Text style={styles.viewDetail}>
                                点击查看详情 →
                            </Text>
                        </View>
                    </View>
                </ListItem>
            </Card>
        );
    };

    render() {
        const { searchText, idioms } = this.state;

        return (
            <View style={styles.container}>
                <StoryBgDecoration title={'成语故事'} navigation={this.props.navigation} />
                {/* 搜索栏 */}
                <SearchBar
                    placeholder="搜索成语"
                    onChangeText={this.handleSearch}
                    value={searchText}
                    containerStyle={styles.searchContainer}
                    inputContainerStyle={styles.searchInputContainer}
                    lightTheme
                    round
                />

                {/* 成语列表 */}
                <FlatList
                    data={idioms}
                    renderItem={this.renderIdiomItem}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={styles.listContainer}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyText}>
                                没有找到相关成语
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
    idiomImage: {
        width: 110,
        height: 110,
        borderRadius: 8,
        backgroundColor: '#e1e1e1',
        overflow: 'hidden',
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
});

export default IdiomStoriesList;