import React, { Component } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Icon } from 'react-native-elements';

interface Props {
  theme: any,
  navigation: any,
  route: any,
}

interface State {
  search: any,
  selectedDynasty: any,
  selectedPoet: any,
  dynasties: any,
  filteredPoets: any,
  groupedSections: any,
}

class StudyOptions extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
  }
  // 处理选项点击
  handleOptionPress = (option:any) => {
    this.props.navigation.navigate(this.getOptionConfig(option).navigateTo);
  };

  // 获取选项对应的图标和颜色
  getOptionConfig = (option:any) => {
    const configs:any = {
      '考试答题': {
        icon: 'trophy',
        type: 'font-awesome',
        color: '#FF6B6B',
        bgColor: '#FFE5E5',
        description: '检验学习成果，提升学习效率',
        navigateTo: 'PaperDetail',
      },
      '训练场': {
        icon: 'book',
        type: 'font-awesome',
        color: '#4ECDC4',
        bgColor: '#E0F7F5',
        description: '无压力自由练习，巩固知识点',
        navigateTo: 'PapersList',
      },
      '错题本': {
        icon: 'exclamation-circle',
        type: 'font-awesome',
        color: '#45B7D1',
        bgColor: '#E3F2FD',
        description: '复习巩固易错知识点，查漏补缺',
        navigateTo: 'PapersList',
      },
      '我的答卷': {
        icon: 'file-text',
        type: 'font-awesome',
        color: '#FFA500',
        bgColor: '#FFF8E1',
        description: '查看你的答题记录，提升答题能力',
        navigateTo: 'PapersList',
      },
    };
    return configs[option];
  };

  render() {
    const options = ['考试答题', '训练场', '错题本', '我的答卷'];

    return (
      <ScrollView style={styles.container}>
        {/* 页面标题 */}
        <View style={styles.header}>
          <Text style={styles.title}>学习中心</Text>
          <Text style={styles.subtitle}>选择你想要的学习方式</Text>
        </View>

        {/* 选项卡片列表 */}
        <View style={styles.optionsContainer}>
          {options.map((option, index) => {
            const config = this.getOptionConfig(option);
            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.optionCard,
                  { backgroundColor: config.bgColor },
                ]}
                onPress={() => this.handleOptionPress(option)}
                activeOpacity={0.8}
              >
                <View style={styles.cardContent}>
                  <View style={[styles.iconContainer, { backgroundColor: config.color }]}>
                    <Icon
                      name={config.icon}
                      type={config.type}
                      color="#fff"
                      size={24}
                    />
                  </View>

                  <View style={styles.textContainer}>
                    <Text style={styles.optionTitle}>{option}</Text>
                    <Text style={styles.optionDescription}>
                      {config.description}
                    </Text>
                  </View>

                  <Icon
                    name="chevron-right"
                    type="material"
                    color="#ccc"
                    size={20}
                  />
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1E8',
  },
  header: {
    paddingTop: 30,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  optionsContainer: {
    padding: 16,
  },
  optionCard: {
    borderRadius: 16,
    marginBottom: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  selectedCard: {
    borderColor: '#4CAF50',
    backgroundColor: '#F1F8E9',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
});

export default StudyOptions;