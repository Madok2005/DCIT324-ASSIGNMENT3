import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../theme/colors";
import { useCart } from "../context/CartContext";

export default function ProductDetailsScreen({ route, navigation }) {
  // The selected product is passed through route params from HomeScreen
  const { product } = route.params;
  const { addToCart } = useCart();

  // Quantity selector managed with local state
  const [quantity, setQuantity] = useState(1);

  const increase = () => setQuantity((q) => q + 1);
  const decrease = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  const handleAddToCart = () => {
    addToCart(product, quantity);
    Alert.alert("Added to Cart", `${quantity} x ${product.name} added.`);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={colors.navy} />
        </TouchableOpacity>

        <Image source={{ uri: product.image }} style={styles.image} />

        <View style={styles.content}>
          <Text style={styles.name}>{product.name}</Text>

          <View style={styles.row}>
            <Ionicons name="star" size={16} color={colors.star} />
            <Text style={styles.rating}>{product.rating} rating</Text>
          </View>

          <Text style={styles.price}>${product.price.toFixed(2)}</Text>

          <Text style={styles.description}>{product.description}</Text>

          <Text style={styles.sectionLabel}>Quantity</Text>
          <View style={styles.quantityRow}>
            <TouchableOpacity style={styles.qtyButton} onPress={decrease}>
              <Ionicons name="remove" size={18} color={colors.white} />
            </TouchableOpacity>
            <Text style={styles.qtyValue}>{quantity}</Text>
            <TouchableOpacity style={styles.qtyButton} onPress={increase}>
              <Ionicons name="add" size={18} color={colors.white} />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.footerLabel}>Total</Text>
          <Text style={styles.footerPrice}>
            ${(product.price * quantity).toFixed(2)}
          </Text>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
          <Text style={styles.addButtonText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  backButton: {
    margin: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: 260,
    backgroundColor: colors.surface,
  },
  content: {
    padding: 20,
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.textDark,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },
  rating: {
    marginLeft: 6,
    color: colors.textMuted,
  },
  price: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.accent,
    marginTop: 10,
  },
  description: {
    marginTop: 12,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textMuted,
  },
  sectionLabel: {
    marginTop: 20,
    fontSize: 14,
    fontWeight: "600",
    color: colors.textDark,
  },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  qtyButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.navy,
    alignItems: "center",
    justifyContent: "center",
  },
  qtyValue: {
    marginHorizontal: 18,
    fontSize: 16,
    fontWeight: "600",
    color: colors.textDark,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  footerLabel: {
    fontSize: 12,
    color: colors.textMuted,
  },
  footerPrice: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.textDark,
  },
  addButton: {
    backgroundColor: colors.accent,
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 30,
  },
  addButtonText: {
    color: colors.white,
    fontWeight: "700",
    fontSize: 15,
  },
});
