import React, { Component } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  Dimensions,
  PanResponder,
} from 'react-native';
import { Icon, Button, Card, Header } from 'react-native-elements';

// 游戏配置
const MAP_SIZE = 5;
const CELL_SIZE = Dimensions.get('window').width / MAP_SIZE - 8;

// 地图元素类型
const TILE_TYPES = {
  FLOOR: 0,
  WALL: 1,
  HERO: 2,
  MONSTER: 3,
  STAIRS: 4,
  KEY_RED: 5,
  KEY_BLUE: 6,
  DOOR_RED: 7,
  DOOR_BLUE: 8,
  POTION_HP: 9,
  SWORD: 10,
  SHIELD: 11,
};

// 怪物数据
const monsters = {
  [TILE_TYPES.MONSTER]: {
    name: '绿色史莱姆',
    hp: 30,
    attack: 8,
    defense: 2,
    exp: 10,
    gold: 5,
  },
};

class MagicTowerGame extends Component {
  constructor(props) {
    super(props);
    // 初始状态
    this.state = {
      map: [],
      hero: {
        x: 0,
        y: 0,
        hp: 100,
        maxHp: 100,
        attack: 15,
        defense: 5,
        exp: 0,
        level: 1,
        gold: 0,
        keys: { red: 0, blue: 0 },
      },
      gameMessage: '欢迎来到魔塔！在地图上滑动手指来控制勇士移动',
      gameOver: false,
      victory: false,
    };

    // 滑动检测相关变量
    this.touchStartX = 0;
    this.touchStartY = 0;
    this.minSwipeDistance = 30; // 最小滑动距离

    // 创建 PanResponder
    this._panResponder = PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: this.handlePanResponderGrant,
      onPanResponderRelease: this.handlePanResponderRelease,
    });
  }

  handlePanResponderGrant = (evt) => {
    // 记录触摸起始位置
    this.touchStartX = evt.nativeEvent.locationX;
    this.touchStartY = evt.nativeEvent.locationY;
  };

  handlePanResponderRelease = (evt) => {
    // 记录触摸结束位置
    const touchEndX = evt.nativeEvent.locationX;
    const touchEndY = evt.nativeEvent.locationY;
    this.handleSwipe(touchEndX, touchEndY);
  };

  // 处理滑动方向
  handleSwipe = (endX, endY) => {
    const deltaX = endX - this.touchStartX;
    const deltaY = endY - this.touchStartY;
    const absDeltaX = Math.abs(deltaX);
    const absDeltaY = Math.abs(deltaY);

    // 检查是否达到最小滑动距离
    if (absDeltaX < this.minSwipeDistance && absDeltaY < this.minSwipeDistance) {
      return; // 滑动距离太短，不处理
    }

    // 判断水平滑动还是垂直滑动
    if (absDeltaX > absDeltaY) {
      // 水平滑动
      if (deltaX > 0) {
        this.moveHero(1, 0); // 向右
      } else {
        this.moveHero(-1, 0); // 向左
      }
    } else {
      // 垂直滑动
      if (deltaY > 0) {
        this.moveHero(0, 1); // 向下
      } else {
        this.moveHero(0, -1); // 向上
      }
    }
  };

  componentDidMount() {
    this.initMap();
  }

  // 初始化地图
  initMap = () => {
    // 创建5x5地图，全部填充为地板
    let newMap = Array(MAP_SIZE)
      .fill()
      .map(() => Array(MAP_SIZE).fill(TILE_TYPES.FLOOR));

    // 添加墙壁边界
    for (let i = 0; i < MAP_SIZE; i++) {
      newMap[0][i] = TILE_TYPES.WALL;
      newMap[MAP_SIZE - 1][i] = TILE_TYPES.WALL;
      newMap[i][0] = TILE_TYPES.WALL;
      newMap[i][MAP_SIZE - 1] = TILE_TYPES.WALL;
    }

    // 内部墙壁
    newMap[2][2] = TILE_TYPES.WALL;
    newMap[2][3] = TILE_TYPES.WALL;

    // 放置物品
    newMap[1][1] = TILE_TYPES.KEY_RED;
    newMap[1][3] = TILE_TYPES.KEY_BLUE;
    newMap[3][1] = TILE_TYPES.POTION_HP;
    newMap[3][3] = TILE_TYPES.SWORD;
    newMap[1][4] = TILE_TYPES.DOOR_RED;
    newMap[4][1] = TILE_TYPES.DOOR_BLUE;

    // 放置怪物
    newMap[2][1] = TILE_TYPES.MONSTER;
    newMap[3][2] = TILE_TYPES.MONSTER;
    newMap[4][3] = TILE_TYPES.MONSTER;

    // 放置楼梯（胜利条件）
    newMap[4][4] = TILE_TYPES.STAIRS;

    // 放置英雄 (初始位置)
    const startX = 1,
      startY = 1;
    newMap[startY][startX] = TILE_TYPES.HERO;

    this.setState({
      map: newMap,
      hero: {
        ...this.state.hero,
        x: startX,
        y: startY,
      },
    });
  };

  // 检查是否有对应颜色的钥匙
  hasKey = (doorType) => {
    const { keys } = this.state.hero;
    if (doorType === TILE_TYPES.DOOR_RED) return keys.red > 0;
    if (doorType === TILE_TYPES.DOOR_BLUE) return keys.blue > 0;
    return false;
  };

  // 使用钥匙
  useKey = (doorType) => {
    const { keys } = this.state.hero;
    if (doorType === TILE_TYPES.DOOR_RED && keys.red > 0) {
      this.setState((prevState) => ({
        hero: {
          ...prevState.hero,
          keys: { ...prevState.hero.keys, red: prevState.hero.keys.red - 1 },
        },
      }));
      return true;
    }
    if (doorType === TILE_TYPES.DOOR_BLUE && keys.blue > 0) {
      this.setState((prevState) => ({
        hero: {
          ...prevState.hero,
          keys: { ...prevState.hero.keys, blue: prevState.hero.keys.blue - 1 },
        },
      }));
      return true;
    }
    return false;
  };

  // 战斗逻辑
  fightMonster = (monsterType) => {
    const monster = monsters[monsterType];
    if (!monster) return false;

    let hero = { ...this.state.hero };
    let monsterHp = monster.hp;
    let heroDamage = Math.max(1, hero.attack - monster.defense);
    let monsterDamage = Math.max(1, monster.attack - hero.defense);

    // 模拟战斗
    while (hero.hp > 0 && monsterHp > 0) {
      monsterHp -= heroDamage;
      if (monsterHp <= 0) break;
      hero.hp -= monsterDamage;
    }

    if (hero.hp <= 0) {
      this.setState({ gameOver: true, gameMessage: '战斗失败，游戏结束！' });
      return false;
    }

    // 胜利奖励
    hero.hp = Math.min(hero.hp, hero.maxHp); // 不超过最大生命
    hero.exp += monster.exp;
    hero.gold += monster.gold;

    // 升级逻辑（简单实现）
    const expNeeded = hero.level * 50;
    if (hero.exp >= expNeeded) {
      hero.level++;
      hero.maxHp += 20;
      hero.hp = hero.maxHp;
      hero.attack += 5;
      hero.defense += 3;
      this.setState({
        gameMessage: `升级！当前等级 ${hero.level}，攻击力+5，防御力+3，生命恢复满！`,
      });
    } else {
      this.setState({ gameMessage: `击败${monster.name}！获得${monster.exp}经验，${monster.gold}金币` });
    }

    this.setState({ hero });
    return true;
  };

  // 拾取物品
  pickItem = (itemType) => {
    let hero = { ...this.state.hero };
    let message = '';

    switch (itemType) {
      case TILE_TYPES.KEY_RED:
        hero.keys.red += 1;
        message = '获得红钥匙！';
        break;
      case TILE_TYPES.KEY_BLUE:
        hero.keys.blue += 1;
        message = '获得蓝钥匙！';
        break;
      case TILE_TYPES.POTION_HP:
        hero.hp = Math.min(hero.hp + 30, hero.maxHp);
        message = '回复30生命值！';
        break;
      case TILE_TYPES.SWORD:
        hero.attack += 5;
        message = '攻击力+5！';
        break;
      case TILE_TYPES.SHIELD:
        hero.defense += 3;
        message = '防御力+3！';
        break;
      default:
        return false;
    }
    this.setState({ hero, gameMessage: message });
    return true;
  };

  // 移动逻辑
  moveHero = (dx, dy) => {
    if (this.state.gameOver || this.state.victory) {
      Alert.alert('游戏已结束', '请点击重置按钮重新开始');
      return;
    }

    const { x, y } = this.state.hero;
    const newX = x + dx;
    const newY = y + dy;

    // 边界检查
    if (newX < 0 || newX >= MAP_SIZE || newY < 0 || newY >= MAP_SIZE) return;

    const currentTile = this.state.map[newY][newX];

    // 墙壁检查
    if (currentTile === TILE_TYPES.WALL) {
      this.setState({ gameMessage: '面前是墙壁，无法通过' });
      return;
    }

    // 门检查
    if (currentTile === TILE_TYPES.DOOR_RED || currentTile === TILE_TYPES.DOOR_BLUE) {
      if (!this.hasKey(currentTile)) {
        const color = currentTile === TILE_TYPES.DOOR_RED ? '红' : '蓝';
        this.setState({ gameMessage: `需要${color}钥匙才能打开门` });
        return;
      }
      this.useKey(currentTile);
      // 开门后继续移动
    }

    // 战斗检查
    if (currentTile === TILE_TYPES.MONSTER) {
      const success = this.fightMonster(currentTile);
      if (!success) return; // 战斗失败，游戏结束
      // 战斗胜利后，删除怪物，继续移动
    }

    // 拾取物品
    if (
      currentTile === TILE_TYPES.KEY_RED ||
      currentTile === TILE_TYPES.KEY_BLUE ||
      currentTile === TILE_TYPES.POTION_HP ||
      currentTile === TILE_TYPES.SWORD ||
      currentTile === TILE_TYPES.SHIELD
    ) {
      this.pickItem(currentTile);
    }

    // 胜利条件：到达楼梯
    if (currentTile === TILE_TYPES.STAIRS) {
      this.setState({ victory: true, gameMessage: '恭喜你成功通关魔塔！' });
      return;
    }

    // 更新地图：清除原英雄位置，放置新英雄
    let newMap = [...this.state.map];
    newMap[y][x] = TILE_TYPES.FLOOR;
    newMap[newY][newX] = TILE_TYPES.HERO;

    this.setState({
      map: newMap,
      hero: {
        ...this.state.hero,
        x: newX,
        y: newY,
      },
    });
  };

  // 重置游戏
  resetGame = () => {
    this.setState(
      {
        hero: {
          x: 0,
          y: 0,
          hp: 100,
          maxHp: 100,
          attack: 15,
          defense: 5,
          exp: 0,
          level: 1,
          gold: 0,
          keys: { red: 0, blue: 0 },
        },
        gameMessage: '游戏已重置！',
        gameOver: false,
        victory: false,
      },
      () => {
        this.initMap();
      }
    );
  };

  // 渲染单个格子
  renderTile = (tile, row, col) => {
    let iconName = '';
    let iconType = 'material';
    let color = '#fff';
    let backgroundColor = '#333';

    switch (tile) {
      case TILE_TYPES.FLOOR:
        backgroundColor = '#222';
        iconName = '';
        break;
      case TILE_TYPES.WALL:
        backgroundColor = '#555';
        iconName = 'grid';
        color = '#aaa';
        break;
      case TILE_TYPES.HERO:
        backgroundColor = '#2c3e50';
        iconName = 'person';
        color = '#f1c40f';
        break;
      case TILE_TYPES.MONSTER:
        backgroundColor = '#8b0000';
        iconName = 'bug-report';
        color = '#fff';
        break;
      case TILE_TYPES.STAIRS:
        backgroundColor = '#2c3e50';
        iconName = 'stairs';
        color = '#fff';
        break;
      case TILE_TYPES.KEY_RED:
        backgroundColor = '#c0392b';
        iconName = 'vpn-key';
        color = '#fff';
        break;
      case TILE_TYPES.KEY_BLUE:
        backgroundColor = '#2980b9';
        iconName = 'vpn-key';
        color = '#fff';
        break;
      case TILE_TYPES.DOOR_RED:
        backgroundColor = '#c0392b';
        iconName = 'door-front';
        color = '#fff';
        break;
      case TILE_TYPES.DOOR_BLUE:
        backgroundColor = '#2980b9';
        iconName = 'door-front';
        color = '#fff';
        break;
      case TILE_TYPES.POTION_HP:
        backgroundColor = '#27ae60';
        iconName = 'healing';
        color = '#fff';
        break;
      case TILE_TYPES.SWORD:
        backgroundColor = '#e67e22';
        iconName = 'whatshot';
        color = '#fff';
        break;
      default:
        backgroundColor = '#222';
    }

    return (
      <View
        key={`${row}-${col}`}
        style={[styles.cell, { backgroundColor }]}
      >
        {iconName ? (
          <Icon name={iconName} type={iconType} size={24} color={color} />
        ) : null}
      </View>
    );
  };

  render() {
    const { hero, gameMessage, gameOver, victory, map } = this.state;
    const { hp, maxHp, attack, defense, level, exp, gold, keys } = hero;

    return (
      <View style={styles.container}>
        <Header
          centerComponent={{
            text: '魔塔小游戏',
            style: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
          }}
          containerStyle={{ backgroundColor: '#1e272e' }}
        />

        <ScrollView>
          {/* 状态面板 */}
          <Card containerStyle={styles.statusCard}>
            <View style={styles.statsRow}>
              <Text style={styles.statText}>❤️ {hp}/{maxHp}</Text>
              <Text style={styles.statText}>⚔️ {attack}</Text>
              <Text style={styles.statText}>🛡️ {defense}</Text>
              <Text style={styles.statText}>⭐ Lv.{level}</Text>
            </View>
            <View style={styles.statsRow}>
              <Text style={styles.statText}>✨ EXP: {exp}</Text>
              <Text style={styles.statText}>💰 GOLD: {gold}</Text>
              <Text style={styles.statText}>🔑 红:{keys.red} 蓝:{keys.blue}</Text>
            </View>
            <Text style={styles.messageText}>{gameMessage}</Text>
          </Card>

          {/* 滑动提示 */}
          <View style={styles.swipeHint}>
            <Icon name="gesture-swipe" type="material" size={20} color="#ffd966" />
            <Text style={styles.swipeHintText}>在地图上滑动手指来移动勇士</Text>
          </View>

          {/* 地图 - 可滑动区域 */}
          <View
            {...this._panResponder.panHandlers}
            style={styles.mapContainer}
          >
            {map.map((row, rowIndex) => (
              <View key={rowIndex} style={styles.row}>
                {row.map((tile, colIndex) => this.renderTile(tile, rowIndex, colIndex))}
              </View>
            ))}
          </View>

          {/* 备用方向按钮（可选） */}
          <View style={styles.controls}>
            <Text style={styles.controlsHint}>或点击下方按钮移动</Text>
            <View style={styles.dpadRow}>
              <Button
                icon={<Icon name="arrow-up" type="material" color="white" />}
                buttonStyle={styles.dpadButton}
                onPress={() => this.moveHero(0, -1)}
              />
            </View>
            <View style={styles.dpadRow}>
              <Button
                icon={<Icon name="arrow-left" type="material" color="white" />}
                buttonStyle={styles.dpadButton}
                onPress={() => this.moveHero(-1, 0)}
              />
              <Button
                icon={<Icon name="arrow-down" type="material" color="white" />}
                buttonStyle={styles.dpadButton}
                onPress={() => this.moveHero(0, 1)}
              />
              <Button
                icon={<Icon name="arrow-right" type="material" color="white" />}
                buttonStyle={styles.dpadButton}
                onPress={() => this.moveHero(1, 0)}
              />
            </View>
          </View>

          {/* 重置按钮 */}
          <Button
            title="重置游戏"
            buttonStyle={styles.resetButton}
            titleStyle={{ color: '#fff' }}
            onPress={this.resetGame}
          />

          {(gameOver || victory) && (
            <Text style={[styles.endText, victory && styles.victoryText]}>
              {victory ? '🎉 胜利！ 🎉' : '💀 游戏结束 💀'}
            </Text>
          )}
        </ScrollView>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e1e2f',
  },
  statusCard: {
    borderRadius: 10,
    backgroundColor: '#2d2d3a',
    margin: 10,
    padding: 10,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 5,
  },
  statText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  messageText: {
    color: '#ffd966',
    textAlign: 'center',
    marginTop: 8,
    fontSize: 14,
  },
  swipeHint: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 5,
    padding: 8,
    backgroundColor: '#2d2d3a',
    borderRadius: 20,
    marginHorizontal: 20,
  },
  swipeHintText: {
    color: '#ffd966',
    marginLeft: 8,
    fontSize: 12,
  },
  mapContainer: {
    alignItems: 'center',
    marginVertical: 10,
    backgroundColor: '#1e1e2f',
    borderRadius: 10,
    alignSelf: 'center',
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: '#444',
  },
  controls: {
    alignItems: 'center',
    marginVertical: 10,
  },
  controlsHint: {
    color: '#aaa',
    fontSize: 12,
    marginBottom: 8,
  },
  dpadRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 5,
  },
  dpadButton: {
    backgroundColor: '#4a69bd',
    width: 60,
    height: 60,
    borderRadius: 30,
    marginHorizontal: 8,
  },
  resetButton: {
    backgroundColor: '#e55039',
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 25,
    paddingVertical: 12,
  },
  endText: {
    textAlign: 'center',
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e74c3c',
    marginVertical: 20,
  },
  victoryText: {
    color: '#2ecc71',
  },
});

export default MagicTowerGame;