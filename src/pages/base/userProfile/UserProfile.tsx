// components/UserProfile.js - 用户信息组件示例（类组件写法）
import React, { Component } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { setUser, clearUser } from '../../../store/slices/userSlice';

class UserProfile extends Component {
    constructor(props) {
        super(props);
        this.state = {
            name: ''
        };
    }

    handleLogin = () => {
        if (this.state.name.trim()) {
            this.props.setUser({
                id: 1,
                name: this.state.name,
                email: `${this.state.name.toLowerCase()}@example.com`
            });
            this.setState({ name: '' });
        }
    };

    handleLogout = () => {
        this.props.clearUser();
    };

    render() {
        const { userInfo, isLoggedIn } = this.props;

        return (
            <View style={styles.card}>
                <Text style={styles.cardTitle}>用户信息示例 (已持久化)</Text>
                {isLoggedIn ? (
                    <View>
                        <Text style={styles.userInfo}>欢迎, {userInfo.name}!</Text>
                        <Text style={styles.userInfo}>邮箱: {userInfo.email}</Text>
                        <TouchableOpacity
                            style={[styles.button, styles.logoutButton]}
                            onPress={this.handleLogout}
                        >
                            <Text style={styles.buttonText}>退出登录</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View style={styles.loginContainer}>
                        <TextInput
                            style={styles.input}
                            placeholder="输入您的姓名"
                            value={this.state.name}
                            onChangeText={(text) => this.setState({ name: text })}
                        />
                        <TouchableOpacity
                            style={[styles.button, styles.loginButton]}
                            onPress={this.handleLogin}
                        >
                            <Text style={styles.buttonText}>登录</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        );
    }
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 20,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#2c3e50',
    },
    userInfo: {
        fontSize: 16,
        marginBottom: 10,
        color: '#2c3e50',
    },
    loginContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 10,
        marginRight: 10,
    },
    button: {
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    loginButton: {
        backgroundColor: '#2e86de',
    },
    logoutButton: {
        backgroundColor: '#e74c3c',
        marginTop: 10,
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});

// 映射state到props
const mapStateToProps = (state) => ({
    userInfo: state.user.userInfo,
    isLoggedIn: state.user.isLoggedIn,
});

// 映射dispatch到props
const mapDispatchToProps = {
    setUser,
    clearUser,
};

export default connect(mapStateToProps, mapDispatchToProps)(UserProfile);