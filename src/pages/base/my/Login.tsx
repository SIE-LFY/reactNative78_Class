import React, { Component } from 'react';
import {
    View,
    StyleSheet,
    Dimensions,
    StatusBar,
    Text,
    TextInput,
    TouchableOpacity,
    Animated,
    KeyboardAvoidingView,
    Platform,
    ImageBackground,
    ScrollView,
} from 'react-native';
import {
    Header,
    Icon,
    Button,
    CheckBox,
    Divider,
} from 'react-native-elements';

const { width, height } = Dimensions.get('window');

interface Props {
    theme: any,
    navigation: any,
}

interface State {
    fadeAnim: any,
    slideAnim: any,
    formAnim: any,
    username: any,
    password: any,
    rememberMe: any,
    showPassword: any,
    isLoading: any,
    activeTab: any,
}

class LoginPage extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            fadeAnim: new Animated.Value(0),
            slideAnim: new Animated.Value(50),
            formAnim: new Animated.Value(0),
            username: '',
            password: '',
            rememberMe: true,
            showPassword: false,
            isLoading: false,
            activeTab: 'login', // 'login' or 'register'
        };
    }

    componentDidMount() {
        this.startAnimations();
    }

    startAnimations = () => {
        Animated.parallel([
            Animated.timing(this.state.fadeAnim, {
                toValue: 1,
                duration: 1200,
                useNativeDriver: true,
            }),
            Animated.timing(this.state.slideAnim, {
                toValue: 0,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.sequence([
                Animated.delay(300),
                Animated.timing(this.state.formAnim, {
                    toValue: 1,
                    duration: 800,
                    useNativeDriver: true,
                }),
            ]),
        ]).start();
    };

    handleLogin = () => {
        this.setState({ isLoading: true });
        // 模拟登录过程
        setTimeout(() => {
            this.setState({ isLoading: false });
            // 这里应该处理实际的登录逻辑
            console.log('登录信息:', {
                username: this.state.username,
                password: this.state.password,
                rememberMe: this.state.rememberMe
            });
            // 登录成功后返回
            this.props.navigation?.goBack();
        }, 1500);
    };

    handleRegister = () => {
        this.setState({ isLoading: true });
        // 模拟注册过程
        setTimeout(() => {
            this.setState({ isLoading: false });
            console.log('注册信息:', {
                username: this.state.username,
                password: this.state.password
            });
            // 注册成功后切换到登录
            this.setState({ activeTab: 'login' });
        }, 1500);
    };

    handleThirdPartyLogin = (type) => {
        console.log(`${type}登录`);
    };

    renderHeader = () => {
        return (
            <Animated.View
                style={[
                    styles.header,
                    {
                        opacity: this.state.fadeAnim,
                        transform: [{ translateY: this.state.slideAnim }]
                    }
                ]}
            >
                <View style={styles.logoContainer}>
                    <View style={styles.logo}>
                        <Icon
                            name="book-open"
                            type="feather"
                            size={50}
                            color="#FFFFFF"
                        />
                    </View>
                    <Text style={styles.appName}>爱学习</Text>
                    <Text style={styles.appSubtitle}>古典文学知识平台</Text>
                </View>
            </Animated.View>
        );
    };

    renderTabButtons = () => {
        return (
            <Animated.View
                style={[
                    styles.tabContainer,
                    {
                        opacity: this.state.formAnim,
                        transform: [{
                            translateY: this.state.formAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: [20, 0]
                            })
                        }]
                    }
                ]}
            >
                <TouchableOpacity
                    style={[
                        styles.tabButton,
                        this.state.activeTab === 'login' && styles.activeTab
                    ]}
                    onPress={() => this.setState({ activeTab: 'login' })}
                >
                    <Text style={[
                        styles.tabText,
                        this.state.activeTab === 'login' && styles.activeTabText
                    ]}>
                        登录
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.tabButton,
                        this.state.activeTab === 'register' && styles.activeTab
                    ]}
                    onPress={() => this.setState({ activeTab: 'register' })}
                >
                    <Text style={[
                        styles.tabText,
                        this.state.activeTab === 'register' && styles.activeTabText
                    ]}>
                        注册
                    </Text>
                </TouchableOpacity>
            </Animated.View>
        );
    };

    renderLoginForm = () => {
        const { username, password, rememberMe, showPassword, isLoading } = this.state;

        return (
            <Animated.View
                style={[
                    styles.formContainer,
                    {
                        opacity: this.state.formAnim,
                        transform: [{
                            translateY: this.state.formAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: [30, 0]
                            })
                        }]
                    }
                ]}
            >
                {/* 用户名输入框 */}
                <View style={styles.inputContainer}>
                    <View style={styles.inputIcon}>
                        <Icon name="user" type="feather" size={20} color="#8B7355" />
                    </View>
                    <TextInput
                        style={styles.input}
                        placeholder="用户名 / 邮箱"
                        placeholderTextColor="#A1887F"
                        value={username}
                        onChangeText={(text) => this.setState({ username: text })}
                        autoCapitalize="none"
                    />
                </View>

                {/* 密码输入框 */}
                <View style={styles.inputContainer}>
                    <View style={styles.inputIcon}>
                        <Icon name="lock" type="feather" size={20} color="#8B7355" />
                    </View>
                    <TextInput
                        style={styles.input}
                        placeholder="密码"
                        placeholderTextColor="#A1887F"
                        value={password}
                        onChangeText={(text) => this.setState({ password: text })}
                        secureTextEntry={!showPassword}
                    />
                    <TouchableOpacity
                        style={styles.eyeIcon}
                        onPress={() => this.setState({ showPassword: !showPassword })}
                    >
                        <Icon
                            name={showPassword ? "eye-off" : "eye"}
                            type="feather"
                            size={20}
                            color="#8B7355"
                        />
                    </TouchableOpacity>
                </View>

                {/* 记住我 和 忘记密码 */}
                <View style={styles.formOptions}>
                    <CheckBox
                        title="记住我"
                        checked={rememberMe}
                        onPress={() => this.setState({ rememberMe: !rememberMe })}
                        containerStyle={styles.checkbox}
                        textStyle={styles.checkboxText}
                        checkedColor="#8B7355"
                        uncheckedColor="#8B7355"
                        checkedIcon="check-square"
                        uncheckedIcon="square"
                        iconType="feather"
                    />
                    <TouchableOpacity>
                        <Text style={styles.forgotPassword}>忘记密码？</Text>
                    </TouchableOpacity>
                </View>

                {/* 登录按钮 */}
                <Button
                    title={isLoading ? "登录中..." : "登 录"}
                    loading={isLoading}
                    loadingProps={{ color: '#FFFFFF' }}
                    buttonStyle={styles.loginButton}
                    containerStyle={styles.buttonContainer}
                    titleStyle={styles.buttonTitle}
                    onPress={this.handleLogin}
                />
            </Animated.View>
        );
    };

    renderRegisterForm = () => {
        const { username, password, showPassword, isLoading } = this.state;

        return (
            <Animated.View
                style={[
                    styles.formContainer,
                    {
                        opacity: this.state.formAnim,
                        transform: [{
                            translateY: this.state.formAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: [30, 0]
                            })
                        }]
                    }
                ]}
            >
                {/* 用户名输入框 */}
                <View style={styles.inputContainer}>
                    <View style={styles.inputIcon}>
                        <Icon name="user" type="feather" size={20} color="#8B7355" />
                    </View>
                    <TextInput
                        style={styles.input}
                        placeholder="设置用户名"
                        placeholderTextColor="#A1887F"
                        value={username}
                        onChangeText={(text) => this.setState({ username: text })}
                        autoCapitalize="none"
                    />
                </View>

                {/* 密码输入框 */}
                <View style={styles.inputContainer}>
                    <View style={styles.inputIcon}>
                        <Icon name="lock" type="feather" size={20} color="#8B7355" />
                    </View>
                    <TextInput
                        style={styles.input}
                        placeholder="设置密码"
                        placeholderTextColor="#A1887F"
                        value={password}
                        onChangeText={(text) => this.setState({ password: text })}
                        secureTextEntry={!showPassword}
                    />
                    <TouchableOpacity
                        style={styles.eyeIcon}
                        onPress={() => this.setState({ showPassword: !showPassword })}
                    >
                        <Icon
                            name={showPassword ? "eye-off" : "eye"}
                            type="feather"
                            size={20}
                            color="#8B7355"
                        />
                    </TouchableOpacity>
                </View>

                {/* 确认密码输入框 */}
                <View style={styles.inputContainer}>
                    <View style={styles.inputIcon}>
                        <Icon name="lock" type="feather" size={20} color="#8B7355" />
                    </View>
                    <TextInput
                        style={styles.input}
                        placeholder="确认密码"
                        placeholderTextColor="#A1887F"
                        secureTextEntry={!showPassword}
                    />
                </View>

                {/* 协议条款 */}
                <View style={styles.agreementContainer}>
                    <CheckBox
                        checked={true}
                        onPress={() => { }}
                        containerStyle={styles.checkbox}
                        checkedColor="#8B7355"
                        uncheckedColor="#8B7355"
                        checkedIcon="check-circle"
                        uncheckedIcon="circle"
                        iconType="feather"
                        size={20}
                    />
                    <Text style={styles.agreementText}>
                        我已阅读并同意 <Text style={styles.agreementLink}>《用户协议》</Text> 和 <Text style={styles.agreementLink}>《隐私政策》</Text>
                    </Text>
                </View>

                {/* 注册按钮 */}
                <Button
                    title={isLoading ? "注册中..." : "注 册"}
                    loading={isLoading}
                    loadingProps={{ color: '#FFFFFF' }}
                    buttonStyle={styles.registerButton}
                    containerStyle={styles.buttonContainer}
                    titleStyle={styles.buttonTitle}
                    onPress={this.handleRegister}
                />
            </Animated.View>
        );
    };

    renderThirdPartyLogin = () => {
        return (
            <Animated.View
                style={[
                    styles.thirdPartyContainer,
                    {
                        opacity: this.state.formAnim,
                    }
                ]}
            >
                <View style={styles.dividerContainer}>
                    <Divider color="#E8DFCA" width={1} />
                    <Text style={styles.dividerText}>或使用以下方式</Text>
                    <Divider color="#E8DFCA" width={1} />
                </View>

                <View style={styles.thirdPartyButtons}>
                    <TouchableOpacity
                        style={[styles.thirdPartyButton, { backgroundColor: '#DB4437' }]}
                        onPress={() => this.handleThirdPartyLogin('微信')}
                    >
                        <Icon name="wechat" type="antdesign" size={24} color="#FFFFFF" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.thirdPartyButton, { backgroundColor: '#1DA1F2' }]}
                        onPress={() => this.handleThirdPartyLogin('微博')}
                    >
                        <Icon name="weibo" type="antdesign" size={24} color="#FFFFFF" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.thirdPartyButton, { backgroundColor: '#1877F2' }]}
                        onPress={() => this.handleThirdPartyLogin('QQ')}
                    >
                        <Icon name="qq" type="antdesign" size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>
            </Animated.View>
        );
    };

    render() {
        return (
            <ImageBackground
                style={styles.container}
                resizeMode="cover"
            >
                <Header
                    placement="left"
                    leftComponent={{
                        icon: 'arrow-back',
                        color: '#fff',
                        onPress: () => this.props.navigation?.goBack()
                    }}
                    centerComponent={{
                        text: "登录注册",
                        style: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
                    }}
                    backgroundColor="#8B4513"
                />
                <KeyboardAvoidingView
                    style={styles.keyboardAvoid}
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                >
                    <ScrollView
                        style={styles.scrollView}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.scrollContent}
                    >
                        {this.renderHeader()}
                        {this.renderTabButtons()}

                        {this.state.activeTab === 'login' ? this.renderLoginForm() : this.renderRegisterForm()}

                        {/* {this.state.activeTab === 'login' && this.renderThirdPartyLogin()} */}

                        {/* 底部切换提示 */}
                        <Animated.View
                            style={[
                                styles.bottomHint,
                                {
                                    opacity: this.state.formAnim,
                                }
                            ]}
                        >
                            <Text style={styles.hintText}>
                                {this.state.activeTab === 'login' ? '还没有账号？' : '已有账号？'}
                                <Text
                                    style={styles.hintLink}
                                    onPress={() => this.setState({
                                        activeTab: this.state.activeTab === 'login' ? 'register' : 'login'
                                    })}
                                >
                                    {this.state.activeTab === 'login' ? '立即注册' : '立即登录'}
                                </Text>
                            </Text>
                        </Animated.View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </ImageBackground>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F1E8',
    },
    keyboardAvoid: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingTop: Platform.OS === 'ios' ? 60 : 40,
        paddingBottom: 30,
    },
    topDecoration: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },
    decorationLine: {
        width: 30,
        height: 1,
        backgroundColor: '#8B7355',
        marginHorizontal: 10,
        opacity: 0.6,
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
    },
    logoContainer: {
        alignItems: 'center',
    },
    logo: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#8B7355',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    appName: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#5D4037',
        letterSpacing: 2,
        marginBottom: 5,
    },
    appSubtitle: {
        fontSize: 14,
        color: '#8B7355',
        fontStyle: 'italic',
        letterSpacing: 1,
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        padding: 4,
        marginBottom: 25,
        borderWidth: 1,
        borderColor: '#E8DFCA',
        shadowColor: '#8B7355',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
    },
    tabButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: 20,
    },
    activeTab: {
        backgroundColor: '#8B7355',
    },
    tabText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#8B7355',
        marginLeft: 8,
    },
    activeTabText: {
        color: '#FFFFFF',
    },
    formContainer: {
        marginBottom: 25,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E8DFCA',
        marginBottom: 15,
        paddingHorizontal: 15,
        shadowColor: '#8B7355',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 2,
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        height: 50,
        fontSize: 16,
        color: '#5D4037',
    },
    eyeIcon: {
        padding: 5,
    },
    formOptions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    checkbox: {
        backgroundColor: 'transparent',
        borderWidth: 0,
        padding: 0,
        margin: 0,
        marginLeft: 0,
    },
    checkboxText: {
        fontSize: 14,
        color: '#8B7355',
        fontWeight: 'normal',
    },
    forgotPassword: {
        fontSize: 14,
        color: '#8B7355',
        textDecorationLine: 'underline',
    },
    buttonContainer: {
        marginTop: 5,
    },
    loginButton: {
        backgroundColor: '#8B7355',
        borderRadius: 12,
        height: 52,
        borderWidth: 1,
        borderColor: '#8B7355',
        shadowColor: '#8B7355',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    registerButton: {
        backgroundColor: '#556B2F',
        borderRadius: 12,
        height: 52,
        borderWidth: 1,
        borderColor: '#556B2F',
        shadowColor: '#556B2F',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    buttonTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        letterSpacing: 2,
    },
    agreementContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        marginTop: 5,
    },
    agreementText: {
        fontSize: 12,
        color: '#8B7355',
        flex: 1,
        lineHeight: 18,
    },
    agreementLink: {
        color: '#8B7355',
        fontWeight: 'bold',
        textDecorationLine: 'underline',
    },
    thirdPartyContainer: {
        marginTop: 20,
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 20,
    },
    dividerText: {
        fontSize: 12,
        color: '#A1887F',
        marginHorizontal: 15,
        backgroundColor: '#F5F1E8',
        paddingHorizontal: 10,
    },
    thirdPartyButtons: {
        flexDirection: 'row',
        justifyContent: 'center',
    },
    thirdPartyButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    bottomHint: {
        alignItems: 'center',
        marginTop: 20,
    },
    hintText: {
        fontSize: 14,
        color: '#8B7355',
    },
    hintLink: {
        color: '#8B7355',
        fontWeight: 'bold',
        textDecorationLine: 'underline',
        marginLeft: 5,
    },
    bottomDecoration: {
        alignItems: 'center',
        marginTop: 30,
    },
    classicQuote: {
        fontSize: 14,
        color: '#8B7355',
        fontStyle: 'italic',
        letterSpacing: 1,
    },
});

export default LoginPage;