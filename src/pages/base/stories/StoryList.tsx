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
import StoryBgDecoration from './StoryBgDecoration'

// 故事数据
const storyData = [
    {
        id: 1,
        title: '成语故事',
        category: '成语',
        image: require('../../../assets/images/story/chengyugushi.jpg'),
        description: '中国传统成语背后的故事与智慧',
        color: '#FF6B6B',
        url:'IdiomStoriesList',
    },
    {
        id: 2,
        title: '寓言故事',
        category: '寓言',
        image: require('../../../assets/images/story/yuyangushi.jpg'),
        description: '蕴含深刻道理的精短故事',
        color: '#4ECDC4',
        url: 'FairyTaleList',
    },
    {
        id: 3,
        title: '格林童话',
        category: '童话',
        image: require('../../../assets/images/story/gelintonghua.jpg'),
        description: '《格林童话》产生于十九世纪初，是由德国著名语言学家，雅格·格林和威廉·格林兄弟收集、整理、加工完成的德国民间文学。它是世界童话的经典之作，自问世以来，在世界各地影响十分广泛。格林兄弟以其丰富的想象、优美的语言给孩子们讲述了一个个神奇而又浪漫的童话故事。在国内，日本，台湾也有根据《格林童话》创作的故事集。',
        color: '#45B7D1',
        url: 'FairyTaleList',
    },
    {
        id: 4,
        title: '安徒生童话',
        category: '童话',
        image: require('../../../assets/images/story/antushengtonghua.jpg'),
        description: '安徒生童话是丹麦作家安徒生的童话作品，也是世界上最有名的童话作品集之一。他最著名的童话故事有《海的女儿》、《小锡兵》、《冰雪女王》、《拇指姑娘》、《卖火柴的小女孩》、《丑小鸭》和《红鞋》等。尽管创作体裁属于童话，但是其中蕴含了丰富的人生哲理。',
        color: '#96CEB4',
        url: 'FairyTaleList',
    },
    {
        id: 5,
        title: '中国神话故事',
        category: '神话',
        image: require('../../../assets/images/story/shenhuagushi.jpg'),
        description: '古代神话传说与民间故事',
        color: '#FFEAA7',
        url: 'FairyTaleList',
    },
    {
        id: 6,
        title: '一千零一夜',
        category: '童话',
        image: require('../../../assets/images/story/yiqianlingyiye.png'),
        description: '一千零一夜又名天方夜谭，目录共有20个故事集组成，最著名的当属阿里巴巴与四十大盗、阿拉丁和神灯一千零一夜童话故事。',
        color: '#96CEB4',
        url: 'FairyTaleList',
    },
    {
        id: 7,
        title: '睡前故事',
        category: '儿童',
        image: require('../../../assets/images/story/shuiqiangushi.jpg'),
        description: '温馨的儿童睡前故事',
        color: '#DDA0DD',
        url: 'FairyTaleList',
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
        this.props.navigation.navigate(story.url, { story });
    };

    renderStoryCard = (story:any) => {
        return (
            <Card
                key={"story_"+story.id}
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
                    <Text numberOfLines={2} style={styles.storyDescription}>{story.description}</Text>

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
                {/* 卡通装饰背景 */}
                <StoryBgDecoration title={'故事大全'} navigation={this.props.navigation} />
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
        backgroundColor: '#FFFAF0', // 柔和的米白色背景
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
        overflow: 'hidden',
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
        overflow: 'hidden',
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