import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, Image, TouchableOpacity, ActivityIndicator } from 'react-native';

export default function ProductsScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [master, setMaster] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch('https://fakestoreapi.com/products');
      const data = await res.json();
      setProducts(data);
      setMaster(data);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    const res = await fetch('https://fakestoreapi.com/products/categories');
    const data = await res.json();
    setCategories(['all', ...data]);
  };

  const filterByCategory = c => {
    setSelectedCategory(c);
    if (c === 'all') setProducts(master);
    else setProducts(master.filter(p => p.category === c));
  };

  if (loading) return <ActivityIndicator style={{ flex: 1 }} />;

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <View style={{ flexDirection: 'row', marginBottom: 10 }}>
        {categories.map(c => (
          <TouchableOpacity key={c} onPress={() => filterByCategory(c)} style={{ marginRight: 8, padding: 6, backgroundColor: c === selectedCategory ? '#ddd' : '#eee', borderRadius: 6 }}>
            <Text>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <FlatList
        data={products}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <TouchableOpacity style={{ flexDirection: 'row', padding: 8, borderBottomWidth: 1, borderColor: '#eee' }} onPress={() => navigation.navigate('ProductDetail', { product: item })}>
            <Image source={{ uri: item.image }} style={{ width: 70, height: 70, resizeMode: 'contain' }} />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text numberOfLines={2}>{item.title}</Text>
              <Text>R {item.price}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

