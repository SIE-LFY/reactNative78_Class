// components/TagManager.js
import React, { Component } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Input, Button, Chip, Card } from 'react-native-elements';

export default class TagManager extends Component {
    constructor(props) {
        super(props);
        this.state = {
            tags: ['数学', '语文', '英语', '物理', '化学', '历史', '地理'],
            selectedTags: [],
            newTag: ''
        };
    }

    addTag = () => {
        const { newTag, tags } = this.state;
        if (newTag && !tags.includes(newTag)) {
            this.setState({
                tags: [...tags, newTag],
                newTag: ''
            });
        }
    };

    toggleTag = (tag) => {
        this.setState(prevState => {
            const selectedTags = prevState.selectedTags.includes(tag)
                ? prevState.selectedTags.filter(t => t !== tag)
                : [...prevState.selectedTags, tag];

            this.props.onTagsChange(selectedTags);
            return { selectedTags };
        });
    };

    render() {
        return (
            <View style={styles.container}>
                <Text h4 style={styles.title}>标签管理</Text>

                <Card>
                    <Card.Title>添加新标签</Card.Title>
                    <View style={styles.addTagContainer}>
                        <Input
                            placeholder="输入新标签"
                            value={this.state.newTag}
                            onChangeText={(text) => this.setState({ newTag: text })}
                            containerStyle={styles.input}
                        />
                        <Button
                            title="添加"
                            onPress={this.addTag}
                            containerStyle={styles.addButton}
                        />
                    </View>
                </Card>

                <Card>
                    <Card.Title>选择标签</Card.Title>
                    <FlatList
                        data={this.state.tags}
                        keyExtractor={(item) => item}
                        numColumns={3}
                        renderItem={({ item }) => (
                            <Chip
                                title={item}
                                type={this.state.selectedTags.includes(item) ? "solid" : "outline"}
                                onPress={() => this.toggleTag(item)}
                                containerStyle={styles.chip}
                            />
                        )}
                    />
                </Card>

                <Button
                    title="完成"
                    onPress={this.props.onClose}
                    containerStyle={styles.doneButton}
                />
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        width: 350,
        maxHeight: 500,
        padding: 10,
    },
    title: {
        textAlign: 'center',
        marginBottom: 20,
    },
    addTagContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    input: {
        flex: 1,
    },
    addButton: {
        marginLeft: 10,
    },
    chip: {
        margin: 2,
    },
    doneButton: {
        marginTop: 20,
    },
});