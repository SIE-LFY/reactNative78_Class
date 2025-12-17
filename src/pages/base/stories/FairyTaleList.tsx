import React from 'react';
import {
    StyleSheet,
    View,
    ScrollView,
    Text,
    SafeAreaView,
    TouchableOpacity
} from 'react-native';
import { ListItem, Avatar, Icon } from 'react-native-elements';
import StoryBgDecoration from './StoryBgDecoration';

interface Props {
    navigation: any,
}

interface State {
    fairyTales: any,
}

class FairyTaleList extends React.Component<Props, State>  {
    constructor(props: Props) {
        super(props);

        this.state = {
            fairyTales: [
                {
                    id: 1,
                    title: '小红帽',
                    author: '格林兄弟',
                    description: '一个关于小女孩和大灰狼的经典故事',
                    icon: 'book',
                    color: '#e74c3c',
                    readTime: 15
                },
                {
                    id: 2,
                    title: '灰姑娘',
                    author: '格林兄弟',
                    description: '从灰姑娘到公主的奇幻转变',
                    icon: 'glass-slipper',
                    color: '#9b59b6',
                    readTime: 20
                },
                {
                    id: 3,
                    title: '白雪公主',
                    author: '格林兄弟',
                    description: '与七个小矮人的森林冒险',
                    icon: 'apple',
                    color: '#e74c3c',
                    readTime: 25
                },
                {
                    id: 4,
                    title: '青蛙王子',
                    author: '格林兄弟',
                    description: '一个吻改变命运的神奇故事',
                    icon: 'frog',
                    color: '#2ecc71',
                    readTime: 12
                },
                {
                    id: 5,
                    title: '睡美人',
                    author: '格林兄弟',
                    description: '百年的沉睡与真爱的觉醒',
                    icon: 'bed',
                    color: '#3498db',
                    readTime: 18
                },
                {
                    id: 6,
                    title: '汉塞尔与格蕾特',
                    author: '格林兄弟',
                    description: '兄妹智斗森林女巫',
                    icon: 'home',
                    color: '#f39c12',
                    readTime: 22
                },
                {
                    id: 7,
                    title: '莴苣姑娘',
                    author: '格林兄弟',
                    description: '高塔上的长发公主',
                    icon: 'hair-cut',
                    color: '#1abc9c',
                    readTime: 15
                },
                {
                    id: 8,
                    title: '狼和七只小羊',
                    author: '格林兄弟',
                    description: '小山羊的智慧与勇气',
                    icon: 'wolf',
                    color: '#95a5a6',
                    readTime: 10
                },
                {
                    id: 9,
                    title: '勇敢的小裁缝',
                    author: '格林兄弟',
                    description: '一下打死七个的英雄',
                    icon: 'scissors',
                    color: '#e67e22',
                    readTime: 16
                },
                {
                    id: 10,
                    title: '糖果屋',
                    author: '格林兄弟',
                    description: '用智慧逃离巫婆的糖果陷阱',
                    icon: 'candy',
                    color: '#e74c3c',
                    readTime: 20
                }
            ]
        };
    }

    handleStoryPress = (story) => {
        this.props.navigation.navigate("FairyTaleDetail")
    };

    renderHeader() {
        return (
            <View style={styles.header}>
                <Icon
                    name="book-open-variant"
                    type="material-community"
                    size={40}
                    color="#8B4513"
                />
                <Text style={styles.headerTitle}>格林童话故事集</Text>
                <Text style={styles.headerSubtitle}>经典永流传的童话故事</Text>
                <Text style={styles.storyCount}>
                    共 {this.state.fairyTales.length} 个故事
                </Text>
            </View>
        );
    }

    renderStoryItem = (item, index) => {
        return (
            <ListItem
                key={item.id}
                bottomDivider
                onPress={() => this.handleStoryPress(item)}
                containerStyle={styles.listItem}
            >
                <Avatar
                    rounded
                    icon={{
                        name: item.icon,
                        type: 'material-community',
                        color: 'white'
                    }}
                    containerStyle={{ backgroundColor: item.color }}
                    size="medium"
                />
                <ListItem.Content>
                    <ListItem.Title style={styles.storyTitle}>
                        {item.title}
                    </ListItem.Title>
                    <Text style={styles.storyDescription} numberOfLines={2}>
                        {item.description}
                    </Text>
                </ListItem.Content>
                <ListItem.Chevron
                    size={20}
                    color="#8B4513"
                />
            </ListItem>
        );
    };

    render() {
        return (
            <View style={styles.container}>
                <StoryBgDecoration title={'格林童话'} navigation={this.props.navigation} />
                <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                    <View style={styles.storyList}>
                        {this.state.fairyTales.map(this.renderStoryItem)}
                    </View>
                </ScrollView>
                <View style={{height:20,}}></View>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFAF0',
    },
    header: {
        backgroundColor: '#FAF3E0',
        padding: 20,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#E8D8B6',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#8B4513',
        marginTop: 10,
        marginBottom: 5,
    },
    headerSubtitle: {
        fontSize: 16,
        color: '#A0522D',
        marginBottom: 10,
    },
    storyCount: {
        fontSize: 14,
        color: '#D2691E',
        backgroundColor: '#FFEBCD',
        paddingHorizontal: 15,
        paddingVertical: 5,
        borderRadius: 15,
        fontWeight: '500',
    },
    scrollView: {
        flex: 1,
    },
    storyList: {
        backgroundColor: '#fff',
    },
    listItem: {
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    storyTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2C3E50',
        marginBottom: 2,
    },
    storyAuthor: {
        fontSize: 14,
        color: '#7F8C8D',
        marginBottom: 5,
    },
    storyDescription: {
        fontSize: 14,
        color: '#34495E',
        lineHeight: 20,
        marginBottom: 8,
    },
    storyMeta: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 15,
    },
    metaText: {
        fontSize: 12,
        color: '#666',
        marginLeft: 4,
    },
    footer: {
        padding: 20,
        alignItems: 'center',
        backgroundColor: '#F8F9FA',
        marginTop: 10,
        borderTopWidth: 1,
        borderTopColor: '#E9ECEF',
    },
    footerText: {
        fontSize: 14,
        color: '#6C757D',
        textAlign: 'center',
        marginBottom: 5,
    },
    footerSubtext: {
        fontSize: 12,
        color: '#ADB5BD',
        fontStyle: 'italic',
    },
});

export default FairyTaleList;