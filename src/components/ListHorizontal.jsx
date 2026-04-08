import React, { useState } from "react";
import { FlatList } from "react-native";
import ItemHorizontal from "./ItemHorizontal";

const ListHorizontal = ({ data }) => {
  // penggunaan State u/ menyimpan ID destinasi yang di bookmark
  const [bookmark, setBookmark] = useState([]);

  const toggleBookmark = (itemId) => {
    if (bookmark.includes(itemId)) {
      setBookmark(bookmark.filter((id) => id !== itemId));
    } else {
      setBookmark([...bookmark, itemId]);
    }
  };

  const renderItem = ({ item }) => {
    const isBookmarked = bookmark.includes(item.id);
    return (
      <ItemHorizontal
        item={item}
        isBookmarked={isBookmarked}
        onPress={() => toggleBookmark(item.id)}
      />
    );
  };

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 15 }}
    />
  );
};
export default ListHorizontal;