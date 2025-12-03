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

class DynastySong extends React.Component<Props, State> {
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
                        text: '中国历史朝代歌',
                        style: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
                    }}
                    backgroundColor="#8B4513"
                />
                <ScrollView style={styles.scrollView}>
                    <View style={[styles.mt25, styles.pb16,]}>
                        <Text style={[styles.textCenter, styles.fs24, styles.fontWeight600, styles.mb10]}>《中国历史朝代歌》</Text>
                        <Text style={[styles.textCenter, styles.fs18, styles.mb8]}>三皇五帝始，尧舜禹相传，</Text>
                        <Text style={[styles.textCenter, styles.fs18, styles.mb8]}>夏商与西周，东周分两段，</Text>
                        <Text style={[styles.textCenter, styles.fs18, styles.mb8]}>春秋和战国，一统秦两汉，</Text>
                        <Text style={[styles.textCenter, styles.fs18, styles.mb8]}>三分魏蜀吴，二晋前后延，</Text>
                        <Text style={[styles.textCenter, styles.fs18, styles.mb8]}>南北朝并列，隋唐五代传，</Text>
                        <Text style={[styles.textCenter, styles.fs18, styles.mb8]}>宋元明清后，皇朝至此完，</Text>
                        <Text style={[styles.textCenter, styles.fs18]}>民国共和继，代代往下传。</Text>
                    </View>
                    <Image source={require('./../../../assets/images/dynastySong.jpg')} style={styles.imageContainer}></Image>
                    <View style={{height:40}}></View>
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
    imageContainer: {
        height: width*1.336,
        width: width,
    },
});

export default DynastySong