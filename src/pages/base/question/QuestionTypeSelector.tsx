// components/QuestionTypeSelector.js
import React, { Component } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, Input, Card } from 'react-native-elements';

export default class QuestionTypeSelector extends Component {
    constructor(props) {
        super(props);
        this.state = {
            config: {
                single: { count: 0, totalScore: 0 },
                multiple: { count: 0, totalScore: 0 },
                fill: { count: 0, totalScore: 0 },
                judge: { count: 0, totalScore: 0 },
                reading: { count: 0, totalScore: 0 }
            }
        };
    }

    updateConfig = (type, field, value) => {
        this.setState(prevState => ({
            config: {
                ...prevState.config,
                [type]: {
                    ...prevState.config[type],
                    [field]: parseInt(value) || 0
                }
            }
        }));
    };

    handleSave = () => {
        this.props.onConfigChange(this.state.config);
        this.props.onClose();
    };

    renderTypeConfig = (type, label) => (
        <Card key={type}>
            <Card.Title>{label}</Card.Title>
            <View style={styles.configRow}>
                <Input
                    placeholder="题目数量"
                    keyboardType="numeric"
                    value={this.state.config[type].count.toString()}
                    onChangeText={(value) => this.updateConfig(type, 'count', value)}
                    containerStyle={styles.inputContainer}
                />
                <Input
                    placeholder="总分"
                    keyboardType="numeric"
                    value={this.state.config[type].totalScore.toString()}
                    onChangeText={(value) => this.updateConfig(type, 'totalScore', value)}
                    containerStyle={styles.inputContainer}
                />
            </View>
        </Card>
    );

    render() {
        const types = [
            { key: 'single', label: '单选题' },
            { key: 'multiple', label: '多选题' },
            { key: 'fill', label: '填空题' },
            { key: 'judge', label: '判断题' },
            { key: 'reading', label: '阅读题' }
        ];

        return (
            <View style={styles.container}>
                <Text h4 style={styles.title}>题目类型配置</Text>

                {types.map(type => this.renderTypeConfig(type.key, type.label))}

                <View style={styles.buttons}>
                    <Button
                        title="取消"
                        type="outline"
                        onPress={this.props.onClose}
                        containerStyle={styles.button}
                    />
                    <Button
                        title="保存配置"
                        onPress={this.handleSave}
                        containerStyle={styles.button}
                    />
                </View>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        width: 350,
        padding: 10,
    },
    title: {
        textAlign: 'center',
        marginBottom: 20,
    },
    configRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    inputContainer: {
        flex: 0.48,
    },
    buttons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
    },
    button: {
        flex: 0.48,
    },
});