import React, { Component } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Card } from 'react-native-elements';

// 获取屏幕宽度
const { width } = Dimensions.get('window');
// 每个游戏卡片占屏幕宽度的一半，减去间距
const CARD_WIDTH = (width - 30) / 2; // 30 = 左右边距15*2

// 示例游戏数据
const gamesData = [
  {
    id: '1',
    name: '魔塔',
    imageUrl: 'https://example.com/wangzhe.jpg', // 替换为实际图片URL
    description: '益智游戏 · 趣味挑战',
    url: 'MagicTower',
  },
  {
    id: '2',
    name: '和平精英',
    imageUrl: 'https://example.com/heping.jpg',
    description: '战术竞技手游',
  },
  {
    id: '3',
    name: '原神',
    imageUrl: 'https://example.com/yuanshen.jpg',
    description: '开放世界冒险游戏',
  },
  {
    id: '4',
    name: '金铲铲之战',
    imageUrl: 'https://example.com/jincchan.jpg',
    description: '自走棋策略游戏',
  },
  {
    id: '5',
    name: '崩坏：星穹铁道',
    imageUrl: 'https://example.com/beng huai.jpg',
    description: '银河冒险RPG',
  },
  {
    id: '6',
    name: '蛋仔派对',
    imageUrl: 'https://example.com/danzai.jpg',
    description: '休闲竞技派对游戏',
  },
];

class GameWorld extends Component {
  constructor(props) {
    super(props);
    this.state = {
      games: gamesData,
    };
  }

  // 处理游戏卡片点击事件
  handleGamePress = (game) => {
    console.log('点击了游戏:', game.name);
    // 在这里可以跳转到游戏详情页或其他操作
    // 例如: 
    this.props.navigation.navigate(game.url)
  };

  // 渲染每个游戏卡片
  renderGameItem = ({ item }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => this.handleGamePress(item)}
        style={styles.cardWrapper}
      >
        <Card containerStyle={styles.cardContainer}>
          {/* 游戏图片 */}
          <Image
            source={{ uri: item.imageUrl }}
            style={styles.gameImage}
            resizeMode="cover"
          />

          {/* 游戏名称 */}
          <View style={styles.nameContainer}>
            <Text style={styles.gameName} numberOfLines={2}>
              {item.name}
            </Text>
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  // 列表头部组件（可选）
  renderHeader = () => {
    return (
      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>游戏天地</Text>
        <Text style={styles.headerSubtitle}>益智游戏 · 趣味挑战</Text>
      </View>
    );
  };

  render() {
    return (
      <View style={styles.container}>
        <FlatList
          data={this.state.games}
          renderItem={this.renderGameItem}
          keyExtractor={(item) => item.id}
          numColumns={2} // 关键属性：设置为2列
          ListHeaderComponent={this.renderHeader}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={styles.columnWrapper}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContent: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  cardWrapper: {
    width: CARD_WIDTH,
    marginBottom: 15,
  },
  cardContainer: {
    borderRadius: 12,
    padding: 0,
    margin: 0,
    overflow: 'hidden',
    elevation: 3, // Android 阴影
    shadowColor: '#000', // iOS 阴影
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  gameImage: {
    width: '100%',
    height: CARD_WIDTH * 1.2, // 图片高度约为宽度的1.2倍
    backgroundColor: '#e0e0e0',
  },
  nameContainer: {
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gameName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  headerContainer: {
    paddingVertical: 20,
    alignItems: 'center',
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
});

export default GameWorld;