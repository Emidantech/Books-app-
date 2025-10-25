import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Book } from '../types'; // Ensure you have this type defined
import { BOOKS } from './data/books';

const BooksList: React.FC = () => {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const insets = useSafeAreaInsets();

  const filteredBooks = BOOKS.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleBookPress = (id: string) => {
    router.push({ pathname: '/book/[id]', params: { id } });
  };

  const renderBook = ({ item }: { item: Book }) => (
    <TouchableOpacity
      style={styles.bookItem}
      onPress={() => handleBookPress(item.id)}
      activeOpacity={0.7}
    >
      <View style={styles.bookInfo}>
        <Text style={styles.bookTitle}>{item.title}</Text>
        <Text style={styles.bookAuthor}>{item.author}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      style={{
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
      }}
    >
      <Text style={styles.header}>Books Library</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Search books..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredBooks}
        renderItem={renderBook}
        keyExtractor={item => item.id}
        ListEmptyComponent={<Text style={styles.emptyText}>No books found.</Text>}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  searchInput: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 10,
    borderRadius: 5,
    marginBottom: 20,
  },
  bookItem: {
    flexDirection: 'row',
    marginBottom: 15,
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 10,
  },
  bookInfo: { flex: 1 },
  bookTitle: { fontSize: 18, fontWeight: 'bold' },
  bookAuthor: { fontSize: 14, color: 'gray' },
  emptyText: { textAlign: 'center', marginTop: 20, fontSize: 16 },
});

export default BooksList;
