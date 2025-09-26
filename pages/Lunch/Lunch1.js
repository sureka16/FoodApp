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
import { Ionicons } from "@expo/vector-icons";
import ViewCart from '../../components/viewcart'; // Same component

export default function Lunch1() {
  const menuItems = [
    {
      name: "Veg Thali",
      desc: "Balanced and wholesome meal.",
      image: require("../../assets/lunch.png"),
      items: [
        { name: "Veg Thali Basic", price: "₹150", desc: "Rice, Dal, Sabzi, Roti", image: require("../../assets/lunch.png") },
        { name: "Veg Thali Deluxe", price: "₹200", desc: "Extra Sabzi and Sweet", image: require("../../assets/lunch.png") },
      ],
    },
    {
      name: "Non-Veg Thali",
      desc: "Protein rich meal for energy.",
      image: require("../../assets/lunch.png"),
      items: [
        { name: "Chicken Thali", price: "₹220", desc: "Rice, Chicken Curry, Dal, Roti", image: require("../../assets/lunch.png") },
        { name: "Mutton Thali", price: "₹250", desc: "Rice, Mutton Curry, Dal, Roti", image: require("../../assets/lunch.png") },
      ],
    },
    {
      name: "Rice & Curry",
      desc: "Quick and tasty lunch options.",
      image: require("../../assets/lunch.png"),
      items: [
        { name: "Curd Rice", price: "₹120", desc: "Creamy curd rice with pickle", image: require("../../assets/lunch.png") },
        { name: "Sambar Rice", price: "₹130", desc: "Spicy sambar rice with papad", image: require("../../assets/lunch.png") },
      ],
    },
  ];

  const [expandedCategory, setExpandedCategory] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [showBanner, setShowBanner] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: "#eaf7e9" }}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <Image
          source={require("../../assets/lunch.png")}
          style={styles.headerImage}
        />
        <View style={styles.headerOverlay}>
          <Text style={styles.headerTitle}>Lunch Menu</Text>
          <Text style={styles.headerSubtitle}>Delicious meals for your day!</Text>
        </View>
      </View>

      {/* MAIN CONTENT */}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {menuItems.map((item, index) => {
          const isExpanded = expandedCategory === item.name;
          return (
            <View key={index}>
              <View style={styles.card}>
                <View style={styles.imageBackground}>
                  <Image source={item.image} style={styles.foodImage} />
                </View>

                <View style={styles.info}>
                  <Text style={styles.foodName}>{item.name}</Text>
                  <Text style={styles.foodDesc}>{item.desc}</Text>
                </View>

                <TouchableOpacity
                  style={styles.viewBtn}
                  onPress={() =>
                    setExpandedCategory(isExpanded ? null : item.name)
                  }
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Text style={styles.viewText}>View All</Text>
                    <Ionicons
                      name={isExpanded ? "chevron-up" : "chevron-down"}
                      size={20}
                      color="#fff"
                      style={{ marginLeft: 4 }}
                    />
                  </View>
                </TouchableOpacity>
              </View>

              {/* SUB ITEMS */}
              {isExpanded && (
                <View style={styles.subContainer}>
                  {item.items.map((food, idx) => (
                    <View key={idx} style={styles.subCard}>
                      <View style={styles.subImageBackground}>
                        <Image source={food.image} style={styles.subImage} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.subName}>{food.name}</Text>
                        <Text style={styles.subPrice}>{food.price}</Text>
                        <Text style={styles.subDesc}>{food.desc}</Text>
                      </View>
                      <TouchableOpacity
                        style={styles.addBtn}
                        onPress={() => {
                          setCartCount(cartCount + 1);
                          setShowBanner(true);
                        }}
                      >
                        <Text style={styles.addText}>+ Add</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>

      {/* CART BANNER */}
      {showBanner && (
        <ViewCart
          itemCount={cartCount}
          onPress={() => alert("Navigate to Cart Page")}
          onDelete={() => {
            setCartCount(0); // Clear cart
            setShowBanner(false); // Hide banner
          }}
        />
      )}
    </View>
  );
}

// STYLES SAME AS BREAKFAST PAGE
const styles = StyleSheet.create({
  scrollContainer: { padding: 16, paddingTop: 10, paddingBottom: 120 },
  header: { height: 200, width: "100%" },
  headerImage: { width: "100%", height: "100%" },
  headerOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: { fontSize: 40, fontWeight: "bold", color: "#fff" },
  headerSubtitle: { fontSize: 20, color: "#fff", marginTop: 6 },

  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginBottom: 10,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
  },
  imageBackground: {
    width: 70,
    height: 70,
    borderRadius: 15,
    backgroundColor: "#48742C",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  foodImage: { width: 60, height: 60, borderRadius: 12 },
  info: { flex: 1 },
  foodName: { fontSize: 18, fontWeight: "bold", color: "#2d5e2f" },
  foodDesc: { fontSize: 13, color: "#555", marginTop: 2 },

  viewBtn: {
    backgroundColor: "#2d5e2f",
    padding: 8,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  viewText: { color: "#fff" },

  subContainer: {
    backgroundColor: "#D6EFB7",
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
  },
  subCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
  },
  subImageBackground: {
    width: 50,
    height: 50,
    borderRadius: 10,
    backgroundColor: "#48742C",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  subImage: { width: 40, height: 40, borderRadius: 8 },
  subName: { fontSize: 16, fontWeight: "bold", color: "#2d5e2f" },
  subPrice: { fontSize: 14, fontWeight: "bold", color: "#2d5e2f", marginTop: 2 },
  subDesc: { fontSize: 12, color: "#555", marginTop: 2 },
  addBtn: {
    backgroundColor: "#2d5e2f",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  addText: { color: "#fff", fontWeight: "600" },
});
