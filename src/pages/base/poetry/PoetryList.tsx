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
    Platform,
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
import {
    CLASSIC_POETRY, LUN_YU, DA_XUE, DAO_DE_JING, LI_SAO, TIAN_WEN, JIU_GE, JIU_ZHANG, ZI_XU_FU, SHANG_LIN_FU, LIANG_DU_FU,
    TANG_POETRY, SONG_POETRY, TANG_CI, SONG_CI, SAN_DU_FU, LIANG_JING_FU, SHANG_SHU, TAO_YUAN_MING, JIAN_AN, BAI_JIA_XING, SAN_ZI_JING, QIAN_ZI_WEN
} from '../../../constant/constants';

interface Props {
    navigation: any,
    route: any,
}

interface State {
    searchText: any,
    poetryList: any,
    fullPoetryList: any,
    category: any,
}

// 诗词类别映射
const CATEGORY_MAP: { [key: string]: any } = {
    '诗经': CLASSIC_POETRY,
    '论语': LUN_YU,
    '大学': DA_XUE,
    '道德经': DAO_DE_JING,
    '尚书': SHANG_SHU,
    '离骚': LI_SAO,
    '天问': TIAN_WEN,
    '九歌': JIU_GE,
    '九章': JIU_ZHANG,
    '子虚赋': ZI_XU_FU,
    '上林赋': SHANG_LIN_FU,
    '两都赋': LIANG_DU_FU,
    '两京赋': LIANG_JING_FU,
    '三都赋': SAN_DU_FU,
    '建安文学': JIAN_AN,
    '陶渊明诗文': TAO_YUAN_MING,
    '唐诗': TANG_POETRY,
    '宋诗': SONG_POETRY,
    '唐词': TANG_CI,
    '宋词': SONG_CI,
    '百家姓': BAI_JIA_XING,
    '三字经': SAN_ZI_JING,
    '千字文': QIAN_ZI_WEN,
};

class PoetryList extends Component<Props, State>  {
    constructor(props: Props) {
        super(props);
        this.state = {
            searchText: '',
            poetryList: [],
            fullPoetryList: [],
            category: this.props.route && this.props.route.params && this.props.route.params.category ? this.props.route.params.category : {},
        };
    }

    componentDidMount() {
        const { category } = this.state;
        const poetryList = CATEGORY_MAP[category.title] || [];
        this.setState({
            poetryList: poetryList,
            fullPoetryList: poetryList,
        })
    }

    // 搜索功能
    handleSearch = (text: any) => {
        this.setState({ searchText: text });
        if (text.trim() === '') {
            this.setState({ poetryList: this.state.fullPoetryList });
            return;
        }
        const filteredIdioms = this.state.fullPoetryList.filter((poetry: any) =>
            poetry.title.toLowerCase().includes(text.toLowerCase()) ||
            (poetry.detail_author && poetry.detail_author.some((author: string) =>
                author.toLowerCase().includes(text.toLowerCase())
            )) ||
            (poetry.detail_text && poetry.detail_text.includes(text.toLowerCase()))
        );
        this.setState({ poetryList: filteredIdioms });
    };

    // 获取朝代颜色
    getDynastyColor = (dynasty: string) => {
        const colorMap: { [key: string]: string } = {
            '先秦': '#8B4513',  // 古典棕色
            '秦朝': '#8B4513',  // 古典棕色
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

    // 显示详情
    showPoetryDetail = (poetry: any) => {
        this.props.navigation.navigate('PoetryDetail', {
            poetryInfo: poetry,
        });
    };

    // 渲染列表项
    renderPoetryItem = ({ item }: any,) => {
        return (
            <Card containerStyle={styles.card} key={"poetry_"+item.title}>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => this.showPoetryDetail(item)}
                >
                    {/* 诗词标题区域 */}
                    <View style={styles.cardHeader}>
                        <View style={styles.titleSection}>
                            <View>
                                <Text style={styles.poemTitle} numberOfLines={1}>
                                    {item.title}
                                </Text>
                            </View>
                            {item.chapter ? 
                                <View style={styles.metaInfo}>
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
                                :
                                null
                            }
                        </View>
                    </View>

                    {/* 章节信息 */}
                    {item.chapter ? 
                        (
                            <View style={styles.chapterSection}>
                                <Icon name="bookmark-outline" size={14} color="#8B4513" />
                                <Text style={styles.chapterText}>
                                    {item.chapter} {item.section && <Text>· {item.section}</Text>}
                                </Text>
                            </View>
                        )
                        :
                        <View style={[styles.metaInfo, {marginBottom: 10,}]}>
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
                    }

                    {/* 分隔线 */}
                    <View style={styles.divider} />

                    {/* 诗词内容 */}
                    <View style={styles.contentSection}>
                        <Text style={styles.contentText} numberOfLines={3}>
                            {item.detail_text}
                        </Text>
                    </View>

                    {/* 诗词背景/翻译 */}
                    {item.detail_background_text && (
                        <View style={styles.translationSection}>
                            <Icon name="translate" size={14} color="#708090" />
                            <Text style={styles.translationText} numberOfLines={2}>
                                {item.detail_background_text}
                            </Text>
                        </View>
                    )}
                </TouchableOpacity>
            </Card>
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
        margin: 0,
        padding: 0,
        marginHorizontal: 10,
        marginBottom: 10,
        paddingHorizontal: 15,
        paddingTop: 15,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#f1f1f1',
        elevation: 2,
        shadowColor: '#333',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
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
    // poemTitle: {
    //     fontSize: 20,
    //     fontWeight: 'bold',
    //     color: '#8B4513',
    //     marginRight: 10,
    // },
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
        height: 1,
        backgroundColor: 'rgba(139, 69, 19, 0.1)',
        marginBottom: 8,
        marginHorizontal: -4,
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
    dynasty: {
        fontSize: 13,
        color: '#27AE60',
        backgroundColor: '#E8F6F3',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
        fontWeight: '500',
    },
    titleSection: {
        flexDirection: 'row',
    },
    titleContent: {
        flex: 1,
    },
    poemTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
        letterSpacing: 0.5,
        marginRight: 10,
    },
    metaInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
    },
    dynastyBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        borderWidth: 1,
        marginRight: 8,
        marginBottom: 4,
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
    chapterSection: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        paddingHorizontal: 8,
        paddingVertical: 6,
        backgroundColor: 'rgba(139, 69, 19, 0.05)',
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    chapterText: {
        fontSize: 13,
        color: '#8B4513',
        marginLeft: 6,
        fontStyle: 'italic',
    },
    contentSection: {
        marginBottom: 16,
    },
    contentText: {
        fontSize: 16,
        color: '#4E342E',
        lineHeight: 26,
        fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
        paddingHorizontal: 16,
        textAlign: 'left',
    },
    translationSection: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        padding: 12,
        backgroundColor: 'rgba(112, 128, 144, 0.08)',
        borderRadius: 10,
        marginBottom: 16,
        borderLeftWidth: 3,
        borderLeftColor: '#708090',
    },
    translationText: {
        flex: 1,
        fontSize: 14,
        color: '#546E7A',
        lineHeight: 20,
        marginLeft: 8,
        fontStyle: 'italic',
    },
});

export default PoetryList;