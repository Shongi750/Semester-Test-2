import React, { useContext } from 'react';
import { View, Text, Image, Button } from 'react-native';
import { CartContext } from '../context/CartProvider';

export default function ProductDetailScreen({ route, navigation }) {
  const { addToCart } = useContext(CartContext);
  const product = route.params?.product ?? { id: 'p1', title: 'Item', price: 10, image: null };

  const handleAddAndOpenCart = () => {
    addToCart(product.id, product, 1);
    navigation.navigate('Cart');
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      {product.image ? <Image source={{ uri: product.image }} style={{ width: '100%', height: 200 }} /> : null}
      <Text style={{ fontSize: 20, marginVertical: 8 }}>{product.title}</Text>
      <Text style={{ fontSize: 18, marginBottom: 12 }}>R {product.price}</Text>
      <Button title="Add to cart and view cart" onPress={handleAddAndOpenCart} />
    </View>
  );
}

