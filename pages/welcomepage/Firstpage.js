import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Animated,
  Dimensions,
  StatusBar,
} from "react-native";

const { height: screenHeight } = Dimensions.get("window");

export default function App() {
  const slideUp = useRef(new Animated.Value(0)).current;
  const fadeIn  = useRef(new Animated.Value(0)).current;
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(slideUp, {
          toValue: -screenHeight,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(fadeIn, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setShowSplash(false); // Hide splash screen completely
      });
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2d5e2f" />

      {/* Splash Screen */}
      {showSplash && (
        <Animated.View style = {[styles.splash, { transform: [{ translateY: slideUp }] }]}>
          <Image
            source={require("../assets/logo1.png")} 
            style={styles.logoImage}
            resizeMode="contain"
          />
          <Text style={styles.kandhaText}>KANDHA VILAS</Text>
          <View style={styles.separator} />
          <Text style={styles.kitchenText}>K I T C H E N</Text>
          <Text style={styles.tagline}>Taste Towards Tradition . . .</Text>
        </Animated.View>
      )}

      {/* Welcome Screen */}
      <Animated.View style={[styles.welcome, { opacity: fadeIn }]}>
        <Image
          source={require("../assets/logo1.png")} // <-- Replace with smaller or alt logo
          style={styles.logoSmall}
          resizeMode="contain"
        />
        <Text style={styles.title}>கந்தவிலாஸ்</Text>
        <Text style={styles.subtitle}>பாரம்பரிய சுவையை நோங்கி</Text>

        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.button} onPress={() => alert("Login pressed")}>
            <Text style={styles.btnText}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => alert("Signup pressed")}>
            <Text style={styles.btnText}>Signup</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2d5e2f",
  },
  splash: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 10,
   
    zIndex: 10,
  },
  logoImage: {
    width: 400,
    height: 400,
    marginBottom:-100,
   
  },
  kandhaText: {
    fontSize: 30,
    color: "#fff",
    fontWeight: "600",
    fontFamily: "serif", // Replace with custom font if desired
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  separator: {
    width: "40%",
    height: 1,
    backgroundColor: "#ccc",
    marginVertical: 10,
  },
  kitchenText: {
    fontSize: 20,
    color: "#fff",
    letterSpacing: 10,
    fontWeight: "bold",
  },
  tagline: {
    marginTop: 80,
    fontStyle: "italic",
    color: "#f9c440",
    fontSize: 18,
    marginLeft:150,
  },
  welcome: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
  },
  logoSmall: {
    width: 250,
    height: 250,
    marginBottom: -50,
  },
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#fff",
    fontSize: 14,
    marginTop: 8,
  },
  btnRow: {
    flexDirection: "row",
    marginTop: 40,
  },
  button: {
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginHorizontal: 10,
  },
  btnText: {
    fontWeight: "bold",
    color: "#000",
  },
});
