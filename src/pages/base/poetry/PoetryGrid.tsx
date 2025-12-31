import React, { Component } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Dimensions,
    TouchableOpacity,
    Image
} from 'react-native';
import { Card, Icon, Header } from 'react-native-elements';
import { CLASSIC_POETRY } from '../../../constant/constants';

const { width } = Dimensions.get('window');
const COLUMNS = 2;
const ITEM_WIDTH = (width - 30) / COLUMNS; // 减去左右padding

interface Props {
    theme: any,
    navigation: any,
    route: any,
}

interface State {
    categories: any,
}

class PoetryGrid extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            categories: [
                {
                    id: 1,
                    title: '诗经',
                    count: '305首',
                    description: '中国最早的诗歌总集',
                    icon: require('../../../assets/images/poetry/shijing.png'),
                    color: '#FF6B6B'
                },
                {
                    id: 9,
                    title: '论语',
                    count: '20篇',
                    description: '孔子及其弟子言行录',
                    icon: require('../../../assets/images/poetry/lunyu.png'),
                    color: '#4ECDC4'
                },
                {
                    id: 2,
                    title: '尚书',
                    count: '58篇',
                    description: '上古历史文献汇编',
                    icon: require('../../../assets/images/poetry/shangshu.png'),
                    color: '#4ECDC4'
                },
                {
                    id: 3,
                    title: '唐诗',
                    count: '5.5万首',
                    description: '唐代诗歌精华',
                    icon: require('../../../assets/images/poetry/tangshi.png'),
                    color: '#45B7D1'
                },
                {
                    id: 4,
                    title: '唐词',
                    count: '2千首',
                    description: '唐代词作品',
                    icon: require('../../../assets/images/poetry/tangci.png'),
                    color: '#96CEB4'
                },
                {
                    id: 5,
                    title: '宋诗',
                    count: '27万首',
                    description: '宋代诗歌作品',
                    icon: require('../../../assets/images/poetry/songshi.png'),
                    color: '#FFEAA7'
                },
                {
                    id: 6,
                    title: '宋词',
                    count: '2万首',
                    description: '宋代词作巅峰',
                    icon: require('../../../assets/images/poetry/songci.png'),
                    color: '#DDA0DD'
                },
                {
                    id: 7,
                    title: '元曲',
                    count: '4千首',
                    description: '元代戏曲歌曲',
                    icon: require('../../../assets/images/poetry/yuanqu.png'),
                    color: '#98D8C8'
                },
                {
                    id: 8,
                    title: '其他诗词',
                    count: '10万+',
                    description: '其他朝代诗词',
                    icon: require('../../../assets/images/poetry/qita.png'),
                    color: '#F7DC6F'
                }
            ],
        };
    }

    handleItemPress = (category:any) => {
        // 这里可以添加导航到详情页的逻辑
        this.props.navigation.navigate("PoetryList",{
            category
        })
    };

    renderCategoryItem = (category:any) => {
        return (
            <TouchableOpacity
                key={category.id}
                style={styles.itemContainer}
                onPress={() => this.handleItemPress(category)}
                activeOpacity={0.7}
            >
                <Card containerStyle={[
                    styles.card,
                    // { borderColor: category.color }
                ]}>
                    <View style={[styles.iconContainer, { backgroundColor: `${category.color}20` }]}>
                        <Image source={category.icon} style={styles.iconImage} />
                    </View>

                    <Text style={styles.title} numberOfLines={1}>
                        {category.title}
                    </Text>

                    <Text style={styles.count} numberOfLines={1}>
                        {category.count}
                    </Text>

                    <Text style={styles.description} numberOfLines={2}>
                        {category.description}
                    </Text>
                </Card>
            </TouchableOpacity>
        );
    };

    render() {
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
                        text: "诗词歌赋",
                        style: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
                    }}
                    backgroundColor="#8B4513"
                />
                <ScrollView
                    contentContainerStyle={styles.gridContainer}
                    showsVerticalScrollIndicator={false}
                >
                    {this.state.categories.map((category:any) =>
                        this.renderCategoryItem(category)
                    )}
                </ScrollView>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
    },
    header: {
        paddingHorizontal: 20,
        paddingBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
        marginBottom: 10,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2C3E50',
        textAlign: 'center',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#7F8C8D',
        textAlign: 'center',
        marginTop: 5,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 15,
        paddingTop: 15,
        paddingBottom: 40,
    },
    itemContainer: {
        width: ITEM_WIDTH,
        paddingHorizontal: 5,
        paddingVertical: 5,
    },
    card: {
        margin: 0,
        padding: 0,
        paddingHorizontal: 10,
        paddingTop: 10,
        paddingBottom: 10,
        borderRadius: 12,
        borderWidth: 1,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        alignItems: 'center',
    },
    iconContainer: {
        width: (width - 100) / 2,
        height: (width - 100) / 2,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
        overflow: 'hidden',
    },
    iconImage: {
        width: (width-110)/2,
        height: (width - 110) / 2,
        resizeMode: 'contain',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2C3E50',
        textAlign: 'center',
        marginBottom: 3,
    },
    count: {
        fontSize: 13,
        fontWeight: '600',
        color: '#E74C3C',
        textAlign: 'center',
        marginBottom: 5,
    },
    description: {
        fontSize: 12,
        color: '#7F8C8D',
        textAlign: 'center',
        lineHeight: 16,
    },
});

export default PoetryGrid;