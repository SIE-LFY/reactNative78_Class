import React, { Component } from 'react';
import {
    View,
    ScrollView,
    StyleSheet,
    Dimensions,
    Animated,
    Easing,
    TouchableOpacity
} from 'react-native';
import {
    Text,
    Card,
    Icon,
    Header,
} from 'react-native-elements';
import * as Animatable from 'react-native-animatable';
import StoryBgDecoration from './StoryBgDecoration'

interface Props {
    theme: any,
    navigation: any,
    route: any,
}

interface State {
    idiomStoryInfo: any,
    title: any,
    scaleValue: Animated.Value,
    bounceValue: Animated.Value,
}

class IdiomStoryDetail extends Component<Props, State> {
    constructor(props: Props) {
        super(props);

        this.state = {
            idiomStoryInfo: this.props.route?.params?.idiomStoryInfo || {},
            title: this.props.route?.params?.idiomStoryInfo?.idiom || '故事详情',
            scaleValue: new Animated.Value(0),
            bounceValue: new Animated.Value(1),
        };
    }

    componentDidMount() {
        this.startAnimations();
    }

    startAnimations = () => {
        // 卡片缩放动画
        Animated.spring(this.state.scaleValue, {
            toValue: 1,
            friction: 8,
            tension: 40,
            useNativeDriver: true,
        }).start();

        // 标签弹性动画
        Animated.loop(
            Animated.sequence([
                Animated.timing(this.state.bounceValue, {
                    toValue: 1.1,
                    duration: 500,
                    easing: Easing.elastic(1.5),
                    useNativeDriver: true,
                }),
                Animated.timing(this.state.bounceValue, {
                    toValue: 1,
                    duration: 500,
                    easing: Easing.elastic(1),
                    useNativeDriver: true,
                }),
            ]),
            { iterations: -1 }
        ).start();
    };

    // 渲染标签 - 带有卡通效果
    renderTags = (tags: any) => {
        if (!tags) return null;

        return tags.map((tag: any, index: number) => {
            return (
                <Animated.View
                    key={"tag_"+index}
                    style={[
                        styles.tag,
                    ]}
                >
                    <Text style={styles.tagText}>{tag}</Text>
                </Animated.View>
            )
        });

        // return tags.map((tag: any, index: number) => {
        //     const translateY = this.state.bounceValue.interpolate({
        //         inputRange: [1, 1.1],
        //         outputRange: [0, -3],
        //     });

        //     return (
        //         <Animated.View
        //             key={index}
        //             style={[
        //                 styles.tag,
        //                 {
        //                     transform: [
        //                         { translateY },
        //                         { scale: this.state.bounceValue }
        //                     ]
        //                 }
        //             ]}
        //         >
        //             <Text style={styles.tagText}>🏷️ {tag}</Text>
        //         </Animated.View>
        //     );
        // });
    };

    // 卡通标题组件
    renderCartoonTitle = () => (
        <Animatable.View
            animation="bounceIn"
            duration={1000}
            style={styles.titleContainer}
        >
            <View style={styles.titleBackground}>
                <Text style={styles.cartoonTitle}>{this.state.idiomStoryInfo.idiom}</Text>
                <View style={styles.titleUnderline} />
            </View>
        </Animatable.View>
    );

    render() {
        const scale = {
            transform: [{ scale: this.state.scaleValue }]
        };

        return (
            <View style={styles.container}>
                {/* 卡通装饰背景 */}
                <StoryBgDecoration title={this.state.title} navigation={this.props.navigation} />

                <ScrollView
                    style={styles.scrollView}
                    showsVerticalScrollIndicator={false}
                >
                    <Animated.View style={[styles.mainCard, scale]}>
                        {/* 卡通标题 */}
                        {this.renderCartoonTitle()}

                        <View style={styles.contentContainer}>
                            {/* 基本信息卡片 */}
                            <View style={styles.detailRow}>
                                <Text style={styles.detailLabel}>拼音：</Text>
                                <Text style={styles.detailValue}>{this.state.idiomStoryInfo.pinyin}</Text>
                            </View>

                            <View style={styles.detailRow}>
                                <Text style={styles.detailLabel}>含义：</Text>
                                <Text style={styles.detailValue}>{this.state.idiomStoryInfo.meaning}</Text>
                            </View>

                            <View style={styles.detailRow}>
                                <Text style={styles.detailLabel}>出处：</Text>
                                <Text style={styles.detailValue}>{this.state.idiomStoryInfo.source_dynasty}</Text>
                            </View>

                            <View style={styles.detailRow}>
                                <Text style={[styles.detailLabel, {marginTop:3,}]}>英文翻译：</Text>
                                <Text style={[styles.detailValue, { fontStyle: 'italic', }]}>{this.state.idiomStoryInfo.english_translation}</Text>
                            </View>

                            {/* 成语故事 */}
                            {this.state.idiomStoryInfo.story && (
                                <Animatable.View
                                    animation="fadeInUp"
                                    delay={300}
                                    style={styles.storySection}
                                >
                                    <View style={styles.sectionHeader}>
                                        <Text style={styles.sectionTitle}>成语故事</Text>
                                    </View>
                                    <View style={styles.storyContent}>
                                        <Text style={styles.storyText}>
                                            {this.state.idiomStoryInfo.story}
                                        </Text>
                                        <View style={styles.storyDecoration} />
                                    </View>
                                </Animatable.View>
                            )}

                            {/* 寓意 */}
                            {this.state.idiomStoryInfo.moral && (
                                <Animatable.View
                                    animation="fadeInUp"
                                    delay={400}
                                    style={styles.moralSection}
                                >
                                    <View style={styles.sectionHeader}>
                                        <Text style={styles.sectionTitle}>寓 意</Text>
                                    </View>
                                    <Text style={styles.moralText}>
                                        {this.state.idiomStoryInfo.moral}
                                    </Text>
                                </Animatable.View>
                            )}

                            {/* 标签 */}
                            {this.state.idiomStoryInfo.tags && (
                                <Animatable.View
                                    animation="fadeInUp"
                                    delay={500}
                                    style={styles.tagsSection}
                                >
                                    <View>
                                        <Text style={styles.detailLabel}>标签：</Text>
                                    </View>
                                    <View style={styles.tagsContainer}>
                                        {this.renderTags(this.state.idiomStoryInfo.tags)}
                                    </View>
                                </Animatable.View>
                            )}

                            {/* 底部装饰 */}
                            <View style={styles.bottomDecoration}>
                                <Text style={styles.bottomText}>🎉 学习成语，传承文化 🎉</Text>
                            </View>
                        </View>
                    </Animated.View>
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
        paddingHorizontal: 15,
        paddingTop: 20,
    },
    mainCard: {
        backgroundColor: 'white',
        borderRadius: 30,
        padding: 15,
        marginBottom: 30,
        shadowColor: '#FF9966',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 10,
        borderWidth: 3,
        borderColor: '#FFE4B5',
        overflow: 'hidden',
    },
    titleContainer: {
        alignItems: 'center',
        marginBottom: 5,
    },
    titleBackground: {
        paddingBottom: 8,
        borderRadius: 20,
        alignItems: 'center',
    },
    cartoonTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#D2691E',
        textAlign: 'center',
        letterSpacing: 1,
    },
    titleUnderline: {
        width: 120,
        height: 4,
        backgroundColor: '#FF9966',
        borderRadius: 2,
        marginTop: 5,
    },
    contentContainer: {
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
    },
    sectionIcon: {
        fontSize: 22,
        marginRight: 10,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FF6347',
        marginBottom: 8,
    },
    storySection: {
        backgroundColor: '#FFF5EE',
        borderRadius: 25,
        paddingHorizontal: 15,
        paddingTop: 20,
        paddingBottom: 25,
        marginBottom: 15,
        borderWidth: 3,
        borderColor: '#FFDAB9',
        marginTop: 10,
    },
    storyContent: {
        position: 'relative',
    },
    storyText: {
        fontSize: 16,
        color: '#654321',
        lineHeight: 26,
        textAlign: 'justify',
        letterSpacing: 0.5,
        fontWeight: '500',
    },
    storyDecoration: {
        position: 'absolute',
        bottom: -10,
        right: -10,
        width: 30,
        height: 30,
        borderWidth: 3,
        borderColor: '#FF9966',
        borderTopRightRadius: 15,
        borderBottomLeftRadius: 15,
    },
    moralSection: {
        backgroundColor: '#F0F8FF',
        borderRadius: 25,
        paddingHorizontal: 15,
        paddingTop: 20,
        paddingBottom: 25,
        marginBottom: 20,
        borderWidth: 3,
        borderColor: '#87CEEB',
    },
    moralText: {
        fontSize: 16,
        color: '#4682B4',
        lineHeight: 24,
        fontStyle: 'italic',
        fontWeight: '500',
        paddingLeft: 5,
    },
    tagsSection: {
        marginBottom: 30,
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 5,
    },
    tag: {
        backgroundColor: '#FF9966',
        borderRadius: 20,
        paddingHorizontal: 15,
        paddingVertical: 8,
        margin: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 4,
    },
    tagText: {
        color: '#fff',
        fontSize: 13,
        fontWeight: 'bold',
    },
    bottomDecoration: {
        backgroundColor: '#FFE4B5',
        borderRadius: 20,
        paddingVertical: 15,
        marginTop: 20,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#FF9966',
    },
    bottomText: {
        fontSize: 14,
        color: '#D2691E',
        fontWeight: 'bold',
    },
    detailRow: {
        flexDirection: 'row',
        marginBottom: 8,
        alignItems: 'flex-start',
    },
    detailLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        width: 80,
    },
    detailValue: {
        fontSize: 16,
        color: '#555',
        flex: 1,
        lineHeight: 22,
    },
});

export default IdiomStoryDetail;