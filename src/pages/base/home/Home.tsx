import React, { Component } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, RefreshControl, Dimensions } from 'react-native';
import { Avatar, Card, Divider, Icon, Badge, Button, SearchBar, Tile, PricingCard } from 'react-native-elements';
import { connect } from 'react-redux';
import Swiper from 'react-native-swiper';
import publicStyles from '../../styles/publicStyles';
import { TANG_POETRY } from '../../../constant/constants';

const { width } = Dimensions.get('window');

interface Props { 
    theme:any,
    navigation: any,
}

interface State {
    refreshing: boolean,
    search: string,
    banners: any,
    categories: any,
    featuredPoetry: any,
    recentPoetry: any,
}
class HomeScreen extends Component<Props,State> {
    constructor(props:any) {
        super(props);
        this.state = {
            refreshing: false,
            search: '',
            banners: [
                { id: 1, image: require('./../../../assets/images/banner1.png'), title: '' },
                { id: 2, image: require('./../../../assets/images/banner2.jpg'), title: '' },
                { id: 3, image: require('./../../../assets/images/banner3.jpg'), title: '' },
            ],
            categories: [
                // { id: 1, name: '论语', icon: 'laptop', color: '#ff7675' },
                // { id: 2, name: '楚辞', icon: 'tshirt', color: '#74b9ff' },
                // { id: 3, name: '四书五经', icon: 'utensils', color: '#55efc4' },
                // { id: 4, name: '诗经', icon: 'home', color: '#a29bfe' },
                // { id: 9, name: '曹操诗集', icon: 'trophy', color: '#e0620d' },
                // { id: 10, name: '纳兰性德', icon: 'tint', color: '#1296db' },
                // { id: 11, name: '幽梦影', icon: 'lightbulb', color: '#268b8b' },
                // // { id: 12, name: '御定全唐詩', icon: 'book-reader', color: '#7cba59' },
                { id: 1, name: '中国历史年表', icon: 'book-reader', color: '#7cba59', url: 'DynastyList' },
                { id: 2, name: '中国朝代歌', icon: 'laptop', color: '#ff7675', url: 'DynastySong' },
                { id: 3, name: '词牌名大全', icon: 'utensils', color: '#55efc4', url: 'LyricPoetryList' },
                { id: 4, name: '诗人大全', icon: 'home', color: '#a29bfe', url: 'PoetList' },
                { id: 5, name: '唐诗', icon: 'trophy', color: '#fd79a8', url: 'IdiomStoriesList' },
                { id: 6, name: '故事大全', icon: 'tint', color: '#fdcb6e', url:'StoryList' },
                { id: 7, name: '宋诗', icon: 'basketball-ball', color: '#00b894', url: 'FairyTaleList' },
                { id: 8, name: '宋词', icon: 'music', color: '#6c5ce7' },
            ],
            featuredPoetry: {
                title: '春晓',
                author: '孟浩然',
                dynasty: '唐',
                content: '春眠不觉晓，处处闻啼鸟。夜来风雨声，花落知多少。',
                type: '五言绝句',
                backgroundImage: 'https://example.com/image2.jpg'
            },
            recentPoetry: []
        };
    }

    componentDidMount() {
        // 获取前5条数据
        const firstFivePoetryItems = TANG_POETRY.slice(0, 5);
        this.setState({
            recentPoetry: firstFivePoetryItems,
        })
    }


    onRefresh = () => {
        this.setState({ refreshing: true });
        // 模拟刷新数据
        setTimeout(() => {
            this.setState({ refreshing: false });
        }, 2000);
    }

    updateSearch = (search:string) => {
        this.setState({ search });
    }

    handleCategoryPress = (category:any) => {
        console.log('Category pressed:', category.name);
        // 实际项目中这里可以导航到分类页面
        if (category.url) {
            this.props.navigation.navigate(category.url)
        }
    }

    renderBannerItem = (banner:any) => {
        return (
            <View key={banner.id} style={styles.bannerContainer}>
                <Tile
                    imageSrc={banner.image}
                    title={banner.title}
                    titleStyle={styles.bannerTitle}
                    containerStyle={styles.banner}
                    featured
                    caption=""
                    captionStyle={styles.bannerCaption}
                    imageProps={{
                        resizeMode: 'cover'
                    }}
                />
            </View>
        );
    }

    renderCategoryItem = (category:any) => {
        return (
            <TouchableOpacity
                key={category.id}
                style={styles.categoryItem}
                onPress={() => this.handleCategoryPress(category)}
            >
                <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
                    <Icon
                        name={category.icon}
                        type="font-awesome-5"
                        size={24}
                        color="white"
                    />
                </View>
                <Text style={styles.categoryName}>{category.name}</Text>
            </TouchableOpacity>
        );
    }

    // 渲染诗词卡片
    renderPoetryCard = (poetry:any, index:any) => {
        return (
            <Card key={poetry.id} containerStyle={styles.poetryCard}>
                <View style={styles.poetryHeader}>
                    <Avatar
                        title={poetry.detail_author && poetry.detail_author.length > 0 ? poetry.detail_author[0].charAt(0) : "佚"}
                        size="small"
                        rounded
                        containerStyle={styles.avatar}
                    />
                    <View>
                        <Text style={styles.poetryTitle}>{poetry.title}</Text>
                        <Text style={styles.poetryAuthor}>
                            {poetry.detail_author && poetry.detail_author.length > 0 ? poetry.detail_author[0] : "佚名"} · {poetry.detail_dynasty}
                        </Text>
                    </View>
                </View>
                <Text style={styles.poetryContent} numberOfLines={3}>
                    {poetry.detail_text}
                </Text>
                <View style={styles.poetryFooter}>
                    <Text style={styles.poetryType}>{poetry.detail_translate_note_text_title}</Text>
                    <Button
                        title="赏析"
                        type="clear"
                        titleStyle={styles.appreciateButton}
                        icon={
                            <Icon
                                name="arrow-forward"
                                size={16}
                                color="#8B4513"
                                style={{ marginLeft: 5 }}
                            />
                        }
                        onPress={()=>{
                            this.props.navigation.navigate('PoetryDetail', {
                                poetryInfo: poetry,
                            })
                        }}
                        iconRight
                    />
                </View>
            </Card>
        );
    };

    render() {
        const currentTheme = this.props.theme || {
            colors: {
                primary: '#397afc',
                background: '#F5F6F8',
                text: '#6E5129',
                cardBackground: '#FFFFFF',
                border: '#e0e0e0'
            }
        };

        return (
            <View style={[styles.container, { backgroundColor: currentTheme.colors.background }]}>
                <ScrollView
                    refreshControl={
                        <RefreshControl
                            refreshing={this.state.refreshing}
                            onRefresh={this.onRefresh}
                        />
                    }
                >
                    {/* 搜索栏 */}
                    <View style={styles.searchContainer}>
                        <SearchBar
                            placeholder="搜索诗词、作者..."
                            onChangeText={(text:string) => {
                                console.log(text)
                            }}
                            value={this.state.search}
                            containerStyle={[styles.searchBar, { backgroundColor: currentTheme.colors.cardBackground }]}
                            inputContainerStyle={styles.searchInput}
                            lightTheme
                            round
                        />
                    </View>

                    {/* 轮播广告 */}
                    <View style={styles.bannerWrapper}>
                        <Swiper
                            autoplay
                            autoplayTimeout={4}
                            height={200}
                            showsPagination
                            dotColor="#ccc"
                            activeDotColor={currentTheme.colors.primary}
                        >
                            {this.state.banners.map(this.renderBannerItem)}
                        </Swiper>
                    </View>

                    {/* 分类导航 */}
                    <Card containerStyle={[styles.card, { backgroundColor: currentTheme.colors.cardBackground }]}>
                        <Text style={[styles.sectionTitle, { color: currentTheme.colors.text }]}>书籍</Text>
                        <View style={[styles.categoriesContainer, styles.mt10]}>
                            {this.state.categories.map(this.renderCategoryItem)}
                        </View>
                    </Card>

                    {/* 最近更新 */}
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>最近更新</Text>
                            <Button
                                title="查看全部"
                                type="clear"
                                titleStyle={styles.moreButton}
                            />
                        </View>
                        {this.state.recentPoetry.map(this.renderPoetryCard)}
                    </View>
                </ScrollView>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    ...publicStyles,
    container: {
        flex: 1,
    },
    searchContainer: {
        padding: 10,
    },
    searchBar: {
        borderTopWidth: 0,
        borderBottomWidth: 0,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    searchInput: {
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
        height: 36,
    },
    bannerWrapper: {
        height: 200,
    },
    bannerContainer: {
        flex: 1,
    },
    banner: {
        width: width - 20,
        height: 180,
        marginHorizontal: 10,
    },
    bannerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    bannerCaption: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    card: {
        borderRadius: 10,
        margin: 10,
        padding: 15,
        marginBottom: 10,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    categoriesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    categoryItem: {
        width: '23%',
        alignItems: 'center',
        marginBottom: 15,
    },
    categoryIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 5,
    },
    categoryName: {
        fontSize: 12,
        textAlign: 'center',
    },
    promotionsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    promotionItem: {
        width: '48%',
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f9f9f9',
        padding: 10,
        borderRadius: 8,
        marginBottom: 10,
    },
    promotionIcon: {
        marginRight: 10,
    },
    promotionInfo: {
        flex: 1,
    },
    promotionTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 2,
    },
    promotionSubtitle: {
        fontSize: 12,
        color: '#666',
    },
    productsContainer: {
        flexDirection: 'row',
    },
    productItem: {
        width: 150,
        marginRight: 10,
    },
    productCard: {
        padding: 0,
        borderRadius: 8,
        margin: 0,
        width: 150,
    },
    productImage: {
        width: '100%',
        height: 120,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
    },
    productInfo: {
        padding: 10,
    },
    productName: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    productRating: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
    },
    ratingText: {
        fontSize: 12,
        marginLeft: 3,
        color: '#666',
    },
    productPrice: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#e17055',
    },
    countdown: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    countdownText: {
        fontSize: 12,
        marginRight: 5,
        color: '#666',
    },
    timeBox: {
        backgroundColor: '#333',
        paddingHorizontal: 4,
        paddingVertical: 2,
        borderRadius: 4,
        marginHorizontal: 2,
    },
    timeText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
    },
    colon: {
        marginHorizontal: 2,
        fontWeight: 'bold',
    },
    flashSaleCard: {
        margin: 0,
        padding: 0,
    },
    featuredTile: {
        margin: 10,
        borderRadius: 12,
        overflow: 'hidden'
    },
    featuredTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFF',
        textShadowRadius: 10
    },
    featuredCaption: {
        fontSize: 16,
        color: '#FFF',
        textShadowColor: 'rgba(0, 0, 0, 0.75)',
        textShadowOffset: { width: -1, height: 1 },
        textShadowRadius: 10
    },
    featuredContent: {
        padding: 10,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        borderRadius: 8,
        marginTop: 10
    },
    featuredText: {
        color: '#FFF',
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 10
    },
    readButton: {
        backgroundColor: '#8B4513',
        borderRadius: 20,
        paddingHorizontal: 20
    },
    readButtonText: {
        fontSize: 14,
        fontWeight: 'bold'
    },
    poetryCard: {
        borderRadius: 12,
        marginBottom: 10,
        padding: 15
    },
    poetryHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10
    },
    avatar: {
        marginRight: 10,
        backgroundColor: '#8B4513'
    },
    poetryTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333'
    },
    poetryAuthor: {
        fontSize: 14,
        color: '#666',
        marginTop: 2
    },
    poetryContent: {
        fontSize: 16,
        lineHeight: 24,
        color: '#444',
        fontStyle: 'italic',
        marginBottom: 10
    },
    poetryFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    poetryType: {
        fontSize: 12,
        color: '#8B4513',
        backgroundColor: '#F0E6D2',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12
    },
    appreciateButton: {
        color: '#8B4513',
        fontSize: 14
    }
});

const mapStateToProps = (state) => ({
    theme: state.theme?.theme,
});

export default connect(mapStateToProps)(HomeScreen);


// import React, { Component } from 'react';
// import {
//     View,
//     Text,
//     ScrollView,
//     StyleSheet,
//     SafeAreaView,
//     StatusBar,
//     Animated,
//     Dimensions,
//     TextInput,
//     Alert,
//     RefreshControl,
// } from 'react-native';
// import {
//     Button,
//     Icon,
//     Card,
//     Badge,
//     SearchBar,
//     Header,
//     ListItem,
//     Skeleton,
//     Tab,
//     TabView,
//     Avatar,
//     Divider,
// } from 'react-native-elements';

// const { width, height } = Dimensions.get('window');

// // 题库数据
// const questionBank = {
//     categories: [
//         { id: 'all', name: '全部', count: 45, icon: 'apps' },
//         { id: 'tang', name: '唐诗', count: 25, icon: 'history-edu' },
//         { id: 'song', name: '宋词', count: 15, icon: 'menu-book' },
//         { id: 'classical', name: '古诗', count: 5, icon: 'auto-awesome' },
//         { id: 'favorite', name: '收藏', count: 8, icon: 'favorite' },
//         { id: 'difficult', name: '难题', count: 12, icon: 'star' },
//     ],
//     questions: [
//         {
//             id: 1,
//             category: 'tang',
//             type: 'single', // 单选题
//             difficulty: 1, // 1-简单, 2-中等, 3-困难
//             question: '《静夜思》的作者是谁？',
//             options: ['杜甫', '李白', '王维', '白居易'],
//             answer: 1,
//             explanation: '《静夜思》是唐代诗人李白的作品，表达了对故乡的思念之情。',
//             poetry: {
//                 title: '静夜思',
//                 author: '李白',
//                 content: '床前明月光，疑是地上霜。\n举头望明月，低头思故乡。'
//             },
//             isFavorite: true,
//             answered: true,
//             correct: true,
//         },
//         {
//             id: 2,
//             category: 'tang',
//             type: 'single',
//             difficulty: 2,
//             question: '《春晓》中"春眠不觉晓"的下一句是什么？',
//             options: ['夜来风雨声', '处处闻啼鸟', '花落知多少', '床前明月光'],
//             answer: 1,
//             explanation: '《春晓》全诗：春眠不觉晓，处处闻啼鸟。夜来风雨声，花落知多少。',
//             poetry: {
//                 title: '春晓',
//                 author: '孟浩然',
//                 content: '春眠不觉晓，处处闻啼鸟。\n夜来风雨声，花落知多少。'
//             },
//             isFavorite: false,
//             answered: true,
//             correct: false,
//         },
//         {
//             id: 3,
//             category: 'song',
//             type: 'completion', // 填空题
//             difficulty: 2,
//             question: '苏轼《水调歌头》中"明月几时有，____________"。',
//             answer: '把酒问青天',
//             explanation: '全句为：明月几时有，把酒问青天。',
//             poetry: {
//                 title: '水调歌头',
//                 author: '苏轼',
//                 content: '明月几时有？把酒问青天。不知天上宫阙，今夕是何年。'
//             },
//             isFavorite: true,
//             answered: false,
//             correct: null,
//         },
//         {
//             id: 4,
//             category: 'song',
//             type: 'single',
//             difficulty: 3,
//             question: '李清照《声声慢》开篇使用了多少个叠字？',
//             options: ['7个', '10个', '14个', '16个'],
//             answer: 2,
//             explanation: '开篇"寻寻觅觅，冷冷清清，凄凄惨惨戚戚"共7组14个叠字。',
//             poetry: {
//                 title: '声声慢',
//                 author: '李清照',
//                 content: '寻寻觅觅，冷冷清清，凄凄惨惨戚戚。乍暖还寒时候，最难将息。'
//             },
//             isFavorite: false,
//             answered: false,
//             correct: null,
//         },
//         {
//             id: 5,
//             category: 'classical',
//             type: 'judgment', // 判断题
//             difficulty: 1,
//             question: '《诗经》是中国第一部诗歌总集。',
//             answer: true,
//             explanation: '《诗经》是中国古代诗歌的开端，是最早的一部诗歌总集。',
//             poetry: {
//                 title: '诗经',
//                 author: '佚名',
//                 content: '关关雎鸠，在河之洲。窈窕淑女，君子好逑。'
//             },
//             isFavorite: false,
//             answered: false,
//             correct: null,
//         },
//         {
//             id: 6,
//             category: 'tang',
//             type: 'single',
//             difficulty: 2,
//             question: '"白日依山尽，黄河入海流"出自哪首诗？',
//             options: ['《登鹳雀楼》', '《望庐山瀑布》', '《春望》', '《黄鹤楼》'],
//             answer: 0,
//             explanation: '这两句诗出自王之涣的《登鹳雀楼》。',
//             poetry: {
//                 title: '登鹳雀楼',
//                 author: '王之涣',
//                 content: '白日依山尽，黄河入海流。\n欲穷千里目，更上一层楼。'
//             },
//             isFavorite: true,
//             answered: false,
//             correct: null,
//         },
//     ],
//     statistics: {
//         total: 45,
//         answered: 15,
//         correct: 12,
//         accuracy: 80,
//         favorites: 8,
//     }
// };

// class QuestionBankScreen extends Component {
//     constructor(props) {
//         super(props);

//         this.state = {
//             activeCategory: 'all',
//             searchText: '',
//             questions: questionBank.questions,
//             filteredQuestions: questionBank.questions,
//             categories: questionBank.categories,
//             statistics: questionBank.statistics,
//             isLoading: false,
//             refreshing: false,
//             activeTab: 0,
//         };

//         this.searchInput = React.createRef();
//     }

//     componentDidMount() {
//         this.filterQuestions();
//     }

//     // 筛选题目
//     filterQuestions = () => {
//         const { activeCategory, searchText, questions } = this.state;

//         let filtered = questions;

//         // 按分类筛选
//         if (activeCategory !== 'all') {
//             filtered = filtered.filter(q => q.category === activeCategory);
//         }

//         // 按搜索文本筛选
//         if (searchText) {
//             const searchLower = searchText.toLowerCase();
//             filtered = filtered.filter(q =>
//                 q.question.toLowerCase().includes(searchLower) ||
//                 q.poetry.title.toLowerCase().includes(searchLower) ||
//                 q.poetry.author.toLowerCase().includes(searchLower)
//             );
//         }

//         this.setState({ filteredQuestions: filtered });
//     };

//     // 处理分类切换
//     handleCategoryChange = (categoryId) => {
//         this.setState({ activeCategory: categoryId }, this.filterQuestions);
//     };

//     // 处理搜索
//     handleSearch = (text) => {
//         this.setState({ searchText: text }, this.filterQuestions);
//     };

//     // 处理收藏
//     handleFavorite = (questionId) => {
//         this.setState(prevState => ({
//             questions: prevState.questions.map(q =>
//                 q.id === questionId ? { ...q, isFavorite: !q.isFavorite } : q
//             )
//         }), this.filterQuestions);
//     };

//     // 下拉刷新
//     handleRefresh = () => {
//         this.setState({ refreshing: true });
//         // 模拟数据刷新
//         setTimeout(() => {
//             this.setState({ refreshing: false });
//         }, 1000);
//     };

//     // 开始答题
//     startQuiz = (question) => {
//         Alert.alert(
//             '开始答题',
//             `准备回答关于《${question.poetry.title}》的问题`,
//             [
//                 { text: '取消', style: 'cancel' },
//                 { text: '开始', onPress: () => this.props.navigation.navigate('Quiz', { question }) }
//             ]
//         );
//     };

//     // 渲染分类标签
//     renderCategoryTabs() {
//         const { categories, activeCategory } = this.state;

//         return (
//             <ScrollView
//                 horizontal
//                 showsHorizontalScrollIndicator={false}
//                 style={styles.categoriesContainer}
//                 contentContainerStyle={styles.categoriesContent}
//             >
//                 {categories.map(category => (
//                     <Button
//                         key={category.id}
//                         title={`${category.name} (${category.count})`}
//                         type={activeCategory === category.id ? "solid" : "outline"}
//                         buttonStyle={[
//                             styles.categoryButton,
//                             activeCategory === category.id && styles.activeCategoryButton
//                         ]}
//                         titleStyle={[
//                             styles.categoryButtonText,
//                             activeCategory === category.id && styles.activeCategoryButtonText
//                         ]}
//                         icon={
//                             <Icon
//                                 name={category.icon}
//                                 size={16}
//                                 color={activeCategory === category.id ? '#FFF' : '#8B4513'}
//                                 style={styles.categoryIcon}
//                             />
//                         }
//                         onPress={() => this.handleCategoryChange(category.id)}
//                     />
//                 ))}
//             </ScrollView>
//         );
//     }

//     // 渲染统计信息
//     renderStatistics() {
//         const { statistics } = this.state;

//         return (
//             <Card containerStyle={styles.statsCard}>
//                 <View style={styles.statsRow}>
//                     <View style={styles.statItem}>
//                         <Text style={styles.statNumber}>{statistics.total}</Text>
//                         <Text style={styles.statLabel}>总题数</Text>
//                     </View>
//                     <View style={styles.statItem}>
//                         <Text style={styles.statNumber}>{statistics.answered}</Text>
//                         <Text style={styles.statLabel}>已答</Text>
//                     </View>
//                     <View style={styles.statItem}>
//                         <Text style={[styles.statNumber, styles.correctNumber]}>
//                             {statistics.correct}
//                         </Text>
//                         <Text style={styles.statLabel}>正确</Text>
//                     </View>
//                     <View style={styles.statItem}>
//                         <Text style={[styles.statNumber, styles.accuracyNumber]}>
//                             {statistics.accuracy}%
//                         </Text>
//                         <Text style={styles.statLabel}>正确率</Text>
//                     </View>
//                 </View>
//                 <Divider style={styles.statsDivider} />
//                 <View style={styles.progressContainer}>
//                     <View style={styles.progressBackground}>
//                         <View
//                             style={[
//                                 styles.progressFill,
//                                 { width: `${statistics.accuracy}%` }
//                             ]}
//                         />
//                     </View>
//                     <Text style={styles.progressText}>学习进度</Text>
//                 </View>
//             </Card>
//         );
//     }

//     // 渲染题目难度标识
//     renderDifficulty(difficulty) {
//         const difficulties = [
//             { level: '简单', color: '#4CAF50', icon: 'sentiment-satisfied' },
//             { level: '中等', color: '#FF9800', icon: 'sentiment-neutral' },
//             { level: '困难', color: '#F44336', icon: 'sentiment-dissatisfied' }
//         ];

//         const diff = difficulties[difficulty - 1];

//         return (
//             <View style={styles.difficultyBadge}>
//                 <Icon name={diff.icon} size={12} color={diff.color} />
//                 <Text style={[styles.difficultyText, { color: diff.color }]}>
//                     {diff.level}
//                 </Text>
//             </View>
//         );
//     }

//     // 渲染题目类型标识
//     renderQuestionType(type) {
//         const types = {
//             single: { name: '单选', color: '#2196F3', icon: 'radio-button-checked' },
//             completion: { name: '填空', color: '#9C27B0', icon: 'create' },
//             judgment: { name: '判断', color: '#FF5722', icon: 'check-circle' }
//         };

//         const typeInfo = types[type];

//         return (
//             <View style={styles.typeBadge}>
//                 <Icon name={typeInfo.icon} size={12} color={typeInfo.color} />
//                 <Text style={[styles.typeText, { color: typeInfo.color }]}>
//                     {typeInfo.name}
//                 </Text>
//             </View>
//         );
//     }

//     // 渲染答题状态
//     renderAnswerStatus(question) {
//         if (!question.answered) {
//             return (
//                 <Badge value="未答" status="warning" badgeStyle={styles.statusBadge} />
//             );
//         }

//         return question.correct ? (
//             <Badge value="正确" status="success" badgeStyle={styles.statusBadge} />
//         ) : (
//             <Badge value="错误" status="error" badgeStyle={styles.statusBadge} />
//         );
//     }

//     // 渲染题目列表
//     renderQuestionList() {
//         const { filteredQuestions, isLoading } = this.state;

//         if (isLoading) {
//             return this.renderSkeleton();
//         }

//         if (filteredQuestions.length === 0) {
//             return (
//                 <Card containerStyle={styles.emptyCard}>
//                     <Icon name="search-off" size={48} color="#CCC" />
//                     <Text style={styles.emptyText}>没有找到相关题目</Text>
//                     <Text style={styles.emptySubtext}>尝试调整搜索条件或分类</Text>
//                 </Card>
//             );
//         }

//         return (
//             <View style={styles.questionsList}>
//                 {filteredQuestions.map((question, index) => (
//                     <Card key={question.id} containerStyle={styles.questionCard}>
//                         <View style={styles.questionHeader}>
//                             <View style={styles.questionMeta}>
//                                 {this.renderQuestionType(question.type)}
//                                 {this.renderDifficulty(question.difficulty)}
//                                 {this.renderAnswerStatus(question)}
//                             </View>
//                             <Button
//                                 icon={
//                                     <Icon
//                                         name={question.isFavorite ? "favorite" : "favorite-border"}
//                                         size={20}
//                                         color={question.isFavorite ? "#FF6B6B" : "#CCC"}
//                                     />
//                                 }
//                                 type="clear"
//                                 onPress={() => this.handleFavorite(question.id)}
//                             />
//                         </View>

//                         <Text style={styles.poetryTitle}>
//                             《{question.poetry.title}》 - {question.poetry.author}
//                         </Text>

//                         <Text style={styles.questionText}>{question.question}</Text>

//                         {question.type === 'single' && (
//                             <View style={styles.optionsContainer}>
//                                 {question.options.map((option, optIndex) => (
//                                     <View key={optIndex} style={styles.optionItem}>
//                                         <Text style={styles.optionLabel}>
//                                             {String.fromCharCode(65 + optIndex)}.
//                                         </Text>
//                                         <Text style={styles.optionText}>{option}</Text>
//                                     </View>
//                                 ))}
//                             </View>
//                         )}

//                         <View style={styles.questionFooter}>
//                             <Text style={styles.answerText}>
//                                 {question.answered ?
//                                     `答案: ${question.type === 'single' ?
//                                         String.fromCharCode(65 + question.answer) :
//                                         question.answer}` :
//                                     '暂未回答'}
//                             </Text>
//                             <Button
//                                 title={question.answered ? "查看解析" : "开始答题"}
//                                 type="solid"
//                                 buttonStyle={styles.answerButton}
//                                 titleStyle={styles.answerButtonText}
//                                 onPress={() => this.startQuiz(question)}
//                             />
//                         </View>
//                     </Card>
//                 ))}
//             </View>
//         );
//     }

//     // 渲染骨架屏
//     renderSkeleton() {
//         return (
//             <View style={styles.questionsList}>
//                 {[1, 2, 3].map(item => (
//                     <Card key={item} containerStyle={styles.questionCard}>
//                         <Skeleton style={styles.skeletonTitle} height={20} />
//                         <Skeleton style={styles.skeletonText} height={16} />
//                         <Skeleton style={styles.skeletonText} height={16} width="80%" />
//                         <View style={styles.skeletonFooter}>
//                             <Skeleton style={styles.skeletonButton} height={30} width={80} />
//                             <Skeleton style={styles.skeletonButton} height={30} width={80} />
//                         </View>
//                     </Card>
//                 ))}
//             </View>
//         );
//     }

//     render() {
//         const { searchText, activeTab, refreshing } = this.state;

//         return (
//             <SafeAreaView style={styles.container}>
//                 <StatusBar backgroundColor="#8B4513" barStyle="light-content" />

//                 <Header
//                     placement="center"
//                     backgroundColor="#8B4513"
//                     backgroundImageStyle={styles.headerBackground}
//                     containerStyle={styles.headerContainer}
//                     centerComponent={{
//                         text: '诗词题库',
//                         style: styles.headerTitle
//                     }}
//                     rightComponent={
//                         <Button
//                             icon={<Icon name="filter-list" size={24} color="#FFF" />}
//                             type="clear"
//                             onPress={() => Alert.alert('筛选', '高级筛选功能')}
//                         />
//                     }
//                 />

//                 <ScrollView
//                     style={styles.scrollView}
//                     refreshControl={
//                         <RefreshControl
//                             refreshing={refreshing}
//                             onRefresh={this.handleRefresh}
//                             colors={['#8B4513']}
//                             tintColor="#8B4513"
//                         />
//                     }
//                 >
//                     {/* 搜索栏 */}
//                     <Card containerStyle={styles.searchCard}>
//                         <SearchBar
//                             placeholder="搜索题目、诗词或作者..."
//                             value={searchText}
//                             onChangeText={this.handleSearch}
//                             platform="default"
//                             containerStyle={styles.searchContainer}
//                             inputContainerStyle={styles.searchInputContainer}
//                             inputStyle={styles.searchInput}
//                             searchIcon={<Icon name="search" size={20} color="#8B4513" />}
//                             clearIcon={<Icon name="clear" size={20} color="#8B4513" />}
//                         />
//                     </Card>

//                     {/* 统计信息 */}
//                     {this.renderStatistics()}

//                     {/* 分类标签 */}
//                     {this.renderCategoryTabs()}

//                     {/* 题目列表 */}
//                     {this.renderQuestionList()}

//                     <View style={styles.footer}>
//                         <Text style={styles.footerText}>
//                             共 {this.state.filteredQuestions.length} 道题目
//                         </Text>
//                     </View>
//                 </ScrollView>

//                 {/* 底部操作栏 */}
//                 <View style={styles.bottomBar}>
//                     <Button
//                         title="随机练习"
//                         icon={<Icon name="shuffle" size={16} color="#FFF" />}
//                         buttonStyle={styles.randomButton}
//                         titleStyle={styles.randomButtonText}
//                         onPress={() => Alert.alert('随机练习', '开始随机练习')}
//                     />
//                     <Button
//                         title="错题重做"
//                         icon={<Icon name="replay" size={16} color="#8B4513" />}
//                         type="outline"
//                         buttonStyle={styles.wrongButton}
//                         titleStyle={styles.wrongButtonText}
//                         onPress={() => Alert.alert('错题重做', '重新练习错题')}
//                     />
//                 </View>
//             </SafeAreaView>
//         );
//     }
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: '#FEF9E7',
//     },
//     headerContainer: {
//         borderBottomWidth: 0,
//     },
//     headerTitle: {
//         color: '#FFF',
//         fontSize: 18,
//         fontWeight: 'bold',
//     },
//     scrollView: {
//         flex: 1,
//     },
//     // 搜索样式
//     searchCard: {
//         borderRadius: 12,
//         margin: 10,
//         padding: 0,
//     },
//     searchContainer: {
//         backgroundColor: 'transparent',
//         borderTopWidth: 0,
//         borderBottomWidth: 0,
//         padding: 0,
//     },
//     searchInputContainer: {
//         backgroundColor: '#FFF',
//         borderRadius: 8,
//         borderWidth: 1,
//         borderColor: '#E0E0E0',
//     },
//     searchInput: {
//         fontSize: 14,
//     },
//     // 统计信息样式
//     statsCard: {
//         borderRadius: 12,
//         margin: 10,
//     },
//     statsRow: {
//         flexDirection: 'row',
//         justifyContent: 'space-around',
//         alignItems: 'center',
//     },
//     statItem: {
//         alignItems: 'center',
//     },
//     statNumber: {
//         fontSize: 20,
//         fontWeight: 'bold',
//         color: '#8B4513',
//     },
//     correctNumber: {
//         color: '#4CAF50',
//     },
//     accuracyNumber: {
//         color: '#2196F3',
//     },
//     statLabel: {
//         fontSize: 12,
//         color: '#666',
//         marginTop: 4,
//     },
//     statsDivider: {
//         marginVertical: 15,
//     },
//     progressContainer: {
//         alignItems: 'center',
//     },
//     progressBackground: {
//         width: '100%',
//         height: 8,
//         backgroundColor: '#F0F0F0',
//         borderRadius: 4,
//         overflow: 'hidden',
//     },
//     progressFill: {
//         height: '100%',
//         backgroundColor: '#8B4513',
//         borderRadius: 4,
//     },
//     progressText: {
//         fontSize: 12,
//         color: '#666',
//         marginTop: 8,
//     },
//     // 分类样式
//     categoriesContainer: {
//         marginHorizontal: 10,
//     },
//     categoriesContent: {
//         paddingHorizontal: 5,
//     },
//     categoryButton: {
//         borderRadius: 20,
//         paddingHorizontal: 16,
//         paddingVertical: 8,
//         marginHorizontal: 5,
//         borderColor: '#8B4513',
//         backgroundColor: 'transparent',
//     },
//     activeCategoryButton: {
//         backgroundColor: '#8B4513',
//     },
//     categoryButtonText: {
//         fontSize: 12,
//         color: '#8B4513',
//         fontWeight: '500',
//     },
//     activeCategoryButtonText: {
//         color: '#FFF',
//     },
//     categoryIcon: {
//         marginRight: 4,
//     },
//     // 题目列表样式
//     questionsList: {
//         padding: 10,
//     },
//     questionCard: {
//         borderRadius: 12,
//         marginBottom: 10,
//         borderWidth: 1,
//         borderColor: '#F5DEB3',
//         shadowColor: '#000',
//         shadowOffset: { width: 0, height: 2 },
//         shadowOpacity: 0.1,
//         shadowRadius: 4,
//         elevation: 3,
//     },
//     questionHeader: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'flex-start',
//         marginBottom: 10,
//     },
//     questionMeta: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         flexWrap: 'wrap',
//         flex: 1,
//     },
//     difficultyBadge: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         backgroundColor: '#F5F5F5',
//         paddingHorizontal: 8,
//         paddingVertical: 4,
//         borderRadius: 12,
//         marginRight: 8,
//         marginBottom: 4,
//     },
//     difficultyText: {
//         fontSize: 10,
//         fontWeight: '500',
//         marginLeft: 4,
//     },
//     typeBadge: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         backgroundColor: '#F5F5F5',
//         paddingHorizontal: 8,
//         paddingVertical: 4,
//         borderRadius: 12,
//         marginRight: 8,
//         marginBottom: 4,
//     },
//     typeText: {
//         fontSize: 10,
//         fontWeight: '500',
//         marginLeft: 4,
//     },
//     statusBadge: {
//         paddingHorizontal: 8,
//         paddingVertical: 2,
//         borderRadius: 10,
//     },
//     poetryTitle: {
//         fontSize: 14,
//         fontWeight: 'bold',
//         color: '#8B4513',
//         marginBottom: 8,
//     },
//     questionText: {
//         fontSize: 16,
//         color: '#333',
//         lineHeight: 22,
//         marginBottom: 12,
//     },
//     optionsContainer: {
//         backgroundColor: '#F9F9F9',
//         borderRadius: 8,
//         padding: 12,
//         marginBottom: 12,
//     },
//     optionItem: {
//         flexDirection: 'row',
//         alignItems: 'flex-start',
//         marginBottom: 6,
//     },
//     optionLabel: {
//         fontSize: 14,
//         fontWeight: 'bold',
//         color: '#8B4513',
//         marginRight: 8,
//         minWidth: 20,
//     },
//     optionText: {
//         fontSize: 14,
//         color: '#333',
//         flex: 1,
//         lineHeight: 20,
//     },
//     questionFooter: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         borderTopWidth: 1,
//         borderTopColor: '#F0F0F0',
//         paddingTop: 12,
//     },
//     answerText: {
//         fontSize: 14,
//         color: '#666',
//         fontWeight: '500',
//     },
//     answerButton: {
//         backgroundColor: '#8B4513',
//         borderRadius: 16,
//         paddingHorizontal: 16,
//         paddingVertical: 6,
//     },
//     answerButtonText: {
//         fontSize: 12,
//         fontWeight: 'bold',
//     },
//     // 空状态样式
//     emptyCard: {
//         borderRadius: 12,
//         margin: 20,
//         alignItems: 'center',
//         padding: 40,
//     },
//     emptyText: {
//         fontSize: 16,
//         color: '#666',
//         marginTop: 16,
//         marginBottom: 8,
//     },
//     emptySubtext: {
//         fontSize: 14,
//         color: '#999',
//         textAlign: 'center',
//     },
//     // 骨架屏样式
//     skeletonTitle: {
//         borderRadius: 4,
//         marginBottom: 10,
//     },
//     skeletonText: {
//         borderRadius: 4,
//         marginBottom: 8,
//     },
//     skeletonFooter: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         marginTop: 10,
//     },
//     skeletonButton: {
//         borderRadius: 16,
//     },
//     // 底部样式
//     footer: {
//         alignItems: 'center',
//         padding: 20,
//     },
//     footerText: {
//         fontSize: 12,
//         color: '#999',
//     },
//     bottomBar: {
//         flexDirection: 'row',
//         backgroundColor: '#FFF',
//         paddingHorizontal: 20,
//         paddingVertical: 12,
//         borderTopWidth: 1,
//         borderTopColor: '#F0F0F0',
//         shadowColor: '#000',
//         shadowOffset: { width: 0, height: -2 },
//         shadowOpacity: 0.1,
//         shadowRadius: 4,
//         elevation: 5,
//     },
//     randomButton: {
//         flex: 1,
//         backgroundColor: '#8B4513',
//         borderRadius: 25,
//         marginRight: 10,
//     },
//     randomButtonText: {
//         fontSize: 14,
//         fontWeight: 'bold',
//     },
//     wrongButton: {
//         flex: 1,
//         borderColor: '#8B4513',
//         borderWidth: 1,
//         borderRadius: 25,
//     },
//     wrongButtonText: {
//         fontSize: 14,
//         color: '#8B4513',
//         fontWeight: 'bold',
//     },
// });

// export default QuestionBankScreen;



// import React, { Component } from 'react';
// import {
//     View,
//     Text,
//     ScrollView,
//     StyleSheet,
//     Dimensions,
//     ImageBackground
// } from 'react-native';
// import {
//     Header,
//     Card,
//     Button,
//     Icon,
//     SearchBar,
//     Tile,
//     Avatar
// } from 'react-native-elements';

// // 诗词数据
// const poetryData = [
//     {
//         id: 1,
//         title: '静夜思',
//         author: '李白',
//         dynasty: '唐',
//         content: '床前明月光，疑是地上霜。举头望明月，低头思故乡。',
//         type: '五言绝句',
//         backgroundImage: 'https://example.com/image1.jpg'
//     },
//     {
//         id: 2,
//         title: '春晓',
//         author: '孟浩然',
//         dynasty: '唐',
//         content: '春眠不觉晓，处处闻啼鸟。夜来风雨声，花落知多少。',
//         type: '五言绝句',
//         backgroundImage: 'https://example.com/image2.jpg'
//     },
//     {
//         id: 3,
//         title: '水调歌头',
//         author: '苏轼',
//         dynasty: '宋',
//         content: '明月几时有？把酒问青天。不知天上宫阙，今夕是何年。',
//         type: '词',
//         backgroundImage: 'https://example.com/image3.jpg'
//     }
// ];

// // 分类数据
// const categories = [
//     { name: '唐诗', icon: 'book', count: 356 },
//     { name: '宋词', icon: 'format-quote', count: 289 },
//     { name: '元曲', icon: 'music-note', count: 156 },
//     { name: '古诗', icon: 'school', count: 432 }
// ];

// class PoetryApp extends Component {
//     constructor(props) {
//         super(props);
//         this.state = {
//             search: '',
//             featuredPoetry: poetryData[0],
//             recentPoetry: poetryData,
//             categories: categories
//         };
//     }

//     // 搜索处理
//     updateSearch = (search) => {
//         this.setState({ search });
//         // 这里可以添加搜索逻辑
//     };

//     // 渲染分类卡片
//     renderCategoryCard = (category, index) => {
//         return (
//             <Card
//                 key={index}
//                 containerStyle={styles.categoryCard}
//             >
//                 <View style={styles.categoryContent}>
//                     <Icon
//                         name={category.icon}
//                         type="material"
//                         size={30}
//                         color="#8B4513"
//                     />
//                     <Text style={styles.categoryName}>{category.name}</Text>
//                     <Text style={styles.categoryCount}>{category.count}首</Text>
//                 </View>
//             </Card>
//         );
//     };

//     // 渲染诗词卡片
//     renderPoetryCard = (poetry, index) => {
//         return (
//             <Card key={poetry.id} containerStyle={styles.poetryCard}>
//                 <View style={styles.poetryHeader}>
//                     <Avatar
//                         title={poetry.author.charAt(0)}
//                         size="small"
//                         rounded
//                         containerStyle={styles.avatar}
//                     />
//                     <View>
//                         <Text style={styles.poetryTitle}>{poetry.title}</Text>
//                         <Text style={styles.poetryAuthor}>
//                             {poetry.author} · {poetry.dynasty}
//                         </Text>
//                     </View>
//                 </View>
//                 <Text style={styles.poetryContent} numberOfLines={3}>
//                     {poetry.content}
//                 </Text>
//                 <View style={styles.poetryFooter}>
//                     <Text style={styles.poetryType}>{poetry.type}</Text>
//                     <Button
//                         title="赏析"
//                         type="clear"
//                         titleStyle={styles.appreciateButton}
//                         icon={
//                             <Icon
//                                 name="arrow-forward"
//                                 size={16}
//                                 color="#8B4513"
//                                 style={{ marginLeft: 5 }}
//                             />
//                         }
//                         iconRight
//                     />
//                 </View>
//             </Card>
//         );
//     };

//     render() {
//         const { search, featuredPoetry, recentPoetry, categories } = this.state;

//         return (
//             <View style={styles.container}>
//                 <Header
//                     placement="left"
//                     leftComponent={{
//                         icon: 'menu',
//                         color: '#fff',
//                         onPress: () => console.log('菜单点击')
//                     }}
//                     centerComponent={{
//                         text: '诗词鉴赏',
//                         style: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
//                     }}
//                     rightComponent={{
//                         icon: 'person',
//                         color: '#fff',
//                         onPress: () => console.log('个人中心点击')
//                     }}
//                     backgroundColor="#8B4513"
//                 />

//                 <ScrollView style={styles.scrollView}>
//                     {/* 搜索栏 */}
//                     <SearchBar
//                         placeholder="搜索诗词、作者..."
//                         onChangeText={this.updateSearch}
//                         value={search}
//                         containerStyle={styles.searchBar}
//                         inputContainerStyle={styles.searchInput}
//                         lightTheme
//                         round
//                     />

//                     {/* 推荐诗词 */}
//                     <Tile
//                         imageSrc={{ uri: featuredPoetry.backgroundImage }}
//                         title={featuredPoetry.title}
//                         titleStyle={styles.featuredTitle}
//                         caption={featuredPoetry.author + ' · ' + featuredPoetry.dynasty}
//                         captionStyle={styles.featuredCaption}
//                         featured
//                         containerStyle={styles.featuredTile}
//                         activeOpacity={0.8}
//                     >
//                         <View style={styles.featuredContent}>
//                             <Text style={styles.featuredText} numberOfLines={2}>
//                                 {featuredPoetry.content}
//                             </Text>
//                             <Button
//                                 title="阅读全文"
//                                 buttonStyle={styles.readButton}
//                                 titleStyle={styles.readButtonText}
//                             />
//                         </View>
//                     </Tile>

//                     {/* 分类导航 */}
//                     <View style={styles.section}>
//                         <Text style={styles.sectionTitle}>诗词分类</Text>
//                         <View style={styles.categoriesContainer}>
//                             {categories.map(this.renderCategoryCard)}
//                         </View>
//                     </View>

//                     {/* 最近更新 */}
//                     <View style={styles.section}>
//                         <View style={styles.sectionHeader}>
//                             <Text style={styles.sectionTitle}>最近更新</Text>
//                             <Button
//                                 title="查看全部"
//                                 type="clear"
//                                 titleStyle={styles.moreButton}
//                             />
//                         </View>
//                         {recentPoetry.map(this.renderPoetryCard)}
//                     </View>
//                 </ScrollView>
//             </View>
//         );
//     }
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: '#F5F5F5'
//     },
//     scrollView: {
//         flex: 1
//     },
//     searchBar: {
//         backgroundColor: 'transparent',
//         borderTopWidth: 0,
//         borderBottomWidth: 0,
//         paddingHorizontal: 10,
//         marginTop: 10
//     },
//     searchInput: {
//         backgroundColor: '#FFF',
//         borderRadius: 25
//     },
//     featuredTile: {
//         margin: 10,
//         borderRadius: 12,
//         overflow: 'hidden'
//     },
//     featuredTitle: {
//         fontSize: 24,
//         fontWeight: 'bold',
//         color: '#FFF',
//         textShadowColor: 'rgba(0, 0, 0, 0.75)',
//         textShadowOffset: { width: -1, height: 1 },
//         textShadowRadius: 10
//     },
//     featuredCaption: {
//         fontSize: 16,
//         color: '#FFF',
//         textShadowColor: 'rgba(0, 0, 0, 0.75)',
//         textShadowOffset: { width: -1, height: 1 },
//         textShadowRadius: 10
//     },
//     featuredContent: {
//         padding: 10,
//         backgroundColor: 'rgba(0, 0, 0, 0.6)',
//         borderRadius: 8,
//         marginTop: 10
//     },
//     featuredText: {
//         color: '#FFF',
//         fontSize: 14,
//         lineHeight: 20,
//         marginBottom: 10
//     },
//     readButton: {
//         backgroundColor: '#8B4513',
//         borderRadius: 20,
//         paddingHorizontal: 20
//     },
//     readButtonText: {
//         fontSize: 14,
//         fontWeight: 'bold'
//     },
//     section: {
//         marginVertical: 10,
//         paddingHorizontal: 10
//     },
//     sectionHeader: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         marginBottom: 10
//     },
//     sectionTitle: {
//         fontSize: 20,
//         fontWeight: 'bold',
//         color: '#333',
//         marginBottom: 10
//     },
//     moreButton: {
//         color: '#8B4513',
//         fontSize: 14
//     },
//     categoriesContainer: {
//         flexDirection: 'row',
//         flexWrap: 'wrap',
//         justifyContent: 'space-between'
//     },
//     categoryCard: {
//         width: Dimensions.get('window').width / 2 - 20,
//         borderRadius: 12,
//         marginBottom: 10,
//         padding: 15
//     },
//     categoryContent: {
//         alignItems: 'center'
//     },
//     categoryName: {
//         fontSize: 16,
//         fontWeight: 'bold',
//         color: '#333',
//         marginTop: 8
//     },
//     categoryCount: {
//         fontSize: 12,
//         color: '#666',
//         marginTop: 4
//     },
//     poetryCard: {
//         borderRadius: 12,
//         marginBottom: 10,
//         padding: 15
//     },
//     poetryHeader: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         marginBottom: 10
//     },
//     avatar: {
//         marginRight: 10,
//         backgroundColor: '#8B4513'
//     },
//     poetryTitle: {
//         fontSize: 18,
//         fontWeight: 'bold',
//         color: '#333'
//     },
//     poetryAuthor: {
//         fontSize: 14,
//         color: '#666',
//         marginTop: 2
//     },
//     poetryContent: {
//         fontSize: 16,
//         lineHeight: 24,
//         color: '#444',
//         fontStyle: 'italic',
//         marginBottom: 10
//     },
//     poetryFooter: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center'
//     },
//     poetryType: {
//         fontSize: 12,
//         color: '#8B4513',
//         backgroundColor: '#F0E6D2',
//         paddingHorizontal: 8,
//         paddingVertical: 4,
//         borderRadius: 12
//     },
//     appreciateButton: {
//         color: '#8B4513',
//         fontSize: 14
//     }
// });

// export default PoetryApp;