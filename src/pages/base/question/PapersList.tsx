import React, { Component } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Modal,
  Alert,
} from 'react-native';
import { Icon, Button, Header } from 'react-native-elements';

// 学科大类数据 - 只有文字，没有图标
const subjectCategories:any = [
  { id: 'chinese', name: '语文', color: '#4ECDC4' },
  { id: 'math', name: '数学', color: '#FF6B6B' },
  { id: 'english', name: '英语', color: '#A8E6CF' },
  { id: 'physics', name: '物理', color: '#E6A0C4' },
  { id: 'chemistry', name: '化学', color: '#A0E7E5' },
  { id: 'biology', name: '生物', color: '#FFD1DC' },
  { id: 'history', name: '历史', color: '#FFA62E' },
  { id: 'geography', name: '地理', color: '#6C5CE7' },
  { id: 'politics', name: '政治', color: '#FF6B6B' },
];

// 学段数据 - 只有文字，没有图标
const educationLevels:any = [
  { id: 'all', name: '全部' },
  { id: 'primary', name: '小学' },
  { id: 'middle', name: '初中' },
  { id: 'high', name: '高中' },
  { id: 'university', name: '大学' },
];

// 年级数据
const grades:any = {
  primary: [
    { id: 'all', name: '全部', code: 'all' },
    { id: 'p1', name: '一年级', code: 'grade1' },
    { id: 'p2', name: '二年级', code: 'grade2' },
    { id: 'p3', name: '三年级', code: 'grade3' },
    { id: 'p4', name: '四年级', code: 'grade4' },
    { id: 'p5', name: '五年级', code: 'grade5' },
    { id: 'p6', name: '六年级', code: 'grade6' },
  ],
  middle: [
    { id: 'all', name: '全部', code: 'all' },
    { id: 'm1', name: '七年级', code: 'grade7' },
    { id: 'm2', name: '八年级', code: 'grade8' },
    { id: 'm3', name: '九年级', code: 'grade9' },
  ],
  high: [
    { id: 'all', name: '全部', code: 'all' },
    { id: 'h1', name: '高一', code: 'grade10' },
    { id: 'h2', name: '高二', code: 'grade11' },
    { id: 'h3', name: '高三', code: 'grade12' },
  ],
  university: [
    { id: 'all', name: '全部', code: 'all' },
    { id: 'u1', name: '大一', code: 'university1' },
    { id: 'u2', name: '大二', code: 'university2' },
    { id: 'u3', name: '大三', code: 'university3' },
    { id: 'u4', name: '大四', code: 'university4' },
  ],
};

// 模拟试卷数据
const mockPapers:any = {
  // 语文 - 小学
  'chinese_primary_grade1': [
    { id: 'paper1', name: '一年级语文期中模拟卷', difficulty: '简单', questionCount: 20, timeLimit: 30, score: 100 },
    { id: 'paper2', name: '一年级语文期末冲刺卷', difficulty: '中等', questionCount: 25, timeLimit: 40, score: 100 },
  ],
  'chinese_primary_grade2': [
    { id: 'paper3', name: '二年级语文基础知识卷', difficulty: '简单', questionCount: 20, timeLimit: 30, score: 100 },
    { id: 'paper4', name: '二年级语文阅读专项卷', difficulty: '中等', questionCount: 25, timeLimit: 35, score: 100 },
  ],
  'chinese_primary_all': [
    { id: 'paper5', name: '小学语文综合能力测试', difficulty: '中等', questionCount: 30, timeLimit: 45, score: 120 },
    { id: 'paper6', name: '小学语文竞赛选拔卷', difficulty: '困难', questionCount: 35, timeLimit: 50, score: 150 },
  ],
  'chinese_middle_grade7': [
    { id: 'paper7', name: '七年级语文期中考试卷', difficulty: '中等', questionCount: 25, timeLimit: 40, score: 100 },
    { id: 'paper8', name: '七年级语文文言文专项', difficulty: '中等', questionCount: 20, timeLimit: 35, score: 100 },
  ],
  'chinese_middle_all': [
    { id: 'paper9', name: '初中语文综合训练', difficulty: '中等', questionCount: 30, timeLimit: 45, score: 120 },
    { id: 'paper10', name: '中考语文模拟试卷', difficulty: '困难', questionCount: 35, timeLimit: 60, score: 150 },
  ],
  'chinese_high_all': [
    { id: 'paper11', name: '高中语文基础巩固卷', difficulty: '中等', questionCount: 30, timeLimit: 50, score: 150 },
    { id: 'paper12', name: '高考语文模拟试卷', difficulty: '困难', questionCount: 40, timeLimit: 70, score: 150 },
  ],

  // 数学 - 小学
  'math_primary_grade1': [
    { id: 'paper13', name: '一年级数学口算专项', difficulty: '简单', questionCount: 20, timeLimit: 25, score: 100 },
    { id: 'paper14', name: '一年级数学思维训练', difficulty: '中等', questionCount: 20, timeLimit: 30, score: 100 },
  ],
  'math_primary_all': [
    { id: 'paper15', name: '小学数学综合测试', difficulty: '中等', questionCount: 30, timeLimit: 45, score: 120 },
    { id: 'paper16', name: '小学数学奥林匹克竞赛', difficulty: '困难', questionCount: 25, timeLimit: 50, score: 150 },
  ],
  'math_middle_all': [
    { id: 'paper17', name: '初中数学中考模拟卷', difficulty: '困难', questionCount: 30, timeLimit: 60, score: 120 },
    { id: 'paper18', name: '初中数学竞赛训练', difficulty: '困难', questionCount: 25, timeLimit: 55, score: 150 },
  ],

  // 英语 - 小学
  'english_primary_grade1': [
    { id: 'paper19', name: '一年级英语基础词汇', difficulty: '简单', questionCount: 20, timeLimit: 25, score: 100 },
    { id: 'paper20', name: '一年级英语日常对话', difficulty: '简单', questionCount: 20, timeLimit: 30, score: 100 },
  ],
  'english_primary_all': [
    { id: 'paper21', name: '小学英语综合测试', difficulty: '中等', questionCount: 30, timeLimit: 45, score: 120 },
    { id: 'paper22', name: '小学英语竞赛训练', difficulty: '困难', questionCount: 35, timeLimit: 50, score: 150 },
  ],
  'english_middle_all': [
    { id: 'paper23', name: '初中英语语法专项', difficulty: '中等', questionCount: 30, timeLimit: 45, score: 120 },
    { id: 'paper24', name: '中考英语模拟试卷', difficulty: '困难', questionCount: 35, timeLimit: 60, score: 150 },
  ],

  // 物理
  'physics_middle_all': [
    { id: 'paper25', name: '初中物理力学基础', difficulty: '中等', questionCount: 25, timeLimit: 40, score: 100 },
    { id: 'paper26', name: '初中物理电学专项', difficulty: '困难', questionCount: 30, timeLimit: 50, score: 120 },
  ],
  'physics_high_all': [
    { id: 'paper27', name: '高中物理力学综合', difficulty: '困难', questionCount: 35, timeLimit: 60, score: 150 },
    { id: 'paper28', name: '高考物理模拟试卷', difficulty: '困难', questionCount: 40, timeLimit: 70, score: 150 },
  ],

  // 化学
  'chemistry_middle_all': [
    { id: 'paper29', name: '初中化学方程式专项', difficulty: '中等', questionCount: 25, timeLimit: 40, score: 100 },
    { id: 'paper30', name: '中考化学模拟试卷', difficulty: '困难', questionCount: 30, timeLimit: 50, score: 120 },
  ],
  'chemistry_high_all': [
    { id: 'paper31', name: '高中化学有机专项', difficulty: '困难', questionCount: 35, timeLimit: 60, score: 150 },
  ],

  // 生物
  'biology_middle_all': [
    { id: 'paper32', name: '初中生物基础知识', difficulty: '简单', questionCount: 20, timeLimit: 30, score: 100 },
    { id: 'paper33', name: '中考生物模拟试卷', difficulty: '中等', questionCount: 25, timeLimit: 40, score: 100 },
  ],

  // 历史
  'history_middle_all': [
    { id: 'paper34', name: '初中历史中国古代史', difficulty: '中等', questionCount: 25, timeLimit: 40, score: 100 },
    { id: 'paper35', name: '中考历史模拟试卷', difficulty: '中等', questionCount: 30, timeLimit: 45, score: 120 },
  ],

  // 地理
  'geography_middle_all': [
    { id: 'paper36', name: '初中地理中国地理', difficulty: '简单', questionCount: 20, timeLimit: 30, score: 100 },
    { id: 'paper37', name: '中考地理模拟试卷', difficulty: '中等', questionCount: 25, timeLimit: 40, score: 100 },
  ],

  // 政治
  'politics_middle_all': [
    { id: 'paper38', name: '初中道德与法治', difficulty: '简单', questionCount: 20, timeLimit: 30, score: 100 },
    { id: 'paper39', name: '中考政治模拟试卷', difficulty: '中等', questionCount: 25, timeLimit: 40, score: 100 },
  ],
};

interface Props {
  theme: any,
  navigation: any,
  route: any,
}

interface State {
  selectedCategory: any,
  selectedLevel: any,
  selectedGrade: any,
  papers: any,
  showRandomModal: boolean,
}

class PapersList extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      // 筛选条件
      selectedCategory: subjectCategories[0],
      selectedLevel: educationLevels[0],
      selectedGrade: { id: 'all', name: '全部', code: 'all' },

      // 试卷列表
      papers: [],

      // 随机出题弹窗
      showRandomModal: false,
    };
  }

  componentDidMount() {
    this.loadPapers();
  }

  // 加载试卷列表
  loadPapers = () => {
    const { selectedCategory, selectedLevel, selectedGrade } = this.state;

    // 构建试卷key
    let paperKey = `${selectedCategory.id}_${selectedLevel.id}`;

    if (selectedGrade.id !== 'all' && selectedLevel.id !== 'all') {
      paperKey += `_${selectedGrade.code}`;
    } else if (selectedLevel.id !== 'all') {
      paperKey += '_all';
    } else {
      // 全部学段，返回所有相关试卷
      const allPapers: any = [];
      Object.keys(mockPapers).forEach((key: string) => {
        if (key.startsWith(selectedCategory.id)) {
          allPapers.push(...mockPapers[key]);
        }
      });
      this.setState({ papers: allPapers });
      return;
    }

    const papers = mockPapers[paperKey] || [];
    this.setState({ papers });
  };

  // 选择学科类别
  selectCategory = (category: any) => {
    this.setState({ selectedCategory: category }, () => {
      this.loadPapers();
    });
  };

  // 选择学段
  selectLevel = (level: any) => {
    // 重置年级选择
    const defaultGrade = { id: 'all', name: '全部', code: 'all' };
    this.setState({
      selectedLevel: level,
      selectedGrade: defaultGrade
    }, () => {
      this.loadPapers();
    });
  };

  // 选择年级
  selectGrade = (grade: any) => {
    this.setState({ selectedGrade: grade }, () => {
      this.loadPapers();
    });
  };

  // 获取当前学段的年级列表
  getCurrentGrades = () => {
    const { selectedLevel } = this.state;
    if (selectedLevel.id === 'all') {
      return [{ id: 'all', name: '全部年级', code: 'all' }];
    }
    return grades[selectedLevel.id] || [{ id: 'all', name: '全部', code: 'all' }];
  };

  // 随机生成试卷
  handleRandomQuiz = () => {
    const { selectedCategory, selectedLevel, selectedGrade } = this.state;

    this.setState({ showRandomModal: false });

    if (this.props.onRandomGenerate) {
      this.props.onRandomGenerate({
        category: selectedCategory,
        level: selectedLevel,
        grade: selectedGrade,
      });
    } else {
      Alert.alert('提示', `随机生成试卷\n学科：${selectedCategory.name}\n学段：${selectedLevel.name}\n年级：${selectedGrade.name}`);
    }
  };

  // 选择试卷
  selectPaper = (paper: any) => {
    const { selectedCategory, selectedLevel, selectedGrade } = this.state;

    if (this.props.onSelectPaper) {
      this.props.onSelectPaper({
        paper,
        category: selectedCategory,
        level: selectedLevel,
        grade: selectedGrade,
      });
    } else {
      Alert.alert('提示', `选择试卷：${paper.name}`);
    }
  };

  // 渲染学科类别按钮 - 纯文字，无图标
  renderCategoryButtons = () => {
    const { selectedCategory } = this.state;

    return (
      <View style={styles.filterSection}>
        <Text style={styles.filterLabel}>学科类别</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.categoryButtons}>
            {subjectCategories.map((category: any) => (
              <TouchableOpacity
                key={`category_${category.id}`}
                style={[
                  styles.categoryButton,
                  selectedCategory.id === category.id && styles.categoryButtonActive,
                ]}
                onPress={() => this.selectCategory(category)}
              >
                <Text
                  style={[
                    styles.categoryButtonText,
                    selectedCategory.id === category.id && styles.categoryButtonTextActive,
                  ]}
                >
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>
    );
  };

  // 渲染学段按钮 - 纯文字，无图标
  renderLevelButtons = () => {
    const { selectedLevel } = this.state;

    return (
      <View style={styles.filterSection}>
        <Text style={styles.filterLabel}>学段</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.levelButtons}>
            {educationLevels.map((level:any) => (
              <TouchableOpacity
                key={`level_${level.id}`}
                style={[
                  styles.levelButton,
                  selectedLevel.id === level.id && styles.levelButtonActive,
                ]}
                onPress={() => this.selectLevel(level)}
              >
                <Text
                  style={[
                    styles.levelButtonText,
                    selectedLevel.id === level.id && styles.levelButtonTextActive,
                  ]}
                >
                  {level.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>
    );
  };

  // 渲染年级按钮
  renderGradeButtons = () => {
    const { selectedLevel, selectedGrade } = this.state;
    const gradeList = this.getCurrentGrades();

    if (selectedLevel.id === 'all' && gradeList.length === 1) {
      return null;
    }

    return (
      <View style={styles.filterSection}>
        <Text style={styles.filterLabel}>年级</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.gradeButtons}>
            {gradeList.map((grade: any) => (
              <TouchableOpacity
                key={grade.id}
                style={[
                  styles.gradeButton,
                  selectedGrade.id === grade.id && styles.gradeButtonActive,
                ]}
                onPress={() => this.selectGrade(grade)}
              >
                <Text
                  style={[
                    styles.gradeButtonText,
                    selectedGrade.id === grade.id && styles.gradeButtonTextActive,
                  ]}
                >
                  {grade.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>
    );
  };

  // 渲染随机出题弹窗
  renderRandomModal = () => {
    const { showRandomModal, selectedCategory, selectedLevel, selectedGrade } = this.state;

    return (
      <Modal
        visible={showRandomModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => this.setState({ showRandomModal: false })}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.randomModalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>随机生成试卷</Text>
              <TouchableOpacity onPress={() => this.setState({ showRandomModal: false })}>
                <Icon name="close" type="ant-design" size={24} color="#8E8E93" />
              </TouchableOpacity>
            </View>

            <View style={styles.randomInfo}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>学科类别：</Text>
                <Text style={styles.infoValue}>{selectedCategory.name}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>学段：</Text>
                <Text style={styles.infoValue}>
                  {selectedLevel.id === 'all' ? '全部' : selectedLevel.name}
                </Text>
              </View>
              {selectedGrade.id !== 'all' && (
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>年级：</Text>
                  <Text style={styles.infoValue}>{selectedGrade.name}</Text>
                </View>
              )}
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>题目数量：</Text>
                <Text style={styles.infoValue}>20道</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>考试时间：</Text>
                <Text style={styles.infoValue}>30分钟</Text>
              </View>
            </View>

            <View style={styles.randomButtons}>
              <Button
                title="开始随机练习"
                buttonStyle={styles.randomButton}
                titleStyle={styles.randomButtonText}
                onPress={this.handleRandomQuiz}
              />
            </View>
          </View>
        </View>
      </Modal>
    );
  };

  // 渲染试卷列表
  renderPapers = () => {

    if (this.state.papers.length === 0) {
      return (
        <View style={styles.emptyPapers}>
          <Text style={styles.emptyPapersText}>暂无试卷</Text>
          <Text style={styles.emptyPapersSubtext}>请尝试其他筛选条件</Text>
        </View>
      );
    }

    return (
      <FlatList
        data={this.state.papers}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.papersList}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.paperCard}
            onPress={() => this.selectPaper(item)}
          >
            <View style={styles.paperHeader}>
              <Text style={styles.paperName}>{item.name}</Text>
              <View style={[
                styles.difficultyBadge,
                item.difficulty === '简单' ? styles.easyBadge :
                  item.difficulty === '中等' ? styles.mediumBadge :
                    styles.hardBadge
              ]}>
                <Text style={styles.difficultyText}>{item.difficulty}</Text>
              </View>
            </View>

            <View style={styles.paperStats}>
              <View style={styles.statItem}>
                <Text style={styles.statText}>{item.questionCount}题</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statText}>{item.timeLimit}分钟</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statText}>满分{item.score}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    );
  };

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
            text: '自动生成或选推荐试卷',
            style: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
          }}
          backgroundColor="#8B4513"
        />
        {/* 筛选区域 */}
        <View style={styles.filtersContainer}>
          {this.renderCategoryButtons()}
          {this.renderLevelButtons()}
          {this.renderGradeButtons()}
        </View>

        {/* 随机出题按钮 */}
        <View style={styles.randomSection}>
          <TouchableOpacity
            style={styles.randomButtonLarge}
            onPress={() => this.setState({ showRandomModal: true })}
          >
            <Text style={styles.randomButtonLargeText}>随机生成试卷</Text>
          </TouchableOpacity>
        </View>

        {/* 试卷列表标题 */}
        <View style={styles.papersHeader}>
          <Text style={styles.papersTitle}>推荐试卷</Text>
          <Text style={styles.papersCount}>{this.state.papers.length}套</Text>
        </View>

        {/* 试卷列表 */}
        {this.renderPapers()}

        {/* 弹窗 */}
        {this.renderRandomModal()}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FC',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EFEFF4',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1C1C1E',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 4,
  },
  filtersContainer: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EFEFF4',
  },
  filterSection: {
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  filterLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#8E8E93',
    marginBottom: 10,
  },
  // 学科类别按钮样式
  categoryButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F2F2F7',
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 8,
  },
  categoryButtonActive: {
    backgroundColor: '#007AFF',
  },
  categoryButtonText: {
    fontSize: 14,
    color: '#8E8E93',
  },
  categoryButtonTextActive: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  // 学段按钮样式
  levelButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  levelButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F2F2F7',
    borderRadius: 20,
    marginRight: 10,
  },
  levelButtonActive: {
    backgroundColor: '#007AFF',
  },
  levelButtonText: {
    fontSize: 14,
    color: '#8E8E93',
  },
  levelButtonTextActive: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  // 年级按钮样式
  gradeButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  gradeButton: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: '#F2F2F7',
    borderRadius: 16,
    marginRight: 8,
  },
  gradeButtonActive: {
    backgroundColor: '#007AFF',
  },
  gradeButtonText: {
    fontSize: 13,
    color: '#8E8E93',
  },
  gradeButtonTextActive: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  randomSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EFEFF4',
  },
  randomButtonLarge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF6B6B',
    paddingVertical: 12,
    borderRadius: 30,
  },
  randomButtonLargeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  papersHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  papersTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  papersCount: {
    fontSize: 13,
    color: '#8E8E93',
  },
  papersList: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  paperCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  paperHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  paperName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    flex: 1,
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  easyBadge: {
    backgroundColor: '#E8F5E9',
  },
  mediumBadge: {
    backgroundColor: '#FFF3E0',
  },
  hardBadge: {
    backgroundColor: '#FFEBEE',
  },
  difficultyText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#2E7D32',
  },
  paperStats: {
    flexDirection: 'row',
    gap: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: 12,
    color: '#8E8E93',
  },
  emptyPapers: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyPapersText: {
    fontSize: 16,
    color: '#8E8E93',
    marginTop: 12,
  },
  emptyPapersSubtext: {
    fontSize: 13,
    color: '#C7C7CC',
    marginTop: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  randomModalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    width: '85%',
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  randomInfo: {
    backgroundColor: '#F8F9FC',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: '#8E8E93',
    width: 80,
  },
  infoValue: {
    fontSize: 14,
    color: '#1C1C1E',
    fontWeight: '500',
  },
  randomButtons: {
    gap: 12,
  },
  randomButton: {
    backgroundColor: '#FF6B6B',
    borderRadius: 30,
    paddingVertical: 12,
  },
  randomButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    borderColor: '#E9ECEF',
    borderRadius: 30,
    paddingVertical: 12,
  },
  cancelButtonText: {
    color: '#8E8E93',
  },
});

export default PapersList;