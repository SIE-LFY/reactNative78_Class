import React, { Component } from 'react';
import { StyleSheet, Text, View, Image, StatusBar, TouchableOpacity, Dimensions, ScrollView, } from 'react-native';
import { connect } from 'react-redux';


const { width, height } = Dimensions.get('window');
interface Props {
    route: any,
    navigation: any,
    userInfo: any,
    logoutApp: Function,
    serviceHost: any,
}
interface State {
}
class MyProfile extends Component<Props, State> {
    constructor(props) {
        super(props);
        this.state = {
        };
    }

    componentDidMount() {
    }

    logout() {
        this.props.navigation.navigate('Login');
    }


    render() {
        return (
            <View style={styles.viewContainer}>
                <StatusBar hidden={false} barStyle="dark-content" backgroundColor="#fff" />
                {/* <NavigationStatusBar bgColor={'#fff'} />
                <Header title={"我的"}></Header> */}
                <View style={styles.commonborderUnderline}></View>
                <ScrollView style={[styles.mlr16, styles.mt20,]} showsVerticalScrollIndicator={false}>
                    <View style={[styles.mt50, styles.pt20, styles.mlr16]}>
                        <TouchableOpacity style={[styles.loginTouchableOpacity]} onPress={() => this.logout()}>
                            <Text style={[styles.loginTouchableOpacityText]}>退出登录</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    viewContainer: {
        flex: 1,
        backgroundColor: '#fff',
    },
})

export default connect(
    (state: any) => ({
        userInfo: state.user.userInfo,
        serviceHost: state.user.serviceHost,
    }),
    (dispatch: any) => ({
    })
)(MyProfile)

