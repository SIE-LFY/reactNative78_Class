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
}

interface States { 
    isFavorite: boolean,
    isExpanded:boolean,
    bottomSheetVisible: boolean,
    currentPoetry: any,
    relatedPoetry: any,
}

class PoetryDetail extends Component<Props, States> {
    constructor(props: Props) {
        super(props);
        this.state = {
            isFavorite: false,
            isExpanded: false,
            bottomSheetVisible: false,
            currentPoetry: {
                id: 1,
                title: '静夜思',
                author: '李白',
                dynasty: '唐',
                content: '床前明月光，疑是地上霜。\n举头望明月，低头思故乡。',
                type: '五言绝句',
                background: '这首诗写的是在寂静的月夜思念家乡的感受。',
                appreciation: `此诗描写了秋日夜晚，旅居在外的诗人于屋内抬头望月而思念家乡的感受。前两句写诗人在作客他乡的特定环境中一刹那间所产生的错觉；后两句通过动作神态的刻画，深化思乡之情。全诗运用比喻、衬托等手法，表达客居思乡之情，语言清新朴素而韵味含蓄无穷，历来广为传诵。`,
                translation: `明亮的月光洒在窗户纸上，好像地上泛起了一层霜。
我禁不住抬起头来，看那天窗外空中的一轮明月，不由得低头沉思，想起远方的家乡。`,
                tags: ['思乡', '月亮', '唐诗', '抒情'],
                annotation: [
                    { word: '静夜思', meaning: '在静静的夜晚所引起的思念' },
                    { word: '疑', meaning: '好像' },
                    { word: '举头', meaning: '抬头' }
                ]
            },
            relatedPoetry: [
                {
                    id: 2,
                    title: '月下独酌',
                    author: '李白',
                    content: '花间一壶酒，独酌无相亲。'
                },
                {
                    id: 3,
                    title: '望月怀远',
                    author: '张九龄',
                    content: '海上生明月，天涯共此时。'
                },
                {
                    id: 4,
                    title: '关山月',
                    author: '李白',
                    content: '明月出天山，苍茫云海间。'
                }
            ]
        };
    }

    // 切换收藏状态
    toggleFavorite = () => {
        this.setState(prevState => ({
            isFavorite: !prevState.isFavorite
        }));
    };

    // 切换内容展开状态
    toggleExpand = () => {
        this.setState(prevState => ({
            isExpanded: !prevState.isExpanded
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
        } catch (error:any) {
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
    renderAnnotation = (item:any, index:number) => (
        <View key={index} style={styles.annotationItem}>
            <Text style={styles.annotationWord}>{item.word}</Text>
            <Text style={styles.annotationMeaning}>：{item.meaning}</Text>
        </View>
    );

    // 渲染标签
    renderTag = (tag:any, index:number) => (
        <View key={index} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
        </View>
    );

    // 渲染相关诗词
    renderRelatedPoetry = (poetry:any, index:number) => (
        <ListItem
            key={poetry.id}
            containerStyle={styles.relatedItem}
            onPress={() => this.navigateToPoetry(poetry.id)}
        >
            <Icon name="book" type="material" color="#8B4513" size={20} />
            <ListItem.Content>
                <ListItem.Title style={styles.relatedTitle}>
                    {poetry.title}
                </ListItem.Title>
                <ListItem.Subtitle style={styles.relatedAuthor}>
                    {poetry.author}
                </ListItem.Subtitle>
            </ListItem.Content>
            <Text style={styles.relatedContent} numberOfLines={1}>
                {poetry.content}
            </Text>
            <ListItem.Chevron />
        </ListItem>
    );

    // 导航到诗词详情（模拟）
    navigateToPoetry = (id:any) => {
        Alert.alert('导航', `跳转到诗词 ${id}`);
    };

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
            isExpanded,
            relatedPoetry,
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

                <ScrollView style={styles.scrollView}>
                    {/* 诗词基本信息 */}
                    <Card containerStyle={styles.poetryCard}>
                        <View style={styles.header}>
                            <View style={styles.titleContainer}>
                                <Text style={styles.title}>{currentPoetry.title}</Text>
                                <View style={styles.authorContainer}>
                                    <Text style={styles.author}>{currentPoetry.author}</Text>
                                    <Text style={styles.dynasty}>〔{currentPoetry.dynasty}〕</Text>
                                </View>
                                <Text style={styles.type}>{currentPoetry.type}</Text>
                            </View>
                            <Avatar
                                title={currentPoetry.author.charAt(0)}
                                size="medium"
                                rounded
                                containerStyle={styles.avatar}
                                titleStyle={styles.avatarTitle}
                            />
                        </View>

                        {/* 诗词内容 */}
                        <View style={styles.contentContainer}>
                            <Text style={styles.content}>{currentPoetry.content}</Text>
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

                    {/* 标签 */}
                    <Card containerStyle={styles.tagsCard}>
                        <Text style={styles.sectionTitle}>标签</Text>
                        <View style={styles.tagsContainer}>
                            {currentPoetry.tags.map(this.renderTag)}
                        </View>
                    </Card>

                    {/* 创作背景 */}
                    <Card containerStyle={styles.sectionCard}>
                        <Text style={styles.sectionTitle}>创作背景</Text>
                        <Text style={styles.sectionText}>
                            {currentPoetry.background}
                        </Text>
                    </Card>

                    {/* 词语注释 */}
                    <Card containerStyle={styles.sectionCard}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>词语注释</Text>
                        </View>
                        <View style={styles.annotationContainer}>
                            {currentPoetry.annotation.map(this.renderAnnotation)}
                        </View>
                    </Card>

                    {/* 白话译文 */}
                    <Card containerStyle={styles.sectionCard}>
                        <Text style={styles.sectionTitle}>白话译文</Text>
                        <Text style={styles.sectionText}>
                            {currentPoetry.translation}
                        </Text>
                    </Card>

                    {/* 诗词赏析 */}
                    <Card containerStyle={styles.sectionCard}>
                        <Text style={styles.sectionTitle}>诗词赏析</Text>
                        <Text
                            style={styles.sectionText}
                            numberOfLines={isExpanded ? undefined : 5}
                        >
                            {currentPoetry.appreciation}
                        </Text>
                        <Button
                            title={isExpanded ? '收起' : '展开全文'}
                            type="clear"
                            titleStyle={styles.expandButton}
                            onPress={this.toggleExpand}
                            icon={
                                <Icon
                                    name={isExpanded ? 'expand-less' : 'expand-more'}
                                    size={16}
                                    color="#8B4513"
                                />
                            }
                        />
                    </Card>

                    {/* 相关推荐 */}
                    <Card containerStyle={styles.sectionCard}>
                        <Text style={styles.sectionTitle}>相关推荐</Text>
                        {relatedPoetry.map(this.renderRelatedPoetry)}
                    </Card>
                </ScrollView>

                {/* 底部操作菜单 */}
                <BottomSheet
                    isVisible={bottomSheetVisible}
                    containerStyle={{ backgroundColor: 'rgba(0.5, 0.25, 0, 0.2)' }}
                >
                    {this.actionList.map((action, index) => (
                        <ListItem
                            key={index}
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
        backgroundColor: '#F5F5F5'
    },
    scrollView: {
        flex: 1
    },
    poetryCard: {
        borderRadius: 16,
        margin: 10,
        padding: 20
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20
    },
    titleContainer: {
        flex: 1
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8
    },
    authorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8
    },
    author: {
        fontSize: 18,
        color: '#8B4513',
        fontWeight: '600'
    },
    dynasty: {
        fontSize: 16,
        color: '#666',
        marginLeft: 8
    },
    type: {
        fontSize: 14,
        color: '#999',
        backgroundColor: '#F0E6D2',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
        alignSelf: 'flex-start'
    },
    avatar: {
        backgroundColor: '#8B4513'
    },
    avatarTitle: {
        color: '#FFF',
        fontWeight: 'bold'
    },
    contentContainer: {
        backgroundColor: '#FAF5EF',
        padding: 20,
        borderRadius: 12,
        marginBottom: 20
    },
    content: {
        fontSize: 18,
        lineHeight: 32,
        color: '#2C3E50',
        textAlign: 'center',
        fontFamily: 'System'
    },
    actionButtons: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        borderTopWidth: 1,
        borderTopColor: '#EEE',
        paddingTop: 15
    },
    actionButtonText: {
        fontSize: 14,
        color: '#666',
        marginLeft: 5
    },
    tagsCard: {
        borderRadius: 16,
        margin: 10,
        marginTop: 0
    },
    sectionCard: {
        borderRadius: 16,
        margin: 10,
        marginTop: 0
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 12
    },
    sectionText: {
        fontSize: 16,
        lineHeight: 24,
        color: '#555',
        textAlign: 'justify'
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap'
    },
    tag: {
        backgroundColor: '#E8D0B3',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        marginRight: 8,
        marginBottom: 8
    },
    tagText: {
        fontSize: 14,
        color: '#8B4513'
    },
    annotationContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap'
    },
    annotationItem: {
        flexDirection: 'row',
        marginRight: 16,
        marginBottom: 8,
        flexBasis: '45%'
    },
    annotationWord: {
        fontSize: 14,
        color: '#8B4513',
        fontWeight: 'bold'
    },
    annotationMeaning: {
        fontSize: 14,
        color: '#666'
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    expandButton: {
        color: '#8B4513',
        fontSize: 14
    },
    relatedItem: {
        borderRadius: 8,
        marginBottom: 8,
        paddingVertical: 12
    },
    relatedTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333'
    },
    relatedAuthor: {
        fontSize: 14,
        color: '#666'
    },
    relatedContent: {
        fontSize: 14,
        color: '#999',
        fontStyle: 'italic',
        flex: 1,
        marginLeft: 10
    },
    actionTitle: {
        fontSize: 16,
        color: '#333'
    },
    cancelButton: {
        backgroundColor: '#FFF'
    }
});

export default PoetryDetail;