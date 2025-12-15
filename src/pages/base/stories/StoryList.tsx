import React, { Component } from 'react';
import {
    View,
    ScrollView,
    StyleSheet,
    Image,
    Text,
    TouchableOpacity
} from 'react-native';
import { Card, Button, Icon, Header } from 'react-native-elements';

// 故事数据
const storyData = [
    {
        id: 1,
        title: '成语故事',
        category: '成语',
        image: require('../../../assets/images/story/chengyugushi.jpg'),
        description: '中国传统成语背后的故事与智慧',
        color: '#FF6B6B'
    },
    {
        id: 2,
        title: '寓言故事',
        category: '寓言',
        image: require('../../../assets/images/story/yuyangushi.jpg'),
        description: '蕴含深刻道理的精短故事',
        color: '#4ECDC4'
    },
    {
        id: 3,
        title: '格林童话',
        category: '童话',
        image: require('../../../assets/images/story/gelintonghua.jpg'),
        description: '经典的格林兄弟童话故事集',
        color: '#45B7D1'
    },
    {
        id: 4,
        title: '安徒生童话',
        category: '童话',
        image: require('../../../assets/images/story/antushengtonghua.png'),
        description: '安徒生的经典童话作品',
        color: '#96CEB4'
    },
    {
        id: 5,
        title: '神话故事',
        category: '神话',
        image: require('../../../assets/images/story/shenhuagushi.jpg'),
        description: '古代神话传说与民间故事',
        color: '#FFEAA7'
    },
    {
        id: 6,
        title: '睡前故事',
        category: '儿童',
        image: require('../../../assets/images/story/shuiqiangushi.jpg'),
        description: '温馨的儿童睡前故事',
        color: '#DDA0DD'
    }
];

interface Props {
    navigation: any,
}

interface State {
    stories:any,
}

class StoryList extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            stories: storyData,
        };
    }

    // 处理故事点击
    handleStoryPress = (story:any) => {
        // 这里可以导航到故事详情页
        this.props.navigation.navigate('IdiomStoriesList', { story });
    };

    renderStoryCard = (story:any) => {
        return (
            <Card
                key={story.id}
                containerStyle={styles.cardContainer}
                wrapperStyle={styles.cardWrapper}
            >
                <TouchableOpacity onPress={() => this.handleStoryPress(story)}>
                    <Image
                        source={story.image}
                        style={styles.storyImage}
                        resizeMode="cover"
                    />
                </TouchableOpacity>

                <View style={styles.cardContent}>
                    <Text style={styles.storyTitle}>{story.title}</Text>
                    <Text style={styles.storyDescription}>{story.description}</Text>

                    <View style={styles.cardFooter}>
                        <Button
                            title="阅读故事"
                            type="outline"
                            buttonStyle={styles.readButton}
                            titleStyle={styles.readButtonText}
                            onPress={() => this.handleStoryPress(story)}
                            icon={
                                <Icon
                                    name="book-open"
                                    type="feather"
                                    size={16}
                                    color="#4ECDC4"
                                    style={{ marginRight: 5 }}
                                />
                            }
                        />
                        <Text></Text>
                    </View>
                </View>
            </Card>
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
                        text: '故事大全',
                        style: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
                    }}
                    backgroundColor="#8B4513"
                />
                <ScrollView
                    style={styles.scrollView}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.storiesContainer}>
                        {this.state.stories.map((story:any) => this.renderStoryCard(story))}
                    </View>
                </ScrollView>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    scrollView: {
        flex: 1,
    },
    storiesContainer: {
        padding: 5,
        marginBottom: 25,
    },
    cardContainer: {
        borderRadius: 15,
        padding: 0,
        borderWidth: 0,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    cardWrapper: {
        padding: 0,
    },
    storyImage: {
        width: '100%',
        height: 210,
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
    },
    cardContent: {
        padding: 15,
    },
    storyTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    storyDescription: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
        marginBottom: 15,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#EEE',
        paddingTop: 15,
    },
    readButton: {
        borderColor: '#4ECDC4',
        borderWidth: 1.5,
        borderRadius: 8,
        paddingHorizontal: 20,
    },
    readButtonText: {
        color: '#4ECDC4',
        fontSize: 14,
        fontWeight: '600',
    },
    shareButtonText: {
        color: '#999',
        fontSize: 14,
    },
});

export default StoryList;