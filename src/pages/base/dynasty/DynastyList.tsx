// App.js
import React, { Component } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions
} from 'react-native';
import { Icon, Header } from 'react-native-elements';
import LinearGradient from 'react-native-linear-gradient';

import {
  DYNASTIES_MAJOR_EVENTS
} from '../../../constant/constants';

import CommonService from '../../../common/CommonService';

const { width } = Dimensions.get('window');

interface Props {
  theme: any,
  navigation: any,
}

interface State {
  expandedDynasties: { [key: string]: boolean },
  expandedSubDynasties: { [key: string]: boolean },
  expandedDynastyGroups: { [key: string]: boolean },
  expandedEmperors: { [key: string]: boolean },
}

class DynastyList extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      expandedDynasties: {},
      expandedSubDynasties: {},
      expandedDynastyGroups: {},
      expandedEmperors: {},
    };
  }

  // 生成唯一ID
  generateId = (prefix: string, index: number, suffix: string = '') => {
    return `${prefix}-${index}${suffix}`;
  };

  // 切换主朝代展开/折叠
  toggleDynasty = (dynastyId: string) => {
    this.setState(prevState => ({
      expandedDynasties: {
        ...prevState.expandedDynasties,
        [dynastyId]: !prevState.expandedDynasties[dynastyId]
      }
    }));
  };

  // 切换子朝代展开/折叠（如三皇五帝）
  toggleSubDynasty = (subDynastyId: string) => {
    this.setState(prevState => ({
      expandedSubDynasties: {
        ...prevState.expandedSubDynasties,
        [subDynastyId]: !prevState.expandedSubDynasties[subDynastyId]
      }
    }));
  };

  // 切换朝代组展开/折叠（如十国）
  toggleDynastyGroup = (groupId: string) => {
    this.setState(prevState => ({
      expandedDynastyGroups: {
        ...prevState.expandedDynastyGroups,
        [groupId]: !prevState.expandedDynastyGroups[groupId]
      }
    }));
  };

  // 切换君主展开/折叠
  toggleEmperor = (emperorId: string) => {
    this.setState(prevState => ({
      expandedEmperors: {
        ...prevState.expandedEmperors,
        [emperorId]: !prevState.expandedEmperors[emperorId]
      }
    }));
  };

  // 渲染君主详情
  renderEmperorDetails = (emperor: any, emperorId: string) => {
    const isExpanded = this.state.expandedEmperors[emperorId];

    return (
      <View key={emperorId} style={styles.emperorContainer}>
        <TouchableOpacity
          onPress={() => this.toggleEmperor(emperorId)}
          activeOpacity={0.7}
        >
          <LinearGradient
            colors={isExpanded ? ['#2c3e50', '#34495e'] : ['#ecf0f1', '#bdc3c7']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.emperorHeader}
          >
            <View style={styles.emperorTitleContainer}>
              <Text style={[
                styles.emperorName,
                isExpanded && styles.emperorNameExpanded
              ]}>
                {emperor.name}
              </Text>
              {emperor.personal_name && (
                <Text style={[
                  styles.emperorPersonalName,
                  isExpanded && styles.emperorPersonalNameExpanded
                ]}>
                  {' '}({emperor.personal_name})
                </Text>
              )}
              {emperor.reign && (
                <Text style={[
                  styles.emperorReign,
                  isExpanded && styles.emperorReignExpanded
                ]}>
                  {' '}{emperor.reign}
                </Text>
              )}
              {emperor.title && (
                <Text style={[
                  styles.emperorTitle,
                  isExpanded && styles.emperorTitleExpanded
                ]}>
                  {' '}[{emperor.title}]
                </Text>
              )}
            </View>
            <Icon
              style={{ marginRight: 10 }}
              name={isExpanded ? 'chevron-up' : 'chevron-down'}
              type="feather"
              size={20}
              color={isExpanded ? '#e67e22' : '#7f8c8d'}
            />
          </LinearGradient>
        </TouchableOpacity>

        {isExpanded && (
          <View style={styles.emperorDetails}>
            {/* 年号 */}
            {emperor.era_names && (
              <View style={styles.detailRow}>
                <Icon name="calendar" type="feather" size={16} color="#e67e22" />
                <Text style={styles.detailText}> 年号：{Array.isArray(emperor.era_names) ? emperor.era_names.join('、') : emperor.era_names}</Text>
              </View>
            )}

            {/* 成就 */}
            {emperor.achievements && emperor.achievements.length > 0 && (
              <View>
                <Text style={styles.sectionSubtitle}>政绩功勋</Text>
                {emperor.achievements.map((ach: any, idx: number) => (
                  <View key={'achievements_'+idx} style={styles.bulletItem}>
                    <Icon name="star" type="feather" size={12} color="#e67e22" />
                    <Text style={styles.bulletText}> {ach}</Text>
                  </View>
                ))}
              </View>
            )}

            {/* 重要事件 */}
            {emperor.important_events && emperor.important_events.length > 0 && (
              <View style={styles.eventsSection}>
                <Text style={styles.sectionSubtitle}>在位大事</Text>
                {emperor.important_events.map((event: any, idx: number) => (
                  <View key={'important_events_' + idx} style={styles.eventCard}>
                    <Text style={styles.eventName}>{event.name}</Text>
                    {event.year && (
                      <Text style={styles.eventYear}>【{event.year}】</Text>
                    )}
                    {event.description && (
                      <Text style={styles.eventDesc}>{event.description}</Text>
                    )}
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      </View>
    );
  };

  // 渲染单个政权（用于十国中的每个国家）
  renderDynastyItem = (dynasty: any, dynastyIndex: number, parentId: string) => {
    const dynastyId = this.generateId('dynasty', dynastyIndex, parentId);
    const isExpanded = this.state.expandedDynasties[dynastyId];   

    return (
      <View key={"dynasty_"+dynastyId} style={styles.dynastyItemContainer}>
        <TouchableOpacity
          onPress={() => this.toggleDynasty(dynastyId)}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#6c7a89', '#95a5a6']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.dynastyItemHeader}
          >
            <View style={{ padding: 10, }}>
              <Text style={styles.dynastyItemName}>{dynasty.dynasty}</Text>
              <Text style={styles.dynastyItemPeriod}>{dynasty.time_period}</Text>
            </View>
            <Icon
              style={{ marginRight: 10 }}
              name={isExpanded ? 'chevron-up' : 'chevron-down'}
              type="feather"
              size={20}
              color="#fff"
            />
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.dynastyItemContent}>
          {dynasty.founder && (
            <View style={styles.infoRow}>
              <Icon name="user" type="feather" size={14} color="#e67e22" />
              <Text style={styles.infoText}> 建立者：{dynasty.founder}</Text>
            </View>
          )}
          {dynasty.capital && (
            <View style={styles.infoRow}>
              <Icon name="map-pin" type="feather" size={14} color="#e67e22" />
              <Text style={styles.infoText}> 都城：{Array.isArray(dynasty.capital) ? dynasty.capital.join(' → ') : dynasty.capital}</Text>
            </View>
          )}
          <Text style={styles.characteristicText}>{dynasty.characteristic}</Text>
        </View>

        {isExpanded && (
          <View style={styles.expandedContent}>
            {/* 君主列表 */}
            {dynasty.emperors && dynasty.emperors.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>历代君主</Text>
                {dynasty.emperors.map((emperor: any, empIdx: number) => {
                  const emperorId = this.generateId('emperor', empIdx, dynastyId);
                  return this.renderEmperorDetails(emperor, emperorId);
                })}
              </View>
            )}

            {/* 重大历史事件 */}
            {dynasty.major_events && dynasty.major_events.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>重大历史事件</Text>
                {dynasty.major_events.map((event: any, idx: number) => (
                  <TouchableOpacity key={"event_"+idx} style={styles.eventSummaryItem} onPress={() => { this.goToBaiKe(event.name) }}>
                    <Text style={styles.eventSummaryName}>{event.name}</Text>
                    <Text style={styles.eventSummaryTime}>时间：{event.year}</Text>
                    <Text style={styles.eventSummaryDesc}>{event.description}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        )}
      </View>
    );
  };
  

  // 渲染复合朝代（如五代十国）
  renderComplexDynasty = (dynasty: any, index: number) => {
    const dynastyId = this.generateId('main', index);
    const isExpanded = this.state.expandedDynasties[dynastyId];

    return (
      <View key={dynastyId} style={styles.dynastyWrapper}>
        <TouchableOpacity
          onPress={() => this.toggleDynasty(dynastyId)}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#595c66', '#a5b8c5']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.dynastyHeader}
          >
            <View style={styles.dynastyTitleContainer}>
              <Text style={styles.dynastyName}>{dynasty.dynasty}</Text>
              <Text style={styles.dynastyPeriod}>{dynasty.time_period}</Text>
            </View>
            <Icon
              style={{ marginRight: 16 }}
              name={isExpanded ? 'chevron-up' : 'chevron-down'}
              type="feather"
              size={24}
              color="#e67e22"
            />
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.dynastyContent}>
          <View style={styles.characteristicBox}>
            <Text style={styles.characteristicText}>{dynasty.characteristic}</Text>
          </View>

          {isExpanded && (
            <View style={styles.dynastyDetails}>
              {/* 处理multiple_periods_dynasty（如上古时代） */}
              {dynasty.multiple_periods_dynasty && dynasty.multiple_periods_dynasty.map((subDynasty: any, subIndex: number) => {
                const subDynastyId = this.generateId('sub', subIndex, dynastyId);
                const isSubExpanded = this.state.expandedSubDynasties[subDynastyId];

                return (
                  <View key={subDynastyId} style={styles.subDynastyContainer}>
                    <TouchableOpacity
                      onPress={() => this.toggleSubDynasty(subDynastyId)}
                      activeOpacity={0.7}
                    >
                      <View style={styles.subDynastyHeader}>
                        <View>
                          <Text style={styles.subDynastyName}>{subDynasty.dynasty}</Text>
                          <Text style={styles.subDynastyPeriod}>{subDynasty.time_period}</Text>
                        </View>
                        <Icon
                          name={isSubExpanded ? 'chevron-up' : 'chevron-down'}
                          type="feather"
                          size={18}
                          color="#e67e22"
                        />
                      </View>
                    </TouchableOpacity>

                    <Text style={styles.subDynastyChar}>{subDynasty.characteristic}</Text>

                    {isSubExpanded && subDynasty.emperors && (
                      <View style={styles.emperorsList}>
                        {subDynasty.emperors.map((emperor: any, empIdx: number) => {
                          const emperorId = this.generateId('emperor', empIdx, subDynastyId);
                          return this.renderEmperorDetails(emperor, emperorId);
                        })}
                      </View>
                    )}

                    {isSubExpanded && subDynasty.dynasties && subDynasty.dynasties.length > 0 && (
                      <View style={styles.emperorsList}>
                        {/* 修复：这里需要渲染子朝代（如南朝）内部的dynasties数组（如刘宋、南齐等） */}
                        {this.renderDynastiesList(subDynasty.dynasties, subDynastyId)}
                      </View>
                    )}
                  </View>
                );
              })}

              {/* 处理dynasties数组（如十国） */}
              {dynasty.dynasties && dynasty.dynasties.length > 0 && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>主要政权</Text>
                  {dynasty.dynasties.map((item: any, itemIndex: number) => {
                    // 判断是单个政权还是政权组
                    if (item.dynasties) {
                      // 是政权组（如十国）
                      const groupId = this.generateId('group', itemIndex, dynastyId);
                      const isGroupExpanded = this.state.expandedDynastyGroups[groupId];

                      return (
                        <View key={groupId} style={styles.groupContainer}>
                          <TouchableOpacity
                            onPress={() => this.toggleDynastyGroup(groupId)}
                            activeOpacity={0.7}
                          >
                            <LinearGradient
                              colors={['#34495e', '#2c3e50']}
                              start={{ x: 0, y: 0 }}
                              end={{ x: 1, y: 0 }}
                              style={styles.groupHeader}
                            >
                              <Text style={styles.groupName}>{item.dynasty}</Text>
                              <Icon
                                name={isGroupExpanded ? 'chevron-up' : 'chevron-down'}
                                type="feather"
                                size={18}
                                color="#fff"
                              />
                            </LinearGradient>
                          </TouchableOpacity>

                          <View style={styles.groupContent}>
                            <Text style={styles.groupPeriod}>{item.time_period}</Text>
                            <Text style={styles.groupChar}>{item.characteristic}</Text>
                          </View>

                          {isGroupExpanded && item.dynasties && (
                            <View style={styles.groupItems}>
                              {item.dynasties.map((subItem: any, subItemIndex: number) => {
                                return this.renderDynastyItem(subItem, subItemIndex, groupId);
                              })}
                            </View>
                          )}
                        </View>
                      );
                    } else {
                      // 是单个政权
                      return this.renderDynastyItem(item, itemIndex, dynastyId);
                    }
                  })}
                </View>
              )}

              {/* 重大历史事件 */}
              {dynasty.major_historical_events && dynasty.major_historical_events.length > 0 && (
                <View style={styles.eventsSummaryBox}>
                  <Text style={styles.sectionTitle}>重大历史事件</Text>
                  {dynasty.major_historical_events.map((event: any, idx: number) => (
                    <TouchableOpacity key={idx} style={styles.eventSummaryItem} onPress={() => { this.goToBaiKe(event.name) }}>
                      <View style={styles.eventSummaryHeader}>
                        <Text style={styles.eventSummaryName}>{event.name}</Text>
                        {(event.time || event.year) && (
                          <Text style={styles.eventSummaryTime}>
                            {event.time || event.year}
                          </Text>
                        )}
                      </View>
                      <Text style={styles.eventSummaryDesc}>{event.description}</Text>
                      {idx < dynasty.major_historical_events.length - 1 && (
                        <View style={styles.smallDivider} />
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              {/* 文化成就 */}
              {dynasty.cultural_achievements && dynasty.cultural_achievements.length > 0 && (
                <View style={styles.culturalBox}>
                  <Text style={styles.sectionTitle}>文化成就</Text>
                  {dynasty.cultural_achievements.map((item: any, idx: number) => (
                    <View key={"cultural_"+idx} style={styles.culturalItem}>
                      <Text style={styles.culturalField}>{item.field}：</Text>
                      <Text style={styles.culturalAchievement}>{item.achievement}</Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          )}
        </View>
      </View>
    );
  };

  // 新增方法：专门渲染dynasties列表
  renderDynastiesList = (dynasties: any[], parentId: string) => {
    return dynasties.map((item: any, itemIndex: number) => {
      // 判断是单个政权还是政权组
      if (item.dynasties) {
        // 是政权组（如十国）
        const groupId = this.generateId('group', itemIndex, parentId);
        const isGroupExpanded = this.state.expandedDynastyGroups[groupId];

        return (
          <View key={"group_"+groupId} style={styles.groupContainer}>
            <TouchableOpacity
              onPress={() => this.toggleDynastyGroup(groupId)}
              activeOpacity={0.7}
            >
              <LinearGradient
                colors={['#34495e', '#2c3e50']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.groupHeader}
              >
                <View>
                  <Text style={styles.groupName}>{item.dynasty}</Text>
                </View>
                
                <Icon
                  name={isGroupExpanded ? 'chevron-up' : 'chevron-down'}
                  type="feather"
                  size={18}
                  color="#fff"
                />
              </LinearGradient>
            </TouchableOpacity>

            <View style={styles.groupContent}>
              <Text style={styles.groupPeriod}>{item.time_period}</Text>
              <Text style={styles.groupChar}>{item.characteristic}</Text>
            </View>

            {isGroupExpanded && item.dynasties && (
              <View style={styles.groupItems}>
                {item.dynasties.map((subItem: any, subItemIndex: number) => {
                  return this.renderDynastyItem(subItem, subItemIndex, groupId);
                })}
              </View>
            )}
          </View>
        );
      } else {
        // 是单个政权
        return this.renderDynastyItem(item, itemIndex, parentId);
      }
    });
  };

  // 渲染简单朝代
  renderSimpleDynasty = (dynasty: any, index: number) => {
    const dynastyId = this.generateId('main', index);
    const isExpanded = this.state.expandedDynasties[dynastyId];

    return (
      <View key={"dynasty_"+dynastyId} style={styles.dynastyWrapper}>
        <TouchableOpacity
          onPress={() => this.toggleDynasty(dynastyId)}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#595c66', '#a5b8c5']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.dynastyHeader}
          >
            <View style={styles.dynastyTitleContainer}>
              <Text style={styles.dynastyName}>{dynasty.dynasty}</Text>
              <Text style={styles.dynastyPeriod}>{dynasty.time_period}</Text>
            </View>
            <Icon
              style={{ marginRight: 16 }}
              name={isExpanded ? 'chevron-up' : 'chevron-down'}
              type="feather"
              size={24}
              color="#e67e22"
            />
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.dynastyContent}>
          <View style={styles.characteristicBox}>
            {dynasty.founder && (
              <View style={styles.infoRow}>
                <Icon name="user" type="feather" size={14} color="#e67e22" />
                <Text style={styles.infoText}> 建立者：{dynasty.founder}</Text>
              </View>
            )}
            {dynasty.capital && (
              <View style={styles.infoRow}>
                <Icon name="map-pin" type="feather" size={14} color="#e67e22" />
                <Text style={styles.infoText}> 都城：{Array.isArray(dynasty.capital) ? dynasty.capital.join(' → ') : dynasty.capital}</Text>
              </View>
            )}
            <Text style={styles.characteristicText}>{dynasty.characteristic}</Text>
          </View>

          {isExpanded && (
            <View style={styles.dynastyDetails}>
              {/* 重大历史事件 */}
              {dynasty.major_historical_events && dynasty.major_historical_events.length > 0 && (
                <View style={styles.eventsSummaryBox}>
                  <Text style={styles.sectionTitle}>重大历史事件</Text>
                  {dynasty.major_historical_events.map((event: any, idx: number) => (
                    <TouchableOpacity key={"event_"+idx} style={styles.eventSummaryItem} onPress={() => { this.goToBaiKe(event.name) }}>
                      <View style={styles.eventSummaryHeader}>
                        <Text style={styles.eventSummaryName}>{event.name}</Text>
                        {(event.time || event.year) && (
                          <Text style={styles.eventSummaryTime}>
                            {event.time || event.year}
                          </Text>
                        )}
                      </View>
                      <Text style={styles.eventSummaryDesc}>{event.description}</Text>
                      {idx < dynasty.major_historical_events.length - 1 && (
                        <View style={styles.smallDivider} />
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              {/* 君主列表 */}
              {dynasty.emperors && dynasty.emperors.length > 0 && (
                <View style={styles.emperorsListBox}>
                  <Text style={styles.sectionTitle}>历代君主</Text>
                  {dynasty.emperors.map((emperor: any, idx: number) => {
                    const emperorId = this.generateId('emperor', idx, dynastyId);
                    return this.renderEmperorDetails(emperor, emperorId);
                  })}
                </View>
              )}

              {/* 文化成就 */}
              {dynasty.cultural_achievements && dynasty.cultural_achievements.length > 0 && (
                <View style={styles.culturalBox}>
                  <Text style={styles.sectionTitle}>文化成就</Text>
                  {dynasty.cultural_achievements.map((item: any, idx: number) => (
                    <View key={"cultural_"+idx} style={styles.culturalItem}>
                      <Text style={styles.culturalField}>{item.field}：</Text>
                      <Text style={styles.culturalAchievement}>{item.achievement}</Text>
                    </View>
                  ))}
                </View>
              )}

              {/* 考古证据 */}
              {dynasty.archaeological_evidence && dynasty.archaeological_evidence.length > 0 && (
                <View style={styles.archaeologyBox}>
                  <Text style={styles.sectionTitle}>考古发现</Text>
                  {dynasty.archaeological_evidence.map((item: any, idx: number) => (
                    <View key={"archaeology_"+idx} style={styles.archaeologyItem}>
                      <Text style={styles.archaeologyName}>{item.name}</Text>
                      <Text style={styles.archaeologyMeta}>时间：{item.time}</Text>
                      <Text style={styles.archaeologyMeta}>地点：{item.location}</Text>
                      <Text style={styles.archaeologyDesc}>{item.significance}</Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          )}
        </View>
      </View>
    );
  };

  // 跳转到百度百科
  goToBaiKe = (content: any) => {
    CommonService.goToBaiKe(content)
  };

  render() {
    return (
      <View style={styles.container}>
        <View style={styles.safeArea}>
          <Header
            placement="left"
            leftComponent={{
              icon: 'arrow-back',
              color: '#fff',
              onPress: () => this.props.navigation?.goBack()
            }}
            centerComponent={{
              text: '中国历史年表',
              style: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
            }}
            backgroundColor="#8B4513"
          />

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {DYNASTIES_MAJOR_EVENTS.map((dynasty: any, index: number) => {
              // 判断是否为复合朝代
              if (dynasty.multiple_periods_dynasty || dynasty.dynasties) {
                return this.renderComplexDynasty(dynasty, index);
              } else {
                return this.renderSimpleDynasty(dynasty, index);
              }
            })}

            {/* 底部装饰 */}
            <View style={styles.footer}>
              <View style={styles.footerLine} />
              <Text style={styles.footerText}>史海钩沉 • 鉴古知今</Text>
              <View style={styles.footerLine} />
            </View>
          </ScrollView>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
  },
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    paddingBottom: 30,
  },
  dynastyWrapper: {
    marginHorizontal: 12,
    marginTop: 16,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#dcdde1',
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  dynastyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dynastyTitleContainer: {
    flex: 1,
    padding: 16,
  },
  dynastyName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ecf0f1',
    letterSpacing: 0.5,
  },
  dynastyPeriod: {
    fontSize: 13,
    color: '#bdc3c7',
    marginTop: 2,
  },
  dynastyContent: {
    backgroundColor: '#ffffff',
    padding: 12,
  },
  characteristicBox: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#e67e22',
    marginBottom: 8,
  },
  characteristicText: {
    fontSize: 14,
    color: '#2c3e50',
    lineHeight: 20,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  infoText: {
    fontSize: 14,
    color: '#2c3e50',
    marginLeft: 4,
  },
  dynastyDetails: {
    marginTop: 12,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 10,
    textAlign: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#e67e22',
    paddingBottom: 4,
  },

  // 子朝代样式
  subDynastyContainer: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  subDynastyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
    paddingBottom: 6,
  },
  subDynastyName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
  },
  subDynastyPeriod: {
    fontSize: 13,
    color: '#7f8c8d',
  },
  subDynastyChar: {
    fontSize: 13,
    color: '#34495e',
    marginBottom: 12,
    fontStyle: 'italic',
  },
  emperorsList: {
    marginTop: 8,
  },

  // 政权组样式
  groupContainer: {
    backgroundColor: '#f0f7ff',
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#d4e6f1',
    overflow: 'hidden',
    padding: 8,
  },
  groupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  groupName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  groupContent: {
    padding: 10,
    backgroundColor: '#f8f9fa',
  },
  groupPeriod: {
    fontSize: 13,
    color: '#7f8c8d',
    marginBottom: 2,
  },
  groupChar: {
    fontSize: 13,
    color: '#34495e',
  },
  groupItems: {
    padding: 8,
  },

  // 政权项目样式
  dynastyItemContainer: {
    backgroundColor: '#fff',
    borderRadius: 6,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
    overflow: 'hidden',
  },
  dynastyItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dynastyItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  dynastyItemPeriod: {
    fontSize: 12,
    color: '#f0f0f0',
  },
  dynastyItemContent: {
    padding: 10,
    backgroundColor: '#f8f9fa',
  },
  expandedContent: {
    padding: 10,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },

  // 君主样式
  emperorContainer: {
    marginBottom: 8,
    borderRadius: 6,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  emperorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  emperorTitleContainer: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    padding: 10,
  },
  emperorName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2c3e50',
  },
  emperorNameExpanded: {
    color: '#ecf0f1',
    fontWeight: '600',
  },
  emperorPersonalName: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  emperorPersonalNameExpanded: {
    color: '#bdc3c7',
  },
  emperorReign: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  emperorReignExpanded: {
    color: '#bdc3c7',
  },
  emperorTitle: {
    fontSize: 14,
    color: '#e67e22',
  },
  emperorTitleExpanded: {
    color: '#e67e22',
  },
  emperorDetails: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    backgroundColor: '#ffffff',
    padding: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  detailText: {
    fontSize: 14,
    color: '#2c3e50',
    marginLeft: 6,
    flex: 1,
  },
  sectionSubtitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2c3e50',
    marginTop: 10,
    marginBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#e67e22',
    paddingBottom: 2,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginLeft: 8,
    marginBottom: 4,
    backgroundColor: '#ffffff',
    padding: 6,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  bulletText: {
    fontSize: 13,
    color: '#34495e',
    flex: 1,
  },
  eventsSection: {
    marginTop: 8,
  },
  eventCard: {
    backgroundColor: '#ffffff',
    padding: 8,
    borderRadius: 6,
    marginBottom: 6,
    borderLeftWidth: 3,
    borderLeftColor: '#e67e22',
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  eventName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
  },
  eventYear: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 2,
    fontStyle: 'italic',
  },
  eventDesc: {
    fontSize: 13,
    color: '#34495e',
    marginTop: 4,
  },
  eventsSummaryBox: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  eventSummaryItem: {
    marginBottom: 10,
  },
  eventSummaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  eventSummaryName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2c3e50',
  },
  eventSummaryTime: {
    fontSize: 13,
    color: '#7f8c8d',
    fontStyle: 'italic',
  },
  eventSummaryDesc: {
    fontSize: 14,
    color: '#34495e',
    lineHeight: 20,
  },
  smallDivider: {
    height: 1,
    backgroundColor: '#e9ecef',
    marginVertical: 8,
  },
  emperorsListBox: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  culturalBox: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  culturalItem: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
    backgroundColor: '#ffffff',
    padding: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  culturalField: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
  },
  culturalAchievement: {
    fontSize: 14,
    color: '#34495e',
    flex: 1,
  },
  archaeologyBox: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  archaeologyItem: {
    backgroundColor: '#ffffff',
    padding: 8,
    borderRadius: 4,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  archaeologyName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2c3e50',
  },
  archaeologyMeta: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 2,
  },
  archaeologyDesc: {
    fontSize: 13,
    color: '#34495e',
    marginTop: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
    paddingVertical: 15,
    gap: 10,
  },
  footerLine: {
    width: 50,
    height: 1,
    backgroundColor: '#e67e22',
  },
  footerText: {
    fontSize: 14,
    color: '#7f8c8d',
    fontStyle: 'italic',
  },
});

export default DynastyList;