import React, { Component } from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    Share,
    Alert,
    Linking
} from 'react-native';
import {
    Header,
    Card,
    Button,
    Icon,
    Avatar,
    Divider,
    ListItem,
    BottomSheet
} from 'react-native-elements';

interface Props {
    navigation: any,
    localLanguage: any,
    route: any,
}

interface States {
    isFavorite: boolean,
    bottomSheetVisible: boolean,
    currentPoetry: any,
}

class PoetryDetail extends Component<Props, States> {
    constructor(props: Props) {
        super(props);
        this.state = {
            isFavorite: false,
            bottomSheetVisible: false,
            currentPoetry: this.props.route && this.props.route.params && this.props.route.params.poetryInfo ? this.props.route.params.poetryInfo : {},
        };
    }

    // 切换收藏状态
    toggleFavorite = () => {
        this.setState(prevState => ({
            isFavorite: !prevState.isFavorite
        }));
    };

    // 分享诗词
    sharePoetry = async () => {
        const { currentPoetry } = this.state;
        try {
            await Share.share({
                title: `${currentPoetry.title} - ${currentPoetry.author}`,
                message: `${currentPoetry.title}\n${currentPoetry.author}\n\n${currentPoetry.content}\n\n—— 来自诗词鉴赏App`
            });
        } catch (error: any) {
            Alert.alert('分享失败', error.message);
        }
    };

    // 朗读诗词（模拟）
    readAloud = () => {
        Alert.alert('朗读功能', '开始朗读《' + this.state.currentPoetry.title + '》');
    };

    // 显示操作菜单
    showActionSheet = () => {
        this.setState({ bottomSheetVisible: true });
    };

    // 渲染注释项
    renderAnnotation = (item: any, index: number) => (
        <View key={'annotation_' + index}>
            <View style={styles.annotationItem}>
                {(item.includes('译文') || item.includes('注释') || item.includes('【读解】')) ? null : <View style={styles.annotationDot} />}
                <Text style={styles.annotationMeaning}>{item}</Text>
            </View>
        </View>
    );

    // 操作菜单列表
    actionList = [
        {
            title: '复制内容',
            icon: 'content-copy',
            type: 'material',
            onPress: () => {
                this.setState({ bottomSheetVisible: false });
                Alert.alert('提示', '内容已复制到剪贴板');
            }
        },
        {
            title: '添加到收藏',
            icon: 'collections-bookmark',
            type: 'material',
            onPress: () => {
                this.setState({ bottomSheetVisible: false });
                this.toggleFavorite();
            }
        },
        {
            title: '搜索作者',
            icon: 'search',
            type: 'material',
            onPress: () => {
                this.setState({ bottomSheetVisible: false });
                Alert.alert('搜索', `搜索 ${this.state.currentPoetry.author} 的作品`);
            }
        },
        {
            title: '取消',
            icon: 'cancel',
            type: 'material',
            titleStyle: { color: 'red' },
            onPress: () => this.setState({ bottomSheetVisible: false })
        }
    ];

    render() {
        const {
            currentPoetry,
            isFavorite,
            bottomSheetVisible
        } = this.state;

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
                        text: '诗词赏析',
                        style: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
                    }}
                    rightComponent={{
                        icon: 'more-vert',
                        color: '#fff',
                        onPress: this.showActionSheet
                    }}
                    backgroundColor="#8B4513"
                />

                <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                    {/* 诗词基本信息 */}
                    <Card containerStyle={styles.poetryCard}>
                        <View style={styles.header}>
                            <View style={styles.titleContainer}>
                                <Text style={styles.title}>{currentPoetry.title}</Text>
                                <View style={styles.authorContainer}>
                                    <Text style={styles.author}>{currentPoetry.detail_author && currentPoetry.detail_author.length > 0 ? currentPoetry.detail_author[0] : "佚名"} </Text>
                                    <Text style={styles.dynasty}>〔{currentPoetry.detail_dynasty}〕</Text>
                                </View>
                            </View>
                            <Avatar
                                title={currentPoetry.detail_author && currentPoetry.detail_author.length > 0 ? currentPoetry.detail_author[0].charAt(0) : "佚"}
                                size="medium"
                                rounded
                                containerStyle={styles.avatar}
                                titleStyle={styles.avatarTitle}
                            />
                        </View>

                        {/* 诗词内容 */}
                        <View style={styles.contentContainer}>
                            <Text style={[styles.content, currentPoetry.type == 'poetry' && { textAlign: 'center', }]}>
                                {(typeof currentPoetry.detail_text === 'string') ?
                                    currentPoetry.detail_text :
                                    currentPoetry.detail_text.map((item: any, index: number) => {
                                        return item + (index != currentPoetry.detail_text.length - 1 ? "\n\n" : "")
                                    })
                                }
                            </Text>
                        </View>

                        {/* 操作按钮 */}
                        <View style={styles.actionButtons}>
                            <Button
                                icon={
                                    <Icon
                                        name={isFavorite ? 'favorite' : 'favorite-border'}
                                        color={isFavorite ? '#e74c3c' : '#666'}
                                        size={20}
                                    />
                                }
                                title={isFavorite ? '已收藏' : '收藏'}
                                type="clear"
                                titleStyle={[
                                    styles.actionButtonText,
                                    isFavorite && { color: '#e74c3c' }
                                ]}
                                onPress={this.toggleFavorite}
                            />
                            <Button
                                icon={<Icon name="share" color="#666" size={20} />}
                                title="分享"
                                type="clear"
                                titleStyle={styles.actionButtonText}
                                onPress={this.sharePoetry}
                            />
                            <Button
                                icon={<Icon name="volume-up" color="#666" size={20} />}
                                title="朗读"
                                type="clear"
                                titleStyle={styles.actionButtonText}
                                onPress={this.readAloud}
                            />
                        </View>
                    </Card>

                    {currentPoetry.detail_background_text ? <View>
                        <Card containerStyle={styles.sectionCard}>
                            <View style={styles.sectionHeader}>
                                <Text style={styles.sectionTitle}>创作背景</Text>
                            </View>
                            <View style={styles.sectionContent}>
                                <Text style={styles.sectionText}>
                                    {currentPoetry.detail_background_text}
                                </Text>
                            </View>
                        </Card>
                    </View> : null
                    }

                    {/* 词语注释 */}
                    <Card containerStyle={[styles.sectionCard, { marginBottom: 30, }]}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>译文及注释</Text>
                        </View>
                        <View style={styles.annotationsContainer}>
                            {currentPoetry.detail_translate_text.map(this.renderAnnotation)}
                        </View>
                    </Card>

                    {/* 底部装饰 */}
                    <View style={styles.bottomDecoration}>
                        <Text style={styles.decorationText}>—— 古典文学 · 传世经典 ——</Text>
                    </View>
                </ScrollView>

                {/* 底部操作菜单 */}
                <BottomSheet
                    isVisible={bottomSheetVisible}
                    containerStyle={{ backgroundColor: 'rgba(0.5, 0.25, 0, 0.2)' }}
                >
                    {this.actionList.map((action, index) => (
                        <ListItem
                            key={"action_"+index}
                            containerStyle={
                                action.title === '取消' ? styles.cancelButton : null
                            }
                            onPress={action.onPress}
                        >
                            <Icon
                                name={action.icon}
                                type={action.type}
                                color={action.title === '取消' ? 'red' : '#8B4513'}
                            />
                            <ListItem.Content>
                                <ListItem.Title
                                    style={[
                                        styles.actionTitle,
                                        action.title === '取消' && { color: 'red' }
                                    ]}
                                >
                                    {action.title}
                                </ListItem.Title>
                            </ListItem.Content>
                        </ListItem>
                    ))}
                </BottomSheet>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f4f0'
    },
    headerBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 300,
        backgroundColor: 'rgba(139, 69, 19, 0.1)'
    },
    headerContainer: {
        borderBottomWidth: 0,
        backgroundColor: 'transparent',
        zIndex: 1000,
        paddingTop: 10
    },
    headerTitle: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
        letterSpacing: 1
    },
    scrollView: {
        flex: 1
    },
    topDecoration: {
        alignItems: 'center',
        paddingTop: 20,
        paddingBottom: 10
    },
    sealContainer: {
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5
    },
    seal: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        transform: [{ rotate: '-15deg' }],
        borderWidth: 2,
        borderColor: '#fff'
    },
    sealText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
        fontFamily: 'STKaiti'
    },
    decorationLine: {
        width: '80%',
        height: 1,
        backgroundColor: 'rgba(139, 69, 19, 0.2)',
        marginTop: 10
    },
    contentWrapper: {
        paddingBottom: 40
    },
    poetryCard: {
        borderRadius: 20,
        margin: 16,
        padding: 0,
        overflow: 'hidden',
        shadowColor: '#8B4513',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 16,
        elevation: 8,
        borderWidth: 0
    },
    cardBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        padding: 24,
        paddingBottom: 16
    },
    titleContainer: {
        flex: 1,
        marginRight: 16
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#2c1810',
        marginBottom: 12,

        lineHeight: 36,
        textShadowColor: 'rgba(0,0,0,0.05)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2
    },
    authorRow: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    authorIcon: {
        marginRight: 6
    },
    author: {
        fontSize: 18,
        color: '#8B4513',
        fontWeight: '600',
    },
    dynasty: {
        fontSize: 16,
        color: '#a0522d',
        marginLeft: 8,
        fontStyle: 'italic'
    },
    contentContainer: {
        marginHorizontal: 24,
        marginBottom: 24,
        borderRadius: 16,
        overflow: 'hidden',
        minHeight: 80,
        position: 'relative'
    },
    content: {
        fontSize: 20,
        lineHeight: 36,
        color: '#2c1810',
    },
    actionButtons: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        padding: 20,
        paddingTop: 24,
        borderTopWidth: 1,
        borderTopColor: 'rgba(139, 69, 19, 0.1)'
    },
    iconWrapper: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center'
    },
    actionButton: {
        paddingHorizontal: 8
    },
    actionButtonText: {
        fontSize: 14,
        color: '#666',
        marginLeft: 6,
        fontWeight: '500'
    },
    favoriteText: {
        color: '#e74c3c',
        fontWeight: '600'
    },
    sectionCard: {
        borderRadius: 20,
        margin: 16,
        padding: 0,
        overflow: 'hidden',
        shadowColor: '#8B4513',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 6,
        borderWidth: 0
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 24,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(139, 69, 19, 0.1)'
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#2c1810',
    },
    sectionContent: {
        paddingHorizontal: 16,
        paddingVertical: 10,
    },
    sectionText: {
        fontSize: 16,
        lineHeight: 28,
        color: '#4a3c31',
        textAlign: 'justify',
        letterSpacing: 0.3
    },
    lastCard: {
        marginBottom: 30
    },
    annotationsContainer: {
        padding: 24,
        paddingTop: 16
    },
    annotationItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 5
    },
    annotationDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#8B4513',
        marginTop: 10,
        marginRight: 12
    },
    annotationMeaning: {
        fontSize: 16,
        lineHeight: 24,
        color: '#4a3c31',
        // flex: 1,
    },
    bottomDecoration: {
        alignItems: 'center',
        paddingBottom: 32,
        marginTop: 5
    },
    decorationText: {
        fontSize: 14,
        color: 'rgba(139, 69, 19, 0.4)',
        letterSpacing: 2
    },
    bottomSheetContainer: {
        backgroundColor: 'rgba(44, 24, 16, 0.3)',
        justifyContent: 'flex-end'
    },
    bottomSheetBackground: {
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        overflow: 'hidden'
    },
    bottomSheetHeader: {
        backgroundColor: 'transparent',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(139, 69, 19, 0.1)'
    },
    bottomSheetTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2c1810',
        fontFamily: 'STKaiti'
    },
    actionListItem: {
        backgroundColor: 'transparent',
        paddingVertical: 16
    },
    cancelButton: {
        marginTop: 8,
        borderTopWidth: 1,
        borderTopColor: 'rgba(139, 69, 19, 0.1)'
    },
    actionTitle: {
        fontSize: 16,
        color: '#4a3c31',
        marginLeft: 12,
        fontFamily: 'STSong'
    },
    authorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8
    },
    avatar: {
        backgroundColor: '#8B4513'
    },
    avatarTitle: {
        color: '#FFF',
        fontWeight: 'bold'
    },
});

export default PoetryDetail;