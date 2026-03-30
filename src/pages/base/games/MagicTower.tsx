import React, { Component } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Keyboard,
  Modal,
  FlatList,
} from 'react-native';
import { Button, Icon, Card, Input } from 'react-native-elements';

// 成语库（示例数据）
const IDIOMS_DB = [
  '一心一意', '意气风发', '发奋图强', '强人所难', '难能可贵',
  '贵耳贱目', '目中无人', '人山人海', '海阔天空', '空穴来风',
  '风花雪月', '月下老人', '人定胜天', '天马行空', '空谷足音',
  '音信全无', '无中生有', '有始有终', '终身大事', '事倍功半',
  '半途而废', '废寝忘食', '食言而肥', '肥头大耳', '耳聪目明',
  '明察秋毫', '毫不介意', '意味深长', '长命百岁', '岁岁平安',
  '安步当车', '车水马龙', '龙飞凤舞', '舞文弄墨', '墨守成规',
  '规行矩步', '步步高升', '升堂入室', '室迩人远', '远走高飞',
  '飞黄腾达', '达官贵人', '人杰地灵', '灵机一动', '动人心弦',
];

class IdiomGame extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentIdiom: '一心一意', // 当前成语
      usedIdioms: ['一心一意'], // 已使用的成语
      playerScore: 0,
      computerScore: 0,
      currentPlayer: 'player', // 'player' 或 'computer'
      playerInput: '',
      gameStatus: 'playing', // 'playing', 'gameover', 'playerWin', 'computerWin'
      showHint: false,
      hints: [],
      message: '游戏开始！请接龙',
      difficulty: 'medium', // 'easy', 'medium', 'hard'
      gameMode: 'vsAI', // 'vsAI', 'vsPlayer'
    };
    this.inputRef = React.createRef();
  }

  componentDidMount() {
    this.generateHints();
  }

  // 获取成语的最后一个字
  getLastChar = (idiom) => {
    if (!idiom || idiom.length === 0) return '';
    return idiom.charAt(idiom.length - 1);
  };

  // 获取成语的第一个字
  getFirstChar = (idiom) => {
    if (!idiom || idiom.length === 0) return '';
    return idiom.charAt(0);
  };

  // 检查成语是否有效
  isValidIdiom = (idiom) => {
    // 检查是否在成语库中
    const exists = IDIOMS_DB.includes(idiom);
    if (!exists) return false;

    // 检查是否已使用
    const used = this.state.usedIdioms.includes(idiom);
    if (used) return false;

    // 检查接龙规则
    const lastChar = this.getLastChar(this.state.currentIdiom);
    const firstChar = this.getFirstChar(idiom);

    // 处理同音字（简化处理，实际项目中需要更完善的拼音匹配）
    return firstChar === lastChar;
  };

  // 玩家接龙
  playerPlay = () => {
    const { playerInput, currentIdiom, gameStatus, currentPlayer } = this.state;

    if (gameStatus !== 'playing' || currentPlayer !== 'player') {
      this.showMessage('现在不是您的回合', 'warning');
      return;
    }

    const idiom = playerInput.trim();
    if (!idiom) {
      this.showMessage('请输入成语', 'warning');
      return;
    }

    if (idiom.length !== 4) {
      this.showMessage('请输入四字成语', 'warning');
      return;
    }

    if (this.isValidIdiom(idiom)) {
      // 有效成语
      const newUsedIdioms = [...this.state.usedIdioms, idiom];
      const newScore = this.state.playerScore + 10;

      this.setState({
        currentIdiom: idiom,
        usedIdioms: newUsedIdioms,
        playerScore: newScore,
        playerInput: '',
        currentPlayer: 'computer',
        message: `玩家接龙成功！当前成语：${idiom}`,
      }, () => {
        this.generateHints();
        this.checkGameOver();
        if (this.state.gameStatus === 'playing') {
          setTimeout(() => this.computerPlay(), 1000);
        }
      });
    } else {
      this.showMessage('成语无效或已被使用！', 'error');
    }
  };

  // AI接龙
  computerPlay = () => {
    const { currentIdiom, usedIdioms, difficulty, gameStatus, currentPlayer } = this.state;

    if (gameStatus !== 'playing' || currentPlayer !== 'computer') return;

    const lastChar = this.getLastChar(currentIdiom);

    // 根据难度筛选可用的成语
    let availableIdioms = IDIOMS_DB.filter(idiom =>
      !usedIdioms.includes(idiom) &&
      this.getFirstChar(idiom) === lastChar
    );

    let computerChoice = null;

    if (availableIdioms.length > 0) {
      switch (difficulty) {
        case 'easy':
          // 简单：随机选择
          const randomIndex = Math.floor(Math.random() * availableIdioms.length);
          computerChoice = availableIdioms[randomIndex];
          break;
        case 'medium':
          // 中等：选择较短接龙链的
          computerChoice = this.getMediumDifficultyChoice(availableIdioms);
          break;
        case 'hard':
          // 困难：选择最长接龙链的
          computerChoice = this.getHardDifficultyChoice(availableIdioms);
          break;
        default:
          computerChoice = availableIdioms[0];
      }

      const newUsedIdioms = [...usedIdioms, computerChoice];
      const newScore = this.state.computerScore + 10;

      this.setState({
        currentIdiom: computerChoice,
        usedIdioms: newUsedIdioms,
        computerScore: newScore,
        currentPlayer: 'player',
        message: `电脑接龙成功！成语：${computerChoice}`,
      }, () => {
        this.generateHints();
        this.checkGameOver();
        this.inputRef.current?.focus();
      });
    } else {
      // AI无法接龙，玩家获胜
      this.setState({
        gameStatus: 'playerWin',
        message: '电脑无法接龙！恭喜玩家获胜！',
      });
      Alert.alert('游戏结束', '电脑无法接龙！恭喜玩家获胜！', [
        { text: '新游戏', onPress: () => this.resetGame() }
      ]);
    }
  };

  // 中等难度策略
  getMediumDifficultyChoice = (idioms) => {
    // 优先选择较少后续接龙可能的成语
    let scores = idioms.map(idiom => {
      const firstChar = this.getFirstChar(idiom);
      const nextIdioms = IDIOMS_DB.filter(id =>
        !this.state.usedIdioms.includes(id) &&
        this.getFirstChar(id) === firstChar
      );
      return { idiom, score: nextIdioms.length };
    });

    scores.sort((a, b) => a.score - b.score);
    return scores[0]?.idiom || idioms[0];
  };

  // 困难难度策略
  getHardDifficultyChoice = (idioms) => {
    // 优先选择最多后续接龙可能的成语
    let scores = idioms.map(idiom => {
      const firstChar = this.getFirstChar(idiom);
      const nextIdioms = IDIOMS_DB.filter(id =>
        !this.state.usedIdioms.includes(id) &&
        this.getFirstChar(id) === firstChar
      );
      return { idiom, score: nextIdioms.length };
    });

    scores.sort((a, b) => b.score - a.score);
    return scores[0]?.idiom || idioms[0];
  };

  // 生成提示
  generateHints = () => {
    const { currentIdiom, usedIdioms } = this.state;
    const lastChar = this.getLastChar(currentIdiom);

    const availableHints = IDIOMS_DB.filter(idiom =>
      !usedIdioms.includes(idiom) &&
      this.getFirstChar(idiom) === lastChar
    ).slice(0, 3);

    this.setState({ hints: availableHints });
  };

  // 检查游戏是否结束
  checkGameOver = () => {
    const { currentIdiom, usedIdioms } = this.state;
    const lastChar = this.getLastChar(currentIdiom);

    const availableIdioms = IDIOMS_DB.filter(idiom =>
      !usedIdioms.includes(idiom) &&
      this.getFirstChar(idiom) === lastChar
    );

    if (availableIdioms.length === 0) {
      // 当前玩家无法继续，对方获胜
      const winner = this.state.currentPlayer === 'player' ? 'computer' : 'player';
      const winnerName = winner === 'player' ? '玩家' : '电脑';

      this.setState({
        gameStatus: winner === 'player' ? 'playerWin' : 'computerWin',
        message: `游戏结束！${winnerName}获胜！`,
      });

      Alert.alert('游戏结束', `${winnerName}获胜！`, [
        { text: '新游戏', onPress: () => this.resetGame() }
      ]);
    }
  };

  // 重置游戏
  resetGame = () => {
    const newIdiom = '一心一意';
    this.setState({
      currentIdiom: newIdiom,
      usedIdioms: [newIdiom],
      playerScore: 0,
      computerScore: 0,
      currentPlayer: 'player',
      playerInput: '',
      gameStatus: 'playing',
      message: '游戏重新开始！请接龙',
    }, () => {
      this.generateHints();
      this.inputRef.current?.focus();
    });
  };

  // 显示消息
  showMessage = (msg, type) => {
    this.setState({ message: msg });
    setTimeout(() => {
      if (this.state.message === msg) {
        this.setState({ message: type === 'error' ? '请重试' : '继续游戏' });
      }
    }, 2000);
  };

  // 使用提示
  useHint = () => {
    const { hints, gameStatus, currentPlayer } = this.state;
    if (gameStatus !== 'playing' || currentPlayer !== 'player') {
      this.showMessage('现在不能使用提示', 'warning');
      return;
    }

    if (hints.length > 0) {
      this.setState({ playerInput: hints[0] });
      this.showMessage(`提示：试试"${hints[0]}"`, 'info');
    } else {
      this.showMessage('暂时没有提示', 'info');
    }
  };

  // 切换难度
  setDifficulty = (difficulty) => {
    this.setState({ difficulty });
    this.resetGame();
  };

  // 渲染游戏信息
  renderGameInfo = () => {
    const { playerScore, computerScore, currentIdiom, currentPlayer, message } = this.state;

    return (
      <Card containerStyle={styles.infoCard}>
        <View style={styles.scoreContainer}>
          <View style={styles.scoreItem}>
            <Icon name="user" type="font-awesome" color="#4CAF50" size={24} />
            <Text style={styles.scoreText}>玩家: {playerScore}</Text>
          </View>
          <View style={styles.scoreItem}>
            <Icon name="desktop" type="font-awesome" color="#FF5722" size={24} />
            <Text style={styles.scoreText}>电脑: {computerScore}</Text>
          </View>
        </View>

        <View style={styles.currentIdiomContainer}>
          <Text style={styles.label}>当前成语：</Text>
          <View style={styles.idiomBox}>
            <Text style={styles.currentIdiomText}>{currentIdiom}</Text>
          </View>
        </View>

        <View style={styles.turnIndicator}>
          <Text style={styles.label}>当前回合：</Text>
          <View style={[
            styles.turnBadge,
            currentPlayer === 'player' ? styles.playerTurn : styles.computerTurn
          ]}>
            <Text style={styles.turnText}>
              {currentPlayer === 'player' ? '玩家回合' : '电脑思考中...'}
            </Text>
          </View>
        </View>

        <View style={styles.messageBox}>
          <Text style={styles.messageText}>{message}</Text>
        </View>
      </Card>
    );
  };

  // 渲染游戏控制
  renderGameControls = () => {
    const { playerInput, gameStatus, currentPlayer, hints } = this.state;

    return (
      <Card containerStyle={styles.controlsCard}>
        <Text style={styles.label}>请输入四字成语：</Text>
        <View style={styles.inputContainer}>
          <Input
            ref={this.inputRef}
            value={playerInput}
            onChangeText={(text) => this.setState({ playerInput: text })}
            placeholder="例如：马到成功"
            containerStyle={styles.inputWrapper}
            inputStyle={styles.input}
            disabled={gameStatus !== 'playing' || currentPlayer !== 'player'}
            onSubmitEditing={this.playerPlay}
          />
          <Button
            title="接龙"
            icon={<Icon name="send" type="material" color="#FFF" size={20} />}
            buttonStyle={styles.playButton}
            onPress={this.playerPlay}
            disabled={gameStatus !== 'playing' || currentPlayer !== 'player'}
          />
        </View>

        <View style={styles.hintContainer}>
          <Button
            title="提示"
            icon={<Icon name="lightbulb" type="font-awesome" color="#FFF" size={20} />}
            buttonStyle={styles.hintButton}
            onPress={this.useHint}
            disabled={gameStatus !== 'playing' || currentPlayer !== 'player'}
          />
          {hints.length > 0 && (
            <Text style={styles.hintText}>
              可用提示：{hints.join('、')}
            </Text>
          )}
        </View>
      </Card>
    );
  };

  // 渲染已使用成语列表
  renderUsedIdioms = () => {
    const { usedIdioms } = this.state;

    return (
      <Card containerStyle={styles.historyCard}>
        <View style={styles.historyHeader}>
          <Icon name="history" type="material" color="#2196F3" size={20} />
          <Text style={styles.historyTitle}>已使用成语（{usedIdioms.length}个）</Text>
        </View>
        <ScrollView style={styles.historyList}>
          <View style={styles.idiomsGrid}>
            {usedIdioms.map((idiom, index) => (
              <View key={index} style={styles.idiomChip}>
                <Text style={styles.idiomChipText}>{idiom}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </Card>
    );
  };

  // 渲染难度选择
  renderDifficultySelector = () => {
    const { difficulty } = this.state;

    return (
      <View style={styles.difficultyContainer}>
        <Text style={styles.label}>难度选择：</Text>
        <View style={styles.difficultyButtons}>
          <TouchableOpacity
            style={[
              styles.difficultyButton,
              difficulty === 'easy' && styles.difficultyActive
            ]}
            onPress={() => this.setDifficulty('easy')}
          >
            <Text style={styles.difficultyText}>简单</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.difficultyButton,
              difficulty === 'medium' && styles.difficultyActive
            ]}
            onPress={() => this.setDifficulty('medium')}
          >
            <Text style={styles.difficultyText}>中等</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.difficultyButton,
              difficulty === 'hard' && styles.difficultyActive
            ]}
            onPress={() => this.setDifficulty('hard')}
          >
            <Text style={styles.difficultyText}>困难</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  render() {
    return (
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Icon name="language" type="material" color="#FFF" size={40} />
            <Text style={styles.title}>成语接龙</Text>
            <Text style={styles.subtitle}>挑战你的成语储备</Text>
          </View>

          {this.renderGameInfo()}
          {this.renderDifficultySelector()}
          {this.renderGameControls()}
          {this.renderUsedIdioms()}

          <View style={styles.footerButtons}>
            <Button
              title="重新开始"
              icon={<Icon name="refresh" type="material" color="#FFF" size={20} />}
              buttonStyle={styles.resetButton}
              onPress={this.resetGame}
            />
          </View>
        </ScrollView>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    backgroundColor: '#2196F3',
    paddingVertical: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFF',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#FFF',
    marginTop: 5,
    opacity: 0.9,
  },
  infoCard: {
    borderRadius: 12,
    marginTop: 20,
    marginHorizontal: 15,
    padding: 15,
  },
  scoreContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  scoreItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  scoreText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
    color: '#333',
  },
  currentIdiomContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  idiomBox: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  currentIdiomText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4CAF50',
    letterSpacing: 4,
  },
  turnIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  turnBadge: {
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 20,
    marginLeft: 10,
  },
  playerTurn: {
    backgroundColor: '#4CAF50',
  },
  computerTurn: {
    backgroundColor: '#FF9800',
  },
  turnText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  messageBox: {
    backgroundColor: '#F5F5F5',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  messageText: {
    fontSize: 14,
    color: '#666',
  },
  controlsCard: {
    borderRadius: 12,
    marginHorizontal: 15,
    marginTop: 10,
    padding: 15,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  inputWrapper: {
    flex: 1,
    marginRight: 10,
  },
  input: {
    fontSize: 16,
  },
  playButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    paddingHorizontal: 20,
    height: 40,
  },
  hintContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
  },
  hintButton: {
    backgroundColor: '#FF9800',
    borderRadius: 8,
    paddingHorizontal: 20,
    marginRight: 10,
  },
  hintText: {
    flex: 1,
    fontSize: 12,
    color: '#999',
  },
  difficultyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 15,
    marginTop: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#FFF',
    borderRadius: 12,
  },
  difficultyButtons: {
    flexDirection: 'row',
  },
  difficultyButton: {
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
    marginLeft: 10,
    backgroundColor: '#E0E0E0',
  },
  difficultyActive: {
    backgroundColor: '#2196F3',
  },
  difficultyText: {
    fontSize: 14,
    color: '#FFF',
    fontWeight: '500',
  },
  historyCard: {
    borderRadius: 12,
    marginHorizontal: 15,
    marginTop: 10,
    padding: 15,
    maxHeight: 200,
  },
  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
    color: '#2196F3',
  },
  historyList: {
    maxHeight: 150,
  },
  idiomsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  idiomChip: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    margin: 4,
  },
  idiomChipText: {
    fontSize: 12,
    color: '#1976D2',
  },
  footerButtons: {
    marginTop: 10,
    marginHorizontal: 15,
  },
  resetButton: {
    backgroundColor: '#FF5722',
    borderRadius: 25,
    paddingVertical: 12,
  },
});

export default IdiomGame;