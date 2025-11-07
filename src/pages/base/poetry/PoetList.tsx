import React, { Component } from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    SectionList
} from 'react-native';
import {
    SearchBar,
    ListItem,
    Avatar,
    Icon,
    Card,
    Header,
} from 'react-native-elements';

interface Props {
    theme: any,
    navigation: any,
    route: any,
}

interface State {
    search: any,
    selectedDynasty: any,
    selectedPoet: any,
    dynasties: any,
    poets: any,
    filteredPoets: any,
    groupedSections: any,
}

class PoetList extends Component<Props, State>  {
    constructor(props:Props) {
        super(props);
        this.state = {
            search: '',
            selectedDynasty: null,
            selectedPoet: null,
            dynasties: [
                '唐朝', '宋朝', '元朝', '明朝', '清朝'
            ],
            poets: [
                {
                    "name": "王鉴",
                    "dynasty": "唐朝",
                    "courtesyName": "未知",
                    "birthAndDeath": "公元生卒年不详",
                    "placeOfOrigin": "洛阳（今河南洛阳）人",
                    "officialPosition": ["无"],
                    "numberOfArticlesAndPoems": "作品数1首",
                    "historicalEvaluation": "唐代诗人",
                    "lifeStory": "贞元十六年进士",
                    "representativePoetry": ["《赋得玉水记方流》"]
                },
                {
                    "name": "李白",
                    "dynasty": "唐朝",
                    "courtesyName": "太白",
                    "birthAndDeath": "701年-762年",
                    "placeOfOrigin": "陇西成纪（今甘肃天水）人",
                    "officialPosition": ["翰林待诏"],
                    "numberOfArticlesAndPoems": "作品数约1000首",
                    "historicalEvaluation": "诗仙",
                    "lifeStory": "唐代伟大的浪漫主义诗人",
                    "representativePoetry": ["《将进酒》", "《静夜思》", "《蜀道难》"]
                },
                {
                    "name": "杜甫",
                    "dynasty": "唐朝",
                    "courtesyName": "子美",
                    "birthAndDeath": "712年-770年",
                    "placeOfOrigin": "河南巩县（今河南巩义）人",
                    "officialPosition": ["左拾遗"],
                    "numberOfArticlesAndPoems": "作品数约1400首",
                    "historicalEvaluation": "诗圣",
                    "lifeStory": "唐代伟大的现实主义诗人",
                    "representativePoetry": ["《春望》", "《登高》", "《三吏三别》"]
                },
                {
                    "name": "白居易",
                    "dynasty": "唐朝",
                    "courtesyName": "乐天",
                    "birthAndDeath": "772年-846年",
                    "placeOfOrigin": "河南新郑（今河南新郑）人",
                    "officialPosition": ["太子少傅"],
                    "numberOfArticlesAndPoems": "作品数约2800首",
                    "historicalEvaluation": "诗魔",
                    "lifeStory": "唐代伟大的现实主义诗人",
                    "representativePoetry": ["《长恨歌》", "《琵琶行》"]
                },
                // 更多唐朝诗人...
                {
                    "name": "苏轼",
                    "dynasty": "宋朝",
                    "courtesyName": "子瞻",
                    "birthAndDeath": "1037年-1101年",
                    "placeOfOrigin": "眉州眉山（今四川眉山）人",
                    "officialPosition": ["礼部尚书", "杭州通判"],
                    "numberOfArticlesAndPoems": "作品数约2700首",
                    "historicalEvaluation": "唐宋八大家之一",
                    "lifeStory": "北宋文学家、书画家",
                    "representativePoetry": ["《水调歌头》", "《念奴娇·赤壁怀古》"]
                },
                {
                    "name": "李清照",
                    "dynasty": "宋朝",
                    "courtesyName": "易安居士",
                    "birthAndDeath": "1084年-1155年",
                    "placeOfOrigin": "齐州济南（今山东济南）人",
                    "officialPosition": ["无"],
                    "numberOfArticlesAndPoems": "作品数约90首",
                    "historicalEvaluation": "千古第一才女",
                    "lifeStory": "宋代婉约派词人代表",
                    "representativePoetry": ["《声声慢》", "《如梦令》"]
                },
                {
                    "name": "辛弃疾",
                    "dynasty": "宋朝",
                    "courtesyName": "幼安",
                    "birthAndDeath": "1140年-1207年",
                    "placeOfOrigin": "山东东路济南府（今山东济南）人",
                    "officialPosition": ["江西安抚使"],
                    "numberOfArticlesAndPoems": "作品数约600首",
                    "historicalEvaluation": "词中之龙",
                    "lifeStory": "南宋豪放派词人",
                    "representativePoetry": ["《青玉案·元夕》", "《破阵子》"]
                },
                {
                    "name": "王安石",
                    "dynasty": "宋朝",
                    "courtesyName": "介甫",
                    "birthAndDeath": "1021年-1086年",
                    "placeOfOrigin": "临川（今江西抚州）人",
                    "officialPosition": ["宰相"],
                    "numberOfArticlesAndPoems": "作品数约1500首",
                    "historicalEvaluation": "唐宋八大家之一",
                    "lifeStory": "北宋政治家、文学家",
                    "representativePoetry": ["《泊船瓜洲》", "《元日》"]
                },
                // 添加更多数据以测试显示限制...
                {
                    "name": "王维",
                    "dynasty": "唐朝",
                    "courtesyName": "摩诘",
                    "birthAndDeath": "701年-761年",
                    "placeOfOrigin": "河东蒲州（今山西运城）人",
                    "officialPosition": ["尚书右丞"],
                    "numberOfArticlesAndPoems": "作品数约400首",
                    "historicalEvaluation": "诗佛",
                    "lifeStory": "唐代山水田园诗派代表",
                    "representativePoetry": ["《山居秋暝》", "《使至塞上》"]
                },
                {
                    "name": "孟浩然",
                    "dynasty": "唐朝",
                    "courtesyName": "浩然",
                    "birthAndDeath": "689年-740年",
                    "placeOfOrigin": "襄州襄阳（今湖北襄阳）人",
                    "officialPosition": ["无"],
                    "numberOfArticlesAndPoems": "作品数约200首",
                    "historicalEvaluation": "唐代山水田园诗人",
                    "lifeStory": "与王维并称王孟",
                    "representativePoetry": ["《春晓》", "《过故人庄》"]
                },
                {
                    "name": "李商隐",
                    "dynasty": "唐朝",
                    "courtesyName": "义山",
                    "birthAndDeath": "813年-858年",
                    "placeOfOrigin": "河南荥阳（今河南郑州）人",
                    "officialPosition": ["秘书省校书郎"],
                    "numberOfArticlesAndPoems": "作品数约600首",
                    "historicalEvaluation": "晚唐著名诗人",
                    "lifeStory": "与杜牧合称小李杜",
                    "representativePoetry": ["《锦瑟》", "《夜雨寄北》"]
                },
                {
                    "name": "杜牧",
                    "dynasty": "唐朝",
                    "courtesyName": "牧之",
                    "birthAndDeath": "803年-852年",
                    "placeOfOrigin": "京兆万年（今陕西西安）人",
                    "officialPosition": ["中书舍人"],
                    "numberOfArticlesAndPoems": "作品数约500首",
                    "historicalEvaluation": "晚唐杰出诗人",
                    "lifeStory": "与李商隐并称小李杜",
                    "representativePoetry": ["《清明》", "《山行》"]
                }
            ],
            filteredPoets: [],
            groupedSections: [],
        };
    }

    componentDidMount() {
        this.groupPoetsByDynasty(this.state.poets);
    }

    // 按朝代分组诗人数据
    groupPoetsByDynasty = (poets:any) => {
        const grouped:any = {};
        poets.forEach((poet:any) => {
            if (!grouped[poet.dynasty]) {
                grouped[poet.dynasty] = [];
            }
            grouped[poet.dynasty].push(poet);
        });

        // 转换为SectionList需要的数据格式
        const sections = Object.keys(grouped).map(dynasty => ({
            title: dynasty,
            data: grouped[dynasty]
        }));

        this.setState({ groupedSections: sections });
        return sections;
    };

    updateSearch = (search:any) => {
        this.setState({ search });
        if (search) {
            const filteredPoets = this.state.poets.filter((poet:any) =>
                poet.name.toLowerCase().includes(search.toLowerCase()) ||
                poet.dynasty.toLowerCase().includes(search.toLowerCase()) ||
                poet.courtesyName.toLowerCase().includes(search.toLowerCase())
            );
            const groupedSections = this.groupPoetsByDynasty(filteredPoets);
            this.setState({ groupedSections });
        } else {
            const groupedSections = this.groupPoetsByDynasty(this.state.poets);
            this.setState({ groupedSections });
        }
    };

    filterByDynasty = (dynasty:any) => {
        if (this.state.selectedDynasty === dynasty) {
            // 如果点击已选中的朝代，则取消筛选
            this.setState({
                selectedDynasty: null,
                filteredPoets: this.state.poets
            });
        } else {
            const filteredPoets = this.state.poets.filter((poet:any) =>
                poet.dynasty === dynasty
            );
            this.setState({
                selectedDynasty: dynasty,
                filteredPoets
            });
        }
    };

    selectPoet = (poet:any) => {
        this.setState({ selectedPoet: poet });
    };

    goBackToList = () => {
        this.setState({ selectedPoet: null });
    };

    renderDynastyItem = ({ item }:any) => (
        <TouchableOpacity
            style={[
                styles.dynastyItem,
                this.state.selectedDynasty === item && styles.selectedDynasty
            ]}
            onPress={() => this.filterByDynasty(item)}
        >
            <Text style={[
                styles.dynastyText,
                this.state.selectedDynasty === item && styles.selectedDynastyText
            ]}>
                {item}
            </Text>
        </TouchableOpacity>
    );

    renderPoetItem = ({ item }:any) => (
        <ListItem
            bottomDivider
            onPress={() => this.selectPoet(item)}
        >
            <Avatar
                title={item.name.charAt(0)}
                size="medium"
                rounded
                containerStyle={styles.avatar}
            />
            <ListItem.Content>
                <ListItem.Title style={styles.poetName}>
                    {item.name}
                </ListItem.Title>
                <ListItem.Subtitle style={styles.poetDynasty}>
                    {item.dynasty}
                </ListItem.Subtitle>
                <Text style={styles.poetInfo}>
                    {item.placeOfOrigin} · {item.numberOfArticlesAndPoems}
                </Text>
            </ListItem.Content>
            <Icon name="chevron-right" type="font-awesome" />
        </ListItem>
    );

    renderPoetDetail = () => {
        const { selectedPoet } = this.state;

        if (!selectedPoet) return null;

        return (
            <ScrollView style={styles.detailContainer}>
                <Card containerStyle={styles.detailCard}>
                    <View style={styles.header}>
                        <Avatar
                            title={selectedPoet.name.charAt(0)}
                            size="large"
                            rounded
                            containerStyle={styles.detailAvatar}
                        />
                        <View style={styles.headerText}>
                            <Text style={styles.detailName}>{selectedPoet.name}</Text>
                            <Text style={styles.detailDynasty}>{selectedPoet.dynasty}</Text>
                        </View>
                    </View>

                    <Card.Divider style={styles.divider} />

                    <View style={styles.infoSection}>
                        <Text style={styles.sectionTitle}>基本信息</Text>
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>字/号：</Text>
                            <Text style={styles.infoValue}>{selectedPoet.courtesyName}</Text>
                        </View>
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>生卒：</Text>
                            <Text style={styles.infoValue}>{selectedPoet.birthAndDeath}</Text>
                        </View>
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>籍贯：</Text>
                            <Text style={styles.infoValue}>{selectedPoet.placeOfOrigin}</Text>
                        </View>
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>官职：</Text>
                            <Text style={styles.infoValue}>
                                {selectedPoet.officialPosition.join('、')}
                            </Text>
                        </View>
                    </View>

                    <Card.Divider style={styles.divider} />

                    <View style={styles.infoSection}>
                        <Text style={styles.sectionTitle}>生平评价</Text>
                        <Text style={styles.historicalEvaluation}>
                            {selectedPoet.historicalEvaluation}
                        </Text>
                        <Text style={styles.lifeStory}>
                            {selectedPoet.lifeStory}
                        </Text>
                    </View>

                    <Card.Divider style={styles.divider} />

                    <View style={styles.infoSection}>
                        <Text style={styles.sectionTitle}>代表作品</Text>
                        {selectedPoet.representativePoetry.map((poem:any, index:number) => (
                            <Text key={index} style={styles.poemItem}>
                                • {poem}
                            </Text>
                        ))}
                    </View>

                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={this.goBackToList}
                    >
                        <Text style={styles.backButtonText}>返回列表</Text>
                    </TouchableOpacity>
                </Card>
            </ScrollView>
        );
    };

    // 渲染朝代标题
    renderSectionHeader = ({ section: { title, data } }: any) => {
        return (
            <View style={styles.sectionHeader}>
                <View style={styles.sectionTitleContainer}>
                    <Text style={styles.sectionTitle}>{title}</Text>
                    <Text style={styles.sectionCount}>({data.length}人)</Text>
                </View>
            </View>
        );
    };

    render() {
        const { search, selectedPoet, dynasties, groupedSections = [] } = this.state;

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
                        text: "诗人大全",
                        style: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
                    }}
                    backgroundColor="#8B4513"
                />
                {/* 搜索栏 */}
                <SearchBar
                    placeholder="搜索诗人或朝代..."
                    onChangeText={this.updateSearch}
                    value={search}
                    lightTheme
                    round
                    containerStyle={styles.searchContainer}
                    inputContainerStyle={styles.searchInputContainer}
                />

                {/* 朝代筛选 */}
                <View style={styles.dynastyContainer}>
                    <Text style={styles.sectionTitle}>按朝代筛选</Text>
                    <FlatList
                        horizontal
                        data={dynasties}
                        renderItem={this.renderDynastyItem}
                        keyExtractor={(item) => item}
                        showsHorizontalScrollIndicator={false}
                        style={styles.dynastyList}
                    />
                </View>

                {/* 诗人列表 - 按朝代分组 */}
                {groupedSections.length > 0 ? (
                    <SectionList
                        sections={groupedSections}
                        keyExtractor={(item, index) => item.name + index}
                        renderSectionHeader={this.renderSectionHeader}
                        renderItem={this.renderPoetItem}
                        stickySectionHeadersEnabled={false}
                        style={styles.sectionList}
                        showsVerticalScrollIndicator={false} // 隐藏主列表的垂直滚动条
                    />
                ) : (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>未找到相关诗人</Text>
                    </View>
                )}
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    searchContainer: {
        backgroundColor: 'transparent',
        borderTopWidth: 0,
        borderBottomWidth: 0,
        paddingHorizontal: 10,
    },
    searchInputContainer: {
        backgroundColor: '#fff',
    },
    dynastyContainer: {
        backgroundColor: '#fff',
        padding: 15,
        marginHorizontal: 10,
        marginTop: 2,
        borderRadius: 8,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        marginBottom: 10,
    },
    dynastyList: {
        marginTop: 10,
    },
    dynastyItem: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        backgroundColor: '#f0f0f0',
        borderRadius: 20,
        marginRight: 10,
    },
    selectedDynasty: {
        backgroundColor: '#007AFF',
    },
    dynastyText: {
        fontSize: 14,
        color: '#333',
    },
    selectedDynastyText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    listContainer: {
        flex: 1,
        padding: 10,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    avatar: {
        backgroundColor: '#007AFF',
    },
    poetName: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    poetDynasty: {
        fontSize: 14,
        color: '#666',
        marginTop: 2,
    },
    poetInfo: {
        fontSize: 12,
        color: '#999',
        marginTop: 2,
    },
    detailContainer: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    detailCard: {
        borderRadius: 15,
        padding: 20,
        margin: 10,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    detailAvatar: {
        backgroundColor: '#007AFF',
        marginRight: 15,
    },
    headerText: {
        flex: 1,
    },
    detailName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },
    detailDynasty: {
        fontSize: 16,
        color: '#666',
        marginTop: 5,
    },
    divider: {
        marginVertical: 15,
    },
    infoSection: {
        marginBottom: 10,
    },
    infoRow: {
        flexDirection: 'row',
        marginBottom: 8,
    },
    infoLabel: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
        width: 80,
    },
    infoValue: {
        fontSize: 14,
        color: '#666',
        flex: 1,
    },
    historicalEvaluation: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#007AFF',
        marginBottom: 8,
    },
    lifeStory: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
    },
    poemItem: {
        fontSize: 14,
        color: '#333',
        marginBottom: 5,
        lineHeight: 20,
    },
    backButton: {
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 20,
    },
    backButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    sectionList: {
        flex: 1,
        marginBottom: 10,
    },
    sectionHeader: {
        backgroundColor: '#fff',
        padding: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth:1,
        borderBottomColor:'#f5f5f5'

    },
    sectionTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    sectionCount: {
        fontSize: 14,
        color: '#666',
        marginLeft: 8,
    },
    listItem: {
        marginHorizontal: 10,
        borderRadius: 8,
        marginBottom: 1,
    },
    poetCourtesyName: {
        fontSize: 14,
        color: '#666',
        marginTop: 2,
    },
    detailCourtesyName: {
        fontSize: 14,
        color: '#888',
        marginTop: 2,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 16,
        color: '#666',
    },
});

export default PoetList;