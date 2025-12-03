import React from 'react';
import { View, Text, StyleSheet, StatusBar, Dimensions, } from 'react-native';
import { WebView } from 'react-native-webview';
import i18next from 'i18next';
import {
    Header,
} from 'react-native-elements';

interface Props {
    route: any,
    navigation: any,
}

interface States {
    sourceHtmlFlag: boolean,
    title: string;
    headers: any,
}
const { width, height } = Dimensions.get('window');
export default class RNWebView extends React.Component<Props, States> {
    constructor(props: Props) {
        super(props);
        this.state = {
            sourceHtmlFlag: this.props.route && this.props.route.params && this.props.route.params.html ? true : false,
            title: this.props.route && this.props.route.params && this.props.route.params.title,
            headers: this.props.route && this.props.route.params && this.props.route.params.headers,
        };
    }

    componentWillUnmount() {
    }

    render() {
        return (
            <View style={{ height: height }}>
                <Header
                    placement="left"
                    leftComponent={{
                        icon: 'arrow-back',
                        color: '#fff',
                        onPress: () => this.props.navigation?.goBack()
                    }}
                    centerComponent={{
                        text: this.state.title,
                        style: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
                    }}
                    backgroundColor="#8B4513"
                />
                <WebView
                    style={{
                        height: height - 100,
                        width: width,
                    }}
                    originWhitelist={['*']}
                    showsVerticalScrollIndicator={false}
                    mixedContentMode="always"
                    source={
                        this.state.sourceHtmlFlag ? { html: this.props.route.params.html } : { uri: this.props.route.params.uri, headers: this.state.headers, }
                    }
                    onLoadStart={() => {
                    }}
                    onLoadEnd={() => {
                    }}
                    onError={() => {
                    }}
                />
            </View>
        )
    }
}
