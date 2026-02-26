// App.js
import React, { Component } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  ImageBackground
} from 'react-native';
import { Card, Icon, Header } from 'react-native-elements';
import LinearGradient from 'react-native-linear-gradient';

import {
  DYNASTIES_MAJOR_EVENTS
} from '../../../constant/constants';

const { width } = Dimensions.get('window');

interface Props {
  theme: any,
  navigation: any,
}

interface State {
  selectedDynasty: any,
  showDetail: boolean,
  expandedEmperors: any,
}

class DynastyList extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      selectedDynasty: null,
      showDetail: false,
      expandedEmperors: {},
    };
  }

  toggleDynastyDetail = (dynastyName:any) => {
    if (this.state.selectedDynasty === dynastyName && this.state.showDetail) {
      this.setState({ showDetail: false, selectedDynasty: null });
    } else {
      this.setState({ selectedDynasty: dynastyName, showDetail: true });
    }
  };

  toggleEmperorExpand = (emperorId:any) => {
    this.setState(prevState => ({
      expandedEmperors: {
        ...prevState.expandedEmperors,
        [emperorId]: !prevState.expandedEmperors[emperorId]
      }
    }));
  };

  renderEmperorItem = ({ item, index }:any) => {
    const emperorId = `${item.name}-${index}`;
    const isExpanded = this.state.expandedEmperors[emperorId];

    return (
      <View style={styles.emperorContainer}>
        <TouchableOpacity
          onPress={() => this.toggleEmperorExpand(emperorId)}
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
                {item.name}
              </Text>
              {item.personal_name && (
                <Text style={[
                  styles.emperorPersonalName,
                  isExpanded && styles.emperorPersonalNameExpanded
                ]}>
                  {' '}({item.personal_name})
                </Text>
              )}
              {item.reign && (
                <Text style={[
                  styles.emperorReign,
                  isExpanded && styles.emperorReignExpanded
                ]}>
                  {' '}{item.reign}
                </Text>
              )}
              {item.title && (
                <Text style={[
                  styles.emperorTitle,
                  isExpanded && styles.emperorTitleExpanded
                ]}>
                  {' '}[{item.title}]
                </Text>
              )}
            </View>
            <Icon
              name={isExpanded ? 'chevron-up' : 'chevron-down'}
              type="feather"
              size={20}
              color={isExpanded ? '#e67e22' : '#7f8c8d'}
            />
          </LinearGradient>
        </TouchableOpacity>

        {isExpanded && (
          <View style={styles.emperorDetails}>
            {item.era_names && (
              <View style={styles.detailRow}>
                <Icon name="calendar" type="feather" size={16} color="#e67e22" />
                <Text style={styles.detailText}> 年号：{Array.isArray(item.era_names) ? item.era_names.join('、') : item.era_names}</Text>
              </View>
            )}

            {item.achievements && item.achievements.length > 0 && (
              <View>
                <Text style={styles.sectionSubtitle}>政绩功勋</Text>
                {item.achievements.map((ach:any, idx:any) => (
                  <View key={idx} style={styles.bulletItem}>
                    <Icon name="star" type="feather" size={12} color="#e67e22" />
                    <Text style={styles.bulletText}> {ach}</Text>
                  </View>
                ))}
              </View>
            )}

            {item.important_events && item.important_events.length > 0 && (
              <View style={styles.eventsSection}>
                <Text style={styles.sectionSubtitle}>在位大事</Text>
                {item.important_events.map((event:any, idx:any) => (
                  <View key={idx} style={styles.eventCard}>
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

  renderComplexDynasty = (dynasty:any) => {
    return (
      <View key={dynasty.dynasty} style={styles.dynastyWrapper}>
        <TouchableOpacity
          onPress={() => this.toggleDynastyDetail(dynasty.dynasty)}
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
              name={this.state.selectedDynasty === dynasty.dynasty && this.state.showDetail ? 'chevron-up' : 'chevron-down'}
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

          {this.state.selectedDynasty === dynasty.dynasty && this.state.showDetail && (
            <View style={styles.dynastyDetails}>
              {dynasty.multiple_periods_dynasty && dynasty.multiple_periods_dynasty.map((subDynasty:any, idx:any) => (
                <View key={idx} style={styles.subDynastyContainer}>
                  <View style={styles.subDynastyHeader}>
                    <Text style={styles.subDynastyName}>{subDynasty.dynasty}</Text>
                    <Text style={styles.subDynastyPeriod}>{subDynasty.time_period}</Text>
                  </View>
                  <Text style={styles.subDynastyChar}>{subDynasty.characteristic}</Text>

                  <View style={styles.emperorsList}>
                    {subDynasty.emperors?.map((emperor:any, empIdx:any) => (
                      <View key={`${emperor.name}-${empIdx}`}>
                        {this.renderEmperorItem({ item: emperor, index: empIdx })}
                      </View>
                    ))}
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>
      </View>
    );
  };

  renderSimpleDynasty = (dynasty:any) => {
    return (
      <View key={dynasty.dynasty} style={styles.dynastyWrapper}>
        <TouchableOpacity
          onPress={() => this.toggleDynastyDetail(dynasty.dynasty)}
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
              name={this.state.selectedDynasty === dynasty.dynasty && this.state.showDetail ? 'chevron-up' : 'chevron-down'}
              type="feather"
              size={24}
              color="#e67e22"
            />
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.dynastyContent}>
          <View style={styles.characteristicBox}>
            {dynasty.founder && (
              <Text style={styles.dynastyFounder}>建立者：{dynasty.founder}</Text>
            )}
            <Text style={styles.characteristicText}>{dynasty.characteristic}</Text>
          </View>

          {this.state.selectedDynasty === dynasty.dynasty && this.state.showDetail && (
            <View style={styles.dynastyDetails}>
              {dynasty.major_historical_events && dynasty.major_historical_events.length > 0 && (
                <View style={styles.eventsSummaryBox}>
                  <Text style={styles.sectionTitle}>重大历史事件</Text>
                  {dynasty.major_historical_events.map((event:any, idx:any) => (
                    <View key={idx} style={styles.eventSummaryItem}>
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
                    </View>
                  ))}
                </View>
              )}

              {dynasty.emperors && dynasty.emperors.length > 0 && (
                <View style={styles.emperorsListBox}>
                  <Text style={styles.sectionTitle}>历代君主</Text>
                  {dynasty.emperors.map((emperor:any, idx:any) => (
                    <View key={`${emperor.name}-${idx}`}>
                      {this.renderEmperorItem({ item: emperor, index: idx })}
                    </View>
                  ))}
                </View>
              )}

              {dynasty.cultural_achievements && dynasty.cultural_achievements.length > 0 && (
                <View style={styles.culturalBox}>
                  <Text style={styles.sectionTitle}>文化成就</Text>
                  {dynasty.cultural_achievements.map((item:any, idx:any) => (
                    <View key={idx} style={styles.culturalItem}>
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

  render() {
    return (
      <View style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <Header
            placement="left"
            leftComponent={{
              icon: 'arrow-back',
              color: '#fff',
              onPress: () => this.props.navigation?.goBack()
            }}
            centerComponent={{
              text: '中国历史朝代歌',
              style: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
            }}
            backgroundColor="#8B4513"
          />

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {DYNASTIES_MAJOR_EVENTS.map((dynasty:any, index:any) => {
              if (dynasty.multiple_periods_dynasty) {
                return this.renderComplexDynasty(dynasty);
              } else {
                return this.renderSimpleDynasty(dynasty);
              }
            })}

            {/* 底部装饰 */}
            <View style={styles.footer}>
              <View style={styles.footerLine} />
              <Text style={styles.footerText}>史海钩沉 • 鉴古知今</Text>
              <View style={styles.footerLine} />
            </View>
          </ScrollView>
        </SafeAreaView>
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
  header: {
    paddingVertical: 20,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e67e22',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#ecf0f1',
    letterSpacing: 1,
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#bdc3c7',
    textAlign: 'center',
    marginTop: 6,
    letterSpacing: 1.5,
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
    padding: 16,
  },
  dynastyTitleContainer: {
    flex: 1,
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
  dynastyFounder: {
    fontSize: 14,
    color: '#e67e22',
    fontWeight: '500',
    marginBottom: 6,
  },
  dynastyDetails: {
    marginTop: 12,
  },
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
    padding: 10,
  },
  emperorTitleContainer: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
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