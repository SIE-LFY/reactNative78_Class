import React, { Component } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
} from 'react-native';
import { Icon, Button } from 'react-native-elements';

// 模拟试卷数据（包含选择题和问答题）
const mockPaper = {
  id: 'paper_001',
  name: '小学语文期中模拟试卷',
  totalScore: 100,
  timeLimit: 30,
  questions: [
    {
      id: 1,
      type: 'choice', // choice: 选择题, essay: 问答题
      text: '“床前明月光”的下一句是什么？',
      options: ['A、低头思故乡', 'B、疑是地上霜', 'C、举头望明月', 'D、处处闻啼鸟'],
      correctAnswer: 'B',
      score: 10,
      difficulty: '简单',
      knowledge: '古诗背诵',
    },
    {
      id: 2,
      type: 'choice',
      text: '下列词语中，读音全部正确的一组是？',
      options: ['A、教诲(huì) 勉强(qiǎng)', 'B、提供(gōng) 模样(mó)', 'C、处理(chù) 因为(wèi)', 'D、兴奋(xìng) 喝彩(hè)'],
      correctAnswer: 'A',
      score: 10,
      difficulty: '中等',
      knowledge: '字音辨析',
    },
    {
      id: 3,
      type: 'essay',
      text: '请简要分析“床前明月光”这首诗表达了作者怎样的思想感情？',
      score: 20,
      difficulty: '中等',
      knowledge: '古诗赏析',
      placeholder: '请输入你的答案...',
    },
    {
      id: 4,
      type: 'choice',
      text: '“但使龙城飞将在，不教胡马度阴山”中的“飞将”指的是谁？',
      options: ['A、卫青', 'B、霍去病', 'C、李广', 'D、岳飞'],
      correctAnswer: 'C',
      score: 10,
      difficulty: '中等',
      knowledge: '历史人物',
    },
    {
      id: 5,
      type: 'essay',
      text: '请写出一首你最喜欢的古诗，并说明喜欢的原因。',
      score: 20,
      difficulty: '困难',
      knowledge: '综合表达',
      placeholder: '请输入古诗名称和喜欢的原因...',
    },
    {
      id: 6,
      type: 'choice',
      text: '下列句子中，没有语病的一项是？',
      options: [
        'A、通过这次活动，使我们增长了知识。',
        'B、我们要养成勤俭节约的好习惯。',
        'C、他的写作水平明显改进了。',
        'D、是否努力学习是取得好成绩的关键。'
      ],
      correctAnswer: 'B',
      score: 10,
      difficulty: '困难',
      knowledge: '语法辨析',
    },
    {
      id: 7,
      type: 'essay',
      text: '请谈谈你对“读书破万卷，下笔如有神”这句话的理解。',
      score: 20,
      difficulty: '中等',
      knowledge: '阅读理解',
      placeholder: '请输入你的理解...',
    },
  ],
};

export default class PaperDetailScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      paper: mockPaper,
      selectedOption: null, // 选择题选中的选项
      essayAnswer: '', // 问答题答案
      userAnswers: {}, // 存储已确认的答案 { questionId: answer }
      questionResults: {}, // 存储题目的正确性 { questionId: true/false/null } null表示待批阅
      questionScores: {}, // 存储题目得分 { questionId: score }
      currentIndex: 0,
      timeRemaining: mockPaper.timeLimit * 60,
      timerInterval: null,
      isFinished: false,
      isTimeUp: false,
    };
  }

  componentDidMount() {
    this.startTimer();
  }

  componentWillUnmount() {
    if (this.state.timerInterval) {
      clearInterval(this.state.timerInterval);
    }
  }

  startTimer = () => {
    const interval = setInterval(() => {
      this.setState((prevState) => {
        if (prevState.timeRemaining <= 1) {
          clearInterval(interval);
          this.setState({ isTimeUp: true, timerInterval: null });
          this.forceSubmitOnTimeUp();
          return { timeRemaining: 0 };
        }
        return { timeRemaining: prevState.timeRemaining - 1 };
      });
    }, 1000);
    this.setState({ timerInterval: interval });
  };

  // 时间到强制交卷
  forceSubmitOnTimeUp = () => {
    const { userAnswers, paper, questionResults, selectedOption, essayAnswer, currentIndex } = this.state;

    // 保存当前未确认的答案
    let finalUserAnswers = { ...userAnswers };
    let finalQuestionResults = { ...questionResults };

    const currentQuestion = paper.questions[currentIndex];
    if (!finalUserAnswers[currentQuestion.id]) {
      if (currentQuestion.type === 'choice' && selectedOption) {
        finalUserAnswers[currentQuestion.id] = selectedOption;
        finalQuestionResults[currentQuestion.id] = selectedOption === currentQuestion.correctAnswer;
      } else if (currentQuestion.type === 'essay' && essayAnswer.trim()) {
        finalUserAnswers[currentQuestion.id] = essayAnswer;
        finalQuestionResults[currentQuestion.id] = null; // 待批阅
      }
    }

    this.setState({
      userAnswers: finalUserAnswers,
      questionResults: finalQuestionResults,
    }, () => {
      this.handleSubmit();
    });
  };

  formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // 选择题选择
  handleOptionSelect = (option) => {
    const { isTimeUp } = this.state;
    if (isTimeUp) {
      Alert.alert('提示', '考试时间已结束，不能再作答');
      return;
    }
    this.setState({ selectedOption: option });
  };

  // 问答题输入
  handleEssayChange = (text) => {
    const { isTimeUp } = this.state;
    if (isTimeUp) {
      Alert.alert('提示', '考试时间已结束，不能再作答');
      return;
    }
    this.setState({ essayAnswer: text });
  };

  // 获取下一个未提交的题目索引
  getNextUnansweredIndex = (currentIdx) => {
    const { paper, userAnswers } = this.state;
    const totalQuestions = paper.questions.length;

    for (let i = currentIdx + 1; i < totalQuestions; i++) {
      const question = paper.questions[i];
      if (!userAnswers[question.id]) {
        return i;
      }
    }

    for (let i = 0; i < currentIdx; i++) {
      const question = paper.questions[i];
      if (!userAnswers[question.id]) {
        return i;
      }
    }

    return -1;
  };

  // 确认答案并跳转到下一个未提交的题目
  confirmAnswerAndNext = () => {
    const { selectedOption, essayAnswer, currentIndex, paper, userAnswers, questionResults, isTimeUp } = this.state;

    if (isTimeUp) {
      Alert.alert('提示', '考试时间已结束，不能再作答');
      return;
    }

    const currentQuestion = paper.questions[currentIndex];

    // 检查是否已输入答案
    if (currentQuestion.type === 'choice' && !selectedOption) {
      Alert.alert('提示', '请先选择一个答案');
      return;
    }
    if (currentQuestion.type === 'essay' && !essayAnswer.trim()) {
      Alert.alert('提示', '请先输入答案');
      return;
    }

    // 保存答案
    const newUserAnswers = { ...userAnswers };
    const newQuestionResults = { ...questionResults };

    if (currentQuestion.type === 'choice') {
      const isCorrect = selectedOption === currentQuestion.correctAnswer;
      newUserAnswers[currentQuestion.id] = selectedOption;
      newQuestionResults[currentQuestion.id] = isCorrect;
    } else {
      // 问答题，状态为待批阅
      newUserAnswers[currentQuestion.id] = essayAnswer;
      newQuestionResults[currentQuestion.id] = null; // null 表示待批阅
    }

    this.setState({
      userAnswers: newUserAnswers,
      questionResults: newQuestionResults,
      selectedOption: null,
      essayAnswer: '',
    }, () => {
      const nextIndex = this.getNextUnansweredIndex(currentIndex);

      if (nextIndex !== -1) {
        this.setState({ currentIndex: nextIndex });
      } else {
        // 所有题目都已提交，自动提交试卷
        Alert.alert(
          '恭喜！',
          '您已完成所有题目，即将自动提交试卷',
          [{ text: '确定', onPress: () => this.handleSubmit() }]
        );
      }
    });
  };

  // 跳转到指定题目
  jumpToQuestion = (index) => {
    const { selectedOption, essayAnswer, isTimeUp } = this.state;
    if (!isTimeUp) {
      this.setState({ selectedOption: null, essayAnswer: '' });
    }
    this.setState({ currentIndex: index });
  };

  // 计算当前已得分（不包括待批阅）
  calculateCurrentScore = () => {
    const { paper, questionResults } = this.state;
    let score = 0;

    paper.questions.forEach((question) => {
      const result = questionResults[question.id];
      // 只有明确正确（true）的才计分，false和null不计分
      if (result === true) {
        score += question.score;
      }
    });

    return score;
  };

  // 计算待批阅题目数量
  calculatePendingCount = () => {
    const { paper, questionResults } = this.state;
    let pendingCount = 0;

    paper.questions.forEach((question) => {
      const result = questionResults[question.id];
      if (result === null) {
        pendingCount++;
      }
    });

    return pendingCount;
  };

  // 提交试卷
  handleSubmit = () => {
    const { paper, userAnswers, questionResults, timerInterval, isTimeUp } = this.state;

    if (timerInterval) {
      clearInterval(timerInterval);
    }

    // 计算得分（只计算已批阅的题目）
    let correctCount = 0;
    let pendingScore = 0;
    let correctScore = 0;

    paper.questions.forEach((question) => {
      const result = questionResults[question.id];
      if (result === true) {
        correctCount++;
        correctScore += question.score;
      } else if (result === null) {
        pendingScore += question.score;
      }
    });

    const totalQuestions = paper.questions.length;
    const totalScore = paper.totalScore;
    const answeredCount = Object.keys(userAnswers).length;
    const pendingCount = this.calculatePendingCount();

    let message = `您的当前得分：${correctScore}/${totalScore}分\n` +
      `正确题数：${correctCount}/${totalQuestions}\n` +
      `已答题数：${answeredCount}/${totalQuestions}\n`;

    if (pendingCount > 0) {
      message += `\n⚠️ 待批阅题目：${pendingCount}道（${pendingScore}分）\n` +
        `待批阅题目将由教师批阅后计分`;
    }

    Alert.alert(
      isTimeUp ? '时间到！' : '试卷提交成功',
      message,
      [
        {
          text: '确定',
          onPress: () => {
            this.setState({ isFinished: true });
            this.props.onClose && this.props.onClose();
          },
        },
      ]
    );
  };

  // 提交试卷（带校验）
  handleSubmitWithCheck = () => {
    const { paper, userAnswers, isTimeUp } = this.state;
    const totalQuestions = paper.questions.length;
    const answeredCount = Object.keys(userAnswers).length;
    const unansweredCount = totalQuestions - answeredCount;
    const pendingCount = this.calculatePendingCount();

    // 时间已到，直接提交
    if (isTimeUp) {
      this.handleSubmit();
      return;
    }

    // 有未完成的题目，询问是否强制提交
    if (unansweredCount > 0) {
      Alert.alert(
        '还有题目未完成',
        `您还有 ${unansweredCount} 道题目未作答，是否强制提交？\n\n强制提交后，未作答题目将按错误处理。`,
        [
          { text: '继续答题', style: 'cancel' },
          {
            text: '强制提交',
            onPress: () => this.handleSubmit(),
            style: 'destructive'
          },
        ]
      );
    } else {
      // 全部完成，确认提交
      let confirmMessage = '您已完成所有题目，确认提交试卷吗？';
      if (pendingCount > 0) {
        confirmMessage = `您已完成所有题目，其中有 ${pendingCount} 道问答题待批阅，确认提交试卷吗？`;
      }

      Alert.alert(
        '确认提交',
        confirmMessage,
        [
          { text: '取消', style: 'cancel' },
          { text: '确认提交', onPress: () => this.handleSubmit() },
        ]
      );
    }
  };

  // 获取题目状态样式
  getQuestionStatusStyle = (questionId) => {
    const { userAnswers, questionResults } = this.state;
    const isAnswered = userAnswers[questionId] !== undefined;

    if (!isAnswered) {
      return { backgroundColor: '#F5F5F5', borderColor: '#E0E0E0', textColor: '#757575', icon: null, label: '未作答' };
    }

    const result = questionResults[questionId];
    if (result === true) {
      return { backgroundColor: '#4CAF50', borderColor: '#4CAF50', textColor: '#FFFFFF', icon: 'check', label: '正确' };
    } else if (result === false) {
      return { backgroundColor: '#F44336', borderColor: '#F44336', textColor: '#FFFFFF', icon: 'close', label: '错误' };
    } else {
      return { backgroundColor: '#FF9800', borderColor: '#FF9800', textColor: '#FFFFFF', icon: 'clock', label: '待批阅' };
    }
  };

  renderHeader = () => {
    const { paper, currentIndex, timeRemaining, userAnswers, isTimeUp } = this.state;
    const answeredCount = Object.keys(userAnswers).length;
    const currentScore = this.calculateCurrentScore();
    const isTimeWarning = timeRemaining <= 60 && timeRemaining > 0;

    return (
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity
            onPress={() => {
              if (isTimeUp) {
                Alert.alert('提示', '考试已结束，确定要退出吗？', [
                  { text: '取消', style: 'cancel' },
                  { text: '确定', onPress: this.props.onClose },
                ]);
              } else {
                Alert.alert('提示', '确定要退出考试吗？', [
                  { text: '取消', style: 'cancel' },
                  { text: '确定', onPress: this.props.onClose },
                ]);
              }
            }}
            style={styles.backButton}
          >
            <Icon name="arrow-left" type="feather" size={24} color="#1C1C1E" />
          </TouchableOpacity>
          <View style={styles.paperInfo}>
            <Text style={styles.paperName}>{paper.name}</Text>
            <Text style={styles.paperMeta}>总分：{paper.totalScore}分</Text>
          </View>
          <View style={[styles.timerContainer, isTimeWarning && styles.timerWarning]}>
            <Icon name="clock" type="feather" size={18} color={isTimeWarning ? "#FF6B6B" : "#8E8E93"} />
            <Text style={[styles.timerText, isTimeWarning && styles.timerTextWarning]}>
              {this.formatTime(timeRemaining)}
            </Text>
          </View>
        </View>

        <View style={styles.scoreSection}>
          <View style={styles.scoreInfo}>
            <Text style={styles.scoreLabel}>当前得分：</Text>
            <Text style={styles.scoreValue}>{currentScore}</Text>
            <Text style={styles.scoreTotal}>/{paper.totalScore}</Text>
          </View>
        </View>

        <View style={styles.progressSection}>
          <View style={styles.progressStats}>
            <Text style={styles.progressText}>
              当前：第{currentIndex + 1}题
            </Text>
            <Text style={styles.progressText}>
              已答：{answeredCount}/{paper.questions.length}
            </Text>
          </View>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${(answeredCount / paper.questions.length) * 100}%` },
              ]}
            />
          </View>
        </View>

        {isTimeUp && (
          <View style={styles.timeUpBanner}>
            <Icon name="alert-circle" type="feather" size={16} color="#FFFFFF" />
            <Text style={styles.timeUpText}>考试时间已结束，无法继续作答</Text>
          </View>
        )}
      </View>
    );
  };

  renderCurrentQuestion = () => {
    const { paper, currentIndex, selectedOption, essayAnswer, userAnswers, isTimeUp } = this.state;
    const currentQuestion = paper.questions[currentIndex];
    const isAnswered = userAnswers[currentQuestion.id] !== undefined;
    const savedAnswer = userAnswers[currentQuestion.id];
    const questionResult = this.state.questionResults[currentQuestion.id];
    const isPending = questionResult === null;

    return (
      <View style={styles.questionSection}>
        <View style={styles.questionHeader}>
          <View style={styles.questionNumber}>
            <Text style={styles.questionNumberText}>第{currentIndex + 1}题</Text>
            <Text style={styles.questionScore}>（{currentQuestion.score}分）</Text>
          </View>
          <View style={styles.questionTags}>
            <View style={[styles.typeTag, currentQuestion.type === 'choice' ? styles.choiceTag : styles.essayTag]}>
              <Text style={styles.typeText}>
                {currentQuestion.type === 'choice' ? '选择题' : '问答题'}
              </Text>
            </View>
            <View style={styles.difficultyTag}>
              <Text style={styles.difficultyText}>{currentQuestion.difficulty}</Text>
            </View>
            <View style={styles.knowledgeTag}>
              <Text style={styles.knowledgeText}>{currentQuestion.knowledge}</Text>
            </View>
          </View>
        </View>

        <Text style={styles.questionText}>{currentQuestion.text}</Text>

        {currentQuestion.type === 'choice' ? (
          // 选择题渲染
          <View style={styles.optionsContainer}>
            {currentQuestion.options.map((option, idx) => {
              const optionLetter = option.charAt(0);
              const isSelected = isAnswered ? savedAnswer === optionLetter : selectedOption === optionLetter;
              const isCorrect = currentQuestion.correctAnswer === optionLetter;

              let optionStyle = {};
              let optionLetterStyle = {};
              let optionTextStyle = {};

              if (isAnswered) {
                if (isSelected) {
                  if (isCorrect) {
                    optionStyle = styles.optionCorrect;
                    optionLetterStyle = styles.optionLetterCorrect;
                    optionTextStyle = styles.optionTextCorrect;
                  } else {
                    optionStyle = styles.optionWrong;
                    optionLetterStyle = styles.optionLetterWrong;
                    optionTextStyle = styles.optionTextWrong;
                  }
                } else if (isCorrect) {
                  optionStyle = styles.optionHighlight;
                  optionLetterStyle = styles.optionLetterHighlight;
                  optionTextStyle = styles.optionTextHighlight;
                }
              } else {
                if (isSelected) {
                  optionStyle = styles.optionSelected;
                  optionLetterStyle = styles.optionLetterSelected;
                  optionTextStyle = styles.optionTextSelected;
                }
              }

              return (
                <TouchableOpacity
                  key={idx}
                  style={[styles.optionItem, optionStyle]}
                  onPress={() => this.handleOptionSelect(optionLetter)}
                  activeOpacity={0.7}
                  disabled={isAnswered || isTimeUp}
                >
                  <View style={[styles.optionLetter, optionLetterStyle]}>
                    <Text style={[styles.optionLetterText, optionLetterStyle && styles.optionLetterTextInverted]}>
                      {optionLetter}
                    </Text>
                  </View>
                  <Text style={[styles.optionText, optionTextStyle]}>{option.substring(3)}</Text>
                  {isAnswered && isCorrect && isSelected && (
                    <Icon name="check-circle" type="feather" size={20} color="#4CAF50" style={styles.optionIcon} />
                  )}
                  {isAnswered && !isCorrect && isSelected && (
                    <Icon name="x-circle" type="feather" size={20} color="#F44336" style={styles.optionIcon} />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        ) : (
          // 问答题渲染
          <View style={styles.essayContainer}>
            {isAnswered ? (
              <View style={styles.answeredEssayContainer}>
                <View style={styles.answerHeader}>
                  <Text style={styles.answerLabel}>你的答案：</Text>
                  {isPending && (
                    <View style={styles.pendingBadge}>
                      <Icon name="clock" type="feather" size={12} color="#FF9800" />
                      <Text style={styles.pendingText}>待批阅</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.answeredText}>{savedAnswer}</Text>
              </View>
            ) : (
              <TextInput
                style={styles.essayInput}
                multiline
                numberOfLines={6}
                placeholder={currentQuestion.placeholder || '请输入你的答案...'}
                value={essayAnswer}
                onChangeText={this.handleEssayChange}
                editable={!isTimeUp}
                textAlignVertical="top"
              />
            )}
          </View>
        )}

        <View style={styles.actionButtons}>
          {!isAnswered && !isTimeUp && (
            <Button
              title="确定答案"
              buttonStyle={styles.confirmButton}
              titleStyle={styles.confirmButtonText}
              onPress={this.confirmAnswerAndNext}
              disabled={(currentQuestion.type === 'choice' && !selectedOption) ||
                (currentQuestion.type === 'essay' && !essayAnswer.trim())}
            />
          )}
        </View>
      </View>
    );
  };

  renderQuestionList = () => {
    const { paper, currentIndex, userAnswers, isTimeUp } = this.state;

    return (
      <View style={styles.questionListContainer}>
        <View style={styles.questionListHeader}>
          <Text style={styles.questionListTitle}>题目列表</Text>
          <View style={styles.legendContainer}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#4CAF50' }]} />
              <Text style={styles.legendText}>正确</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#F44336' }]} />
              <Text style={styles.legendText}>错误</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#FF9800' }]} />
              <Text style={styles.legendText}>待批阅</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#E0E0E0' }]} />
              <Text style={styles.legendText}>未作答</Text>
            </View>
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.questionNumbers}>
            {paper.questions.map((question, idx) => {
              const statusStyle = this.getQuestionStatusStyle(question.id);
              const isCurrent = currentIndex === idx;
              const isAnswered = userAnswers[question.id] !== undefined;

              return (
                <TouchableOpacity
                  key={question.id}
                  style={[
                    styles.questionNumberItem,
                    { backgroundColor: statusStyle.backgroundColor, borderColor: statusStyle.borderColor },
                    isCurrent && styles.currentQuestionItem,
                  ]}
                  onPress={() => this.jumpToQuestion(idx)}
                  disabled={isTimeUp}
                >
                  <Text style={[styles.questionNumberItemText, { color: statusStyle.textColor }]}>
                    {idx + 1}
                  </Text>
                  {isAnswered && (
                    <Icon
                      name={statusStyle.icon}
                      type="feather"
                      size={12}
                      color={statusStyle.textColor}
                      style={styles.questionIcon}
                    />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
      </View>
    );
  };

  renderFooter = () => {
    const { paper, userAnswers } = this.state;
    const answeredCount = Object.keys(userAnswers).length;
    const currentScore = this.calculateCurrentScore();
    const pendingCount = this.calculatePendingCount();

    return (
      <View style={styles.footer}>
        <View style={styles.scorePreview}>
          <Text style={styles.scorePreviewText}>
            已答：{answeredCount}/{paper.questions.length}
          </Text>
          <Text style={styles.scorePreviewText}>
            得分：{currentScore}/{paper.totalScore}
          </Text>
          {pendingCount > 0 && (
            <Text style={styles.pendingPreviewText}>
              待批阅：{pendingCount}题
            </Text>
          )}
        </View>
        <Button
          title="提交试卷"
          buttonStyle={styles.submitButton}
          titleStyle={styles.submitButtonText}
          onPress={this.handleSubmitWithCheck}
        />
      </View>
    );
  };

  render() {
    const { isFinished } = this.state;

    if (isFinished) {
      return null;
    }

    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

        {this.renderHeader()}

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {this.renderCurrentQuestion()}
        </ScrollView>

        {this.renderQuestionList()}
        {this.renderFooter()}
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FC',
  },
  header: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EFEFF4',
    paddingTop: 8,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    padding: 4,
  },
  paperInfo: {
    flex: 1,
    alignItems: 'center',
  },
  paperName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  paperMeta: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 2,
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  timerWarning: {
    backgroundColor: '#FFEBEE',
  },
  timerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8E8E93',
  },
  timerTextWarning: {
    color: '#FF6B6B',
  },
  scoreSection: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  scoreInfo: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  scoreLabel: {
    fontSize: 14,
    color: '#8E8E93',
  },
  scoreValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF9800',
  },
  scoreTotal: {
    fontSize: 14,
    color: '#8E8E93',
  },
  progressSection: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressText: {
    fontSize: 12,
    color: '#8E8E93',
  },
  progressBar: {
    height: 4,
    backgroundColor: '#E9ECEF',
    borderRadius: 2,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#007AFF',
    borderRadius: 2,
  },
  timeUpBanner: {
    backgroundColor: '#F44336',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    gap: 8,
  },
  timeUpText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  content: {
    flex: 1,
  },
  questionSection: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    marginBottom: 8,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  questionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    flexWrap: 'wrap',
  },
  questionNumber: {
    flexDirection: 'row',
    alignItems: 'baseline',
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 4,
  },
  questionNumberText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
  },
  questionScore: {
    fontSize: 12,
    color: '#FF9800',
  },
  questionTags: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  typeTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  choiceTag: {
    backgroundColor: '#E3F2FD',
  },
  essayTag: {
    backgroundColor: '#FFF3E0',
  },
  typeText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#007AFF',
  },
  difficultyTag: {
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: 11,
    color: '#8E8E93',
  },
  knowledgeTag: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  knowledgeText: {
    fontSize: 11,
    color: '#4CAF50',
  },
  questionText: {
    fontSize: 18,
    lineHeight: 28,
    color: '#1C1C1E',
    marginBottom: 20,
  },
  optionsContainer: {
    gap: 12,
    marginBottom: 20,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E9ECEF',
    position: 'relative',
  },
  optionSelected: {
    borderColor: '#007AFF',
    backgroundColor: '#E3F2FD',
  },
  optionCorrect: {
    borderColor: '#4CAF50',
    backgroundColor: '#E8F5E9',
  },
  optionWrong: {
    borderColor: '#F44336',
    backgroundColor: '#FFEBEE',
  },
  optionHighlight: {
    borderColor: '#4CAF50',
    backgroundColor: '#E8F5E9',
  },
  optionLetter: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  optionLetterSelected: {
    backgroundColor: '#007AFF',
  },
  optionLetterCorrect: {
    backgroundColor: '#4CAF50',
  },
  optionLetterWrong: {
    backgroundColor: '#F44336',
  },
  optionLetterHighlight: {
    backgroundColor: '#4CAF50',
  },
  optionLetterText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8E8E93',
  },
  optionLetterTextInverted: {
    color: '#FFFFFF',
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    color: '#1C1C1E',
    lineHeight: 22,
  },
  optionTextSelected: {
    color: '#007AFF',
  },
  optionTextCorrect: {
    color: '#4CAF50',
  },
  optionTextWrong: {
    color: '#F44336',
  },
  optionTextHighlight: {
    color: '#4CAF50',
  },
  optionIcon: {
    marginLeft: 8,
  },
  essayContainer: {
    marginBottom: 20,
  },
  essayInput: {
    backgroundColor: '#F8F9FC',
    borderRadius: 12,
    padding: 12,
    fontSize: 15,
    lineHeight: 22,
    color: '#1C1C1E',
    borderWidth: 1,
    borderColor: '#E9ECEF',
    minHeight: 120,
    textAlignVertical: 'top',
  },
  answeredEssayContainer: {
    backgroundColor: '#F8F9FC',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  answerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  answerLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#8E8E93',
  },
  pendingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  pendingText: {
    fontSize: 11,
    color: '#FF9800',
  },
  answeredText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#1C1C1E',
  },
  actionButtons: {
    marginBottom: 16,
  },
  confirmButton: {
    backgroundColor: '#FF9800',
    borderRadius: 30,
    paddingVertical: 12,
  },
  confirmButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  questionListContainer: {
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#EFEFF4',
  },
  questionListHeader: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  questionListTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 8,
  },
  legendContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: 11,
    color: '#8E8E93',
  },
  questionNumbers: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 8,
  },
  questionNumberItem: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    position: 'relative',
  },
  currentQuestionItem: {
    borderWidth: 2,
    borderColor: '#007AFF',
    transform: [{ scale: 1.05 }],
  },
  questionNumberItemText: {
    fontSize: 16,
    fontWeight: '600',
  },
  questionIcon: {
    position: 'absolute',
    bottom: 2,
    right: 2,
  },
  footer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#EFEFF4',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  scorePreview: {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap',
  },
  scorePreviewText: {
    fontSize: 13,
    color: '#8E8E93',
  },
  pendingPreviewText: {
    fontSize: 13,
    color: '#FF9800',
  },
  submitButton: {
    backgroundColor: '#FF6B6B',
    borderRadius: 30,
    paddingHorizontal: 24,
    paddingVertical: 10,
  },
  submitButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
});