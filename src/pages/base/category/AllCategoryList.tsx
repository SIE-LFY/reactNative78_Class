import React, { Component } from 'react';
import { StyleSheet, Text, View, Image, StatusBar, TouchableOpacity, Dimensions, ScrollView, TextInput, Platform, DeviceEventEmitter, Keyboard } from 'react-native';
import { connect } from 'react-redux';


const { width, height } = Dimensions.get('window');

interface Props {
    navigation: any,
}
interface State {
    showPwdFlag: boolean,
    account: any,
    password: any,
    rememberAccountFlag: boolean,
}
class AllCategoryList extends Component<Props, State> {
    render() {
        return (
            <View>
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
    })
)(AllCategoryList)
