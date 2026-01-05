// import React, { Component } from 'react';
// import {
//     View,
//     Text,
//     StyleSheet,
//     ScrollView,
//     Dimensions,
//     TouchableOpacity,
//     Image
// } from 'react-native';
// import { Card, Icon, Header } from 'react-native-elements';
// import { CLASSIC_POETRY } from '../../../constant/constants';

// const { width } = Dimensions.get('window');
// const COLUMNS = 2;
// const ITEM_WIDTH = (width - 30) / COLUMNS; // 减去左右padding

// interface Props {
//     theme: any,
//     navigation: any,
//     route: any,
// }

// interface State {
//     categories: any,
// }

// class PoetryGrid extends Component<Props, State> {
//     constructor(props: Props) {
//         super(props);
//         this.state = {
//             categories: [
//                 {
//                     id: 1,
//                     title: '诗经',
//                     count: '305首',
//                     description: '中国最早的诗歌总集',
//                     icon: require('../../../assets/images/poetry/shijing.png'),
//                     color: '#FF6B6B'
//                 },
//                 {
//                     id: 9,
//                     title: '论语',
//                     count: '20篇',
//                     description: '孔子及其弟子言行录',
//                     icon: require('../../../assets/images/poetry/lunyu.png'),
//                     color: '#4ECDC4'
//                 },
//                 {
//                     id: 2,
//                     title: '尚书',
//                     count: '58篇',
//                     description: '上古历史文献汇编',
//                     icon: require('../../../assets/images/poetry/shangshu.png'),
//                     color: '#4ECDC4'
//                 },
//                 {
//                     id: 3,
//                     title: '唐诗',
//                     count: '5.5万首',
//                     description: '唐代诗歌精华',
//                     icon: require('../../../assets/images/poetry/tangshi.png'),
//                     color: '#45B7D1'
//                 },
//                 {
//                     id: 4,
//                     title: '唐词',
//                     count: '2千首',
//                     description: '唐代词作品',
//                     icon: require('../../../assets/images/poetry/tangci.png'),
//                     color: '#96CEB4'
//                 },
//                 {
//                     id: 5,
//                     title: '宋诗',
//                     count: '27万首',
//                     description: '宋代诗歌作品',
//                     icon: require('../../../assets/images/poetry/songshi.png'),
//                     color: '#FFEAA7'
//                 },
//                 {
//                     id: 6,
//                     title: '宋词',
//                     count: '2万首',
//                     description: '宋代词作巅峰',
//                     icon: require('../../../assets/images/poetry/songci.png'),
//                     color: '#DDA0DD'
//                 },
//                 {
//                     id: 7,
//                     title: '元曲',
//                     count: '4千首',
//                     description: '元代戏曲歌曲',
//                     icon: require('../../../assets/images/poetry/yuanqu.png'),
//                     color: '#98D8C8'
//                 },
//                 {
//                     id: 8,
//                     title: '其他诗词',
//                     count: '10万+',
//                     description: '其他朝代诗词',
//                     icon: require('../../../assets/images/poetry/qita.png'),
//                     color: '#F7DC6F'
//                 }
//             ],
//         };
//     }

//     handleItemPress = (category:any) => {
//         // 这里可以添加导航到详情页的逻辑
//         this.props.navigation.navigate("PoetryList",{
//             category
//         })
//     };

//     renderCategoryItem = (category:any) => {
//         return (
//             <TouchableOpacity
//                 key={category.id}
//                 style={styles.itemContainer}
//                 onPress={() => this.handleItemPress(category)}
//                 activeOpacity={0.7}
//             >
//                 <Card containerStyle={[
//                     styles.card,
//                     // { borderColor: category.color }
//                 ]}>
//                     <View style={[styles.iconContainer, { backgroundColor: `${category.color}20` }]}>
//                         <Image source={category.icon} style={styles.iconImage} />
//                     </View>

//                     <Text style={styles.title} numberOfLines={1}>
//                         {category.title}
//                     </Text>

//                     <Text style={styles.count} numberOfLines={1}>
//                         {category.count}
//                     </Text>

//                     <Text style={styles.description} numberOfLines={2}>
//                         {category.description}
//                     </Text>
//                 </Card>
//             </TouchableOpacity>
//         );
//     };

//     render() {
//         return (
//             <View style={styles.container}>
//                 <Header
//                     placement="left"
//                     leftComponent={{
//                         icon: 'arrow-back',
//                         color: '#fff',
//                         onPress: () => this.props.navigation?.goBack()
//                     }}
//                     centerComponent={{
//                         text: "诗词歌赋",
//                         style: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
//                     }}
//                     backgroundColor="#8B4513"
//                 />
//                 <ScrollView
//                     contentContainerStyle={styles.gridContainer}
//                     showsVerticalScrollIndicator={false}
//                 >
//                     {this.state.categories.map((category:any) =>
//                         this.renderCategoryItem(category)
//                     )}
//                 </ScrollView>
//             </View>
//         );
//     }
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: '#F5F7FA',
//     },
//     header: {
//         paddingHorizontal: 20,
//         paddingBottom: 15,
//         borderBottomWidth: 1,
//         borderBottomColor: '#E0E0E0',
//         marginBottom: 10,
//     },
//     headerTitle: {
//         fontSize: 24,
//         fontWeight: 'bold',
//         color: '#2C3E50',
//         textAlign: 'center',
//     },
//     headerSubtitle: {
//         fontSize: 14,
//         color: '#7F8C8D',
//         textAlign: 'center',
//         marginTop: 5,
//     },
//     gridContainer: {
//         flexDirection: 'row',
//         flexWrap: 'wrap',
//         paddingHorizontal: 15,
//         paddingTop: 15,
//         paddingBottom: 40,
//     },
//     itemContainer: {
//         width: ITEM_WIDTH,
//         paddingHorizontal: 5,
//         paddingVertical: 5,
//     },
//     card: {
//         margin: 0,
//         padding: 0,
//         paddingHorizontal: 10,
//         paddingTop: 10,
//         paddingBottom: 10,
//         borderRadius: 12,
//         borderWidth: 1,
//         elevation: 2,
//         shadowColor: '#000',
//         shadowOffset: { width: 0, height: 1 },
//         shadowOpacity: 0.1,
//         shadowRadius: 4,
//         alignItems: 'center',
//     },
//     iconContainer: {
//         width: (width - 100) / 2,
//         height: (width - 100) / 2,
//         borderRadius: 30,
//         justifyContent: 'center',
//         alignItems: 'center',
//         marginBottom: 10,
//         overflow: 'hidden',
//     },
//     iconImage: {
//         width: (width-110)/2,
//         height: (width - 110) / 2,
//         resizeMode: 'contain',
//     },
//     title: {
//         fontSize: 18,
//         fontWeight: 'bold',
//         color: '#2C3E50',
//         textAlign: 'center',
//         marginBottom: 3,
//     },
//     count: {
//         fontSize: 13,
//         fontWeight: '600',
//         color: '#E74C3C',
//         textAlign: 'center',
//         marginBottom: 5,
//     },
//     description: {
//         fontSize: 12,
//         color: '#7F8C8D',
//         textAlign: 'center',
//         lineHeight: 16,
//     },
// });

// export default PoetryGrid;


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

const { width } = Dimensions.get('window');

interface Props {
    theme: any,
    navigation: any,
    route: any,
}

interface State {
    categories: any,
    selectedCategory: any,
}

class AncientLiteratureApp extends Component<Props, State>  {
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
                tangSong: {
                    title: '唐诗宋词',
                    description: '中国古典诗歌的黄金时代',
                    breakthrough: '格律诗达到顶峰，词体文学繁荣发展',
                    subcategories: [
                        {
                            id: 1,
                            title: '唐诗',
                            description: '唐代诗歌精华',
                            count: '5.5万首',
                            image: require('../../../assets/images/poetry/tangshi.png'),
                        },
                        {
                            id: 4,
                            title: '唐词',
                            count: '2千首',
                            description: '唐代词作品',
                            image: require('../../../assets/images/poetry/tangci.png'),
                            color: '#96CEB4'
                        },
                        {
                            id: 2,
                            title: '宋词',
                            count: '2万首',
                            description: '宋代词作经典',
                            image: require('../../../assets/images/poetry/songci.png')
                        },
                        {
                            id: 5,
                            title: '宋诗',
                            count: '27万首',
                            description: '宋代诗歌作品',
                            image: require('../../../assets/images/poetry/songshi.png'),
                            color: '#FFEAA7'
                        },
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
            <View style={styles.categoryContainer}>
                {Object.keys(categories).map((key) => (
                    <TouchableOpacity
                        key={key}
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
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.horizontalScroll}
                >
                    {subcategories.map((item:any) => (
                        <Card key={item.id} containerStyle={[styles.subcategoryCard]}>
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
                </ScrollView>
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
                <ScrollView>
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
    subcategoryCard: {
        width: 180,
        borderRadius: 8,
        padding: 10,
        marginHorizontal: 5,
        alignItems: 'center',
        borderWidth: 0,
        overflow: 'hidden',
    },
    subcategoryImage: {
        width: 160,
        height: 160,
        borderRadius: 6,
        marginBottom: 15,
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

export default AncientLiteratureApp;