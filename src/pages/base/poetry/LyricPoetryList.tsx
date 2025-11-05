import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Dimensions,
} from 'react-native';
import { Header, Image } from 'react-native-elements';
import publicStyles from '../../styles/publicStyles';

interface Props {
    theme: any,
    navigation: any,
}

interface State {
}

const { width, height } = Dimensions.get('window');

export default class LyricPoetryList extends React.Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
        };
    }

    componentDidMount() {
    }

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
                <ScrollView style={styles.scrollView}>
                    
                    <View style={{ height: 40 }}></View>
                </ScrollView>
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
});