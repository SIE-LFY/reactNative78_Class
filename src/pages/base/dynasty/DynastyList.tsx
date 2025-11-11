import React from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    StatusBar,
    Dimensions,
} from 'react-native';
import { Header, ListItem, Avatar, Icon } from 'react-native-elements';
import { DYNASTIES_MAJOR_EVENTS } from '../../../constant/constants';
import CommonService from '../../../common/CommonService';
import publicStyles from '../../styles/publicStyles';

interface Props {
    theme: any,
    navigation: any,
}

interface State {
    dynastyData: any,
    expandedDynasty: any,
    expandedEmperor: any,
}

const { width, height } = Dimensions.get('window');

class DynastyList extends React.Component<Props, State> {
    constructor(props:Props) {
        super(props);
        this.state = {
            expandedDynasty: null,
            expandedEmperor: null,
            dynastyData:[],
        };
    }

    componentDidMount() {
        this.setState({
            dynastyData: DYNASTIES_MAJOR_EVENTS,
        })
    }

    // 切换朝代展开状态
    toggleDynasty = (dynasty:any) => {
        this.setState(prevState => ({
            expandedDynasty: prevState.expandedDynasty === dynasty ? null : dynasty,
            expandedEmperor: null
        }));
    };

    // 切换君王展开状态
    toggleEmperor = (name:any) => {
        this.setState(prevState => ({
            expandedEmperor: prevState.expandedEmperor === name ? null : name
        }));
    };

    // 获取朝代图标
    getDynastyIcon = (dynastyName:any) => {
        const icons:any = {
            '夏朝': 'crown',
            '商朝': 'shield',
            '周朝': 'book',
            '秦朝': 'fire',
            '汉朝': 'star'
        };
        return icons[dynastyName] || 'history';
    };

    // 渲染朝代项
    renderDynastyItem = ({ item }:any) => {
        const isExpanded = this.state.expandedDynasty === item.dynasty;
        return (
            <ListItem.Accordion
                content={
                    <>
                        <Avatar
                            icon={{ name: this.getDynastyIcon(item.dynasty), type: 'font-awesome' }}
                            containerStyle={styles.dynastyAvatar}
                        />
                        <ListItem.Content>
                            <ListItem.Title style={styles.dynastyTitle}>
                                <Text onPress={() => { this.goToBaiKe(item.dynasty) }}>{item.dynasty}</Text>
                            </ListItem.Title>
                            <ListItem.Subtitle style={styles.dynastyPeriod}>
                                {item.time_period}
                            </ListItem.Subtitle>
                            <ListItem.Subtitle style={{
                                fontSize: 10,
                                color: '#999',
                                marginTop: 2,
                            }}>
                                {item.characteristic}
                            </ListItem.Subtitle>
                        </ListItem.Content>
                    </>
                }
                isExpanded={isExpanded}
                underlayColor="#fff"
                onPress={() => this.toggleDynasty(item.dynasty)}
                containerStyle={styles.dynastyContainer}
            >
                {item.multiple_periods_dynasty && item.multiple_periods_dynasty.length>0 ?
                    item.multiple_periods_dynasty.map((subItem:any,subIndex:any) => {
                        return (
                            <View key={subItem.name + '_' + subIndex} style={[styles.subDynastyContainer]}>
                                <ListItem.Content style={{marginLeft: 12,marginBottom:8,}}>
                                    <ListItem.Title style={styles.dynastyTitle}>
                                        <Text onPress={() => { this.goToBaiKe(subItem.dynasty) }}>{subItem.dynasty}</Text>
                                    </ListItem.Title>
                                    <ListItem.Subtitle style={styles.dynastyPeriod}>
                                        {subItem.time_period}
                                    </ListItem.Subtitle>
                                    {subItem.characteristic ? 
                                        <ListItem.Subtitle style={{
                                            fontSize: 10,
                                            color: '#999',
                                            marginTop: 2,
                                        }}>
                                            {subItem.characteristic}
                                        </ListItem.Subtitle>
                                        :
                                        null
                                    }
                                </ListItem.Content>

                                {subItem.dynasties && subItem.dynasties.length>0 ?
                                    subItem.dynasties.map((pItem:any,pIndex:any) => {
                                        return (
                                            <View key={pItem.name + '_' + pIndex} style={[styles.subDynastyContainer]}>
                                                <ListItem.Content style={{ marginLeft: 16, marginBottom: 8, }}>
                                                    <ListItem.Title style={styles.dynastyTitle}>
                                                        <Text onPress={() => { this.goToBaiKe(pItem.dynasty) }}>{pItem.dynasty}</Text>
                                                    </ListItem.Title>
                                                    <ListItem.Subtitle style={styles.dynastyPeriod}>
                                                        {pItem.time_period}
                                                    </ListItem.Subtitle>
                                                    {pItem.characteristic ?
                                                        <ListItem.Subtitle style={{
                                                            fontSize: 10,
                                                            color: '#999',
                                                            marginTop: 2,
                                                        }}>
                                                            {pItem.characteristic}
                                                        </ListItem.Subtitle>
                                                        :
                                                        null
                                                    }
                                                </ListItem.Content>
                                                {isExpanded && this.renderEmperorsList(pItem.emperors)}
                                            </View>
                                        )
                                    })
                                    :
                                    isExpanded && this.renderEmperorsList(subItem.emperors)
                                }
                            </View>
                        )
                    })
                    :
                    isExpanded && this.renderEmperorsList(item.emperors)
                }
            </ListItem.Accordion>
        );
    };

    // 渲染君王列表
    renderEmperorsList = (emperors:any) => {
        return emperors.map((emperor:any, index:any) => (
            <View key={emperor.name+'_'+index} style={styles.emperorContainer}>
                <ListItem.Accordion
                    content={
                        <ListItem.Content>
                            <View style={styles.emperorHeader}>
                                <Text onPress={() => { this.goToBaiKe(emperor.name, emperor.personal_name) }} style={[styles.emperorName]}>
                                    <Text style={{ color: '#3f7cd4' }}>{emperor.name} </Text>
                                    <Text style={{fontSize:14}}>{emperor.personal_name}</Text>
                                </Text>
                                <Text style={styles.reignPeriod}>{emperor.reign}</Text>
                            </View>
                        </ListItem.Content>
                    }
                    isExpanded={this.state.expandedEmperor === emperor.name}
                    onPress={() => this.toggleEmperor(emperor.name)}
                    underlayColor="#fff"
                    containerStyle={styles.emperorItem}
                >
                    {this.state.expandedEmperor === emperor.name && this.renderEvents(emperor, emperor.important_events)}
                </ListItem.Accordion>
            </View>
        ));
    };

    // 渲染事件列表
    renderEvents = (emperor:any, important_events:any) => {
        return important_events.map((event:any, index:any) => (
            <ListItem key={event.name + '_' + index} containerStyle={styles.eventItem}>
                <Icon
                    name="check-circle"
                    type="font-awesome"
                    size={16}
                    color="#4CAF50"
                    containerStyle={styles.eventIcon}
                />
                <ListItem.Content>
                    <ListItem.Title style={styles.eventText}>
                        <Text onPress={()=>{ this.goToBaiKe(event.name)}} style={{ fontWeight: '600', fontSize: 16, paddingRight: 8 }}>{event.name}</Text>
                        <Text style={{
                            fontSize: 12,
                            fontStyle: 'italic',
                            color:'#333'
                        }}>【{event.year}】</Text>
                        <Text>{event.description}</Text>
                    </ListItem.Title>
                </ListItem.Content>
            </ListItem>
        ));
    };

    // 跳转到百度百科
    goToBaiKe = (content: any, subContent?: any) => {
        CommonService.goToBaiKe(content, subContent)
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
                        text: '中国历代君王及重大事件',
                        style: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
                    }}
                    backgroundColor="#8B4513"
                />
                <FlatList
                    data={this.state.dynastyData}
                    renderItem={this.renderDynastyItem}
                    keyExtractor={item => item.dynasty}
                    showsVerticalScrollIndicator={false}
                />
            </View>
        );
    }
}

const styles = StyleSheet.create({
    ...publicStyles,
    container: {
        flex: 1,
        backgroundColor: '#fefefe',
    },
    dynastyContainer: {
        backgroundColor: '#fff',
        marginHorizontal: 10,
        marginVertical: 5,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    subDynastyContainer: {
        backgroundColor: '#fff',
        marginBottom: 8,
        paddingHorizontal:5,
        paddingVertical:10,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    dynastyAvatar: {
        backgroundColor: '#FF9800',
        marginRight: 8,
    },
    dynastyTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    dynastyPeriod: {
        fontSize: 14,
        color: '#666',
        marginTop: 2,
    },
    emperorContainer: {
        marginLeft: 20,
        marginRight: 10,
    },
    emperorItem: {
        backgroundColor: '#f5f5f5',
        marginVertical: 2,
        borderRadius: 8,
    },
    emperorHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
    },
    emperorName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#444',
    },
    reignPeriod: {
        fontSize: 12,
        color: '#888',
        fontStyle: 'italic',
        // width: 0.6 * width,
    },
    eventItem: {
        backgroundColor: '#ffffff',
        marginVertical: 1,
        paddingVertical: 5,
    },
    eventIcon: {
        marginRight: 5,
    },
    eventText: {
        fontSize: 14,
        color: '#555',
    },
});

export default DynastyList