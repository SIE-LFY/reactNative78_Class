import React, { Component } from 'react';
import {
    View,
    StyleSheet,
    TouchableOpacity,
    Text,
} from 'react-native';

interface Props {
    navigation: any,
    title: any,
}

interface State {
}

class StoryBgDecoration extends Component<Props, State>  {
    render() {
        return (
            <View>
                <View style={styles.decorationContainer}>
                    <View style={styles.cloud1} />
                    <View style={styles.cloud2} />
                    {/* <View style={styles.star1} /> */}
                    {/* <View style={styles.star2} /> */}
                    <View style={styles.star3} />
                </View>

                {/* 自定义卡通头部 */}
                <View style={styles.cartoonHeader}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => this.props.navigation?.goBack()}
                    >
                        <Text style={styles.backButtonText}>← 返回</Text>
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>✨ {this.props.title} ✨</Text>
                    <View style={styles.headerRight} />
                </View>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    decorationContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: 'none',
    },
    cloud1: {
        position: 'absolute',
        top: 50,
        left: 20,
        width: 60,
        height: 30,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderRadius: 30,
    },
    cloud2: {
        position: 'absolute',
        top: 30,
        right: 30,
        width: 80,
        height: 35,
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        borderRadius: 35,
    },
    star1: {
        position: 'absolute',
        top: 100,
        right: 60,
        width: 20,
        height: 20,
        backgroundColor: '#FFD700',
        borderRadius: 10,
        transform: [{ rotate: '45deg' }],
    },
    star2: {
        position: 'absolute',
        top: 150,
        left: 50,
        width: 15,
        height: 15,
        backgroundColor: '#87CEEB',
        borderRadius: 7.5,
        transform: [{ rotate: '45deg' }],
    },
    star3: {
        position: 'absolute',
        bottom: 100,
        right: 40,
        width: 25,
        height: 25,
        backgroundColor: '#FFB6C1',
        borderRadius: 12.5,
        transform: [{ rotate: '45deg' }],
    },
    cartoonHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 50,
        paddingBottom: 15,
        backgroundColor: '#FF9966', // 温暖的橙色
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 8,
    },
    backButton: {
        backgroundColor: 'white',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    backButtonText: {
        color: '#FF9966',
        fontWeight: 'bold',
        fontSize: 14,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
        textShadowColor: 'rgba(0, 0, 0, 0.1)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
    },
    headerRight: {
        width: 60, // 占位保持平衡
    },
    
});

export default StoryBgDecoration;