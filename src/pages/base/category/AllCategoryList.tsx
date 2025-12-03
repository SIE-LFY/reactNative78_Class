import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    SafeAreaView,
    Dimensions,
    Animated,
    Image
} from 'react-native';

const { width } = Dimensions.get('window');

// 模拟数据
const categories = [
    { id: '1', name: '全部', icon: '📱' },
    { id: '2', name: '科技', icon: '💻' },
    { id: '3', name: '美食', icon: '🍔' },
    { id: '4', name: '旅行', icon: '✈️' },
    { id: '5', name: '时尚', icon: '👗' },
    { id: '6', name: '体育', icon: '⚽' },
    { id: '7', name: '音乐', icon: '🎵' },
    { id: '8', name: '游戏', icon: '🎮' },
];

// 模拟内容数据
const contentData = {
    '1': [
        { id: '1', title: '全部内容项1', description: '这是全部分类下的内容1' },
        { id: '2', title: '全部内容项2', description: '这是全部分类下的内容2' },
        { id: '3', title: '全部内容项3', description: '这是全部分类下的内容3' },
    ],
    '2': [
        { id: '1', title: '最新智能手机发布', description: '科技公司发布了最新款智能手机' },
        { id: '2', title: '人工智能新突破', description: '研究人员在AI领域取得重大进展' },
        { id: '3', title: '太空探索新计划', description: '私营公司宣布新的太空探索任务' },
    ],
    '3': [
        { id: '1', title: '家常菜食谱', description: '学习制作5种简单美味的家常菜' },
        { id: '2', title: '健康早餐选择', description: '开始健康一天的早餐创意' },
        { id: '3', title: '烘焙技巧', description: '提升烘焙技能的10个技巧' },
    ],
    '4': [
        { id: '1', title: '东南亚旅行指南', description: '探索东南亚最美目的地' },
        { id: '2', title: '背包客必备物品', description: '长途旅行中必不可少的物品' },
        { id: '3', title: '预算旅行技巧', description: '用有限预算最大化旅行体验' },
    ],
    '5': [
        { id: '1', title: '秋季流行趋势', description: '今年秋季必备时尚单品' },
        { id: '2', title: '穿搭技巧', description: '如何用基本款打造多种造型' },
        { id: '3', title: '可持续时尚', description: '环保时尚品牌推荐' },
    ],
    '6': [
        { id: '1', title: '冠军联赛分析', description: '专家分析最新比赛结果' },
        { id: '2', title: '运动员训练计划', description: '职业运动员的日常训练' },
        { id: '3', title: '运动营养指南', description: '优化运动表现的正确饮食' },
    ],
    '7': [
        { id: '1', title: '新专辑发布', description: '备受期待的音乐专辑终于发布' },
        { id: '2', title: '音乐节指南', description: '今年不容错过的音乐节' },
        { id: '3', title: '乐器学习技巧', description: '快速掌握乐器的有效方法' },
    ],
    '8': [
        { id: '1', title: '游戏评测', description: '最新热门游戏深度评测' },
        { id: '2', title: '电竞比赛结果', description: '重大电竞赛事最新结果' },
        { id: '3', title: '游戏开发幕后', description: '知名游戏开发过程揭秘' },
    ],
};

const CategoryList = () => {
    const [selectedCategory, setSelectedCategory] = useState('1');
    const scrollX = useRef(new Animated.Value(0)).current;

    const renderCategoryItem = ({ item, index }) => {
        const inputRange = [
            (index - 1) * 100,
            index * 100,
            (index + 1) * 100,
        ];

        const scale = scrollX.interpolate({
            inputRange,
            outputRange: [0.9, 1.1, 0.9],
            extrapolate: 'clamp',
        });

        const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.7, 1, 0.7],
            extrapolate: 'clamp',
        });

        return (
            <Animated.View style={{ transform: [{ scale }], opacity }}>
                <TouchableOpacity
                    style={[
                        styles.categoryItem,
                        selectedCategory === item.id && styles.selectedCategoryItem
                    ]}
                    onPress={() => setSelectedCategory(item.id)}
                >
                    <Text style={styles.categoryIcon}>{item.icon}</Text>
                    <Text
                        style={[
                            styles.categoryText,
                            selectedCategory === item.id && styles.selectedCategoryText
                        ]}
                    >
                        {item.name}
                    </Text>
                </TouchableOpacity>
            </Animated.View>
        );
    };

    const renderContentItem = ({ item }) => (
        <View style={styles.contentItem}>
            <View style={styles.contentTextContainer}>
                <Text style={styles.contentTitle}>{item.title}</Text>
                <Text style={styles.contentDescription}>{item.description}</Text>
            </View>
            <View style={styles.arrowContainer}>
                <Text style={styles.arrow}>→</Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.header}>
                <Text style={styles.headerTitle}>分类浏览</Text>
            </View>

            <View style={styles.categoryContainer}>
                <Animated.FlatList
                    data={categories}
                    renderItem={renderCategoryItem}
                    keyExtractor={item => item.id}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoryList}
                    onScroll={Animated.event(
                        [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                        { useNativeDriver: true }
                    )}
                    scrollEventThrottle={16}
                />
            </View>

            <View style={styles.contentContainer}>
                <Text style={styles.contentTitle}>
                    {categories.find(cat => cat.id === selectedCategory)?.name}内容
                </Text>
                <FlatList
                    data={contentData[selectedCategory]}
                    renderItem={renderContentItem}
                    keyExtractor={item => item.id}
                    showsVerticalScrollIndicator={false}
                />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    header: {
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
        backgroundColor: 'white',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },
    categoryContainer: {
        backgroundColor: 'white',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    categoryList: {
        paddingHorizontal: 12,
    },
    categoryItem: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 16,
        paddingVertical: 8,
        marginHorizontal: 6,
        borderRadius: 20,
        backgroundColor: '#f0f0f0',
    },
    selectedCategoryItem: {
        backgroundColor: '#6200ee',
    },
    categoryIcon: {
        fontSize: 24,
        marginBottom: 4,
    },
    categoryText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#666',
    },
    selectedCategoryText: {
        color: 'white',
        fontWeight: 'bold',
    },
    contentContainer: {
        flex: 1,
        padding: 16,
    },
    contentTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 16,
        color: '#333',
    },
    contentItem: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    contentTextContainer: {
        flex: 1,
    },
    contentTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
        color: '#333',
    },
    contentDescription: {
        fontSize: 14,
        color: '#666',
    },
    arrowContainer: {
        paddingLeft: 8,
    },
    arrow: {
        fontSize: 20,
        color: '#6200ee',
        fontWeight: 'bold',
    },
});

export default CategoryList;