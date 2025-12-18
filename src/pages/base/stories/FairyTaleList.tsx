import React from 'react';
import {
    StyleSheet,
    View,
    ScrollView,
    Text,
    Image,
    Dimensions,
} from 'react-native';
import { ListItem, Avatar, Icon } from 'react-native-elements';
import StoryBgDecoration from './StoryBgDecoration';
import { GRIMM_FAIRY_TALES } from '../../../constant/constants';

interface Props {
    navigation: any,
    route: any,
}

interface State {
    fairyTales: any,
    story: any,
}

const { width, height } = Dimensions.get('window');

class FairyTaleList extends React.Component<Props, State>  {
    constructor(props: Props) {
        super(props);
        this.state = {
            fairyTales: GRIMM_FAIRY_TALES,
            story: this.props.route?.params?.story || {},
        };
    }

    handleStoryPress = (story:any) => {
        this.props.navigation.navigate("FairyTaleDetail",{
            story: story,
        })
    };

    renderStoryItem = (item:any, index:number) => {
        return (
            <ListItem
                key={item.id+"_"+index}
                bottomDivider
                onPress={() => this.handleStoryPress(item)}
                containerStyle={styles.listItem}
            >
                <ListItem.Content>
                    <ListItem.Title style={styles.storyTitle}>
                        {item.title}
                    </ListItem.Title>
                    <Text style={[styles.storyDescription, {paddingTop:5,}]} numberOfLines={2}>
                        {item.description}
                    </Text>
                </ListItem.Content>
                <ListItem.Chevron
                    size={20}
                    color="#8B4513"
                />
            </ListItem>
        );
    };

    render() {
        return (
            <View style={styles.container}>
                <StoryBgDecoration title={this.state.story.title} navigation={this.props.navigation} />
                <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                    <View>
                        <Image
                            source={this.state.story.image}
                            style={{ width: width, height: width * 1280 / 2276,}}
                            resizeMode="cover"
                        />
                        <Text style={[styles.storyDescription, { padding: 10, }]}>{this.state.story.description}</Text>
                    </View>
                    <View style={styles.storyList}>
                        {this.state.fairyTales.map(this.renderStoryItem)}
                    </View>
                </ScrollView>
                <View style={{height:20,}}></View>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFAF0',
    },
    scrollView: {
        flex: 1,
    },
    storyList: {
        backgroundColor: '#fff',
    },
    listItem: {
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        // backgroundColor:'#FFFAF0'
    },
    storyTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2C3E50',
        marginBottom: 2,
    },
    storyDescription: {
        fontSize: 14,
        color: '#34495E',
        lineHeight: 20,
        marginBottom: 8,
    },
});

export default FairyTaleList;