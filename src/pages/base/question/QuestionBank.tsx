// components/QuestionBank.js
import React, { Component } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Button, Card, SearchBar } from 'react-native-elements';
import { Question } from './Question';

export default class QuestionBank extends Component {
    constructor(props) {
        super(props);
        this.state = {
            search: '',
            questions: this.generateQuestionBank(),
            selectedQuestions: []
        };
    }

    generateQuestionBank() {
        // 生成更大的题库
        const questions = [];
        const types = ['single', 'multiple', 'fill', 'judge', 'reading'];
        const subjects = ['数学', '语文', '英语', '物理', '化学', '历史', '地理'];
        const grades = ['一年级', '二年级', '三年级', '四年级', '五年级', '六年级', '初一', '初二', '初三'];

        for (let i = 1; i <= 50; i++) {
            const type = types[Math.floor(Math.random() * types.length)];
            const subject = subjects[Math.floor(Math.random() * subjects.length)];
            const grade = grades[Math.floor(Math.random() * grades.length)];

            questions.push(
                new Question(
                    `bank-${i}`,
                    type,
                    `这是第 ${i} 道${this.getTypeName(type)}题目`,
                    type === 'single' || type === 'multiple' ? ['选项A', '选项B', '选项C', '选项D'] : null,
                    type === 'single' ? '选项A' : type === 'multiple' ? ['选项A', '选项B'] : '答案',
                    [subject, grade, type]
                )
            );
        }

        return questions;
    }

    getTypeName(type) {
        const names = {
            single: '单选',
            multiple: '多选',
            fill: '填空',
            judge: '判断',
            reading: '阅读'
        };
        return names[type] || '';
    }

    getFilteredQuestions() {
        const { search, questions } = this.state;
        if (!search) return questions;

        return questions.filter(question =>
            question.content.includes(search) ||
            question.tags.some(tag => tag.includes(search))
        );
    }

    toggleQuestionSelection = (question) => {
        this.setState(prevState => {
            const isSelected = prevState.selectedQuestions.some(q => q.id === question.id);
            const selectedQuestions = isSelected
                ? prevState.selectedQuestions.filter(q => q.id !== question.id)
                : [...prevState.selectedQuestions, question];

            return { selectedQuestions };
        });
    };

    addSelectedQuestions = () => {
        this.state.selectedQuestions.forEach(question => {
            this.props.onQuestionsSelect(question);
        });
        this.props.onClose();
    };

    renderQuestionItem = ({ item }) => (
        <Card>
            <Text style={styles.questionContent}>{item.content}</Text>
            <Text style={styles.questionMeta}>
                类型: {this.getTypeName(item.type)} | 标签: {item.tags.join(', ')}
            </Text>
            <Button
                title={this.state.selectedQuestions.some(q => q.id === item.id) ? "已选择" : "选择"}
                type={this.state.selectedQuestions.some(q => q.id === item.id) ? "solid" : "outline"}
                onPress={() => this.toggleQuestionSelection(item)}
                size="small"
            />
        </Card>
    );

    render() {
        const filteredQuestions = this.getFilteredQuestions();

        return (
            <View style={styles.container}>
                <Text h4 style={styles.title}>题库选择</Text>

                <SearchBar
                    placeholder="搜索题目或标签..."
                    onChangeText={(search) => this.setState({ search })}
                    value={this.state.search}
                    platform="default"
                />

                <Text style={styles.selectedCount}>
                    已选择: {this.state.selectedQuestions.length} 道题目
                </Text>

                <FlatList
                    data={filteredQuestions}
                    renderItem={this.renderQuestionItem}
                    keyExtractor={(item) => item.id}
                    style={styles.questionList}
                />

                <View style={styles.buttons}>
                    <Button
                        title="取消"
                        type="outline"
                        onPress={this.props.onClose}
                        containerStyle={styles.button}
                    />
                    <Button
                        title="添加选中题目"
                        onPress={this.addSelectedQuestions}
                        disabled={this.state.selectedQuestions.length === 0}
                        containerStyle={styles.button}
                    />
                </View>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        width: 400,
        height: 600,
        padding: 10,
    },
    title: {
        textAlign: 'center',
        marginBottom: 20,
    },
    selectedCount: {
        margin: 10,
        fontSize: 16,
        fontWeight: 'bold',
    },
    questionList: {
        flex: 1,
        marginVertical: 10,
    },
    questionContent: {
        fontSize: 14,
        marginBottom: 5,
    },
    questionMeta: {
        fontSize: 12,
        color: '#666',
        marginBottom: 10,
    },
    buttons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    button: {
        flex: 0.48,
    },
});