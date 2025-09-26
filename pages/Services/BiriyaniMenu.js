import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from "react-native";
import { MaterialIcons } from '@expo/vector-icons';




export default function Biriyani1() {
  const biriyaniItems = [
    { name: "Veg Biriyani", price: "₹150", image: require("../assets/biriyani.png") },
    { name: "Chicken Biriyani", price: "₹200", image: require("../assets/biriyani.png") },
    { name: "Mutton Biriyani", price: "₹250", image: require("../assets/biriyani.png") },
    { name: "Prawn Biriyani", price: "₹300", image: require("../assets/biriyani.png") },
    { name: "Egg Biriyani", price: "₹170", image: require("../assets/biriyani.png") },
    { name: "Fish Biriyani", price: "₹280", image: require("../assets/biriyani.png") },
  ];

  const [cartCount, setCartCount] = useState(0);

  return (
    <View style={{ flex: 1, backgroundColor: "#eaf7e9" }}>
      <StatusBar barStyle="light-content" />

      {/* STATIC HEADER */}
      <View style={styles.headerCard}>
        <Image
          source={require("../assets/biriyanibanner.jpg")}
          style={styles.headerImage}
        />
        <View style={styles.headerOverlay}>
          <Text style={styles.headerTitle}>Biriyani Menu</Text>
          <Text style={styles.headerSubtitle}>Authentic Taste of Biriyani</Text>
        </View>
      </View>

      {/* SCROLL MENU */}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.grid}>
          {biriyaniItems.map((item, index) => (

            <View key={index} style={styles.card}>
              <Image source={item.image} style={styles.foodImage} />
              <Text style={styles.foodName}>{item.name}</Text>
              <Text style={styles.foodPrice}>{item.price}</Text>
              <TouchableOpacity
                style={styles.addBtn}
                onPress={() => setCartCount(cartCount + 1)}
              >
                <MaterialIcons name="add" size={18} color="#fff" />
              </TouchableOpacity>
            </View>


          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  scrollContainer: { padding: 10, paddingBottom: 100 },

  headerCard: {
    borderRadius: 0,
    overflow: "hidden",
    height: 160,
    marginBottom: 10,
  },
  headerImage: { width: "100%", height: "100%" },
  headerOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: { fontSize: 40, fontWeight: "bold", color: "#fff" },
  headerSubtitle: { fontSize: 20, color: "#fff", marginTop: 4 },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "#48742C",
    width: "31%", // 3 cards per row
    borderRadius: 10,
    padding: 8,
    marginBottom: 10,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 2,
    position: "relative",
  },
  foodImage: { width: 70, height: 60, borderRadius: 8, marginBottom: 6 },
  foodName: { fontSize: 13, fontWeight: "bold", color: "#fff", textAlign: "center" },
  foodPrice: { fontSize: 12, color: "#fff", marginVertical: 2 },
  addBtn: {
    position: "absolute",
    bottom: 6,
    right: 6,
    backgroundColor: "#2d5e2f",
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  addText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
