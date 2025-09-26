import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
} from "react-native";

export default function HomePage() {
  const vegItems = [
    {
      name: "Paneer Curry",
      price: "₹190",
      image: require("../../assets/paneer.png"),
    },
    {
      name: "Cauliflower Curry",
      price: "₹250",
      image: require("../../assets/cauliflower.png"),
    },
  ];

  const nonVegItems = [
    {
      name: "Chicken Curry",
      price: "₹220",
      image: require("../../assets/chicken.png"),
    },
    {
      name: "Fish Fry",
      price: "₹280",
      image: require("../../assets/fish.png"),
    },
  ];

  const [selectedType, setSelectedType] = useState("Veg");

  const data = selectedType === "Veg" ? vegItems : nonVegItems;

  return (
    <View style={styles.container}>
      {/* Title + Toggle */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>Today's Specials</Text>
        <View style={styles.toggleRow}>
          <TouchableOpacity
            style={[
              styles.toggleBtn,
              selectedType === "Veg" && styles.activeBtn,
            ]}
            onPress={() => setSelectedType("Veg")}
          >
            <Text
              style={[
                styles.toggleText,
                selectedType === "Veg" && styles.activeText,
              ]}
            >
              Veg
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.toggleBtn,
              selectedType === "Non-Veg" && styles.activeBtn,
            ]}
            onPress={() => setSelectedType("Non-Veg")}
          >
            <Text
              style={[
                styles.toggleText,
                selectedType === "Non-Veg" && styles.activeText,
              ]}
            >
              Non-Veg
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Specials List */}
      <FlatList
        data={data}
        horizontal
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 10 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.image} style={styles.foodImage} />
            <Text style={styles.foodName}>{item.name}</Text>
            <Text style={styles.foodPrice}>{item.price}</Text>
            <TouchableOpacity style={styles.addBtn}>
              <Text style={{ color: "#fff", fontWeight: "bold" }}>+</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 15,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  toggleRow: {
    flexDirection: "row",
    backgroundColor: "#eee",
    borderRadius: 20,
  },
  toggleBtn: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  activeBtn: {
    backgroundColor: "#2d5e2f",
  },
  toggleText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  activeText: {
    color: "#fff",
  },
  card: {
    width: 140,
    backgroundColor: "#f9f9f9",
    borderRadius: 12,
    marginRight: 12,
    padding: 10,
    alignItems: "center",
    elevation: 2,
  },
  foodImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  foodName: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "600",
    color: "#222",
    textAlign: "center",
  },
  foodPrice: {
    fontSize: 13,
    color: "#666",
    marginTop: 4,
  },
  addBtn: {
    marginTop: 6,
    backgroundColor: "#2d5e2f",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 6,
  },
});

   
