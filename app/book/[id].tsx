import { BOOKS } from '@/app/data/books';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Dimensions, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const PAGE_WIDTH = width - 40; // Adjust for padding

const BookDetail: React.FC = () => {
  const params = useLocalSearchParams<{ id: string }>();
  const id = params.id;
  const insets = useSafeAreaInsets();
  const flatListRef = useRef<FlatList>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [pages, setPages] = useState<string[]>([]);
  const book = BOOKS.find(b => b.id === id);

  useEffect(() => {
    if (book) {
      // Split content into pages, e.g., every 2000 characters
      const content = book.content;
      const pageSize = 2000; // Adjust based on font size and screen
      const tempPages = [];
      for (let i = 0; i < content.length; i += pageSize) {
        tempPages.push(content.substring(i, i + pageSize));
      }
      setPages(tempPages);
    }
  }, [book]);

  if (!book) {
    return (
      <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Book not found</Text>
      </SafeAreaView>
    );
  }

  const handlePrev = () => {
    if (currentPage > 0) {
      flatListRef.current?.scrollToIndex({ index: currentPage - 1 });
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < pages.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentPage + 1 });
      setCurrentPage(currentPage + 1);
    }
  };

  const renderPage = ({ item }: { item: string }) => (
    <View style={styles.page}>
      <Text style={styles.pageText}>{item}</Text>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff', paddingTop: insets.top, paddingBottom: insets.bottom }}>
      <View style={styles.container}>
        <Text style={styles.title}>{book.title}</Text>
        <Text style={styles.author}>{book.author}</Text>
        <FlatList
          ref={flatListRef}
          data={pages}
          renderItem={renderPage}
          keyExtractor={(_, index) => index.toString()}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => {
            const page = Math.round(e.nativeEvent.contentOffset.x / PAGE_WIDTH);
            setCurrentPage(page);
          }}
          getItemLayout={(_, index) => ({
            length: PAGE_WIDTH,
            offset: PAGE_WIDTH * index,
            index,
          })}
        />
        <View style={styles.navigation}>
          <TouchableOpacity style={styles.navButton} onPress={handlePrev} disabled={currentPage === 0}>
            <Text style={[styles.navText, { color: currentPage === 0 ? 'gray' : 'blue' }]}>← Previous</Text>
          </TouchableOpacity>
          <Text style={styles.pageNumber}>Page {currentPage + 1} of {pages.length}</Text>
          <TouchableOpacity style={styles.navButton} onPress={handleNext} disabled={currentPage === pages.length - 1}>
            <Text style={[styles.navText, { color: currentPage === pages.length - 1 ? 'gray' : 'blue' }]}>Next →</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 5 },
  author: { fontSize: 18, color: 'gray', marginBottom: 20 },
  page: { width: PAGE_WIDTH, padding: 10, backgroundColor: '#f9f9f9', borderRadius: 5 },
  pageText: { fontSize: 16, lineHeight: 24 },
  navigation: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 },
  navButton: { padding: 10 },
  navText: { fontSize: 16 },
  pageNumber: { fontSize: 16 },
});

export default BookDetail;