import React, { useContext } from 'react';
import { View, Text, FlatList, Image, Button, TouchableOpacity } from 'react-native';
import { CartContext } from '../context/CartProvider';

export default function CartScreen() {
  const { cart, updateQuantity, removeItem, totalPrice } = useContext(CartContext);
  const items = Object.entries(cart); 

  const renderItem = ({ item }) => {
    const [id, { product, quantity }] = item;
    return (
      <View style={{ flexDirection: 'row', padding: 12, borderBottomWidth: 1, alignItems: 'center' }}>
        {product?.image ? (
          <Image source={{ uri: product.image }} style={{ width: 60, height: 60, marginRight: 12 }} />
        ) : null}
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 16 }}>{product?.title}</Text>
          <Text style={{ color: 'gray' }}>R {product?.price?.toFixed ? product.price.toFixed(2) : product?.price}</Text>
          <View style={{ flexDirection: 'row', marginTop: 8, alignItems: 'center' }}>
            <TouchableOpacity onPress={() => updateQuantity(id, quantity - 1)} style={{ marginRight: 12 }}>
              <Text style={{ fontSize: 20 }}>−</Text>
            </TouchableOpacity>
            <Text>{quantity}</Text>
            <TouchableOpacity onPress={() => updateQuantity(id, quantity + 1)} style={{ marginLeft: 12 }}>
              <Text style={{ fontSize: 20 }}>+</Text>
            </TouchableOpacity>
            <Button title="Remove" onPress={() => removeItem(id)} />
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      {items.length === 0 ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text>Your cart is empty</Text>
        </View>
      ) : (
        <FlatList data={items} keyExtractor={([id]) => id} renderItem={renderItem} />
      )}
      <View style={{ padding: 12, borderTopWidth: 1 }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Total: R {totalPrice().toFixed(2)}</Text>
      </View>
    </View>
  );
}

