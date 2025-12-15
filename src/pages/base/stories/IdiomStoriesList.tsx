import React, { Component } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    ActivityIndicator,
    Dimensions,
} from 'react-native';
import {
    Card,
    ListItem,
    Button,
    Icon,
    Header,
    SearchBar,
} from 'react-native-elements';

// 成语故事数据
const idiomStoriesData = [
    {
        id: 1,
        title: '画蛇添足',
        imageUrl: 'https://picsum.photos/300/200?random=1',
        story: '古时候，楚国有一家人祭祀祖先。祭祀完后，把一壶酒赏给帮忙办事的人喝...',
        meaning: '比喻做了多余的事，非但无益，反而不合适。',
        source: '《战国策·齐策二》',
        difficulty: '中等',
    },
    {
        id: 2,
        title: '守株待兔',
        imageUrl: 'https://picsum.photos/300/200?random=2',
        story: '宋国有个农夫，他的田地里有一个树桩。一天，一只跑得飞快的兔子撞在了树桩上...',
        meaning: '比喻死守经验，不知变通。',
        source: '《韩非子·五蠹》',
        difficulty: '简单',
    },
    {
        id: 3,
        title: '刻舟求剑',
        imageUrl: 'https://picsum.photos/300/200?random=3',
        story: '楚国有个人坐船渡江，不小心把剑掉入江中。他急忙在船边上刻了个记号...',
        meaning: '比喻不懂事物已发展变化而仍静止地看问题。',
        source: '《吕氏春秋·察今》',
        difficulty: '简单',
    },
    {
        id: 4,
        title: '掩耳盗铃',
        imageUrl: 'https://picsum.photos/300/200?random=4',
        story: '从前有个人想偷邻居家的铃铛，他知道铃铛一碰就会响，于是把自己的耳朵捂住...',
        meaning: '比喻自己欺骗自己，明明掩盖不住的事情偏要想法子掩盖。',
        source: '《吕氏春秋·自知》',
        difficulty: '中等',
    },
    {
        id: 5,
        title: '卧薪尝胆',
        imageUrl: 'https://picsum.photos/300/200?random=5',
        story: '越王勾践兵败后，每天睡在柴草上，吃饭睡觉前都要尝一尝苦胆...',
        meaning: '形容人刻苦自励，发奋图强。',
        source: '《史记·越王勾践世家》',
        difficulty: '困难',
    },
    {
        id: 6,
        title: '井底之蛙',
        imageUrl: 'https://picsum.photos/300/200?random=6',
        story: '一口废井里住着一只青蛙。有一天，青蛙在井边碰到一只从海里来的大龟...',
        meaning: '比喻见识短浅的人。',
        source: '《庄子·秋水》',
        difficulty: '简单',
    },
];

interface Props {
    navigation: any,
}

interface State {
    stories: any,
}

class IdiomStoriesList extends Component<Props, State> {
    constructor(props) {
        super(props);

        this.state = {
            stories: idiomStoriesData,
            filteredStories: idiomStoriesData,
            searchText: '',
            loading: false,
            selectedDifficulty: '全部',
            favorites: [],
        };
    }

    // 搜索成语故事
    handleSearch = (text) => {
        this.setState({ searchText: text });

        if (text.trim() === '') {
            this.setState({ filteredStories: this.state.stories });
            return;
        }

        const filtered = this.state.stories.filter(story =>
            story.title.toLowerCase().includes(text.toLowerCase()) ||
            story.story.toLowerCase().includes(text.toLowerCase()) ||
            story.meaning.toLowerCase().includes(text.toLowerCase())
        );

        this.setState({ filteredStories: filtered });
    };

    // 按难度过滤
    filterByDifficulty = (difficulty) => {
        this.setState({ selectedDifficulty: difficulty });

        if (difficulty === '全部') {
            this.setState({ filteredStories: this.state.stories });
            return;
        }

        const filtered = this.state.stories.filter(story =>
            story.difficulty === difficulty
        );

        this.setState({ filteredStories: filtered });
    };

    // 添加到收藏
    toggleFavorite = (id) => {
        const { favorites } = this.state;
        let newFavorites;

        if (favorites.includes(id)) {
            newFavorites = favorites.filter(favId => favId !== id);
        } else {
            newFavorites = [...favorites, id];
        }

        this.setState({ favorites: newFavorites });
    };

    // 渲染难度标签
    renderDifficultyTag = (difficulty) => {
        let color;

        switch (difficulty) {
            case '简单':
                color = '#4CAF50';
                break;
            case '中等':
                color = '#FF9800';
                break;
            case '困难':
                color = '#F44336';
                break;
            default:
                color = '#757575';
        }

        return (
            <View style={[styles.difficultyTag, { backgroundColor: color }]}>
                <Text style={styles.difficultyText}>{difficulty}</Text>
            </View>
        );
    };

    // 渲染成语故事卡片
    renderIdiomCard = (story) => {
        const isFavorite = this.state.favorites.includes(story.id);

        return (
            <Card key={story.id} containerStyle={styles.cardContainer}>
                <Card.Title style={styles.cardTitle}>{story.title}</Card.Title>
                <Card.Divider />

                <View style={styles.cardContent}>
                    <Image
                        source={{ uri: story.imageUrl }}
                        style={styles.storyImage}
                        resizeMode="cover"
                    />

                    <View style={styles.storyInfo}>
                        <View style={styles.infoRow}>
                            {this.renderDifficultyTag(story.difficulty)}
                            <Text style={styles.sourceText}>出处: {story.source}</Text>
                        </View>

                        <Text style={styles.meaningText} numberOfLines={2}>
                            <Text style={styles.label}>含义: </Text>
                            {story.meaning}
                        </Text>

                        <Text style={styles.storyText} numberOfLines={3}>
                            {story.story}
                        </Text>

                        <View style={styles.cardActions}>
                            <Button
                                title="查看详情"
                                type="outline"
                                buttonStyle={styles.detailButton}
                                titleStyle={styles.buttonText}
                                onPress={() => this.viewStoryDetail(story)}
                            />

                            <Button
                                icon={
                                    <Icon
                                        name={isFavorite ? 'heart' : 'heart-o'}
                                        type="font-awesome"
                                        color="#E91E63"
                                        size={18}
                                    />
                                }
                                type="clear"
                                onPress={() => this.toggleFavorite(story.id)}
                            />
                        </View>
                    </View>
                </View>
            </Card>
        );
    };

    // 查看故事详情
    viewStoryDetail = (story) => {
        // 这里可以跳转到详情页
        alert(`查看详情: ${story.title}\n\n${story.story}`);
    };

    // 渲染过滤按钮
    renderFilterButtons = () => {
        const difficulties = ['全部', '简单', '中等', '困难'];
        const { selectedDifficulty } = this.state;

        return (
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.filterContainer}
            >
                {difficulties.map((difficulty, index) => (
                    <Button
                        key={index}
                        title={difficulty}
                        type={selectedDifficulty === difficulty ? "solid" : "outline"}
                        buttonStyle={[
                            styles.filterButton,
                            selectedDifficulty === difficulty && styles.selectedFilterButton
                        ]}
                        titleStyle={[
                            styles.filterButtonText,
                            selectedDifficulty === difficulty && styles.selectedFilterButtonText
                        ]}
                        onPress={() => this.filterByDifficulty(difficulty)}
                    />
                ))}
            </ScrollView>
        );
    };

    render() {
        const { filteredStories, searchText, loading, favorites } = this.state;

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
                        text: '成语故事大全',
                        style: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
                    }}
                    backgroundColor="#8B4513"
                />

                <SearchBar
                    placeholder="搜索成语故事..."
                    onChangeText={this.handleSearch}
                    value={searchText}
                    platform="default"
                    containerStyle={styles.searchBarContainer}
                    inputContainerStyle={styles.searchBarInput}
                    lightTheme
                />

                {loading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color="#3D5AFE" />
                        <Text style={styles.loadingText}>加载中...</Text>
                    </View>
                ) : (
                        <ScrollView style={styles.listContainer} showsVerticalScrollIndicator={false}>
                        {filteredStories.length === 0 ? (
                            <View style={styles.emptyContainer}>
                                <Icon name="search" type="font-awesome" size={60} color="#ccc" />
                                <Text style={styles.emptyText}>没有找到相关的成语故事</Text>
                                <Button
                                    title="重置搜索"
                                    type="outline"
                                    onPress={() => this.handleSearch('')}
                                    buttonStyle={styles.resetButton}
                                />
                            </View>
                        ) : (
                            filteredStories.map(story => this.renderIdiomCard(story))
                        )}
                    </ScrollView>
                )}
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    searchBarContainer: {
        backgroundColor: 'transparent',
        borderTopWidth: 0,
        borderBottomWidth: 0,
        paddingHorizontal: 10,
    },
    searchBarInput: {
        backgroundColor: '#fff',
        borderRadius: 10,
    },
    filterContainer: {
        paddingVertical: 10,
        paddingHorizontal: 10,
        backgroundColor: '#fff',
    },
    filterButton: {
        height: 35,
        paddingHorizontal: 15,
        borderRadius: 20,
        marginRight: 10,
        borderColor: '#3D5AFE',
    },
    selectedFilterButton: {
        backgroundColor: '#3D5AFE',
    },
    filterButtonText: {
        fontSize: 14,
        color: '#3D5AFE',
    },
    selectedFilterButtonText: {
        color: '#fff',
    },
    listContainer: {
        flex: 1,
        padding: 10,
    },
    cardContainer: {
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        marginBottom: 15,
        padding: 0,
        overflow: 'hidden',
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        paddingVertical: 15,
    },
    cardContent: {
        flexDirection: 'row',
        paddingHorizontal: 15,
        paddingBottom: 15,
    },
    storyImage: {
        width: 100,
        height: 120,
        borderRadius: 8,
        marginRight: 15,
    },
    storyInfo: {
        flex: 1,
        justifyContent: 'space-between',
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    difficultyTag: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    difficultyText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    },
    sourceText: {
        fontSize: 12,
        color: '#666',
        fontStyle: 'italic',
    },
    meaningText: {
        fontSize: 14,
        color: '#333',
        marginBottom: 8,
        lineHeight: 20,
    },
    label: {
        fontWeight: 'bold',
        color: '#3D5AFE',
    },
    storyText: {
        fontSize: 13,
        color: '#555',
        lineHeight: 18,
        marginBottom: 10,
    },
    cardActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    detailButton: {
        borderColor: '#3D5AFE',
        borderWidth: 1,
        borderRadius: 6,
        paddingHorizontal: 15,
    },
    buttonText: {
        color: '#3D5AFE',
        fontSize: 14,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: '#666',
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 40,
    },
    emptyText: {
        fontSize: 16,
        color: '#888',
        marginTop: 20,
        marginBottom: 20,
    },
    resetButton: {
        borderColor: '#3D5AFE',
        paddingHorizontal: 30,
    },
});

export default IdiomStoriesList;