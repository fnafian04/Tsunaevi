import React from 'react';
import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity } from 'react-native';
import { Camera, MapPin, Star, Users } from 'lucide-react-native';

const destinationData = [
  {
    id: '1',
    title: 'Batu Secret Zoo (JP 2)',
    location: 'Batu, Kota Batu', // Udah diseragamkan
    image: require('../../assets/images/jp2.webp'),
    spots: 'Underwater Tunnel & Reefs',
    rating: '4.8',
    viewers: '12.5K',
  },
  {
    id: '2',
    title: 'Hawai Waterpark',
    location: 'Singosari, Malang',
    image: require('../../assets/images/hawai.jpg'),
    spots: 'Wave Pool & Tsunami',
    rating: '4.6',
    viewers: '8.2K',
  },
  {
    id: '3',
    title: 'Predator Fun Park',
    location: 'Junrejo, Batu',
    image: require('../../assets/images/predator.webp'),
    spots: 'Aquarium Reptil Air',
    rating: '4.5',
    viewers: '5.1K',
  },
];

export default function ListSpot({ theme }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={[
        styles.card, 
        { 
          backgroundColor: theme.card, 
          borderColor: theme.border,
          shadowColor: theme.shadow,
          elevation: 5, 
        }
      ]} 
      activeOpacity={0.8}>
      <Image source={item.image} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <Text style={[styles.cardTitle, { color: theme.textMain }]}>{item.title}</Text>
        
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Star color="#FBBF24" size={14} fill="#FBBF24" />
            <Text style={[styles.statText, { color: theme.textSub }]}>{item.rating}</Text>
          </View>
          <View style={styles.statItem}>
            <Users color={theme.textSub} size={14} />
            <Text style={[styles.statText, { color: theme.textSub }]}>{item.viewers} Views</Text>
          </View>
        </View>
        
        <View style={styles.infoRow}>
          <MapPin color={theme.textSub} size={14} />
          <Text style={[styles.infoText, { color: theme.textSub }]}>{item.location}</Text>
        </View>

        <View style={styles.infoRow}>
          <Camera color={theme.primary} size={14} />
          <Text style={[styles.infoText, { color: theme.primary, fontWeight: 'bold' }]}>
            {item.spots}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={destinationData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 25,
    paddingHorizontal: 20,
  },
  card: {
    borderRadius: 16,
    marginBottom: 18,
    flexDirection: 'row',
    overflow: 'hidden',
    borderWidth: 1,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  cardImage: {
    width: 110,
    height: '100%',
  },
  cardContent: {
    flex: 1,
    padding: 15,
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 12,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 12,
    fontWeight: '600',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 6,
  },
  infoText: {
    fontSize: 13,
  },
});