// components/CategorySelector.js
import React, { Component } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, Card, CheckBox } from 'react-native-elements';
import { Question } from './Question';

export default class CategorySelector extends Component {
    constructor(props) {
        super(props);
        this.state = {
            selectedType: 'single',
            selectedSubject: '',
            selectedGrade: '',
            selectedCategory: '',
            questions: this.generateSampleQuestions()
        };
    }

    generateSampleQuestions() {
        // 生成示例题目
        return [
            new Question('1', 'single', '以下哪个是质数？', ['4', '9', '11', '15'], '11', ['数学', '初中']),
            new Question('2', 'multiple', '以下哪些是编程语言？', ['Java', 'Python', 'HTML', 'CSS'], ['Java', 'Python'], ['计算机', '基础']),
            new Question('3', 'fill', '中国的首都是______。', null, '北京', ['地理', '常识']),
            new Question('4', 'judge', '太阳从西边升起。', ['正确', '错误'], '错误', ['常识', '科学']),
            new Question('5', 'reading', '请阅读以下文章并写出读后感...', null, null, ['语文', '阅读']),
        ];
    }

    getFilteredQuestions() {
        const { selectedType, selectedSubject, selectedGrade, selectedCategory, questions } = this.state;

        return questions.filter(question => {
            if (selectedType && question.type !== selectedType) return false;
            if (selectedSubject && !question.tags.includes(selectedSubject)) return false;
            return true;
        });
    }

    addQuestionToExam = (question) => {
        this.props.onQuestionsSelect(question);
    };

    render() {
        const filteredQuestions = this.getFilteredQuestions();

        return (
            <View style={styles.container}>
                <Text h4 style={styles.title}>分类选择题目</Text>

                <Card>
                    <Card.Title>筛选条件</Card.Title>
                    <Text>题目类型: {this.state.selectedType}</Text>
                    <Text>科目: {this.state.selectedSubject || '全部'}</Text>
                    <Text>年级: {this.state.selectedGrade || '全部'}</Text>
                </Card>

                <Card>
                    <Card.Title>题目列表</Card.Title>
                    {filteredQuestions.map((question, index) => (
                        <View key={question.id} style={styles.questionItem}>
                            <Text style={styles.questionText}>
                                {index + 1}. {question.content}
                            </Text>
                            <Text style={styles.questionTags}>
                                标签: {question.tags.join(', ')}
                            </Text>
                            <Button
                                title="添加到试卷"
                                size="small"
                                onPress={() => this.addQuestionToExam(question)}
                            />
                        </View>
                    ))}
                </Card>

                <Button
                    title="关闭"
                    onPress={this.props.onClose}
                    containerStyle={styles.closeButton}
                />
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        width: 400,
        maxHeight: 600,
        padding: 10,
    },
    title: {
        textAlign: 'center',
        marginBottom: 20,
    },
    questionItem: {
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        paddingVertical: 10,
    },
    questionText: {
        fontSize: 14,
        marginBottom: 5,
    },
    questionTags: {
        fontSize: 12,
        color: '#666',
        marginBottom: 10,
    },
    closeButton: {
        marginTop: 20,
    },
});