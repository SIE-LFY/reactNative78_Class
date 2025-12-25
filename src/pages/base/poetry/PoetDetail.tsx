import React, { Component } from 'react';
import {
    View,
    ScrollView,
    StyleSheet,
    Dimensions
} from 'react-native';
import {
    Text,
    Card,
    Divider,
    Icon,
    Avatar,
    Header,
} from 'react-native-elements';

interface Props {
    theme: any,
    navigation: any,
    route: any,
}

interface State {
    poetData: any,
}

class PoetDetail extends Component<Props, State> {
    constructor(props: Props) {
        super(props);

        this.state = {
            poetData: this.props.route && this.props.route.params && this.props.route.params.poetData ? this.props.route.params.poetData : {},
        };
    }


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
                        text: "作者详情",
                        style: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
                    }}
                    backgroundColor="#8B4513"
                />
                <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                    <Card containerStyle={styles.detailCard}>
                        <View style={styles.header}>
                            <Avatar
                                title={this.state.poetData.name.charAt(0)}
                                size="large"
                                rounded
                                containerStyle={styles.detailAvatar}
                            />
                            <View style={styles.headerText}>
                                <Text style={styles.detailName}>{this.state.poetData.name}</Text>
                                <Text style={styles.detailDynasty}>{this.state.poetData.dynasty}</Text>
                            </View>
                        </View>

                        <Card.Divider style={styles.divider} />

                        <View style={styles.infoSection}>
                            <Text style={styles.sectionTitle}>基本信息</Text>
                            <View style={styles.infoRow}>
                                <Text style={styles.infoLabel}>字/号：</Text>
                                <Text style={styles.infoValue}>{this.state.poetData.courtesyName}</Text>
                            </View>
                            <View style={styles.infoRow}>
                                <Text style={styles.infoLabel}>生卒：</Text>
                                <Text style={styles.infoValue}>{this.state.poetData.birthAndDeath}</Text>
                            </View>
                            <View style={styles.infoRow}>
                                <Text style={styles.infoLabel}>籍贯：</Text>
                                <Text style={styles.infoValue}>{this.state.poetData.placeOfOrigin}</Text>
                            </View>
                            <View style={styles.infoRow}>
                                <Text style={styles.infoLabel}>官职：</Text>
                                <Text style={styles.infoValue}>
                                    {this.state.poetData.officialPosition.join('、')}
                                </Text>
                            </View>
                        </View>

                        <Card.Divider style={styles.divider} />

                        <View style={styles.infoSection}>
                            <Text style={styles.sectionTitle}>生平评价</Text>
                            <Text style={styles.historicalEvaluation}>
                                {this.state.poetData.historicalEvaluation}
                            </Text>
                            <Text style={styles.lifeStory}>
                                {this.state.poetData.lifeStory}
                            </Text>
                        </View>

                        <Card.Divider style={styles.divider} />

                        <View style={styles.infoSection}>
                            <Text style={styles.sectionTitle}>代表作品</Text>
                            {this.state.poetData.representativePoetry.map((poem: any, index: number) => (
                                <Text key={index} style={styles.poemItem}>
                                    • {poem}
                                </Text>
                            ))}
                        </View>
                    </Card>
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
    infoSection: {
        marginBottom: 10,
    },
    infoRow: {
        flexDirection: 'row',
        marginBottom: 8,
    },
    infoLabel: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
        width: 80,
    },
    infoValue: {
        fontSize: 14,
        color: '#666',
        flex: 1,
    },
    historicalEvaluation: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#007AFF',
        marginBottom: 8,
    },
    lifeStory: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
    },
    poemItem: {
        fontSize: 14,
        color: '#333',
        marginBottom: 5,
        lineHeight: 20,
    },
    divider: {
        marginVertical: 15,
    },
    detailContainer: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    detailCard: {
        borderRadius: 15,
        padding: 20,
        margin: 10,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    detailAvatar: {
        backgroundColor: '#007AFF',
        marginRight: 15,
    },
    headerText: {
        flex: 1,
    },
    detailName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },
    detailDynasty: {
        fontSize: 16,
        color: '#666',
        marginTop: 5,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    
});

export default PoetDetail;