// import React, { Component } from 'react';
// import { StyleSheet, Text, View, Image, StatusBar, TouchableOpacity, Dimensions, ScrollView, } from 'react-native';
// import { connect } from 'react-redux';


// const { width, height } = Dimensions.get('window');
// interface Props {
//     route: any,
//     navigation: any,
//     userInfo: any,
//     logoutApp: Function,
//     serviceHost: any,
// }
// interface State {
// }
// class MyProfile extends Component<Props, State> {
//     constructor(props) {
//         super(props);
//         this.state = {
//         };
//     }

//     componentDidMount() {
//     }

//     logout() {
//         this.props.navigation.navigate('Login');
//     }


//     render() {
//         return (
//             <View style={styles.viewContainer}>
//                 <ScrollView style={[styles.mlr16, styles.mt20,]} showsVerticalScrollIndicator={false}>
//                     <View style={[styles.mt50, styles.pt20, styles.mlr16]}>
//                         <TouchableOpacity style={[styles.loginTouchableOpacity]} onPress={() => this.logout()}>
//                             <Text style={[styles.loginTouchableOpacityText]}>退出登录</Text>
//                         </TouchableOpacity>
//                     </View>
//                 </ScrollView>
//             </View>
//         );
//     }
// }

// const styles = StyleSheet.create({
//     viewContainer: {
//         flex: 1,
//         backgroundColor: '#fff',
//     },
// })

// export default connect(
//     (state: any) => ({
//         userInfo: state.user.userInfo,
//         serviceHost: state.user.serviceHost,
//     }),
//     (dispatch: any) => ({
//     })
// )(MyProfile)

// import React from 'react';
// import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialIcons';

// const ProfileScreen = () => {
//     // 用户数据
//     const userInfo = {
//         name: '用户名',
//         avatar: require('../../../assets/images/avatar.jpg'),
//         level: '黄金会员',
//         points: 1280,
//     };

//     // 功能列表
//     const menuItems = [
//         { icon: 'shopping-bag', label: '我的订单', key: 'orders' },
//         { icon: 'favorite', label: '我的收藏', key: 'favorites' },
//         { icon: 'card-giftcard', label: '优惠券', key: 'coupons' },
//         { icon: 'account-balance-wallet', label: '钱包', key: 'wallet' },
//         { icon: 'location-on', label: '地址管理', key: 'address' },
//         { icon: 'settings', label: '设置', key: 'settings' },
//         { icon: 'help', label: '帮助与反馈', key: 'help' },
//         { icon: 'info', label: '关于我们', key: 'about' },
//     ];

//     return (
//         <View style={styles.container}>
//             <ScrollView>
//                 {/* 用户信息头部 */}
//                 <View style={styles.header}>
//                     <Image source={userInfo.avatar} style={styles.avatar} />
//                     <View style={styles.userInfo}>
//                         <Text style={styles.userName}>{userInfo.name}</Text>
//                         <View style={styles.badgeContainer}>
//                             <Text style={styles.levelBadge}>{userInfo.level}</Text>
//                             <Text style={styles.points}>积分: {userInfo.points}</Text>
//                         </View>
//                     </View>
//                     <TouchableOpacity style={styles.editButton}>
//                         <Icon name="edit" size={20} color="#666" />
//                     </TouchableOpacity>
//                 </View>

//                 {/* 功能菜单 */}
//                 <View style={styles.menuContainer}>
//                     {menuItems.map((item, index) => (
//                         <TouchableOpacity
//                             key={item.key}
//                             style={[
//                                 styles.menuItem,
//                                 index % 2 === 0 && styles.menuItemEven
//                             ]}
//                         >
//                             <Icon name={item.icon} size={24} color="#397afc" style={styles.menuIcon} />
//                             <Text style={styles.menuLabel}>{item.label}</Text>
//                             <Icon name="chevron-right" size={20} color="#ccc" />
//                         </TouchableOpacity>
//                     ))}
//                 </View>

//                 {/* 底部信息 */}
//                 <View style={styles.footer}>
//                     <Text style={styles.version}>版本号: 1.0.0</Text>
//                 </View>
//             </ScrollView>
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: '#f5f5f5',
//     },
//     header: {
//         backgroundColor: '#fff',
//         padding: 20,
//         flexDirection: 'row',
//         alignItems: 'center',
//         marginBottom: 10,
//     },
//     avatar: {
//         width: 60,
//         height: 60,
//         borderRadius: 30,
//         marginRight: 15,
//     },
//     userInfo: {
//         flex: 1,
//     },
//     userName: {
//         fontSize: 18,
//         fontWeight: 'bold',
//         marginBottom: 5,
//     },
//     badgeContainer: {
//         flexDirection: 'row',
//         alignItems: 'center',
//     },
//     levelBadge: {
//         backgroundColor: '#FFD700',
//         color: '#000',
//         paddingHorizontal: 8,
//         paddingVertical: 2,
//         borderRadius: 10,
//         fontSize: 12,
//         marginRight: 10,
//     },
//     points: {
//         color: '#666',
//         fontSize: 14,
//     },
//     editButton: {
//         padding: 5,
//     },
//     menuContainer: {
//         backgroundColor: '#fff',
//         borderRadius: 10,
//         margin: 10,
//         overflow: 'hidden',
//     },
//     menuItem: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         padding: 15,
//         borderBottomWidth: 1,
//         borderBottomColor: '#f0f0f0',
//     },
//     menuItemEven: {
//         backgroundColor: '#fafafa',
//     },
//     menuIcon: {
//         marginRight: 15,
//         width: 24,
//     },
//     menuLabel: {
//         flex: 1,
//         fontSize: 16,
//     },
//     footer: {
//         alignItems: 'center',
//         padding: 20,
//     },
//     version: {
//         color: '#999',
//         fontSize: 12,
//     },
// });

// export default ProfileScreen;

import React, { Component } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { Avatar, Card, Divider, Icon, Badge, Button } from 'react-native-elements';
import { connect } from 'react-redux';
import { THEMES } from '../../../constant/constants';

class MyProfile extends Component<Props, State>  {
    constructor(props) {
        super(props);
        this.state = {
            userInfo: {
                name: '用户姓名',
                avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
                level: '黄金会员',
                points: 1280,
                phone: '138****1234'
            },
            menuItems: [
                { icon: 'shopping-bag', label: '我的订单', key: 'orders', badge: 2 },
                { icon: 'favorite', label: '我的收藏', key: 'favorites' },
                { icon: 'card-giftcard', label: '优惠券', key: 'coupons', badge: 5 },
                { icon: 'account-balance-wallet', label: '钱包', key: 'wallet' },
                { icon: 'location-on', label: '地址管理', key: 'address' },
                { icon: 'settings', label: '设置', key: 'Settings' },
                { icon: 'help', label: '帮助与反馈', key: 'help' },
                { icon: 'info', label: '关于我们', key: 'about' },
            ],
            stats: [
                { label: '待付款', value: 2, icon: 'credit-card' },
                { label: '待发货', value: 1, icon: 'local-shipping' },
                { label: '待收货', value: 3, icon: 'local-post-office' },
                { label: '待评价', value: 5, icon: 'rate-review' },
            ]
        };
    }

    componentDidMount() {
        console.log('ProfileScreen mounted');
    }

    handleMenuItemPress = (key) => {
        Alert.alert('提示', `您点击了: ${key}`);
        // 实际项目中这里可以导航到对应页面
        this.props.navigation.navigate('CategoryProductsList')
    }

    handleStatItemPress = (label) => {
        Alert.alert('提示', `查看${label}`);
    }

    // 获取当前主题配置
    getCurrentTheme = () => {
        const { theme } = this.props;
        return THEMES[theme] || THEMES.light; // 默认使用浅色主题
    }

    render() {
        
        const { theme } = this.props;
        const { userInfo, menuItems, stats } = this.state;
        const currentTheme = this.getCurrentTheme();

        return (
            <View style={[styles.container, { backgroundColor: currentTheme.colors.background }]}>
                <ScrollView>
                    {/* 用户信息头部 */}
                    <Card containerStyle={[styles.headerCard, { backgroundColor: currentTheme.colors.cardBackground }]}>
                        <View style={styles.header}>
                            <Avatar
                                rounded
                                size="large"
                                source={{ uri: userInfo.avatar }}
                                containerStyle={styles.avatar}
                            />
                            <View style={styles.userInfo}>
                                <Text style={[styles.userName, { color: currentTheme.colors.text }]}>{userInfo.name}</Text>
                                <View style={styles.badgeContainer}>
                                    <Badge
                                        value={userInfo.level}
                                        status="success"
                                        badgeStyle={styles.levelBadge}
                                        textStyle={styles.levelText}
                                    />
                                    <Text style={[styles.points, { color: currentTheme.colors.text }]}>积分: {userInfo.points}</Text>
                                </View>
                                <Text style={styles.phone}>{userInfo.phone}</Text>
                            </View>
                            <TouchableOpacity
                                style={styles.editButton}
                                onPress={() => this.handleMenuItemPress('edit')}
                            >
                                <Icon name="edit" size={20} color={currentTheme.colors.primary} />
                            </TouchableOpacity>
                        </View>
                    </Card>

                    {/* 订单状态统计 */}
                    <Card containerStyle={[styles.statsCard, { backgroundColor: currentTheme.colors.cardBackground }]}>
                        <View style={styles.statsContainer}>
                            {stats.map((stat, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={styles.statItem}
                                    onPress={() => this.handleStatItemPress(stat.label)}
                                >
                                    <Badge
                                        value={stat.value}
                                        status="error"
                                        containerStyle={styles.statBadge}
                                    />
                                    <Icon name={stat.icon} size={24} color={currentTheme.colors.primary} />
                                    <Text style={[styles.statLabel, { color: currentTheme.colors.text }]}>{stat.label}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </Card>

                    {/* 功能菜单 */}
                    <Card containerStyle={[styles.menuCard, { backgroundColor: currentTheme.colors.cardBackground }]}>
                        {menuItems.map((item, index) => (
                            <View key={item.key}>
                                <TouchableOpacity
                                    style={styles.menuItem}
                                    onPress={() => this.handleMenuItemPress(item.key)}
                                >
                                    <View style={styles.menuLeft}>
                                        <Icon name={item.icon} size={20} color={currentTheme.colors.primary} style={styles.menuIcon} />
                                        <Text style={[styles.menuLabel, { color: currentTheme.colors.text }]}>{item.label}</Text>
                                    </View>
                                    <View style={styles.menuRight}>
                                        {item.badge && (
                                            <Badge
                                                value={item.badge}
                                                status="primary"
                                                containerStyle={styles.badgeContainer}
                                            />
                                        )}
                                        <Icon name="chevron-right" size={20} color="#ccc" />
                                    </View>
                                </TouchableOpacity>
                                {index < menuItems.length - 1 && <Divider style={[styles.divider, { backgroundColor: currentTheme.colors.border }]} />}
                            </View>
                        ))}
                    </Card>

                    {/* 底部操作按钮 */}
                    <Card containerStyle={[styles.footerCard, { backgroundColor: currentTheme.colors.cardBackground }]}>
                        <Button
                            title="退出登录"
                            type="outline"
                            buttonStyle={[styles.logoutButton, { borderColor: currentTheme.colors.primary }]}
                            titleStyle={{ color: currentTheme.colors.primary }}
                            onPress={() => Alert.alert('提示', '确定要退出登录吗?')}
                        />
                        <Text style={[styles.version, { color: currentTheme.colors.text }]}>版本号: 1.0.0</Text>
                    </Card>
                </ScrollView>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    headerCard: {
        borderRadius: 10,
        margin: 10,
        padding: 15,
        marginBottom: 10,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        marginRight: 15,
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    badgeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
    },
    levelBadge: {
        backgroundColor: '#FFD700',
        height: 20,
    },
    levelText: {
        fontSize: 12,
        color: '#000',
    },
    points: {
        fontSize: 14,
        marginLeft: 10,
    },
    phone: {
        color: '#666',
        fontSize: 14,
    },
    editButton: {
        padding: 5,
    },
    statsCard: {
        borderRadius: 10,
        margin: 10,
        padding: 15,
        marginBottom: 10,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    statItem: {
        alignItems: 'center',
    },
    statBadge: {
        position: 'absolute',
        top: -5,
        right: -5,
        zIndex: 1,
    },
    statLabel: {
        fontSize: 12,
        marginTop: 5,
    },
    menuCard: {
        borderRadius: 10,
        margin: 10,
        padding: 0,
        marginBottom: 10,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 15,
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuIcon: {
        marginRight: 15,
        width: 20,
    },
    menuLabel: {
        fontSize: 16,
    },
    menuRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    divider: {
        marginHorizontal: 15,
    },
    footerCard: {
        borderRadius: 10,
        margin: 10,
        padding: 15,
        alignItems: 'center',
    },
    logoutButton: {
        width: '100%',
        marginBottom: 15,
    },
    version: {
        fontSize: 12,
    },
});

export default connect(
    (state: any) => ({
        theme: state.settings.theme,
    }),
    (dispatch: any) => ({
    })
)(MyProfile)