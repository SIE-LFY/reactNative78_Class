import React, { Component } from 'react';
import {
    View,
    ScrollView,
    StyleSheet,
    Dimensions,
    StatusBar,
    Text,
    TouchableOpacity,
    Animated,
    FlatList,
    RefreshControl,
    TextInput
} from 'react-native';
import {
    Card,
    Icon,
    Badge,
    SearchBar,
    Button,
    Divider
} from 'react-native-elements';

const { width, height } = Dimensions.get('window');

class QuestionBankListPage extends Component {
    constructor(props) {
        super(props);
        this.state = {
            fadeAnim: new Animated.Value(0),
            slideAnim: new Animated.Value(30),
            refreshing: false,
            searchQuery: '',
            activeCategory: 'all',
            showFilter: false,
            categories: [
                { id: 'all', name: '全部', icon: 'grid', color: '#8B7355' },
                { id: 'poetry', name: '诗词', icon: 'feather', color: '#8B4513' },
                { id: 'classic', name: '典籍', icon: 'book-open', color: '#556B2F' },
                { id: 'history', name: '历史', icon: 'clock', color: '#8B0000' },
                { id: 'philosophy', name: '哲学', icon: 'brain', color: '#4A708B' },
                { id: 'art', name: '艺术', icon: 'palette', color: '#8B3A3A' },
            ],
            questionBanks: [
                {
                    id: '1',
                    title: '《唐诗三百首》精选',
                    description: '唐代诗歌精华，涵盖李白、杜甫等名家作品',
                    category: 'poetry',
                    difficulty: '中等',
                    questionCount: 150,
                    completed: 85,
                    timeEstimate: '约3小时',
                    author: '李白',
                    rating: 4.8,
                    participants: 1245,
                    isNew: true,
                    isHot: true,
                    tags: ['唐诗', '精选', '入门']
                },
                {
                    id: '2',
                    title: '《论语》智慧问答',
                    description: '儒家经典，孔子的智慧与人生哲理',
                    category: 'philosophy',
                    difficulty: '较易',
                    questionCount: 100,
                    completed: 45,
                    timeEstimate: '约2小时',
                    author: '孔子',
                    rating: 4.9,
                    participants: 980,
                    isHot: true,
                    tags: ['儒家', '哲理', '经典']
                },
                {
                    id: '3',
                    title: '宋词婉约派赏析',
                    description: '李清照、柳永等词人的婉约词作鉴赏',
                    category: 'poetry',
                    difficulty: '中等',
                    questionCount: 120,
                    completed: 60,
                    timeEstimate: '约2.5小时',
                    author: '李清照',
                    rating: 4.7,
                    participants: 876,
                    isNew: true,
                    tags: ['宋词', '婉约', '鉴赏']
                },
                {
                    id: '4',
                    title: '《史记》历史知识',
                    description: '司马迁的历史巨著，重大历史事件解析',
                    category: 'history',
                    difficulty: '较难',
                    questionCount: 200,
                    completed: 30,
                    timeEstimate: '约4小时',
                    author: '司马迁',
                    rating: 4.6,
                    participants: 654,
                    tags: ['历史', '纪传体', '解析']
                },
                {
                    id: '5',
                    title: '元曲四大悲剧',
                    description: '关汉卿、马致远等人的悲剧作品分析',
                    category: 'art',
                    difficulty: '中等',
                    questionCount: 80,
                    completed: 75,
                    timeEstimate: '约1.5小时',
                    author: '关汉卿',
                    rating: 4.5,
                    participants: 543,
                    tags: ['元曲', '悲剧', '分析']
                },
                {
                    id: '6',
                    title: '《道德经》哲学思考',
                    description: '老子的道家思想，无为而治的智慧',
                    category: 'philosophy',
                    difficulty: '较难',
                    questionCount: 90,
                    completed: 40,
                    timeEstimate: '约2小时',
                    author: '老子',
                    rating: 4.9,
                    participants: 789,
                    tags: ['道家', '哲学', '智慧']
                },
                {
                    id: '7',
                    title: '明清小说鉴赏',
                    description: '《红楼梦》《西游记》等经典小说问答',
                    category: 'classic',
                    difficulty: '中等',
                    questionCount: 180,
                    completed: 120,
                    timeEstimate: '约3.5小时',
                    author: '曹雪芹',
                    rating: 4.7,
                    participants: 1123,
                    isHot: true,
                    tags: ['小说', '鉴赏', '经典']
                },
                {
                    id: '8',
                    title: '先秦诸子百家',
                    description: '儒家、道家、法家等各家思想比较',
                    category: 'philosophy',
                    difficulty: '较难',
                    questionCount: 150,
                    completed: 65,
                    timeEstimate: '约3小时',
                    rating: 4.8,
                    participants: 678,
                    tags: ['诸子', '百家', '思想']
                }
            ],
            filteredBanks: [],
            sortBy: 'popular', // 'popular', 'newest', 'difficulty'
            userStats: {
                totalAnswered: 520,
                correctRate: '78%',
                totalTime: '36小时'
            }
        };
    }

    componentDidMount() {
        this.startAnimations();
        this.filterQuestionBanks();
    }

    startAnimations = () => {
        Animated.parallel([
            Animated.timing(this.state.fadeAnim, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }),
            Animated.timing(this.state.slideAnim, {
                toValue: 0,
                duration: 600,
                useNativeDriver: true,
            }),
        ]).start();
    };

    filterQuestionBanks = () => {
        const { searchQuery, activeCategory, questionBanks, sortBy } = this.state;

        let filtered = [...questionBanks];

        // 按搜索词过滤
        if (searchQuery) {
            filtered = filtered.filter(bank =>
                bank.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                bank.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                bank.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
            );
        }

        // 按分类过滤
        if (activeCategory !== 'all') {
            filtered = filtered.filter(bank => bank.category === activeCategory);
        }

        // 排序
        switch (sortBy) {
            case 'newest':
                filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
                break;
            case 'difficulty':
                const difficultyOrder = { '较易': 1, '中等': 2, '较难': 3 };
                filtered.sort((a, b) => difficultyOrder[b.difficulty] - difficultyOrder[a.difficulty]);
                break;
            case 'popular':
            default:
                filtered.sort((a, b) => b.participants - a.participants);
                break;
        }

        this.setState({ filteredBanks: filtered });
    };

    onRefresh = () => {
        this.setState({ refreshing: true });
        // 模拟刷新数据
        setTimeout(() => {
            this.setState({ refreshing: false });
            this.filterQuestionBanks();
        }, 1500);
    };

    handleSearch = (text) => {
        this.setState({ searchQuery: text }, () => {
            setTimeout(() => this.filterQuestionBanks(), 300);
        });
    };

    handleCategoryPress = (categoryId) => {
        this.setState({ activeCategory: categoryId }, () => {
            this.filterQuestionBanks();
        });
    };

    handleSortChange = (sortType) => {
        this.setState({ sortBy: sortType }, () => {
            this.filterQuestionBanks();
        });
    };

    navigateToDetail = (bankId) => {
        console.log('进入题库详情:', bankId);
        // this.props.navigation.navigate('QuestionBankDetail', { bankId });
    };

    renderHeader = () => {
        const { userStats } = this.state;

        return (
            <Animated.View
                style={[
                    styles.headerContainer,
                    {
                        opacity: this.state.fadeAnim,
                        transform: [{ translateY: this.state.slideAnim }]
                    }
                ]}
            >
                <View style={styles.headerTop}>
                    <Text style={styles.headerTitle}>古典文学题库</Text>
                    <Icon name="book" type="feather" size={24} color="#8B7355" />
                </View>

                <Text style={styles.headerSubtitle}>博览群书，明理致知</Text>

                <View style={styles.statsContainer}>
                    <View style={styles.statItem}>
                        <Icon name="check-circle" type="feather" size={18} color="#556B2F" />
                        <Text style={styles.statNumber}>{userStats.totalAnswered}</Text>
                        <Text style={styles.statLabel}>已答题</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Icon name="award" type="feather" size={18} color="#D4AF37" />
                        <Text style={styles.statNumber}>{userStats.correctRate}</Text>
                        <Text style={styles.statLabel}>正确率</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Icon name="clock" type="feather" size={18} color="#8B7355" />
                        <Text style={styles.statNumber}>{userStats.totalTime}</Text>
                        <Text style={styles.statLabel}>累计学习</Text>
                    </View>
                </View>
            </Animated.View>
        );
    };

    renderSearchBar = () => {
        return (
            <Animated.View
                style={[
                    styles.searchContainer,
                    {
                        opacity: this.state.fadeAnim,
                    }
                ]}
            >
                <View style={styles.searchInputContainer}>
                    <Icon name="search" type="feather" size={20} color="#8B7355" style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="搜索题库、作者、标签..."
                        placeholderTextColor="#A1887F"
                        value={this.state.searchQuery}
                        onChangeText={this.handleSearch}
                    />
                    {this.state.searchQuery ? (
                        <TouchableOpacity onPress={() => this.setState({ searchQuery: '' }, this.filterQuestionBanks)}>
                            <Icon name="x" type="feather" size={20} color="#A1887F" />
                        </TouchableOpacity>
                    ) : null}
                </View>
            </Animated.View>
        );
    };

    renderCategories = () => {
        const { categories, activeCategory } = this.state;

        return (
            <Animated.View
                style={[
                    styles.categoriesContainer,
                    {
                        opacity: this.state.fadeAnim,
                    }
                ]}
            >
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoriesScroll}
                >
                    {categories.map(category => (
                        <TouchableOpacity
                            key={category.id}
                            style={[
                                styles.categoryButton,
                                activeCategory === category.id && styles.activeCategoryButton
                            ]}
                            onPress={() => this.handleCategoryPress(category.id)}
                        >
                            <View style={[
                                styles.categoryIcon,
                                { backgroundColor: activeCategory === category.id ? category.color : category.color + '20' }
                            ]}>
                                <Icon
                                    name={category.icon}
                                    type="feather"
                                    size={20}
                                    color={activeCategory === category.id ? '#FFFFFF' : category.color}
                                />
                            </View>
                            <Text style={[
                                styles.categoryText,
                                activeCategory === category.id && styles.activeCategoryText
                            ]}>
                                {category.name}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </Animated.View>
        );
    };

    renderSortOptions = () => {
        const { sortBy } = this.state;
        const sortOptions = [
            { id: 'popular', label: '最热', icon: 'trending-up' },
            { id: 'newest', label: '最新', icon: 'zap' },
            { id: 'difficulty', label: '难度', icon: 'bar-chart-2' },
        ];

        return (
            <View style={styles.sortContainer}>
                <Text style={styles.sortLabel}>排序方式：</Text>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.sortButtons}
                >
                    {sortOptions.map(option => (
                        <TouchableOpacity
                            key={option.id}
                            style={[
                                styles.sortButton,
                                sortBy === option.id && styles.activeSortButton
                            ]}
                            onPress={() => this.handleSortChange(option.id)}
                        >
                            <Icon
                                name={option.icon}
                                type="feather"
                                size={16}
                                color={sortBy === option.id ? '#FFFFFF' : '#8B7355'}
                            />
                            <Text style={[
                                styles.sortButtonText,
                                sortBy === option.id && styles.activeSortButtonText
                            ]}>
                                {option.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>
        );
    };

    renderQuestionBankItem = ({ item, index }) => {
        const difficultyColors = {
            '较易': '#556B2F',
            '中等': '#D4AF37',
            '较难': '#8B0000'
        };

        const progress = (item.completed / item.questionCount) * 100;

        return (
            <TouchableOpacity
                style={styles.bankItem}
                onPress={() => this.navigateToDetail(item.id)}
                activeOpacity={0.9}
            >
                <Card containerStyle={styles.bankCard}>
                    <View style={styles.bankHeader}>
                        <View style={styles.bankTitleContainer}>
                            <Text style={styles.bankTitle} numberOfLines={1}>{item.title}</Text>
                            <View style={styles.bankBadges}>
                                {item.isNew && (
                                    <View style={[styles.badge, styles.newBadge]}>
                                        <Text style={styles.badgeText}>新</Text>
                                    </View>
                                )}
                                {item.isHot && (
                                    <View style={[styles.badge, styles.hotBadge]}>
                                        <Icon name="flame" type="feather" size={12} color="#FFFFFF" />
                                        <Text style={styles.badgeText}>热</Text>
                                    </View>
                                )}
                            </View>
                        </View>

                        <View style={styles.difficultyContainer}>
                            <View style={[styles.difficultyDot, { backgroundColor: difficultyColors[item.difficulty] }]} />
                            <Text style={styles.difficultyText}>{item.difficulty}</Text>
                        </View>
                    </View>

                    <Text style={styles.bankDescription} numberOfLines={2}>
                        {item.description}
                    </Text>

                    {item.author && (
                        <View style={styles.authorContainer}>
                            <Icon name="user" type="feather" size={14} color="#8B7355" />
                            <Text style={styles.authorText}>{item.author}</Text>
                        </View>
                    )}

                    <View style={styles.tagsContainer}>
                        {item.tags.slice(0, 3).map((tag, tagIndex) => (
                            <View key={tagIndex} style={styles.tag}>
                                <Text style={styles.tagText}>#{tag}</Text>
                            </View>
                        ))}
                    </View>

                    <View style={styles.statsRow}>
                        <View style={styles.stat}>
                            <Icon name="help-circle" type="feather" size={14} color="#8B7355" />
                            <Text style={styles.statText}>{item.questionCount}题</Text>
                        </View>
                        <View style={styles.stat}>
                            <Icon name="users" type="feather" size={14} color="#8B7355" />
                            <Text style={styles.statText}>{item.participants}人</Text>
                        </View>
                        <View style={styles.stat}>
                            <Icon name="star" type="feather" size={14} color="#D4AF37" />
                            <Text style={styles.statText}>{item.rating}</Text>
                        </View>
                        <View style={styles.stat}>
                            <Icon name="clock" type="feather" size={14} color="#8B7355" />
                            <Text style={styles.statText}>{item.timeEstimate}</Text>
                        </View>
                    </View>

                    {/* 进度条 */}
                    {item.completed > 0 && (
                        <View style={styles.progressContainer}>
                            <View style={styles.progressInfo}>
                                <Text style={styles.progressText}>学习进度</Text>
                                <Text style={styles.progressPercent}>{Math.round(progress)}%</Text>
                            </View>
                            <View style={styles.progressBar}>
                                <View
                                    style={[
                                        styles.progressFill,
                                        { width: `${progress}%`, backgroundColor: '#8B7355' }
                                    ]}
                                />
                            </View>
                        </View>
                    )}

                    {/* 操作按钮 */}
                    <View style={styles.actionButtons}>
                        <TouchableOpacity style={styles.previewButton}>
                            <Icon name="eye" type="feather" size={16} color="#8B7355" />
                            <Text style={styles.previewText}>预览</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.startButton,
                                item.completed > 0 && styles.continueButton
                            ]}
                        >
                            <Icon
                                name={item.completed > 0 ? "play-circle" : "play"}
                                type="feather"
                                size={16}
                                color="#FFFFFF"
                            />
                            <Text style={styles.startButtonText}>
                                {item.completed > 0 ? '继续学习' : '开始学习'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </Card>
            </TouchableOpacity>
        );
    };

    renderEmptyState = () => {
        return (
            <View style={styles.emptyContainer}>
                <Icon name="book-open" type="feather" size={60} color="#E8DFCA" />
                <Text style={styles.emptyTitle}>暂无相关题库</Text>
                <Text style={styles.emptyText}>换个搜索词或分类试试</Text>
            </View>
        );
    };

    renderFooter = () => {
        return (
            <View style={styles.footer}>
                <Divider color="#E8DFCA" />
                <Text style={styles.footerText}>学无止境，书海无涯</Text>
            </View>
        );
    };

    render() {
        const { filteredBanks, refreshing } = this.state;

        return (
            <View style={styles.container}>
                <StatusBar backgroundColor="#F5F1E8" barStyle="dark-content" />

                {/* 装饰线条 */}
                <View style={styles.topDecoration}>
                    <View style={styles.decorationLine} />
                    <Icon name="pen-tool" type="feather" size={18} color="#8B7355" />
                    <View style={styles.decorationLine} />
                </View>

                <FlatList
                    data={filteredBanks}
                    renderItem={this.renderQuestionBankItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.listContainer}
                    showsVerticalScrollIndicator={false}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={this.onRefresh}
                            colors={['#8B7355']}
                            tintColor="#8B7355"
                        />
                    }
                    ListHeaderComponent={
                        <>
                            {this.renderHeader()}
                            {this.renderSearchBar()}
                            {this.renderCategories()}
                            {this.renderSortOptions()}
                        </>
                    }
                    ListEmptyComponent={this.renderEmptyState}
                    ListFooterComponent={this.renderFooter}
                    ItemSeparatorComponent={() => <View style={styles.separator} />}
                />
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F1E8',
    },
    topDecoration: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 20,
        paddingBottom: 10,
    },
    decorationLine: {
        width: 40,
        height: 1,
        backgroundColor: '#8B7355',
        marginHorizontal: 15,
    },
    listContainer: {
        paddingHorizontal: 15,
        paddingBottom: 30,
    },
    headerContainer: {
        marginBottom: 20,
    },
    headerTop: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 5,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#5D4037',
        fontFamily: 'System',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#8B7355',
        fontStyle: 'italic',
        marginBottom: 20,
    },
    statsContainer: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        padding: 20,
        borderWidth: 1,
        borderColor: '#E8DFCA',
        shadowColor: '#8B7355',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#5D4037',
        marginTop: 5,
        marginBottom: 2,
    },
    statLabel: {
        fontSize: 12,
        color: '#8B7355',
    },
    statDivider: {
        width: 1,
        height: 40,
        backgroundColor: '#E8DFCA',
        marginHorizontal: 10,
    },
    searchContainer: {
        marginBottom: 15,
    },
    searchInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        paddingHorizontal: 15,
        height: 50,
        borderWidth: 1,
        borderColor: '#E8DFCA',
        shadowColor: '#8B7355',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
    },
    searchIcon: {
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        height: '100%',
        fontSize: 16,
        color: '#5D4037',
    },
    categoriesContainer: {
        marginBottom: 15,
    },
    categoriesScroll: {
        paddingRight: 15,
    },
    categoryButton: {
        alignItems: 'center',
        marginRight: 15,
        paddingVertical: 8,
    },
    activeCategoryButton: {
        // 激活状态样式
    },
    categoryIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 5,
    },
    categoryText: {
        fontSize: 12,
        color: '#8B7355',
    },
    activeCategoryText: {
        fontWeight: 'bold',
        color: '#5D4037',
    },
    sortContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    sortLabel: {
        fontSize: 14,
        color: '#5D4037',
        marginRight: 10,
    },
    sortButtons: {
        paddingRight: 15,
    },
    sortButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        paddingHorizontal: 15,
        paddingVertical: 8,
        marginRight: 10,
        borderWidth: 1,
        borderColor: '#E8DFCA',
    },
    activeSortButton: {
        backgroundColor: '#8B7355',
        borderColor: '#8B7355',
    },
    sortButtonText: {
        fontSize: 12,
        color: '#8B7355',
        marginLeft: 5,
    },
    activeSortButtonText: {
        color: '#FFFFFF',
    },
    bankItem: {
        marginBottom: 15,
    },
    bankCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        borderWidth: 1,
        borderColor: '#E8DFCA',
        padding: 20,
        margin: 0,
        shadowColor: '#8B7355',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
    },
    bankHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 10,
    },
    bankTitleContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
    },
    bankTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#5D4037',
        marginRight: 10,
        flex: 1,
    },
    bankBadges: {
        flexDirection: 'row',
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 10,
        marginLeft: 5,
    },
    newBadge: {
        backgroundColor: '#556B2F',
    },
    hotBadge: {
        backgroundColor: '#8B0000',
    },
    badgeText: {
        fontSize: 10,
        color: '#FFFFFF',
        marginLeft: 2,
    },
    difficultyContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    difficultyDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 5,
    },
    difficultyText: {
        fontSize: 12,
        color: '#8B7355',
    },
    bankDescription: {
        fontSize: 14,
        color: '#8B7355',
        lineHeight: 20,
        marginBottom: 10,
    },
    authorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    authorText: {
        fontSize: 12,
        color: '#8B7355',
        marginLeft: 5,
        fontStyle: 'italic',
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 15,
    },
    tag: {
        backgroundColor: '#F5F1E8',
        borderRadius: 12,
        paddingHorizontal: 10,
        paddingVertical: 4,
        marginRight: 8,
        marginBottom: 5,
        borderWidth: 1,
        borderColor: '#E8DFCA',
    },
    tagText: {
        fontSize: 11,
        color: '#8B7355',
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15,
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: '#F5F1E8',
    },
    stat: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statText: {
        fontSize: 12,
        color: '#5D4037',
        marginLeft: 4,
    },
    progressContainer: {
        marginBottom: 15,
    },
    progressInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 5,
    },
    progressText: {
        fontSize: 12,
        color: '#8B7355',
    },
    progressPercent: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#8B7355',
    },
    progressBar: {
        height: 6,
        backgroundColor: '#F5F1E8',
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 3,
    },
    actionButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    previewButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F1E8',
        borderRadius: 20,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderWidth: 1,
        borderColor: '#E8DFCA',
    },
    previewText: {
        fontSize: 14,
        color: '#8B7355',
        marginLeft: 5,
    },
    startButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#8B7355',
        borderRadius: 20,
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    continueButton: {
        backgroundColor: '#556B2F',
    },
    startButtonText: {
        fontSize: 14,
        color: '#FFFFFF',
        marginLeft: 5,
        fontWeight: '600',
    },
    emptyContainer: {
        alignItems: 'center',
        paddingVertical: 60,
    },
    emptyTitle: {
        fontSize: 18,
        color: '#8B7355',
        marginTop: 20,
        marginBottom: 10,
    },
    emptyText: {
        fontSize: 14,
        color: '#A1887F',
    },
    separator: {
        height: 15,
    },
    footer: {
        paddingVertical: 20,
        alignItems: 'center',
    },
    footerText: {
        fontSize: 14,
        color: '#8B7355',
        fontStyle: 'italic',
        marginTop: 15,
    },
});

export default QuestionBankListPage;