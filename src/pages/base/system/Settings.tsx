// components/Settings.js - 设置组件示例（类组件写法）
import React, { Component } from 'react';
import { View, Text, TouchableOpacity, Switch, StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { setTheme, setLanguage, toggleNotifications } from '../../../store/slices/settingsSlice';

class Settings extends Component {
    handleSetTheme = (theme) => {
        this.props.setTheme(theme);
    };

    handleSetLanguage = (language) => {
        this.props.setLanguage(language);
    };

    render() {
        const { theme, language, notifications, toggleNotifications } = this.props;

        return (
            <View style={styles.card}>
                <Text style={styles.cardTitle}>设置示例 (已持久化)</Text>

                <View style={styles.settingItem}>
                    <Text style={styles.settingLabel}>主题</Text>
                    <View style={styles.buttonGroup}>
                        <TouchableOpacity
                            style={[styles.themeButton, theme === 'light' && styles.activeButton]}
                            onPress={() => this.handleSetTheme('light')}
                        >
                            <Text style={theme === 'light' ? styles.activeButtonText : styles.buttonText}>浅色</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.themeButton, theme === 'dark' && styles.activeButton]}
                            onPress={() => this.handleSetTheme('dark')}
                        >
                            <Text style={theme === 'dark' ? styles.activeButtonText : styles.buttonText}>深色</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.settingItem}>
                    <Text style={styles.settingLabel}>语言</Text>
                    <View style={styles.buttonGroup}>
                        <TouchableOpacity
                            style={[styles.languageButton, language === 'zh-CN' && styles.activeButton]}
                            onPress={() => this.handleSetLanguage('zh-CN')}
                        >
                            <Text style={language === 'zh-CN' ? styles.activeButtonText : styles.buttonText}>中文</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.languageButton, language === 'en-US' && styles.activeButton]}
                            onPress={() => this.handleSetLanguage('en-US')}
                        >
                            <Text style={language === 'en-US' ? styles.activeButtonText : styles.buttonText}>英文</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.settingItem}>
                    <Text style={styles.settingLabel}>通知</Text>
                    <Switch
                        value={notifications}
                        onValueChange={toggleNotifications}
                        trackColor={{ false: '#767577', true: '#2e86de' }}
                        thumbColor={notifications ? '#f5f6fa' : '#f4f3f4'}
                    />
                </View>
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
        marginBottom: 20,
        color: '#2c3e50',
    },
    settingItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    settingLabel: {
        fontSize: 16,
        color: '#2c3e50',
        flex: 1,
    },
    buttonGroup: {
        flexDirection: 'row',
    },
    themeButton: {
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
        marginRight: 10,
    },
    languageButton: {
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
        marginRight: 10,
    },
    activeButton: {
        backgroundColor: '#2e86de',
        borderColor: '#2e86de',
    },
    buttonText: {
        color: '#2c3e50',
    },
    activeButtonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});

// 映射state到props
const mapStateToProps = (state) => ({
    theme: state.settings.theme,
    language: state.settings.language,
    notifications: state.settings.notifications,
});

// 映射dispatch到props
const mapDispatchToProps = {
    setTheme,
    setLanguage,
    toggleNotifications,
};

export default connect(mapStateToProps, mapDispatchToProps)(Settings);