import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Dimensions,
    SectionList,
    TouchableOpacity,
} from 'react-native';
import { Header, Image, ListItem, Avatar, SearchBar, Icon } from 'react-native-elements';
import CommonService from '../../../common/CommonService';
import publicStyles from '../../styles/publicStyles';
import { CI_PAI_LIST } from '../../../constant/constants';

interface Props {
    theme: any,
    navigation: any,
}

interface State {
    lyricPoetryList:any,
    sectionData:any,
    search:any,
    displayedSections:any,
    commonCiPai:any,
}

const { width, height } = Dimensions.get('window');

class LyricPoetryList extends React.Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            lyricPoetryList: [],
            sectionData: [],
            search: '',
            displayedSections: [],
            commonCiPai: [
                '浣溪沙', '水调歌头', '念奴娇', '菩萨蛮',
                '蝶恋花', '满江红', '沁园春', '临江仙',
                '虞美人', '清平乐', '西江月', '如梦令'
            ]
        };
    }

    componentDidMount() {
        this.setState({
            lyricPoetryList: CI_PAI_LIST,
        })
        // 按照拼音首字母分组
        const sectionData = this.groupByPinyinInitial(CI_PAI_LIST);
        this.setState({
            displayedSections: sectionData,
            sectionData: sectionData,
        })
    }

    // 按照拼音首字母分组
    groupByPinyinInitial(data:any) {
        const groups:any = {};

        data.forEach((item:any) => {
            const initial = item.pinyin.charAt(0).toUpperCase();
            if (!groups[initial]) {
                groups[initial] = [];
            }
            groups[initial].push(item);
        });

        // 转换为SectionList需要的格式并排序
        return Object.keys(groups)
            .sort()
            .map(letter => ({
                title: letter,
                data: groups[letter].sort((a:any, b:any) => a.pinyin.localeCompare(b.pinyin))
            }));
    }

    // 搜索处理函数
    handleSearch = (text:any) => {
        this.setState({ search: text });
        if (text === '') {
            this.setState({ 
                displayedSections: this.state.sectionData 
            });
        } else {
            const filteredData = this.state.lyricPoetryList.filter((item:any) =>
                item.name.toLowerCase().includes(text.toLowerCase()) ||
                item.pinyin.toLowerCase().includes(text.toLowerCase())
            );
            const filteredSections = this.groupByPinyinInitial(filteredData);
            this.setState({ displayedSections: filteredSections });
        }
    };

    // 清除搜索
    clearSearch = () => {
        this.setState({
            search: '',
            displayedSections: this.state.sectionData
        });
    };

    // 渲染常用词牌名栏目
    renderCommonCiPai = () => {
        return (
            <View style={styles.commonSection}>
                <Text style={styles.sectionTitle}>常用词牌名</Text>
                <View style={styles.commonContainer}>
                    {this.state.commonCiPai.map((name:any, index:number) => (
                        <TouchableOpacity onPress={()=>{
                            this.props.navigation.navigate('SearchPoetryList', {
                                content: name,
                            })
                        }} key={'CommonCiPai'+'_'+index} style={styles.commonItem}>
                            <Text style={styles.commonText}>{name}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        );
    };

    // 渲染单个词牌名项
    renderCiPaiItem = ({ item }:any) => {
        return (
            <ListItem
                bottomDivider
                onPress={() => this.handleCiPaiPress(item)}
                containerStyle={styles.listItem}
            >
                <Avatar
                    title={item.name.charAt(0)}
                    size="medium"
                    containerStyle={styles.avatar}
                    titleStyle={styles.avatarTitle}
                />
                <ListItem.Content>
                    <ListItem.Title style={styles.itemTitle}>
                        {item.name}
                    </ListItem.Title>
                    <ListItem.Subtitle style={styles.itemSubtitle}>
                        {item.pinyin} • {item.zi_shu}字 • {item.diao}
                    </ListItem.Subtitle>
                    <Text style={styles.authors} numberOfLines={1}>
                        代表作者: 
                        {item.representative_authors.map((subItem:any,subIndex:number)=> 
                            {
                                if (subItem != '无名氏') {
                                    return (<Text style={[styles.fontWeight600,{ color:'#1976d2'}]} onPress={()=>{this.goToBaiKe(subItem)}}>
                                        {subItem} {(subIndex != item.representative_authors.length - 1) && <Text style={[styles.color333]}>、</Text>}
                                    </Text>)
                                } else {
                                    return (<Text>{subItem}</Text>)
                                }
                            })
                        }
                    </Text>
                    <Text style={styles.description} numberOfLines={2}>
                        {item.description}
                    </Text>
                </ListItem.Content>
                <Icon name="chevron-right" type="material" size={20} color="#ccc" />
            </ListItem>
        );
    };

    // 渲染分组标题
    renderSectionHeader = ({ section }:any) => (
        <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderText}>{section.title}</Text>
        </View>
    );

    // 处理词牌名点击
    handleCiPaiPress = (ciPai:any) => {
        this.props.navigation.navigate('SearchPoetryList', {
            content: ciPai.name,
        })
    };

    // 渲染列表头部
    renderListHeader = () => {
        return (
            <View>
                {this.renderCommonCiPai()}
                <Text style={styles.listTitle}>
                    全部词牌名 (按拼音排序)
                </Text>
            </View>
        );
    };

    // 跳转到百度百科
    goToBaiKe = (content: any) => {
        CommonService.goToBaiKe(content)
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
                        text: '词牌名大全',
                        style: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
                    }}
                    backgroundColor="#8B4513"
                />
                <View style={styles.scrollView}>
                    {/* <View style={[styles.mt10, styles.pb16,]}>
                        <Text style={[styles.fs14, styles.mlr16,styles.lineHeight20]}>
                            词享有宋之一代文学的美誉。说到宋词的发展是，前人说，“词至北宋而大，至南宋而深”的说法。
                            他们认为<Text style={{ color: '#3f7cd4' }} onPress={() => { this.goToBaiKe('北宋') }}>北宋</Text>的词很有丰骨，<Text style={{ color: '#3f7cd4' }} onPress={() => { this.goToBaiKe('南宋') }}>南宋</Text>的词韵律很好。大词人<Text style={{ color: '#3f7cd4' }} onPress={() => { this.goToBaiKe('柳永') }}>柳永</Text> 、<Text style={{ color: '#3f7cd4' }} onPress={() => { this.goToBaiKe('苏轼') }}>苏轼</Text> 、<Text style={{ color: '#3f7cd4' }} onPress={() => { this.goToBaiKe('秦观') }}>秦观</Text>等是推动宋词发展的关键人物。
                            而这些精妙的词，是运用一定地节律去附上的，所以，出现了<Text style={{ color: '#3f7cd4' }} onPress={() => { this.goToBaiKe('词牌名') }}>词牌名</Text>。
                        </Text>
                    </View> */}
                    <SearchBar
                        placeholder="搜索词牌名..."
                        onChangeText={this.handleSearch}
                        value={this.state.search}
                        platform="default"
                        containerStyle={styles.searchContainer}
                        inputContainerStyle={styles.searchInput}
                        inputStyle={{ color: '#333' }}
                        onClear={this.clearSearch}
                        lightTheme
                        round
                    />

                    <SectionList
                        sections={this.state.displayedSections}
                        renderItem={this.renderCiPaiItem}
                        renderSectionHeader={this.renderSectionHeader}
                        keyExtractor={(item, index) => item.name + index}
                        ListHeaderComponent={this.renderListHeader}
                        stickySectionHeadersEnabled={true}
                        initialNumToRender={20}
                        maxToRenderPerBatch={20}
                        windowSize={10}
                        style={styles.list}
                        showsVerticalScrollIndicator={false} // 隐藏主列表的垂直滚动条
                    />
                    <View style={{ height: 40 }}></View>
                </View>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    ...publicStyles,
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollView: {
        flex: 1,
    },
    searchContainer: {
        backgroundColor: 'transparent',
        borderBottomWidth: 0,
        borderTopWidth: 0,
    },
    searchInput: {
        backgroundColor: '#f8f4f1',
        borderRadius: 10,
        paddingLeft: 8,
    },
    list: {
        flex: 1,
    },
    commonSection: {
        backgroundColor: '#fff',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#e1e8ed',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 12,
    },
    commonContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    commonItem: {
        backgroundColor: '#e3f2fd',
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 16,
        margin: 4,
        borderWidth: 1,
        borderColor: '#bbdefb',
        alignItems: 'center',
        minWidth: 80,
    },
    commonText: {
        color: '#1976d2',
        fontSize: 14,
        fontWeight: '600',
    },
    commonSubtext: {
        color: '#64b5f6',
        fontSize: 10,
        marginTop: 2,
    },
    listTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#666',
        padding: 15,
        backgroundColor: '#f8f9fa',
    },
    sectionHeader: {
        backgroundColor: '#e9ecef',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#dee2e6',
    },
    sectionHeaderText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#495057',
    },
    listItem: {
        paddingVertical: 12,
    },
    avatar: {
        backgroundColor: '#2196f3',
    },
    avatarTitle: {
        color: '#fff',
        fontWeight: 'bold',
    },
    itemTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    itemSubtitle: {
        fontSize: 13,
        color: '#666',
        marginBottom: 2,
    },
    authors: {
        fontSize: 12,
        color: '#888',
        marginBottom: 4,
    },
    description: {
        fontSize: 11,
        color: '#999',
        lineHeight: 14,
    },
});

export default LyricPoetryList