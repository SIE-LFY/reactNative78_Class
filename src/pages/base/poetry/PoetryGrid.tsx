import React, { Component } from 'react';
import {
    ScrollView,
    View,
    Text,
    StyleSheet,
    Dimensions,
    Image,
    TouchableOpacity
} from 'react-native';
import { Card, Icon, Header } from 'react-native-elements';

import {
    TAO_YUAN_MING
} from '../../../constant/constants';

const { width } = Dimensions.get('window');
const COLUMNS = 2;
const ITEM_WIDTH = (width - 50) / COLUMNS; // 减去左右padding

interface Props {
    theme: any,
    navigation: any,
    route: any,
}

interface State {
    categories: any,
    selectedCategory: any,
}

class AncientLiterature extends Component<Props, State>  {
    constructor(props: Props) {
        super(props);

        this.state = {
            selectedCategory: 'preQin', // 默认选中先秦散文
            categories: {
                preQin: {
                    title: '先秦散文',
                    description: '中国文学的源头，包含诸子百家著作，奠定了中国文学的思想基础',
                    breakthrough: '实现了从口头文学到书面文学的转变，确立了多种文学体裁',
                    subcategories: [
                        {
                            id: 1,
                            title: '诗经',
                            description: '中国最早的诗歌总集',
                            count: '305首',
                            image: require('../../../assets/images/poetry/shijing.png'),
                        },
                        {
                            id: 4,
                            title: '论语',
                            description: '孔子及其弟子言行录',
                            count: '20篇',
                            image: require('../../../assets/images/poetry/lunyu.png'),
                        },
                        {
                            id: 2,
                            title: '大学',
                            description: '儒家经典四书之一',
                            count: '1篇',
                            image: require('../../../assets/images/poetry/daxue.png'),
                        },
                        {
                            id: 3,
                            title: '尚书',
                            description: '中国最早的历史文献',
                            count: '58篇',
                            image: require('../../../assets/images/poetry/shangshu.png'),
                        },
                        {
                            id: 5,
                            title: '道德经',
                            description: '道家哲学经典',
                            count: '81篇',
                            image: require('../../../assets/images/poetry/daodejing.png'),
                        }
                    ]
                },
                chuHan: {
                    title: '楚辞汉赋',
                    description: '汉代文学的代表，辞藻华丽，气势恢宏',
                    breakthrough: '开创了赋体文学，实现了诗歌向散文的过渡',
                    subcategories: [
                        {
                            "id": 1,
                            "title": "离骚",
                            "description": "屈原代表作",
                            "count": "1篇",
                            "image": require('../../../assets/images/poetry/lisao.png')
                        },
                        {
                            "id": 2,
                            "title": "九歌",
                            "description": "屈原作品集",
                            "count": "11篇",
                            "image": require('../../../assets/images/poetry/jiuge.png')
                        },
                        {
                            "id": 3,
                            "title": "天问",
                            "description": "屈原哲理长诗",
                            "count": "1篇",
                            "image": require('../../../assets/images/poetry/tianwen.png')
                        },
                        {
                            "id": 4,
                            "title": "九章",
                            "description": "屈原九篇作品",
                            "count": "9篇",
                            "image": require('../../../assets/images/poetry/jiuzhang.png')
                        },
                        {
                            "id": 5,
                            "title": "子虚赋",
                            "description": "司马相如名篇",
                            "count": "1篇",
                            "image": require('../../../assets/images/poetry/zixufu.png')
                        },
                        {
                            "id": 6,
                            "title": "上林赋",
                            "description": "司马相如名篇",
                            "count": "1篇",
                            "image": require('../../../assets/images/poetry/shanglinfu.png'),
                        },
                        {
                            "id": 7,
                            "title": "两都赋",
                            "description": "班固名篇",
                            "count": "2篇",
                            "image": require('../../../assets/images/poetry/liangdufu.png'),
                        },
                        {
                            "id": 8,
                            "title": "两京赋",
                            "description": "张衡名篇",
                            "count": "2篇",
                            "image": require('../../../assets/images/poetry/liangjingfu.png'),
                        },
                        {
                            "id": 9,
                            "title": "三都赋",
                            "description": "左思名篇",
                            "count": "3篇",
                            "image": require('../../../assets/images/poetry/sandufu.png'),
                        }
                    ]
                },
                weiJin: {
                    title: '魏晋文学',
                    description: '中国文学的自觉与觉醒时代',
                    breakthrough: '五言诗成熟，文学理论系统化，玄言诗兴起',
                    subcategories: [
                        {
                            id: 1,
                            title: '建安文学',
                            description: '以三曹、七子为代表，风格慷慨悲凉',
                            count: '约1千篇',
                            image: require('../../../assets/images/poetry/jiananwenxue.png'),
                        },
                        {
                            id: 4,
                            title: '陶渊明诗文',
                            count: '102篇',
                            description: '田园诗派开创者，自然质朴',
                            image: require('../../../assets/images/poetry/taoyuanming.png'),
                            color: '#9CAF88'
                        },
                        {
                            id: 2,
                            title: '正始文学',
                            description: '以竹林七贤为代表，玄学色彩浓厚',
                            count: '约800篇',
                            image: require('../../../assets/images/poetry/sandufu.png'),
                            color: '#D4A5A5'
                        },
                        {
                            id: 3,
                            title: '太康文学',
                            description: '形式主义文风盛行，追求辞藻华丽',
                            count: '约1.5千篇',
                            image: require('../../../assets/images/poetry/sandufu.png')
                        }, 
                    ]
                },
                nanBeiDynasty: {
                    title: '南北朝文学',
                    description: '南北文风交融，骈文与乐府诗并行发展',
                    breakthrough: '永明体创立，声律说兴起，文学自觉深化',
                    subcategories: [
                        {
                            id: 1,
                            title: '南朝乐府',
                            description: '吴声歌曲与西曲歌，多写男女恋情',
                            count: '约500首',
                            image: require('../../../assets/images/poetry/sandufu.png'),
                        },
                        {
                            id: 2,
                            title: '北朝乐府',
                            description: '题材广泛，风格豪放刚健',
                            count: '约70首',
                            image: require('../../../assets/images/poetry/sandufu.png'),
                            color: '#C2B2B4'
                        },
                        {
                            id: 3,
                            title: '南朝文人诗',
                            count: '约3千首',
                            description: '谢灵运、谢朓等，山水诗成熟',
                            image: require('../../../assets/images/poetry/sandufu.png')
                        },
                        {
                            id: 4,
                            title: '庾信与北朝文',
                            count: '约200篇',
                            description: '南北文风融合的代表',
                            image: require('../../../assets/images/poetry/sandufu.png'),
                            color: '#95B8D1'
                        },
                        {
                            id: 5,
                            title: '《文选》与《文心雕龙》',
                            count: '2部',
                            description: '文学总集与理论巨著',
                            image: require('../../../assets/images/poetry/sandufu.png'),
                            color: '#EAC4D5'
                        },
                        {
                          id: 6,
                          title: '千字文',
                          description: '全文千字，无一重复',
                          count: '1篇',
                          image: require('../../../assets/images/poetry/sandufu.png'),
                        },
                    ]
                },
                suiTang: {
                    title: '隋唐五代十国文学',
                    description: '诗歌黄金时代的准备与过渡期',
                    breakthrough: '近体诗格律定型，词体开始兴起',
                    subcategories: [
                        {
                            id: 1,
                            title: '隋代文学',
                            description: '南北文风初步融合，骈文仍盛',
                            count: '约1千篇',
                            image: require('../../../assets/images/poetry/tangshi.png'),
                        },
                        {
                            id: 2,
                            title: '唐诗',
                            description: '唐代诗歌精华',
                            count: '5.5万首',
                            image: require('../../../assets/images/poetry/tangshi.png'),
                        },
                        {
                            id: 5,
                            title: '唐词',
                            count: '2千首',
                            description: '唐代词作品',
                            image: require('../../../assets/images/poetry/tangci.png'),
                            color: '#96CEB4'
                        },
                        {
                            id: 3,
                            title: '五代十国词',
                            count: '约1.5千首',
                            description: '花间词派与南唐词人',
                            image: require('../../../assets/images/poetry/tangci.png'),
                            color: '#FFC09F'
                        },
                        {
                            id: 4,
                            title: '敦煌文学',
                            count: '约5万卷',
                            description: '变文、曲子词等民间文学',
                            image: require('../../../assets/images/poetry/tangci.png'),
                            color: '#F4E4AA'
                        }
                    ]
                },
                songDynasty: {
                    title: '宋代文学',
                    description: '词体巅峰，古文运动完成，话本兴起',
                    breakthrough: '宋词成为一代之文学，散文平易自然',
                    subcategories: [
                        {
                            id: 1,
                            title: '宋词',
                            description: '婉约与豪放并存，题材广泛',
                            count: '约2万首',
                            image: require('../../../assets/images/poetry/songci.png'),
                        },
                        {
                            id: 2,
                            title: '宋诗',
                            description: '以文为诗，重理趣',
                            count: '约27万首',
                            image: require('../../../assets/images/poetry/songshi.png'),
                            color: '#B5DDA4'
                        },
                        {
                          id: 3,
                          title: '百家姓',
                          count: '1篇',
                          description: '',
                          image: require('../../../assets/images/poetry/songci.png'),
                          color: '#CCB7EA'
                        },
                        {
                          id: 4,
                          title: '三字经',
                          count: '1篇',
                          description: '',
                          image: require('../../../assets/images/poetry/songci.png'),
                          color: '#FFA5A5'
                        },
                        // {
                        //     id: 4,
                        //     title: '宋话本',
                        //     count: '约200篇',
                        //     description: '白话小说雏形，市井气息浓厚',
                        //     image: require('../../../assets/images/poetry/songci.png'),
                        //     color: '#FFA5A5'
                        // }
                    ]
                },
                yuanDynasty: {
                    title: '元代文学',
                    description: '俗文学兴盛，戏曲与散曲成就卓著',
                    breakthrough: '元曲成为一代之文学，杂剧体制成熟',
                    subcategories: [
                        {
                            id: 1,
                            title: '元杂剧',
                            description: '四折一楔子，曲白相生，情节完整',
                            count: '现存约160种',
                            image: require('../../../assets/images/poetry/sandufu.png'),
                        },
                        {
                            id: 2,
                            title: '散曲',
                            description: '包括小令和套数，语言通俗活泼',
                            count: '约4千首',
                            image: require('../../../assets/images/poetry/sandufu.png'),
                            color: '#A0D2DB'
                        },
                        {
                            id: 3,
                            title: '南戏',
                            count: '现存约20种',
                            description: '南方戏曲，篇幅灵活，声腔丰富',
                            image: require('../../../assets/images/poetry/sandufu.png'),
                            color: '#F4D06F'
                        },
                        {
                            id: 4,
                            title: '元代诗歌',
                            count: '约3万首',
                            description: '延续唐宋诗风，宗唐复古',
                            image: require('../../../assets/images/poetry/sandufu.png'),
                            color: '#C9A8E6'
                        },
                        {
                            id: 5,
                            title: '元代散文',
                            count: '约5千篇',
                            description: '受理学影响，风格平实',
                            image: require('../../../assets/images/poetry/sandufu.png'),
                            color: '#9CAF88'
                        },
                        {
                            id: 6,
                            title: '话本与小说',
                            count: '话本约100种',
                            description: '承宋余绪，为明清小说奠基',
                            image: require('../../../assets/images/poetry/sandufu.png'),
                            color: '#FFA5A5'
                        }
                    ]
                },
                mingQingLiterature: {
                    title: '明清文学',
                    description: '古典文学的总结与转型，小说戏曲达到巅峰',
                    breakthrough: '章回小说成熟，传奇戏曲繁荣，文学理论系统化',
                    subcategories: [
                        {
                            id: 1,
                            title: '明清小说',
                            description: '章回体成熟，白话长篇与文言短篇并盛',
                            count: '小说约3000部',
                            image: require('../../../assets/images/poetry/sandufu.png'),
                        },
                        {
                            id: 2,
                            title: '明清戏曲',
                            description: '昆曲兴盛，传奇与杂剧形式完备',
                            count: '剧本约4000种',
                            image: require('../../../assets/images/poetry/sandufu.png'),
                            color: '#B8E0D2'
                        },
                        {
                            id: 3,
                            title: '明清诗文',
                            count: '诗作约750万首',
                            description: '流派纷呈，复古与创新交织',
                            image: require('../../../assets/images/poetry/sandufu.png'),
                            color: '#E6B8B8'
                        },
                        {
                            id: 4,
                            title: '文学批评',
                            count: '理论著作逾千部',
                            description: '诗话、词语、小说评点繁荣',
                            image: require('../../../assets/images/poetry/sandufu.png'),
                            color: '#D4A5A5'
                        },
                        {
                            id: 5,
                            title: '文言笔记',
                            count: '笔记体著作约3000种',
                            description: '题材广泛，内容博杂',
                            image: require('../../../assets/images/poetry/sandufu.png'),
                            color: '#95B8D1'
                        },
                        {
                            id: 6,
                            title: '民间文学',
                            count: '弹词、宝卷等数万种',
                            description: '说唱艺术与地方戏曲繁荣',
                            image: require('../../../assets/images/poetry/sandufu.png'),
                            color: '#EAC4D5'
                        }
                    ]
                }
            }
        };
    }

    // 选择大类
    selectCategory = (categoryKey:any) => {
        this.setState({ selectedCategory: categoryKey });
    };

    // 渲染分类按钮
    renderCategoryButtons() {
        const { categories, selectedCategory } = this.state;

        return (
            <ScrollView horizontal showsHorizontalScrollIndicator = {false} >
                <View style={styles.categoryContainer}>
                    {Object.keys(categories).map((key) => (
                        <TouchableOpacity
                            key={"category_"+key}
                            style={[
                                styles.categoryButton,
                                selectedCategory === key && styles.selectedCategoryButton
                            ]}
                            onPress={() => this.selectCategory(key)}
                        >
                            <Text style={[
                                styles.categoryButtonText,
                                selectedCategory === key && styles.selectedCategoryButtonText
                            ]}>
                                {categories[key].title}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        );
    }

    // 渲染大类详情
    renderCategoryDetail() {
        const { categories, selectedCategory } = this.state;
        const category = categories[selectedCategory];

        return (
            <Card containerStyle={styles.detailCard}>
                <Card.Title style={styles.detailTitle}>{category.title}</Card.Title>
                <Card.Divider />

                <View style={styles.detailContent}>
                    <Icon
                        name="book"
                        type="font-awesome"
                        color="#517fa4"
                        size={24}
                        containerStyle={styles.icon}
                    />
                    <Text style={styles.description}>
                        {category.description}
                    </Text>
                </View>

                <View style={styles.detailContent}>
                    <Icon
                        name="star"
                        type="font-awesome"
                        color="#FFD700"
                        size={24}
                        containerStyle={styles.icon}
                    />
                    <Text style={styles.breakthrough}>
                        <Text style={styles.breakthroughLabel}>重大突破：</Text>
                        {category.breakthrough}
                    </Text>
                </View>
            </Card>
        );
    }

    // 渲染小类横向滑动列表
    renderSubcategories() {
        const { categories, selectedCategory } = this.state;
        const subcategories = categories[selectedCategory].subcategories;

        return (
            <View style={styles.subcategoryContainer}>
                <Text style={styles.subcategoryTitle}>作品分类</Text>
                <View style={styles.gridContainer}>
                    {subcategories.map((item:any) => (
                        <Card key={"subcategory_"+item.id} containerStyle={[styles.subcategoryCard]}>
                            <TouchableOpacity onPress={() => this.handleItemPress(item)} activeOpacity={0.7}>
                                <Image
                                    source={item.image}
                                    style={styles.subcategoryImage}
                                    resizeMode="cover"
                                />
                                <Text style={styles.subcategoryCardTitle} numberOfLines={1}>
                                    {item.title}
                                    <Text style={styles.count}>
                                        ({item.count})
                                    </Text>
                                </Text>
                                <Text style={styles.subcategoryCardDescription} numberOfLines={1}>
                                    {item.description}
                                </Text>
                            </TouchableOpacity>
                        </Card>
                    ))}
                </View>
            </View>
        );
    }

    handleItemPress = (category:any) => {
        // 这里可以添加导航到详情页的逻辑
        this.props.navigation.navigate("PoetryList",{
            category
        })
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
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={styles.header}>
                        <Text style={styles.headerTitle}>中国古代文学经典</Text>
                        <Text style={styles.headerSubtitle}>传承千年的文化瑰宝</Text>
                    </View>

                    {this.renderCategoryButtons()}
                    {this.renderCategoryDetail()}
                    {this.renderSubcategories()}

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
        backgroundColor: '#f8f4f0',
        padding: 20,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#8B4513',
        marginBottom: 5,
    },
    headerSubtitle: {
        fontSize: 16,
        color: '#8B4513',
    },
    categoryContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        padding: 15,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    categoryButton: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 20,
        backgroundColor: '#ecf0f1',
        marginRight: 10,
    },
    selectedCategoryButton: {
        backgroundColor: '#3498db',
    },
    categoryButtonText: {
        fontSize: 16,
        color: '#2c3e50',
        fontWeight: '500',
    },
    selectedCategoryButtonText: {
        color: '#fff',
    },
    detailCard: {
        borderRadius: 10,
        margin: 15,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        borderWidth: 0,
        overflow: 'hidden',
    },
    detailTitle: {
        fontSize: 20,
        color: '#2c3e50',
        textAlign: 'left',
    },
    detailContent: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 15,
    },
    icon: {
        marginRight: 10,
        marginTop: 2,
    },
    description: {
        fontSize: 16,
        color: '#34495e',
        lineHeight: 24,
        flex: 1,
    },
    breakthrough: {
        fontSize: 14,
        color: '#7f8c8d',
        lineHeight: 20,
        flex: 1,
    },
    breakthroughLabel: {
        fontWeight: 'bold',
        color: '#e74c3c',
    },
    subcategoryContainer: {
        marginTop: 10,
    },
    subcategoryTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginLeft: 20,
    },
    horizontalScroll: {
        paddingHorizontal: 10,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 15,
        paddingBottom: 40,
    },
    subcategoryCard: {
        width: ITEM_WIDTH,
        borderRadius: 8,
        padding: 10,
        marginHorizontal: 5,
        alignItems: 'center',
        borderWidth: 0,
        overflow: 'hidden',
    },
    subcategoryImage: {
        width: (width - 94) / COLUMNS,
        height: (width - 94) / COLUMNS,
        borderRadius: 6,
        marginBottom: 12,
    },
    subcategoryCardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 5,
        textAlign: 'center',
    },
    subcategoryCardDescription: {
        fontSize: 12,
        color: '#7f8c8d',
        textAlign: 'center',
        marginBottom: 10,
    },
    moreButton: {
        backgroundColor: '#3498db',
        paddingVertical: 6,
        paddingHorizontal: 15,
        borderRadius: 15,
    },
    moreButtonText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '500',
        textAlign: 'center',
    },
    count: {
        fontSize: 12,
        fontWeight: '600',
        color: '#E74C3C',
        textAlign: 'center',
        marginBottom: 5,
    },
});

export default AncientLiterature;