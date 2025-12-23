import React from 'react';
import {
    StyleSheet,
    View,
    ScrollView,
    Text,
    Dimensions
} from 'react-native';
import { Card, Icon, Divider, Avatar } from 'react-native-elements';
import StoryBgDecoration from './StoryBgDecoration';
import AutoIndentParagraph from '../../../common/AutoIndentParagraph';

const { width } = Dimensions.get('window');

interface Props {
    navigation: any,
    route: any,
}

interface State {
    story: any,
}

class FairyTaleDetail extends React.Component<Props, State>  {
    constructor(props: Props) {
        super(props);

        this.state = {
            story: this.props.route?.params?.story || {},
        };
    }

    render() {
        const { story } = this.state;

        return (
            <View style={styles.container}>
                <StoryBgDecoration title={story.title} navigation={this.props.navigation} />
                <ScrollView showsVerticalScrollIndicator={false}>
                    {/* 故事概要 */}
                    <View style={[styles.sectionCard]}>
                        <AutoIndentParagraph style={styles.summaryText}>{story.summary}</AutoIndentParagraph>
                        {story.moral ? 
                            <View style={styles.moralContainer}>
                                <Text style={styles.moralTitle}>故事寓意：</Text>
                                <Text style={styles.moralText}>{story.moral}</Text>
                            </View>
                            :
                            null
                        }
                    </View>
                </ScrollView>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FAF3E0',
    },
    sectionCard: {
        marginHorizontal: 15,
        marginBottom: 30,
        marginTop: 25,
    },
    summaryText: {
        fontSize: 16,
        lineHeight: 24,
        color: '#34495E',
        textAlign: 'justify',
        fontWeight: '500'
    },
    moralContainer: {
        backgroundColor: '#FFF8E1',
        borderRadius: 8,
        padding: 12,
        marginTop: 15,
    },
    moralTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#D35400',
    },
    moralText: {
        marginTop: 8,
        fontSize: 16,
        color: '#D35400',
        flex: 1,
    },
});

export default FairyTaleDetail;