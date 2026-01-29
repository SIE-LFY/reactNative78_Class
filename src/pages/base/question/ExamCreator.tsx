// components/ExamCreator.js
import React, { Component } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import {
    Button,
    Card,
    Text,
    Input,
    Overlay,
    Slider,
    CheckBox
} from 'react-native-elements';
import { ExamPaper, Question } from './Question';
import QuestionTypeSelector from './QuestionTypeSelector';
import TagManager from './TagManager';
import CategorySelector from './CategorySelector';
import QuestionBank from './QuestionBank';

export default class ExamCreator extends Component {
    constructor(props) {
        super(props);

        this.state = {
            examPaper: new ExamPaper(),
            currentStep: 0,
            showQuestionTypeSelector: false,
            showTagManager: false,
            showCategorySelector: false,
            showQuestionBank: false,
            title: '',
            totalScore: 100,
            selectedTags: [],
        };
    }

    // 设置总分
    setTotalScore = (score) => {
        const { examPaper } = this.state;
        examPaper.totalScore = score;
        examPaper.calculateScores();
        this.setState({ examPaper, totalScore: score });
    };

    // 添加题目
    addQuestion = (question) => {
        const { examPaper } = this.state;
        examPaper.addQuestion(question);
        this.setState({ examPaper });
    };

    // 删除题目
    removeQuestion = (questionId) => {
        const { examPaper } = this.state;
        examPaper.removeQuestion(questionId);
        this.setState({ examPaper });
    };

    // 发布试卷
    publishExam = () => {
        const { examPaper, title } = this.state;
        examPaper.title = title;
        examPaper.status = 'published';
        this.setState({ examPaper });
        alert('试卷发布成功！');
    };

    // 保存草稿
    saveDraft = () => {
        const { examPaper, title } = this.state;
        examPaper.title = title;
        alert('草稿保存成功！');
    };

    renderStepContent = () => {
        const { currentStep, examPaper } = this.state;

        switch (currentStep) {
            case 0: // 基本信息
                return this.renderBasicInfo();
            case 1: // 题目类型选择
                return this.renderQuestionTypeSelection();
            case 2: // 题目选择
                return this.renderQuestionSelection();
            case 3: // 预览
                return this.renderPreview();
            default:
                return this.renderBasicInfo();
        }
    };

    renderBasicInfo = () => (
        <Card>
            <Card.Title>试卷基本信息</Card.Title>
            <Input
                placeholder="请输入试卷标题"
                value={this.state.title}
                onChangeText={(text) => this.setState({ title: text })}
            />
            <Text style={styles.label}>总分: {this.state.totalScore}</Text>
            <Slider
                value={this.state.totalScore}
                onValueChange={this.setTotalScore}
                maximumValue={200}
                minimumValue={10}
                step={5}
            />
            <Button
                title="管理标签"
                onPress={() => this.setState({ showTagManager: true })}
                containerStyle={styles.button}
            />
        </Card>
    );

    renderQuestionTypeSelection = () => (
        <Card>
            <Card.Title>选择题目类型</Card.Title>
            <Button
                title="选择题型配置"
                onPress={() => this.setState({ showQuestionTypeSelector: true })}
                containerStyle={styles.button}
            />
            <Text style={styles.summaryText}>
                当前配置: 单选({this.state.examPaper.categories.single.count}) |
                多选({this.state.examPaper.categories.multiple.count}) |
                填空({this.state.examPaper.categories.fill.count}) |
                判断({this.state.examPaper.categories.judge.count}) |
                阅读({this.state.examPaper.categories.reading.count})
            </Text>
        </Card>
    );

    renderQuestionSelection = () => (
        <Card>
            <Card.Title>选择题目</Card.Title>
            <Button
                title="按分类选择题目"
                onPress={() => this.setState({ showCategorySelector: true })}
                containerStyle={styles.button}
            />
            <Button
                title="从题库选择"
                onPress={() => this.setState({ showQuestionBank: true })}
                containerStyle={styles.button}
            />
            <Text style={styles.summaryText}>
                已选择题目: {this.state.examPaper.questions.length} 道
            </Text>
        </Card>
    );

    renderPreview = () => (
        <Card>
            <Card.Title>试卷预览</Card.Title>
            <Text style={styles.previewTitle}>{this.state.title}</Text>
            <Text style={styles.previewInfo}>
                总分: {this.state.totalScore} | 题数: {this.state.examPaper.questions.length}
            </Text>
            <ScrollView style={styles.questionsList}>
                {this.state.examPaper.questions.map((question, index) => (
                    <View key={question.id} style={styles.questionItem}>
                        <Text style={styles.questionText}>
                            {index + 1}. [{question.type}] {question.content}
                        </Text>
                        <Text style={styles.questionScore}>分值: {question.score.toFixed(1)}</Text>
                        <Button
                            title="删除"
                            type="outline"
                            size="small"
                            onPress={() => this.removeQuestion(question.id)}
                        />
                    </View>
                ))}
            </ScrollView>
            <Button
                title="保存草稿"
                type="outline"
                onPress={this.saveDraft}
                containerStyle={styles.button}
            />
            <Button
                title="发布试卷"
                onPress={this.publishExam}
                containerStyle={styles.button}
            />
        </Card>
    );

    render() {
        const { currentStep, showQuestionTypeSelector, showTagManager, showCategorySelector, showQuestionBank } = this.state;

        return (
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text h4 style={styles.headerTitle}>试卷创建系统</Text>
                </View>

                <View style={styles.steps}>
                    <Text style={styles.stepText}>
                        步骤 {currentStep + 1}/4:
                        {['基本信息', '题目类型', '选择题目', '预览发布'][currentStep]}
                    </Text>
                </View>

                <ScrollView style={styles.content}>
                    {this.renderStepContent()}
                </ScrollView>

                <View style={styles.navigation}>
                    {currentStep > 0 && (
                        <Button
                            title="上一步"
                            type="outline"
                            onPress={() => this.setState({ currentStep: currentStep - 1 })}
                            containerStyle={styles.navButton}
                        />
                    )}
                    {currentStep < 3 && (
                        <Button
                            title="下一步"
                            onPress={() => this.setState({ currentStep: currentStep + 1 })}
                            containerStyle={styles.navButton}
                        />
                    )}
                </View>

                {/* 各种弹窗组件 */}
                <Overlay
                    isVisible={showQuestionTypeSelector}
                    onBackdropPress={() => this.setState({ showQuestionTypeSelector: false })}
                >
                    <QuestionTypeSelector
                        onClose={() => this.setState({ showQuestionTypeSelector: false })}
                        onConfigChange={(config) => console.log('配置更新:', config)}
                    />
                </Overlay>

                <Overlay
                    isVisible={showTagManager}
                    onBackdropPress={() => this.setState({ showTagManager: false })}
                >
                    <TagManager
                        onClose={() => this.setState({ showTagManager: false })}
                        onTagsChange={(tags) => this.setState({ selectedTags: tags })}
                    />
                </Overlay>

                <Overlay
                    isVisible={showCategorySelector}
                    onBackdropPress={() => this.setState({ showCategorySelector: false })}
                >
                    <CategorySelector
                        onClose={() => this.setState({ showCategorySelector: false })}
                        onQuestionsSelect={this.addQuestion}
                        selectedTags={this.state.selectedTags}
                    />
                </Overlay>

                <Overlay
                    isVisible={showQuestionBank}
                    onBackdropPress={() => this.setState({ showQuestionBank: false })}
                >
                    <QuestionBank
                        onClose={() => this.setState({ showQuestionBank: false })}
                        onQuestionsSelect={this.addQuestion}
                    />
                </Overlay>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        backgroundColor: '#2089dc',
        padding: 20,
        alignItems: 'center',
    },
    headerTitle: {
        color: 'white',
    },
    steps: {
        padding: 10,
        backgroundColor: '#e0e0e0',
    },
    stepText: {
        textAlign: 'center',
        fontWeight: 'bold',
    },
    content: {
        flex: 1,
    },
    navigation: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 10,
        backgroundColor: 'white',
    },
    navButton: {
        flex: 0.48,
    },
    button: {
        marginVertical: 5,
    },
    label: {
        fontSize: 16,
        marginVertical: 10,
    },
    summaryText: {
        marginTop: 10,
        fontSize: 14,
        color: '#666',
    },
    previewTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
    },
    previewInfo: {
        textAlign: 'center',
        marginBottom: 15,
        color: '#666',
    },
    questionsList: {
        maxHeight: 300,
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
    questionScore: {
        fontSize: 12,
        color: '#666',
        marginBottom: 5,
    },
});