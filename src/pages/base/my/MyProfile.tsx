// import React, { Component } from 'react';
// import {
//     View,
//     ScrollView,
//     StyleSheet,
//     Dimensions,
//     StatusBar,
//     Text,
//     Image
// } from 'react-native';
// import {
//     Card,
//     Avatar,
//     Badge,
//     Icon,
//     Divider
// } from 'react-native-elements';

// const { width, height } = Dimensions.get('window');

// interface Props {
//     theme: any,
//     navigation: any,
// }

// interface State {
//     userInfo: any,
//     stats: any,
//     recentActivities: any,
// }

// class PersonalPage extends Component<Props, State> {
//     constructor(props: Props) {
//         super(props);
//         this.state = {
//             userInfo: {
//                 name: '墨染书香',
//                 avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=400',
//                 level: '翰林学士',
//                 points: 2850
//             },
//             stats: {
//                 readArticles: 0,
//                 collectedBooks: 0,
//                 answeredQuestions: 0,
//                 wrongQuestions: 0,
//             },
//             recentActivities: [
//                 { id: 1, type: 'article', title: '《诗经》中的情感表达', time: '2小时前' },
//                 { id: 2, type: 'book', title: '收藏《古文观止》', time: '昨日' },
//                 { id: 3, type: 'quiz', title: '完成诗词大会挑战', time: '3日前' }
//             ]
//         };
//     }

//     renderHeader = () => {
//         const { userInfo } = this.state;

//         return (
//             <Card containerStyle={styles.headerCard}>
//                 <View style={styles.headerContent}>
//                     <Avatar
//                         rounded
//                         size="large"
//                         source={{ uri: userInfo.avatar }}
//                         containerStyle={styles.avatar}
//                         avatarStyle={{ borderWidth: 2, borderColor: '#8B7355' }}
//                     />
//                     <View style={styles.userInfo}>
//                         <Text style={styles.userName}>{userInfo.name}</Text>
//                         <View style={styles.levelContainer}>
//                             <Text style={styles.levelText}>{userInfo.level}</Text>
//                             <View style={styles.pointsContainer}>
//                                 <Icon name="star" type="feather" size={14} color="#D4AF37" />
//                                 <Text style={styles.pointsText}>{userInfo.points}</Text>
//                             </View>
//                         </View>
//                     </View>
//                 </View>
//             </Card>
//         );
//     };

//     renderStatCard = (title:any, count:any, iconName:any, color:any, subtitle:any) => {
//         return (
//             <Card containerStyle={[styles.statCard, { borderLeftColor: color }]}>
//                 <View style={styles.statContent}>
//                     <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
//                         <Icon
//                             name={iconName}
//                             type="feather"
//                             size={24}
//                             color={color}
//                         />
//                     </View>
//                     <View style={styles.statTextContainer}>
//                         <Text style={styles.statCount}>{count}</Text>
//                         <Text style={styles.statTitle}>{title}</Text>
//                         {subtitle && <Text style={styles.statSubtitle}>{subtitle}</Text>}
//                     </View>
//                 </View>
//             </Card>
//         );
//     };

//     renderStatsGrid = () => {
//         const { stats } = this.state;

//         return (
//             <View style={styles.statsGrid}>
//                 <View style={styles.row}>
//                     {this.renderStatCard('已读文章', stats.readArticles, 'book-open', '#8B4513', '')}
//                     {this.renderStatCard('收藏书籍', stats.collectedBooks, 'bookmark', '#8B7355', '')}
//                 </View>
//                 <View style={styles.row}>
//                     {this.renderStatCard('已答题数', stats.answeredQuestions, 'edit', '#556B2F', '')}
//                     {this.renderStatCard('错题记录', stats.wrongQuestions, 'alert-circle', '#8B0000', '')}
//                 </View>
//             </View>
//         );
//     };

//     renderActivityItem = (activity:any, index:number) => {
//         const iconMap:any = {
//             article: { name: 'file-text', color: '#8B4513' },
//             book: { name: 'book', color: '#8B7355' },
//             quiz: { name: 'award', color: '#556B2F' }
//         };

//         const icon = iconMap[activity.type];

//         return (
//             <View key={activity.id}>
//                 <View style={styles.activityItem}>
//                     <View style={[styles.activityIcon, { backgroundColor: icon.color + '20' }]}>
//                         <Icon
//                             name={icon.name}
//                             type="feather"
//                             size={20}
//                             color={icon.color}
//                         />
//                     </View>
//                     <View style={styles.activityContent}>
//                         <Text style={styles.activityTitle}>{activity.title}</Text>
//                         <Text style={styles.activityTime}>{activity.time}</Text>
//                     </View>
//                     <Icon
//                         name="chevron-right"
//                         type="feather"
//                         size={20}
//                         color="#8B7355"
//                     />
//                 </View>
//                 {index < this.state.recentActivities.length - 1 && (
//                     <Divider color="#F5F1E8" />
//                 )}
//             </View>
//         );
//     };

//     renderRecentActivities = () => {
//         return (
//             <Card containerStyle={styles.activitiesCard}>
//                 <View style={styles.sectionHeader}>
//                     <Text style={styles.sectionTitle}>近期动态</Text>
//                 </View>
//                 <Divider color="#F5F1E8" />
//                 {this.state.recentActivities.map(this.renderActivityItem)}
//             </Card>
//         );
//     };

//     renderDecoration = () => {
//         return (
//             <>
//                 {/* 顶部装饰线条 */}
//                 <View style={styles.topDecoration}>
//                     <View style={styles.decorationLine} />
//                     <Icon name="book-open" type="feather" size={20} color="#8B7355" />
//                     <View style={styles.decorationLine} />
//                 </View>

//                 {/* 底部装饰 */}
//                 <View style={styles.bottomDecoration}>
//                     <Text style={styles.decorationText}>腹有诗书气自华</Text>
//                 </View>
//             </>
//         );
//     };

//     render() {
//         return (
//             <View style={styles.container}>
//                 <StatusBar backgroundColor="#F5F1E8" barStyle="dark-content" />
//                 <ScrollView
//                     style={styles.scrollView}
//                     showsVerticalScrollIndicator={false}
//                 >
//                     {this.renderHeader()}
//                     {this.renderStatsGrid()}
//                     {this.renderRecentActivities()}
//                     {this.renderDecoration()}
//                 </ScrollView>
//             </View>
//         );
//     }
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: '#F5F1E8',
//     },
//     scrollView: {
//         flex: 1,
//     },
//     topDecoration: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'center',
//         paddingTop: 10,
//     },
//     decorationLine: {
//         width: 40,
//         height: 1,
//         backgroundColor: '#8B7355',
//         marginHorizontal: 15,
//     },
//     headerCard: {
//         backgroundColor: '#FFFFFF',
//         borderRadius: 15,
//         borderWidth: 1,
//         borderColor: '#E8DFCA',
//         marginHorizontal: 15,
//         marginBottom: 5,
//         padding: 20,
//         shadowColor: '#8B7355',
//         shadowOffset: { width: 0, height: 2 },
//         shadowOpacity: 0.1,
//         shadowRadius: 6,
//         elevation: 3,
//     },
//     headerContent: {
//         flexDirection: 'row',
//         alignItems: 'center',
//     },
//     avatar: {
//         marginRight: 15,
//     },
//     userInfo: {
//         flex: 1,
//     },
//     userName: {
//         fontSize: 24,
//         fontWeight: 'bold',
//         color: '#5D4037',
//         fontFamily: 'System',
//         marginBottom: 4,
//     },
//     levelContainer: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'space-between',
//     },
//     levelText: {
//         fontSize: 16,
//         color: '#8B7355',
//         fontFamily: 'System',
//         fontStyle: 'italic',
//     },
//     pointsContainer: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         backgroundColor: '#FFF8E1',
//         paddingHorizontal: 10,
//         paddingVertical: 4,
//         borderRadius: 12,
//     },
//     pointsText: {
//         fontSize: 14,
//         color: '#D4AF37',
//         marginLeft: 4,
//         fontWeight: '600',
//     },
//     statsGrid: {
//         paddingHorizontal: 15,
//         marginBottom: 5,
//     },
//     row: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         marginBottom: 5,
//     },
//     statCard: {
//         flex: 1,
//         marginHorizontal: 5,
//         borderRadius: 12,
//         borderWidth: 1,
//         borderColor: '#E8DFCA',
//         backgroundColor: '#FFFFFF',
//         borderLeftWidth: 4,
//         padding: 15,
//         shadowColor: '#8B7355',
//         shadowOffset: { width: 0, height: 1 },
//         shadowOpacity: 0.05,
//         shadowRadius: 4,
//         elevation: 2,
//         overflow: 'hidden'
//     },
//     statContent: {
//         flexDirection: 'row',
//         alignItems: 'center',
//     },
//     iconContainer: {
//         width: 48,
//         height: 48,
//         borderRadius: 24,
//         justifyContent: 'center',
//         alignItems: 'center',
//         marginRight: 12,
//     },
//     statTextContainer: {
//         flex: 1,
//     },
//     statCount: {
//         fontSize: 24,
//         fontWeight: 'bold',
//         color: '#5D4037',
//         marginBottom: 2,
//     },
//     statTitle: {
//         fontSize: 14,
//         color: '#8B7355',
//         marginBottom: 2,
//     },
//     statSubtitle: {
//         fontSize: 12,
//         color: '#A1887F',
//         fontStyle: 'italic',
//     },
//     activitiesCard: {
//         backgroundColor: '#FFFFFF',
//         borderRadius: 15,
//         borderWidth: 1,
//         borderColor: '#E8DFCA',
//         marginHorizontal: 15,
//         marginBottom: 20,
//         padding: 20,
//         shadowColor: '#8B7355',
//         shadowOffset: { width: 0, height: 2 },
//         shadowOpacity: 0.1,
//         shadowRadius: 6,
//         elevation: 3,
//     },
//     sectionHeader: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         marginBottom: 15,
//     },
//     sectionTitle: {
//         fontSize: 18,
//         fontWeight: 'bold',
//         color: '#5D4037',
//         fontFamily: 'System',
//     },
//     activityItem: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         paddingVertical: 12,
//     },
//     activityIcon: {
//         width: 40,
//         height: 40,
//         borderRadius: 20,
//         justifyContent: 'center',
//         alignItems: 'center',
//         marginRight: 12,
//     },
//     activityContent: {
//         flex: 1,
//     },
//     activityTitle: {
//         fontSize: 16,
//         color: '#5D4037',
//         marginBottom: 4,
//     },
//     activityTime: {
//         fontSize: 12,
//         color: '#A1887F',
//         fontStyle: 'italic',
//     },
//     bottomDecoration: {
//         alignItems: 'center',
//         paddingVertical: 20,
//         paddingBottom: 30,
//     },
//     decorationText: {
//         fontSize: 14,
//         color: '#8B7355',
//         fontStyle: 'italic',
//         textAlign: 'center',
//         letterSpacing: 2,
//     },
// });

// export default PersonalPage;

import React, { Component } from 'react';
import {
    View,
    ScrollView,
    StyleSheet,
    Dimensions,
    StatusBar,
    Text,
    Image,
    Animated,
    Easing
} from 'react-native';
import {
    Button,
    Icon,
    Card,
    Divider
} from 'react-native-elements';

const { width, height } = Dimensions.get('window');

interface Props {
    theme: any,
    navigation: any,
}

interface State {
    fadeAnim: any,
    slideAnim: any,
    rotateAnim: any,
}

class UnloggedPersonalPage extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            fadeAnim: new Animated.Value(0),
            slideAnim: new Animated.Value(30),
            rotateAnim: new Animated.Value(0),
        };
    }

    componentDidMount() {
        // 启动动画
        Animated.parallel([
            Animated.timing(this.state.fadeAnim, {
                toValue: 1,
                duration: 1000,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            }),
            Animated.timing(this.state.slideAnim, {
                toValue: 0,
                duration: 800,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            }),
            Animated.loop(
                Animated.sequence([
                    Animated.timing(this.state.rotateAnim, {
                        toValue: 1,
                        duration: 15000,
                        easing: Easing.linear,
                        useNativeDriver: true,
                    }),
                    Animated.timing(this.state.rotateAnim, {
                        toValue: 0,
                        duration: 15000,
                        easing: Easing.linear,
                        useNativeDriver: true,
                    }),
                ])
            ),
        ]).start();
    }

    renderHeader = () => {
        const rotate = this.state.rotateAnim.interpolate({
            inputRange: [0, 1],
            outputRange: ['0deg', '360deg'],
        });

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
                <View style={styles.avatarPlaceholder}>
                    <Animated.View style={{ transform: [{ rotate }] }}>
                        <Icon
                            name="user"
                            type="feather"
                            size={80}
                            color="#8B7355"
                        />
                    </Animated.View>
                    <View style={styles.avatarRing} />
                </View>

                <Text style={styles.title}>欢迎来到爱学习</Text>
                <Text style={styles.subtitle}>登录以查看您的个人空间</Text>
            </Animated.View>
        );
    };

    renderLoginButtons = () => {
        return (
            <Animated.View
                style={[
                    styles.buttonsContainer,
                    {
                        opacity: this.state.fadeAnim,
                        transform: [{ translateY: this.state.slideAnim }]
                    }
                ]}
            >
                <Button
                    title="立即登录"
                    icon={
                        <Icon
                            name="log-in"
                            type="feather"
                            size={20}
                            color="#FFFFFF"
                            style={{ marginRight: 10 }}
                        />
                    }
                    buttonStyle={styles.loginButton}
                    containerStyle={styles.buttonContainer}
                    titleStyle={styles.buttonTitle}
                    onPress={() => this.props.navigation.navigate("Login")}
                    raised
                />
            </Animated.View>
        );
    };

    renderFeatures = () => {
        const features = [
            {
                icon: 'book-open',
                title: '已读文章',
                description: '记录您的阅读历程',
                count: '',
                color: '#8B4513'
            },
            {
                icon: 'bookmark',
                title: '收藏书籍',
                description: '建立个人藏书阁',
                count: '',
                color: '#8B7355'
            },
            {
                icon: 'edit',
                title: '已答题库',
                description: '积累知识智慧',
                count: '',
                color: '#556B2F'
            },
            {
                icon: 'alert-circle',
                title: '错题本',
                description: '温故而知新',
                count: '',
                color: '#8B0000'
            },
        ];

        return (
            <Animated.View
                style={[
                    styles.featuresContainer,
                    {
                        opacity: this.state.fadeAnim,
                    }
                ]}
            >
                <Text style={styles.featuresTitle}>登录后可享功能</Text>

                <View style={styles.featuresGrid}>
                    {features.map((feature, index) => (
                        <Card
                            key={"feature_"+index}
                            containerStyle={[
                                styles.featureCard,
                                { borderTopColor: feature.color }
                            ]}
                        >
                            <View style={styles.featureContent}>
                                <View style={[styles.featureIcon, { backgroundColor: feature.color + '20' }]}>
                                    <Icon
                                        name={feature.icon}
                                        type="feather"
                                        size={22}
                                        color={feature.color}
                                    />
                                </View>
                                <Text style={styles.featureCardTitle}>{feature.title}</Text>
                                <Text style={styles.featureDescription}>{feature.description}</Text>
                            </View>
                        </Card>
                    ))}
                </View>
            </Animated.View>
        );
    };

    renderBenefits = () => {
        const benefits = [
            { icon: 'award', text: '个性化学习进度跟踪' },
            { icon: 'star', text: '解锁更多古典文献' },
            { icon: 'users', text: '加入文人雅士交流圈' },
            { icon: 'trending-up', text: '记录成长与成就' },
        ];

        return (
            <Card containerStyle={styles.benefitsCard}>
                <View style={styles.benefitsHeader}>
                    <Icon name="gift" type="feather" size={24} color="#D4AF37" />
                    <Text style={styles.benefitsTitle}>登录后可获得</Text>
                </View>
                <Divider color="#F5F1E8" style={{ marginVertical: 15 }} />

                {benefits.map((benefit, index) => (
                    <View key={"benefit_"+index} style={styles.benefitItem}>
                        <View style={styles.benefitIcon}>
                            <Icon
                                name={benefit.icon}
                                type="feather"
                                size={18}
                                color="#8B7355"
                            />
                        </View>
                        <Text style={styles.benefitText}>{benefit.text}</Text>
                    </View>
                ))}
            </Card>
        );
    };

    renderClassicQuote = () => {
        const quotes = [
            "书中自有黄金屋，书中自有颜如玉",
            "学而不思则罔，思而不学则殆",
            "读书破万卷，下笔如有神",
            "腹有诗书气自华"
        ];
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

        return (
            <Animated.View
                style={[
                    styles.quoteContainer,
                    {
                        opacity: this.state.fadeAnim,
                    }
                ]}
            >
                <Icon
                    name="quote-left"
                    type="font-awesome"
                    size={20}
                    color="#8B7355"
                    style={{ marginRight: 10 }}
                />
                <Text style={styles.quoteText}>{randomQuote}</Text>
                <Icon
                    name="quote-right"
                    type="font-awesome"
                    size={20}
                    color="#8B7355"
                    style={{ marginLeft: 10 }}
                />
            </Animated.View>
        );
    };

    render() {
        return (
            <View style={styles.container}>
                <StatusBar backgroundColor="#F5F1E8" barStyle="dark-content" />
                <ScrollView
                    style={styles.scrollView}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                >
                    {this.renderHeader()}
                    {this.renderLoginButtons()}
                    {this.renderClassicQuote()}
                    {this.renderFeatures()}
                    {this.renderBenefits()}

                    {/* 底部装饰 */}
                    <View style={styles.bottomDecoration}>
                        <Text style={styles.bottomText}>开启您的古典文学之旅</Text>
                    </View>
                </ScrollView>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F1E8',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    headerContainer: {
        alignItems: 'center',
        paddingTop: 40,
        paddingHorizontal: 20,
    },
    avatarPlaceholder: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#E8DFCA',
        marginBottom: 20,
        position: 'relative',
        shadowColor: '#8B7355',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    avatarRing: {
        position: 'absolute',
        width: 130,
        height: 130,
        borderRadius: 65,
        borderWidth: 1,
        borderColor: '#8B7355',
        borderStyle: 'dashed',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#5D4037',
        marginBottom: 8,
        fontFamily: 'System',
        letterSpacing: 1,
    },
    subtitle: {
        fontSize: 16,
        color: '#8B7355',
        marginBottom: 20,
        fontStyle: 'italic',
    },
    decorationLine: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
    },
    line: {
        width: 30,
        height: 1,
        backgroundColor: '#8B7355',
        marginHorizontal: 15,
        opacity: 0.6,
    },
    buttonsContainer: {
        paddingHorizontal: 40,
        marginTop: 20,
        alignItems: 'center',
    },
    buttonContainer: {
        width: '100%',
        marginBottom: 12,
    },
    loginButton: {
        backgroundColor: '#8B7355',
        // borderRadius: 25,
        height: 50,
        borderWidth: 1,
        borderColor: '#8B7355',
        overflow: 'hidden',
    },
    registerButton: {
        backgroundColor: 'transparent',
        // borderRadius: 25,
        height: 50,
        borderWidth: 1,
        borderColor: '#8B7355',
        overflow: 'hidden',
    },
    buttonTitle: {
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 1,
    },
    registerTitle: {
        fontSize: 16,
        color: '#8B7355',
        fontWeight: '600',
        letterSpacing: 1,
    },
    guestTitle: {
        fontSize: 14,
        color: '#8B7355',
        fontStyle: 'italic',
    },
    orText: {
        color: '#A1887F',
        marginVertical: 8,
        fontSize: 14,
    },
    quoteContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 30,
        marginVertical: 25,
        marginHorizontal: 20,
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        paddingVertical: 15,
        borderWidth: 1,
        borderColor: '#E8DFCA',
        shadowColor: '#8B7355',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    quoteText: {
        fontSize: 14,
        color: '#5D4037',
        fontStyle: 'italic',
        textAlign: 'center',
        flex: 1,
        lineHeight: 22,
    },
    featuresContainer: {
        paddingHorizontal: 15,
        marginBottom: 20,
    },
    featuresTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#5D4037',
        marginBottom: 15,
        textAlign: 'center',
        fontFamily: 'System',
    },
    featuresGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    featureCard: {
        width: (width - 80) / 2 - 5,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E8DFCA',
        backgroundColor: '#FFFFFF',
        borderTopWidth: 4,
        padding: 15,
        marginBottom: 10,
        shadowColor: '#8B7355',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    featureContent: {
        alignItems: 'center',
    },
    featureIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    featureCardTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#5D4037',
        marginBottom: 4,
        textAlign: 'center',
    },
    featureDescription: {
        fontSize: 12,
        color: '#8B7355',
        textAlign: 'center',
        marginBottom: 8,
        lineHeight: 16,
    },
    featureCount: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#A1887F',
        fontStyle: 'italic',
    },
    benefitsCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        borderWidth: 1,
        borderColor: '#E8DFCA',
        marginHorizontal: 15,
        marginBottom: 20,
        padding: 20,
        shadowColor: '#8B7355',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
    },
    benefitsHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    benefitsTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#5D4037',
        marginLeft: 10,
        fontFamily: 'System',
    },
    benefitItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        paddingHorizontal: 5,
    },
    benefitIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#F5F1E8',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    benefitText: {
        fontSize: 15,
        color: '#5D4037',
        flex: 1,
    },
    bottomDecoration: {
        alignItems: 'center',
        paddingTop: 20,
    },
    bottomText: {
        fontSize: 14,
        color: '#8B7355',
        marginBottom: 20,
        fontStyle: 'italic',
        letterSpacing: 1,
    },
    sealContainer: {
        position: 'relative',
        alignItems: 'center',
        justifyContent: 'center',
    },
    sealText: {
        position: 'absolute',
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
        fontFamily: 'System',
    },
});

export default UnloggedPersonalPage;