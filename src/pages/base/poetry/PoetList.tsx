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
import { 
    CELEBRITY_NAME_ACHIEVE_XI_ZHOU,
    CELEBRITY_NAME_ACHIEVE_DONG_ZHOU,
    CELEBRITY_NAME_ACHIEVE_TANG, 
    CELEBRITY_NAME_ACHIEVE_WU_DAI,
} from '../../../constant/constants';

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
                '唐朝', '五代', '宋朝', '元朝', '明朝', '清朝'
            ],
            filteredPoets: [],
            groupedSections: [],
        };
    }

    componentDidMount() {
        this.groupPoetsByDynasty();
    }

    // 按朝代分组诗人数据
    groupPoetsByDynasty = () => {
        //根据search以及selectedDynasty过滤数据
        let allPoets:any = [
            {
                title: "西周",
                count: CELEBRITY_NAME_ACHIEVE_XI_ZHOU.length,
                data: CELEBRITY_NAME_ACHIEVE_XI_ZHOU,
            },
            {
                title: "东周",
                count: CELEBRITY_NAME_ACHIEVE_DONG_ZHOU.length,
                data: CELEBRITY_NAME_ACHIEVE_DONG_ZHOU,
            },
            {
                title: "唐朝",
                count: CELEBRITY_NAME_ACHIEVE_TANG.length,
                data: CELEBRITY_NAME_ACHIEVE_TANG,
            },
            {
                title: "五代",
                count: CELEBRITY_NAME_ACHIEVE_WU_DAI.length,
                data: CELEBRITY_NAME_ACHIEVE_WU_DAI,
            }
        ];
        if (this.state.selectedDynasty) {
            if (this.state.selectedDynasty == '唐朝') {
                allPoets = [
                    {
                        title: "唐朝",
                        count: CELEBRITY_NAME_ACHIEVE_TANG.length,
                        data: CELEBRITY_NAME_ACHIEVE_TANG,
                    }
                ]
            } else if (this.state.selectedDynasty == '五代') {
                allPoets = [
                    {
                        title: "五代",
                        count: CELEBRITY_NAME_ACHIEVE_WU_DAI.length,
                        data: CELEBRITY_NAME_ACHIEVE_WU_DAI,
                    }
                ]
            } else if (this.state.selectedDynasty == '宋朝') {

            } else if (this.state.selectedDynasty == '元朝') {

            } else if (this.state.selectedDynasty == '明朝') {

            } else if (this.state.selectedDynasty == '清朝') {

            }
        }

        let filteredPoets: any = [];
        allPoets.map((item:any,index:number)=>{
            let poetInfo:any = item;
            let dataTemp:any = []
            item.data.map((subItem:any,subIndex:number)=>{
                if (subItem.name.toLowerCase().includes(this.state.search.toLowerCase()) || subItem.courtesyName.toLowerCase().includes(this.state.search.toLowerCase())) {
                    dataTemp.push(subItem)
                }
            })
            filteredPoets.push({
                ...poetInfo,
                count: dataTemp.length,
                data: this.state.selectedDynasty ?dataTemp : dataTemp.slice(0, 10),
            })
        })
        this.setState({ 
            groupedSections: filteredPoets 
        });
    };

    updateSearch = (search:any) => {
        this.setState({ search },()=> {
            this.groupPoetsByDynasty();
        });
    };

    filterByDynasty = (dynasty:any) => {
        if (this.state.selectedDynasty == dynasty) {
            this.setState({
                selectedDynasty: '',
            },()=>{
                this.groupPoetsByDynasty();
            });
        } else {
            this.setState({
                selectedDynasty: dynasty,
            },()=>{
                this.groupPoetsByDynasty();
            });
        }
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
        <ListItem bottomDivider onPress={() => {
            this.props.navigation.navigate("PoetDetail", { poetData: item, })
        }}>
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
            <Icon name="chevron-right" type="material" size={20} color="#ccc" />
        </ListItem>
    );

    // 渲染朝代标题
    renderSectionHeader = ({ section: { title, count, data } }: any) => {
        return (
            <View style={styles.sectionHeader}>
                <View style={styles.sectionTitleContainer}>
                    <Text style={styles.sectionTitle}>{title}</Text>
                    <Text style={styles.sectionCount}>({count}人)</Text>
                </View>
            </View>
        );
    };

    render() {
        const { search, dynasties, groupedSections = [] } = this.state;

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