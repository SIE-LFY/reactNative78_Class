import React, { Component } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, RefreshControl, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Avatar, Card, Divider, Icon, Badge, Button, SearchBar, Tile, PricingCard } from 'react-native-elements';
import { connect } from 'react-redux';
import Swiper from 'react-native-swiper';

const { width } = Dimensions.get('window');

class HomeScreen extends Component {
    constructor(props) {
        super(props);
        this.state = {
            refreshing: false,
            search: '',
            banners: [
                { id: 1, image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da', title: '新品上市' },
                { id: 2, image: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc', title: '限时特惠' },
                { id: 3, image: 'https://images.unsplash.com/photo-1608506375591-b91b98fe3185', title: '会员专享' },
            ],
            categories: [
                { id: 1, name: '数码', icon: 'laptop', color: '#ff7675' },
                { id: 2, name: '服装', icon: 'tshirt', color: '#74b9ff' },
                { id: 3, name: '美食', icon: 'utensils', color: '#55efc4' },
                { id: 4, name: '家居', icon: 'home', color: '#a29bfe' },
                { id: 5, name: '美妆', icon: 'heart', color: '#fd79a8' },
                { id: 6, name: '图书', icon: 'book', color: '#fdcb6e' },
                { id: 7, name: '运动', icon: 'basketball-ball', color: '#00b894' },
                { id: 8, name: '母婴', icon: 'baby', color: '#6c5ce7' },
            ],
            featuredProducts: [
                { id: 1, name: '智能手机', price: 3999, image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97', rating: 4.8 },
                { id: 2, name: '无线耳机', price: 899, image: 'https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b', rating: 4.5 },
                { id: 3, name: '智能手表', price: 1299, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30', rating: 4.7 },
                { id: 4, name: '笔记本电脑', price: 5999, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853', rating: 4.9 },
            ],
            promotions: [
                { id: 1, title: '新人专享', subtitle: '首单立减100元', icon: 'gift' },
                { id: 2, title: '免息分期', subtitle: '最高12期免息', icon: 'credit-card' },
                { id: 3, title: '会员特权', subtitle: '尊享95折优惠', icon: 'crown' },
                { id: 4, title: '急速退款', subtitle: '24小时极速处理', icon: 'clock' },
            ]
        };
    }

    componentDidMount() {
        console.log('HomeScreen mounted');
        // 模拟数据加载
        this.loadData();
    }

    loadData = () => {
        // 模拟API调用
        console.log('Loading home data...');
    }

    onRefresh = () => {
        this.setState({ refreshing: true });
        // 模拟刷新数据
        setTimeout(() => {
            this.setState({ refreshing: false });
        }, 2000);
    }

    updateSearch = (search) => {
        this.setState({ search });
    }

    handleCategoryPress = (category) => {
        console.log('Category pressed:', category.name);
        // 实际项目中这里可以导航到分类页面
    }

    handleProductPress = (product) => {
        console.log('Product pressed:', product.name);
        // 实际项目中这里可以导航到商品详情页面
    }

    handlePromotionPress = (promotion) => {
        console.log('Promotion pressed:', promotion.title);
        // 实际项目中这里可以导航到活动页面
    }

    renderBannerItem = (banner) => {
        return (
            <View key={banner.id} style={styles.bannerContainer}>
                <Tile
                    imageSrc={{ uri: banner.image }}
                    title={banner.title}
                    titleStyle={styles.bannerTitle}
                    containerStyle={styles.banner}
                    featured
                    caption="立即查看"
                    captionStyle={styles.bannerCaption}
                />
            </View>
        );
    }

    renderCategoryItem = (category) => {
        return (
            <TouchableOpacity
                key={category.id}
                style={styles.categoryItem}
                onPress={() => this.handleCategoryPress(category)}
            >
                <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
                    <Icon
                        name={category.icon}
                        type="font-awesome-5"
                        size={24}
                        color="white"
                    />
                </View>
                <Text style={styles.categoryName}>{category.name}</Text>
            </TouchableOpacity>
        );
    }

    renderProductItem = (product) => {
        return (
            <TouchableOpacity
                key={product.id}
                style={styles.productItem}
                onPress={() => this.handleProductPress(product)}
            >
                <Card containerStyle={styles.productCard}>
                    <Image
                        source={{ uri: product.image }}
                        style={styles.productImage}
                        resizeMode="cover"
                    />
                    <View style={styles.productInfo}>
                        <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
                        <View style={styles.productRating}>
                            <Icon name="star" size={14} color="#FFD700" />
                            <Text style={styles.ratingText}>{product.rating}</Text>
                        </View>
                        <Text style={styles.productPrice}>¥{product.price}</Text>
                    </View>
                </Card>
            </TouchableOpacity>
        );
    }

    renderPromotionItem = (promotion) => {
        return (
            <TouchableOpacity
                key={promotion.id}
                style={styles.promotionItem}
                onPress={() => this.handlePromotionPress(promotion)}
            >
                <View style={styles.promotionIcon}>
                    <Icon
                        name={promotion.icon}
                        type="font-awesome-5"
                        size={20}
                        color="#397afc"
                    />
                </View>
                <View style={styles.promotionInfo}>
                    <Text style={styles.promotionTitle}>{promotion.title}</Text>
                    <Text style={styles.promotionSubtitle}>{promotion.subtitle}</Text>
                </View>
            </TouchableOpacity>
        );
    }

    render() {
        const { theme } = this.props;
        const { refreshing, search, banners, categories, featuredProducts, promotions } = this.state;

        const currentTheme = theme || {
            colors: {
                primary: '#397afc',
                background: '#f5f5f5',
                text: '#000000',
                cardBackground: '#ffffff',
                border: '#e0e0e0'
            }
        };

        return (
            <View style={[styles.container, { backgroundColor: currentTheme.colors.background }]}>
                <ScrollView
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={this.onRefresh}
                        />
                    }
                >
                    {/* 搜索栏 */}
                    <View style={styles.searchContainer}>
                        <SearchBar
                            placeholder="搜索商品..."
                            onChangeText={this.updateSearch}
                            value={search}
                            platform="ios"
                            containerStyle={[styles.searchBar, { backgroundColor: currentTheme.colors.cardBackground }]}
                            inputContainerStyle={styles.searchInput}
                        />
                    </View>

                    {/* 轮播广告 */}
                    <View style={styles.bannerWrapper}>
                        <Swiper
                            autoplay
                            autoplayTimeout={4}
                            height={200}
                            showsPagination
                            dotColor="#ccc"
                            activeDotColor={currentTheme.colors.primary}
                        >
                            {banners.map(this.renderBannerItem)}
                        </Swiper>
                    </View>

                    {/* 分类导航 */}
                    <Card containerStyle={[styles.card, { backgroundColor: currentTheme.colors.cardBackground }]}>
                        <Text style={[styles.sectionTitle, { color: currentTheme.colors.text }]}>商品分类</Text>
                        <View style={styles.categoriesContainer}>
                            {categories.map(this.renderCategoryItem)}
                        </View>
                    </Card>

                    {/* 促销活动 */}
                    <Card containerStyle={[styles.card, { backgroundColor: currentTheme.colors.cardBackground }]}>
                        <Text style={[styles.sectionTitle, { color: currentTheme.colors.text }]}>热门活动</Text>
                        <View style={styles.promotionsContainer}>
                            {promotions.map(this.renderPromotionItem)}
                        </View>
                    </Card>

                    {/* 推荐商品 */}
                    <Card containerStyle={[styles.card, { backgroundColor: currentTheme.colors.cardBackground }]}>
                        <View style={styles.sectionHeader}>
                            <Text style={[styles.sectionTitle, { color: currentTheme.colors.text }]}>推荐商品</Text>
                            <Button
                                title="查看更多"
                                type="clear"
                                titleStyle={{ color: currentTheme.colors.primary, fontSize: 14 }}
                                onPress={() => console.log('查看更多商品')}
                            />
                        </View>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            style={styles.productsContainer}
                        >
                            {featuredProducts.map(this.renderProductItem)}
                        </ScrollView>
                    </Card>

                    {/* 限时抢购 */}
                    <Card containerStyle={[styles.card, { backgroundColor: currentTheme.colors.cardBackground }]}>
                        <View style={styles.sectionHeader}>
                            <Text style={[styles.sectionTitle, { color: currentTheme.colors.text }]}>限时抢购</Text>
                            <View style={styles.countdown}>
                                <Text style={styles.countdownText}>距结束</Text>
                                <View style={styles.timeBox}>
                                    <Text style={styles.timeText}>12</Text>
                                </View>
                                <Text style={styles.colon}>:</Text>
                                <View style={styles.timeBox}>
                                    <Text style={styles.timeText}>45</Text>
                                </View>
                                <Text style={styles.colon}>:</Text>
                                <View style={styles.timeBox}>
                                    <Text style={styles.timeText}>30</Text>
                                </View>
                            </View>
                        </View>
                        <PricingCard
                            color={currentTheme.colors.primary}
                            title="爆款特价"
                            price="¥99.9"
                            info={['原价¥199', '限量100件', '仅限今日']}
                            button={{ title: '立即抢购', icon: 'flash' }}
                            containerStyle={styles.flashSaleCard}
                        />
                    </Card>
                </ScrollView>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    searchContainer: {
        padding: 10,
    },
    searchBar: {
        borderTopWidth: 0,
        borderBottomWidth: 0,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    searchInput: {
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
        height: 36,
    },
    bannerWrapper: {
        height: 200,
    },
    bannerContainer: {
        flex: 1,
    },
    banner: {
        width: width - 20,
        height: 180,
        marginHorizontal: 10,
    },
    bannerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    bannerCaption: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    card: {
        borderRadius: 10,
        margin: 10,
        padding: 15,
        marginBottom: 10,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    categoriesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    categoryItem: {
        width: '23%',
        alignItems: 'center',
        marginBottom: 15,
    },
    categoryIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 5,
    },
    categoryName: {
        fontSize: 12,
        textAlign: 'center',
    },
    promotionsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    promotionItem: {
        width: '48%',
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f9f9f9',
        padding: 10,
        borderRadius: 8,
        marginBottom: 10,
    },
    promotionIcon: {
        marginRight: 10,
    },
    promotionInfo: {
        flex: 1,
    },
    promotionTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 2,
    },
    promotionSubtitle: {
        fontSize: 12,
        color: '#666',
    },
    productsContainer: {
        flexDirection: 'row',
    },
    productItem: {
        width: 150,
        marginRight: 10,
    },
    productCard: {
        padding: 0,
        borderRadius: 8,
        margin: 0,
        width: 150,
    },
    productImage: {
        width: '100%',
        height: 120,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
    },
    productInfo: {
        padding: 10,
    },
    productName: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    productRating: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
    },
    ratingText: {
        fontSize: 12,
        marginLeft: 3,
        color: '#666',
    },
    productPrice: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#e17055',
    },
    countdown: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    countdownText: {
        fontSize: 12,
        marginRight: 5,
        color: '#666',
    },
    timeBox: {
        backgroundColor: '#333',
        paddingHorizontal: 4,
        paddingVertical: 2,
        borderRadius: 4,
        marginHorizontal: 2,
    },
    timeText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
    },
    colon: {
        marginHorizontal: 2,
        fontWeight: 'bold',
    },
    flashSaleCard: {
        margin: 0,
        padding: 0,
    },
});

const mapStateToProps = (state) => ({
    theme: state.theme?.theme,
});

export default connect(mapStateToProps)(HomeScreen);