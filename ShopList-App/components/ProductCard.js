import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ProductCard = ({ product, isGrid }) => {
  // Format harga ke Rupiah
  const formatPrice = (price) => {
    return `Rp ${price.toLocaleString('id-ID')}`;
  };

  return (
    <View style={[styles.card, isGrid && styles.cardGrid]}>
      {/* Container Gambar - Sekarang dipastikan ke tengah */}
      <View style={[styles.imageContainer, isGrid && styles.imageContainerGrid]}>
        <Text style={styles.image}>{product.image}</Text>
      </View>
      
      {/* Container Info Produk */}
      <View style={styles.infoContainer}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
        
        <View style={styles.footerRow}>
          <View style={styles.ratingContainer}>
            <Text style={styles.star}>⭐</Text>
            <Text style={styles.rating}>{product.rating}</Text>
          </View>
          {/* Teks Stok di pojok kanan bawah kartu */}
          <Text style={styles.stockText}>Stok: {product.stock}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', // Default (List View)
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    alignItems: 'center', // Pusatkan vertikal untuk mode List
  },
  cardGrid: {
    flexDirection: 'column', // Tumpuk vertikal untuk mode Grid
    flex: 1,
    marginHorizontal: 6,
    alignItems: 'stretch', // Isi lebar penuh kolom
  },
  imageContainer: {
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 16,
    justifyContent: 'center', // Tengah vertikal
    alignItems: 'center', // Tengah horizontal
    // Untuk mode List, beri margin kanan
    marginRight: 12,
    width: 80, // Ukuran tetap untuk mode List agar rapi
    height: 80,
  },
  imageContainerGrid: {
    // Reset margin dan ubah lebar jadi penuh untuk mode Grid
    marginRight: 0,
    marginBottom: 12, // Beri jarak bawah ke teks
    width: '100%',
    height: 100, // Sedikit lebih tinggi di mode grid
  },
  image: {
    fontSize: 40,
    textAlign: 'center', // Pastikan teks emoji di tengah
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  category: {
    fontSize: 10,
    color: '#6B7280',
    marginBottom: 2,
    textTransform: 'uppercase',
    fontWeight: '700',
  },
  name: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2563EB',
    marginBottom: 8,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto', // Dorong ke bawah container info
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    fontSize: 10,
    marginRight: 2,
  },
  rating: {
    fontSize: 12,
    color: '#4B5563',
    fontWeight: '600',
  },
  stockText: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '500',
  },
});

export default ProductCard;