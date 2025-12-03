import React, { Component } from 'react';
import { StyleSheet, Text, View, Image, StatusBar, TouchableOpacity, Dimensions, ScrollView, TextInput, Platform, DeviceEventEmitter, Keyboard } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { connect } from 'react-redux';


const { width, height } = Dimensions.get('window');

interface Props {
    navigation: any,
    userLogin: Function,
    initAPP: Function
}
interface State {
    showPwdFlag: boolean,
    account: any,
    password: any,
    rememberAccountFlag: boolean,
}
class Login extends Component<Props, State> {
    keyboardDidShowListener: any = null
    keyboardDidHideListener: any = null
    constructor(props) {
        super(props);
        this.state = {
            showPwdFlag: true,
            account: '',
            password: '',
            rememberAccountFlag: true,
        };
    }

    componentDidMount() {
        this.props.initAPP();
        //PgySdkService.checkUpdate();
        AsyncStorage.getItem('rememberUserInfo').then(result => {
            if (result != null) {
                let rememberUserInfo = JSON.parse(result);
                this.setState({
                    account: rememberUserInfo.account,
                    password: rememberUserInfo.password,
                });
            }
        }).catch(error => {
        })
    }

    componentWillUnmount() {
        this.keyboardDidShowListener && this.keyboardDidShowListener.remove();
        this.keyboardDidHideListener && this.keyboardDidHideListener.remove();
    }

    handleLogin() {
        if (!this.state.account) {
            Toast.info({
                content: '请输入用户名',
                mask: false,
            });
            return;
        }
        if (!this.state.password) {
            Toast.info({
                content: '请输入密码',
                mask: false,
            });
            return;
        }
        HttpService.post(api.api_brc_login, {
            account: this.state.account,
            password: this.state.password
        }).then(res => {
            if (res.code == 'Success') {
                if (this.state.rememberAccountFlag) {
                    let userAccount = {
                        account: this.state.account,
                        password: this.state.password,
                    }
                    AsyncStorage.setItem('rememberUserInfo', JSON.stringify(userAccount));
                } else {
                    let userAccount = {
                        account: this.state.account,
                        password: '',
                    }
                    AsyncStorage.setItem('rememberUserInfo', JSON.stringify(userAccount));
                }
                let userInfo = res.data;
                let appList = MENU_LIST;
                if (res.data.buttonshow) {
                    let buttonshowData = res.data.buttonshow.split("");
                    buttonshowData.map((item, index) => {
                        if (item == '1') {
                            appList[index].showFlag = true;
                        } else {
                            // 处理数组下标越界问题
                            if (index >= appList.length) {
                                return
                            }
                            appList[index].showFlag = false;
                        }
                    })
                }
                userInfo.account = this.state.account;
                userInfo.appList = appList;
                setTimeout(() => {
                    this.props.userLogin(userInfo)
                    this.props.navigation.navigate('Home');
                }, 1000)
            } else {
                Toast.info(res.message, 1.5);
            }
        }).catch(error => {
        });
    }

    render() {
        return (
            <View style={[styles.bgColorFFF, { height: '100%' }]}>
                <StatusBar hidden={false} barStyle="dark-content" backgroundColor="#fff" />
            </View>
        );
    }
}

const styles = StyleSheet.create({
    inputItem: {
        paddingLeft: 8,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f9f9f9',
        borderWidth: 1,
        borderColor: '#e2e6eb',
        borderRadius: 8,
        height: 46,
        overflow: 'hidden',
    },
    loginTextInput: {
        paddingLeft: 8,
        fontSize: 14,
        color: '#333',
    },

})


export default connect(
    (state: any) => ({
        userInfo: state.user.userInfo
    }),
    (dispatch: any) => ({
        userLogin: user => dispatch(userLogin(user)),
        initAPP: () => dispatch(initAPP()),
    })
)(Login)
