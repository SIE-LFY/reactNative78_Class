import React, { Component } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  StatusBar,
  SafeAreaView
} from 'react-native';
import {
  Header,
  Text,
  Icon,
  Avatar,
} from 'react-native-elements';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

interface Props {
  navigation: any;
  route: any;
}

interface State {
  poetData: any;
}

class PoetDetail extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      poetData: props.route?.params?.poetData || {}
    };
  }

  // 渲染简历头部 - 按要求调整
  renderResumeHeader = () => {
    const { poetData } = this.state;

    return (
      <View style={styles.headerWrapper}>
        <View style={styles.resumeHeader}>
          <View style={styles.headerContent}>
            <Avatar
              title={poetData.name?.charAt(0) || '诗'}
              size={100}
              rounded
              containerStyle={styles.resumeAvatar}
              titleStyle={styles.resumeAvatarText}
            />
            <Text style={styles.resumeName}>{poetData.name}</Text>
            <View style={styles.dynastyBadge}>
              <Text style={styles.dynastyText}>{poetData.dynasty}</Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  // 渲染简历章节
  renderResumeSection = (title: string, icon: string, children: React.ReactNode) => {
    return (
      <View style={styles.resumeSection}>
        <View style={styles.sectionHeader}>
          <Icon name={icon} type="ionicon" size={20} color="#667eea" />
          <Text style={styles.sectionTitle}>{title}</Text>
        </View>
        <View style={styles.sectionContent}>
          {children}
        </View>
      </View>
    );
  };

  // 渲染简历条目
  renderResumeItem = (label: string, value: string) => {
    if (!value) return null;

    return (
      <View style={styles.resumeItem}>
        <Text style={styles.itemLabel}>{label}</Text>
        <Text style={styles.itemValue}>{value}</Text>
      </View>
    );
  };

  // 渲染官职标签
  renderOfficialTags = (positions: string[]) => {
    if (!positions?.length) return null;

    return (
      <View style={styles.tagContainer}>
        {positions.map((position, index) => (
          <View key={"position_"+index} style={styles.tag}>
            <Text style={styles.tagText}>{position}</Text>
          </View>
        ))}
      </View>
    );
  };

  render() {
    const { poetData } = this.state;

    return (
      <View style={styles.container}>
        {/* 导航栏 */}
        <Header
          placement="left"
          leftComponent={{
            icon: 'arrow-back',
            color: '#fff',
            onPress: () => this.props.navigation?.goBack()
          }}
          centerComponent={{
            text: "诗人详情",
            style: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
          }}
          backgroundColor="#8B4513"
        />
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* 简历头部 */}
          {this.renderResumeHeader()}

          {/* 简历主体 */}
          <View style={styles.resumeBody}>
            {/* 个人简介 */}
            {this.renderResumeSection('个人简介', 'document-text-outline',
              <Text style={styles.bioText}>
                {poetData.lifeStory || `${poetData.name}，${poetData.dynasty}诗人${poetData.courtesyName ? '，字' + poetData.courtesyName : ''
                  }，${poetData.placeOfOrigin || '籍贯不详'}人。`}
              </Text>
            )}

            {/* 基本信息 */}
            {this.renderResumeSection('基本信息', 'information-circle-outline',
              <View>
                {this.renderResumeItem('字/号', poetData.courtesyName)}
                {this.renderResumeItem('生卒', poetData.birthAndDeath)}
                {this.renderResumeItem('籍贯', poetData.placeOfOrigin)}
              </View>
            )}

            {/* 仕途经历 */}
            {poetData.officialPosition?.length > 0 && this.renderResumeSection('仕途经历', 'briefcase-outline',
              this.renderOfficialTags(poetData.officialPosition)
            )}

            {/* 代表作品 */}
            {poetData.representativePoetry?.length > 0 && this.renderResumeSection('代表作品', 'book-outline',
              <View>
                {poetData.representativePoetry.map((poem: string, index: number) => (
                  <TouchableOpacity key={"poem_"+index} style={styles.poemItem} 
                    onPress={() => {
                      // 先判断是否有书名号，有则只取书名号部分内容，并去掉书名号
                      const poemName = poem.match(/《(.+?)》/)?.[1] || poem;
                      const ANCIENT_CLASSICS = [
                        '诗经', '论语', '大学', '道德经', '尚书', '离骚', '天问',
                        '九歌', '九章', '子虚赋', '上林赋', '两都赋', '两京赋', '三都赋'
                      ];
                      if (ANCIENT_CLASSICS.includes(poemName)) {
                        this.props.navigation.navigate("PoetryList", {
                          category: { title: poemName }
                        });
                        return;
                      }
                      // 如果是含有点且是诗经类，去掉中间的点，取第二段内容
                      const SHI_JING_CATEGORIES = [
                        '周南', '召南', '邶风', '鄘风', '卫风', '王风', '郑风',
                        '齐风', '魏风', '唐风', '秦风', '陈风', '桧风', '曹风', '豳风',
                        '大雅', '小雅', '周颂', '鲁颂', '商颂'
                      ];
                      // poemName中存在SHI_JING_CATEGORIES中的一种
                      const shiJingCategoryFlag = SHI_JING_CATEGORIES.find(cat => poemName.includes(cat));
                      if (shiJingCategoryFlag && poemName.includes('·')) {
                        const poemContent = poemName.split('·')[1];
                        this.props.navigation.navigate('SearchPoetryList', {
                          content: poemContent,
                          dynasty: poetData.dynasty
                        });
                        return;
                      }
                      // 点击跳转诗词搜索页，搜索该诗词
                      this.props.navigation?.navigate('SearchPoetryList', {
                        content: poemName,
                        dynasty: poetData.dynasty
                      })
                    }}
                  >
                    <Text style={styles.poemName}>{poem}</Text>
                    <Icon name="chevron-forward" size={16} color="#ccc" />
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* 历史评价 */}
            {poetData.historicalEvaluation && this.renderResumeSection('历史评价', 'chatbubble-outline',
              <View style={styles.evaluationCard}>
                <Text style={styles.evaluationText}>
                  {poetData.historicalEvaluation}
                </Text>
              </View>
            )}
          </View>
        </ScrollView>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#667eea',
  },
  navButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  scrollContent: {
    paddingBottom: 30,
  },
  headerWrapper: {
    marginBottom: 8,
  },
  resumeHeader: {
    paddingVertical: 15,
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#476aeb',
  },
  headerContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  resumeAvatar: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 3,
    borderColor: '#fff',
    marginBottom: 12,
  },
  resumeAvatarText: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#fff',
  },
  resumeName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  dynastyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  dynastyText: {
    fontSize: 14,
    color: '#fff',
    marginLeft: 6,
    fontWeight: '500',
  },
  resumeBody: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  resumeSection: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#667eea',
    marginLeft: 8,
  },
  sectionContent: {
    paddingHorizontal: 4,
  },
  resumeItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  itemLabel: {
    fontSize: 14,
    color: '#666',
    width: 70,
  },
  itemValue: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    textAlign: 'right',
  },
  bioText: {
    fontSize: 14,
    color: '#444',
    lineHeight: 22,
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: '#f0f7ff',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#d4e4f7',
  },
  tagText: {
    fontSize: 13,
    color: '#667eea',
  },
  poemItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  poemName: {
    fontSize: 15,
    color: '#333',
  },
  evaluationCard: {
    backgroundColor: '#f8f9fa',
    padding: 14,
    borderRadius: 8,
  },
  evaluationText: {
    fontSize: 14,
    color: '#555',
    lineHeight: 22,
    fontStyle: 'italic',
  },
});

export default PoetDetail;