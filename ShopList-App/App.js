import React, { useState, useMemo } from 'react';
import { 
  StyleSheet, Text, View, FlatList, TextInput, TouchableOpacity, 
  RefreshControl, SafeAreaView, ScrollView, Platform, StatusBar 
} from 'react-native';
import { products as initialProducts } from './data/products';
import ProductCard from './components/ProductCard';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [sortType, setSortType] = useState(null); // 'low', 'high', 'rating'
  const [isGrid, setIsGrid] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const categories = ['Semua', 'Laptop', 'Handphone','Aksesoris'];

  // R6: Pull-to-Refresh Handler
  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000); // Simulasi loading
  };

  // Filter & Sort Logic (R5 & Bonus)
  const filteredProducts = useMemo(() => {
    let result = initialProducts;

    if (selectedCategory !== 'Semua') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (searchQuery) {
      result = result.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    if (sortType === 'low') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortType === 'high') {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortType === 'rating') {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [searchQuery, selectedCategory, sortType]);

  // R4: ListEmptyComponent
  const renderEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyEmoji}>📭</Text>
      <Text style={styles.emptyTitle}>Produk Tidak Ditemukan</Text>
      <Text style={styles.emptyHint}>Coba gunakan kata kunci lain atau ubah filter kategori di atas.</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        
        {/* Header UI */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>ShopList Gadget</Text>
          <Text style={styles.headerCount}>{filteredProducts.length} Produk ditampilkan</Text>
        </View>

        {/* R5: Search Bar dengan Tombol Clear */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Cari nama produk..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#9CA3AF"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearButton}>
              <Text style={styles.clearText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* E1: Filter Kategori */}
        <View style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[styles.chip, selectedCategory === cat && styles.chipActive]}
                onPress={() => setSelectedCategory(cat)}
              >
                <Text style={[styles.chipText, selectedCategory === cat && styles.chipTextActive]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* E4 & E2: Sort & Toggle View */}
        <View style={styles.actionsRow}>
          <View style={styles.sortGroup}>
            <TouchableOpacity onPress={() => setSortType(sortType === 'low' ? null : 'low')}>
              <Text style={[styles.sortText, sortType === 'low' && styles.sortActive]}>💲 Termurah</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setSortType(sortType === 'high' ? null : 'high')}>
              <Text style={[styles.sortText, sortType === 'high' && styles.sortActive]}>💲 Termahal</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setSortType(sortType === 'rating' ? null : 'rating')}>
              <Text style={[styles.sortText, sortType === 'rating' && styles.sortActive]}>⭐ Rating</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity 
            style={styles.toggleButton} 
            onPress={() => setIsGrid(!isGrid)}
          >
            <Text style={styles.toggleText}>{isGrid ? '📄 List' : '🔲 Grid'}</Text>
          </TouchableOpacity>
        </View>

        {/* R1, R2, R3, R4, R6: FlatList Utama */}
        <FlatList
          key={isGrid ? 'G' : 'L'} // Paksa re-render saat ganti kolom
          data={filteredProducts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ProductCard product={item} isGrid={isGrid} />}
          numColumns={isGrid ? 2 : 1}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={renderEmptyComponent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#2563EB']} />
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  headerCount: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    height: 48,
    fontSize: 16,
    color: '#1F2937',
  },
  clearButton: {
    padding: 8,
  },
  clearText: {
    color: '#9CA3AF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  filterContainer: {
    marginBottom: 16,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 20,
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: '#2563EB',
  },
  chipText: {
    color: '#4B5563',
    fontWeight: '600',
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sortGroup: {
    flexDirection: 'row',
    gap: 12,
  },
  sortText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
  },
  sortActive: {
    color: '#2563EB',
    fontWeight: 'bold',
  },
  toggleButton: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  toggleText: {
    color: '#1D4ED8',
    fontSize: 12,
    fontWeight: 'bold',
  },
  listContainer: {
    paddingBottom: 20,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyEmoji: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  emptyHint: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    paddingHorizontal: 30,
  },
});