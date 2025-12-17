import React from 'react';
import {
    StyleSheet,
    View,
    ScrollView,
    Text,
    SafeAreaView,
    Image,
    TouchableOpacity,
    Dimensions
} from 'react-native';
import { Card, Icon, Divider, Avatar } from 'react-native-elements';
import StoryBgDecoration from './StoryBgDecoration';

const { width } = Dimensions.get('window');

class FairyTaleDetail extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            story: {
                id: 1,
                title: '小红帽',
                originalTitle: 'Rotkäppchen',
                author: '格林兄弟',
                publishYear: 1812,
                category: '经典童话',
                readingTime: '15分钟',
                rating: 4.8,
                difficulty: '简单',
                ageGroup: '3-8岁',
                chapters: [
                    '小红帽出发去奶奶家',
                    '森林里遇见大灰狼',
                    '大灰狼抢先到达奶奶家',
                    '小红帽被大灰狼吃掉',
                    '猎人救出小红帽和奶奶'
                ],
                mainCharacters: [
                    { name: '小红帽', role: '主角', description: '穿着红色斗篷的小女孩' },
                    { name: '大灰狼', role: '反派', description: '狡猾的森林猎食者' },
                    { name: '奶奶', role: '配角', description: '生病的老奶奶' },
                    { name: '猎人', role: '救星', description: '勇敢的森林守护者' }
                ],
                summary: `从前，有个可爱的小女孩，大家都叫她小红帽，因为她总是戴着一顶红色的天鹅绒帽子。

有一天，妈妈对她说："小红帽，奶奶生病了，你把这篮蛋糕和葡萄酒送去给她。路上要小心，不要离开大路，不要跟陌生人说话。"

"好的，妈妈！"小红帽接过篮子，高高兴兴地出发了。

奶奶住在村子外面的森林里。小红帽刚走进森林，就遇到了一只大灰狼。

"你好啊，小姑娘！"大灰狼假惺惺地说，"这么早要去哪里呀？"

"我要去奶奶家。"小红帽天真地回答，"奶奶生病了，我给她送些吃的。"

大灰狼心里打起了坏主意："这个小女孩和她奶奶正好当我的午餐。"

于是，大灰狼说："你看，森林里的花多漂亮啊！你为什么不采些花给奶奶呢？"

小红帽看看四周，果然，森林里的野花开得真美。她想："采些鲜花给奶奶，她一定会高兴的！"

小红帽离开大路，走进森林深处采花。她每看到一朵更美的花，就继续往前走，完全忘了妈妈的叮嘱。

趁小红帽在采花的时候，大灰狼飞快地跑到奶奶家，"咚咚咚"地敲响了门。

"谁呀？"奶奶在屋里问。

"是我，小红帽！"大灰狼捏着嗓子说，"我给你送蛋糕和葡萄酒来了。"

"进来吧，门没锁。"奶奶说。

大灰狼冲进屋里，一口就把奶奶吞了下去。然后它穿上奶奶的衣服，戴上奶奶的睡帽，躺在床上，拉上窗帘。

过了一会儿，小红帽采够了花，来到奶奶家。她看见门开着，觉得有点奇怪。

"奶奶，我来了！"小红帽喊道。

但是没有人回答。

小红帽走到床前，看到"奶奶"的样子很奇怪。

"奶奶，你的耳朵怎么这么大啊？"

"为了更好地听你说话呀，亲爱的。"

"奶奶，你的眼睛怎么这么大啊？"

"为了更好地看你呀，亲爱的。"

"奶奶，你的手怎么这么大啊？"

"为了更好地抱你呀，亲爱的。"

"奶奶，你的嘴巴怎么这么大啊？"

"为了更好地吃你呀，亲爱的！"

大灰狼说完这句话，就从床上跳起来，一口把小红帽也吞进了肚子里。

大灰狼吃得饱饱的，躺在床上呼呼大睡起来。

这时，一个猎人经过奶奶家。他听到很大的鼾声，觉得很奇怪。

"老太太怎么打这么响的鼾？我得去看看。"

猎人走进屋子，看到床上躺着的大灰狼。

"你这个坏蛋！我找你很久了！"

猎人正要开枪，突然想到大灰狼可能把奶奶吃了，奶奶也许还活着。

于是他找来一把剪刀，小心地剪开了大灰狼的肚子。刚剪开，小红帽就跳了出来，接着，奶奶也出来了。

她们都还活着，只是有点惊吓。

小红帽搬来几块大石头，塞进大灰狼的肚子里。奶奶用针线把大灰狼的肚子缝好。

大灰狼醒来，想喝水，肚子里的石头太重了，它刚站起来就摔倒，死了。

三个人都很高兴。猎人把狼皮剥下来带走了。奶奶吃了小红帽带来的蛋糕和葡萄酒，身体好多了。

小红帽想："我以后一定要听妈妈的话，再也不离开大路，不跟陌生人说话了。"`,
                moral: '不要轻易相信陌生人，要听从长辈的教导。',
                coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
                illustrations: [
                    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400',
                    'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400',
                    'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=400'
                ],
                isFavorite: false,
                views: 1250,
                lastRead: '2024-01-15'
            },
            currentIllustration: 0
        };
    }

    toggleFavorite = () => {
        this.setState(prevState => ({
            story: {
                ...prevState.story,
                isFavorite: !prevState.story.isFavorite
            }
        }));
    };

    nextIllustration = () => {
        this.setState(prevState => ({
            currentIllustration: (prevState.currentIllustration + 1) % prevState.story.illustrations.length
        }));
    };

    prevIllustration = () => {
        this.setState(prevState => ({
            currentIllustration: prevState.currentIllustration === 0
                ? prevState.story.illustrations.length - 1
                : prevState.currentIllustration - 1
        }));
    };

    startReading = () => {
        alert(`开始阅读《${this.state.story.title}》...\n\n准备进入童话世界！`);
    };

    shareStory = () => {
        alert(`分享《${this.state.story.title}》给朋友！`);
    };

    renderRatingStars(rating) {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;

        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                stars.push(
                    <Icon
                        key={`star-${i}`}
                        name="star"
                        type="font-awesome"
                        size={20}
                        color="#FFD700"
                    />
                );
            } else if (hasHalfStar && i === fullStars) {
                stars.push(
                    <Icon
                        key="half-star"
                        name="star-half"
                        type="font-awesome"
                        size={20}
                        color="#FFD700"
                    />
                );
            } else {
                stars.push(
                    <Icon
                        key={`empty-star-${i}`}
                        name="star-o"
                        type="font-awesome"
                        size={20}
                        color="#FFD700"
                    />
                );
            }
        }
        return stars;
    }

    renderCharacterItem = (character, index) => (
        <View key={index} style={styles.characterItem}>
            <Avatar
                rounded
                title={character.name.charAt(0)}
                containerStyle={[styles.characterAvatar,
                character.role === '主角' ? styles.mainCharacter :
                    character.role === '反派' ? styles.villainCharacter :
                        styles.supportingCharacter
                ]}
                size="small"
            />
            <View style={styles.characterInfo}>
                <Text style={styles.characterName}>{character.name}</Text>
                <View style={styles.characterRoleContainer}>
                    <Text style={styles.characterRole}>{character.role}</Text>
                </View>
                <Text style={styles.characterDescription}>{character.description}</Text>
            </View>
        </View>
    );

    renderChapterItem = (chapter, index) => (
        <View key={index} style={styles.chapterItem}>
            <View style={styles.chapterNumber}>
                <Text style={styles.chapterNumberText}>{index + 1}</Text>
            </View>
            <Text style={styles.chapterText}>{chapter}</Text>
        </View>
    );

    render() {
        const { story, currentIllustration } = this.state;

        return (
            <View style={styles.container}>
                <StoryBgDecoration title={'格林童话'} navigation={this.props.navigation} />
                <ScrollView>
                    {/* 封面图片 */}
                    <View style={styles.coverContainer}>
                        <Image
                            source={{ uri: story.coverImage }}
                            style={styles.coverImage}
                            resizeMode="cover"
                        />
                        <View style={styles.coverOverlay}>
                            <Text style={styles.originalTitle}>{story.originalTitle}</Text>
                            <Text style={styles.title}>{story.title}</Text>
                        </View>

                        {/* 收藏按钮 */}
                        <TouchableOpacity
                            style={styles.favoriteButton}
                            onPress={this.toggleFavorite}
                        >
                            <Icon
                                name={story.isFavorite ? "heart" : "heart-o"}
                                type="font-awesome"
                                size={24}
                                color="#e74c3c"
                            />
                        </TouchableOpacity>
                    </View>

                    {/* 基本信息卡片 */}
                    <Card containerStyle={styles.infoCard}>
                        <View style={styles.infoHeader}>
                            <Text style={styles.author}>作者：{story.author}</Text>
                            <Text style={styles.publishYear}>出版于 {story.publishYear}</Text>
                        </View>

                        <Divider style={styles.divider} />

                        {/* 评分 */}
                        <View style={styles.ratingContainer}>
                            <View style={styles.starsContainer}>
                                {this.renderRatingStars(story.rating)}
                                <Text style={styles.ratingText}>{story.rating.toFixed(1)}</Text>
                            </View>
                            <Text style={styles.reviewCount}>({story.views} 人阅读)</Text>
                        </View>

                        {/* 元信息 */}
                        <View style={styles.metaContainer}>
                            <View style={styles.metaItem}>
                                <Icon name="clock-o" type="font-awesome" size={16} color="#666" />
                                <Text style={styles.metaText}>{story.readingTime}</Text>
                            </View>
                            <View style={styles.metaItem}>
                                <Icon name="graduation-cap" type="font-awesome" size={16} color="#666" />
                                <Text style={styles.metaText}>{story.difficulty}</Text>
                            </View>
                            <View style={styles.metaItem}>
                                <Icon name="user" type="font-awesome" size={16} color="#666" />
                                <Text style={styles.metaText}>{story.ageGroup}</Text>
                            </View>
                            <View style={styles.metaItem}>
                                <Icon name="tag" type="font-awesome" size={16} color="#666" />
                                <Text style={styles.metaText}>{story.category}</Text>
                            </View>
                        </View>
                    </Card>

                    {/* 操作按钮 */}
                    <View style={styles.actionButtons}>
                        <TouchableOpacity
                            style={styles.readButton}
                            onPress={this.startReading}
                        >
                            <Icon name="book" type="font-awesome" color="#fff" />
                            <Text style={styles.readButtonText}>开始阅读</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.shareButton}
                            onPress={this.shareStory}
                        >
                            <Icon name="share-alt" type="font-awesome" color="#8B4513" />
                            <Text style={styles.shareButtonText}>分享故事</Text>
                        </TouchableOpacity>
                    </View>

                    {/* 故事概要 */}
                    <Card containerStyle={styles.sectionCard}>
                        <Card.Title style={styles.sectionTitle}>故事概要</Card.Title>
                        <Card.Divider />
                        <Text style={styles.summaryText}>{story.summary}</Text>

                        <View style={styles.moralContainer}>
                            <Icon name="lightbulb-o" type="font-awesome" size={20} color="#f39c12" />
                            <Text style={styles.moralTitle}>故事寓意：</Text>
                            <Text style={styles.moralText}>{story.moral}</Text>
                        </View>
                    </Card>

                    {/* 故事章节 */}
                    <Card containerStyle={styles.sectionCard}>
                        <Card.Title style={styles.sectionTitle}>故事章节</Card.Title>
                        <Card.Divider />
                        {story.chapters.map(this.renderChapterItem)}
                    </Card>

                    {/* 主要角色 */}
                    <Card containerStyle={styles.sectionCard}>
                        <Card.Title style={styles.sectionTitle}>主要角色</Card.Title>
                        <Card.Divider />
                        {story.mainCharacters.map(this.renderCharacterItem)}
                    </Card>

                    {/* 故事插图 */}
                    <Card containerStyle={styles.sectionCard}>
                        <Card.Title style={styles.sectionTitle}>故事插图</Card.Title>
                        <Card.Divider />
                        <View style={styles.illustrationContainer}>
                            <TouchableOpacity
                                style={styles.arrowButton}
                                onPress={this.prevIllustration}
                            >
                                <Icon name="chevron-left" type="font-awesome" size={24} color="#8B4513" />
                            </TouchableOpacity>

                            <Image
                                source={{ uri: story.illustrations[currentIllustration] }}
                                style={styles.illustrationImage}
                                resizeMode="cover"
                            />

                            <TouchableOpacity
                                style={styles.arrowButton}
                                onPress={this.nextIllustration}
                            >
                                <Icon name="chevron-right" type="font-awesome" size={24} color="#8B4513" />
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.illustrationCounter}>
                            第 {currentIllustration + 1} / {story.illustrations.length} 张
                        </Text>
                    </Card>

                    {/* 阅读统计 */}
                    <Card containerStyle={styles.statsCard}>
                        <View style={styles.statsContainer}>
                            <View style={styles.statItem}>
                                <Text style={styles.statNumber}>{story.views}</Text>
                                <Text style={styles.statLabel}>阅读次数</Text>
                            </View>
                            <View style={styles.statDivider} />
                            <View style={styles.statItem}>
                                <Text style={styles.statNumber}>{story.rating.toFixed(1)}</Text>
                                <Text style={styles.statLabel}>平均评分</Text>
                            </View>
                            <View style={styles.statDivider} />
                            <View style={styles.statItem}>
                                <Text style={styles.statNumber}>{story.lastRead}</Text>
                                <Text style={styles.statLabel}>上次阅读</Text>
                            </View>
                        </View>
                    </Card>
                </ScrollView>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FAF3E0',
    },
    coverContainer: {
        position: 'relative',
        height: 250,
    },
    coverImage: {
        width: '100%',
        height: '100%',
    },
    coverOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        padding: 15,
    },
    originalTitle: {
        fontSize: 16,
        color: '#FFD700',
        fontStyle: 'italic',
        marginBottom: 5,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
    },
    favoriteButton: {
        position: 'absolute',
        top: 20,
        right: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        borderRadius: 20,
        padding: 10,
    },
    infoCard: {
        borderRadius: 10,
        marginTop: -20,
        zIndex: 1,
    },
    infoHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    author: {
        fontSize: 16,
        color: '#2C3E50',
        fontWeight: '500',
    },
    publishYear: {
        fontSize: 14,
        color: '#7F8C8D',
    },
    divider: {
        marginVertical: 10,
    },
    ratingContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    starsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    ratingText: {
        marginLeft: 10,
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2C3E50',
    },
    reviewCount: {
        fontSize: 14,
        color: '#95a5a6',
    },
    metaContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        flexWrap: 'wrap',
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 5,
        marginHorizontal: 5,
    },
    metaText: {
        marginLeft: 5,
        fontSize: 14,
        color: '#666',
    },
    actionButtons: {
        flexDirection: 'row',
        padding: 20,
        paddingTop: 10,
    },
    readButton: {
        flex: 2,
        flexDirection: 'row',
        backgroundColor: '#8B4513',
        borderRadius: 25,
        paddingVertical: 15,
        paddingHorizontal: 25,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
    },
    readButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 10,
    },
    shareButton: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: '#FFEBCD',
        borderWidth: 1,
        borderColor: '#8B4513',
        borderRadius: 25,
        paddingVertical: 15,
        alignItems: 'center',
        justifyContent: 'center',
    },
    shareButtonText: {
        color: '#8B4513',
        fontSize: 14,
        fontWeight: 'bold',
        marginLeft: 5,
    },
    sectionCard: {
        borderRadius: 10,
        marginHorizontal: 15,
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 18,
        color: '#8B4513',
        textAlign: 'left',
    },
    summaryText: {
        fontSize: 16,
        lineHeight: 24,
        color: '#34495E',
        textAlign: 'justify',
    },
    moralContainer: {
        backgroundColor: '#FFF8E1',
        borderRadius: 8,
        padding: 15,
        marginTop: 15,
        flexDirection: 'row',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
    },
    moralTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#D35400',
        marginLeft: 10,
        marginRight: 5,
    },
    moralText: {
        fontSize: 16,
        color: '#D35400',
        flex: 1,
    },
    chapterItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    chapterNumber: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: '#8B4513',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    chapterNumberText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
    },
    chapterText: {
        fontSize: 16,
        color: '#2C3E50',
        flex: 1,
        lineHeight: 22,
    },
    characterItem: {
        flexDirection: 'row',
        marginBottom: 15,
        alignItems: 'flex-start',
    },
    characterAvatar: {
        marginRight: 15,
    },
    mainCharacter: {
        backgroundColor: '#3498db',
    },
    villainCharacter: {
        backgroundColor: '#e74c3c',
    },
    supportingCharacter: {
        backgroundColor: '#2ecc71',
    },
    characterInfo: {
        flex: 1,
    },
    characterName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2C3E50',
        marginBottom: 2,
    },
    characterRoleContainer: {
        backgroundColor: '#ECF0F1',
        borderRadius: 10,
        paddingHorizontal: 8,
        paddingVertical: 2,
        alignSelf: 'flex-start',
        marginBottom: 5,
    },
    characterRole: {
        fontSize: 12,
        color: '#7F8C8D',
    },
    characterDescription: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
    },
    illustrationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    illustrationImage: {
        width: width - 120,
        height: 200,
        borderRadius: 10,
    },
    arrowButton: {
        padding: 10,
    },
    illustrationCounter: {
        textAlign: 'center',
        fontSize: 14,
        color: '#666',
        marginTop: 10,
    },
    statsCard: {
        borderRadius: 10,
        marginHorizontal: 15,
        marginBottom: 30,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    statItem: {
        alignItems: 'center',
        flex: 1,
    },
    statNumber: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#8B4513',
        marginBottom: 5,
    },
    statLabel: {
        fontSize: 12,
        color: '#95a5a6',
    },
    statDivider: {
        width: 1,
        height: 40,
        backgroundColor: '#ECF0F1',
    },
});

export default FairyTaleDetail;