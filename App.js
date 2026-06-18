import { useEffect, useState } from "react";
import { useFonts } from "expo-font";
import { View, Text, FlatList, StyleSheet, Image } from "react-native";

import axios from "axios";

export default function App() {
  const [coffee, setCoffee] = useState([]);

  async function fetchCoffee() {
    try {
      const response = await axios.get("https://api.sampleapis.com/coffee/hot");
      setCoffee(response.data);
      console.log(response.data);
    } catch (error) {
      console.log("Erro ao buscar coffee!");
    }
  }

  useEffect(() => {
    fetchCoffee();
  }, []);

  const [fontsLoaded] = useFonts({
    PlayfairDisplayItalic: require("./assets/fonts/PlayfairDisplay-Italic-VariableFont_wght.ttf"),
    PlayfairDisplay: require("./assets/fonts/PlayfairDisplay-VariableFont_wght.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>☕︎ Kaffelista ☕︎</Text>
      <Text style={{ fontFamily: "PlayfairDisplayItalic" }}></Text>

      <FlatList
        data={coffee}
      
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.viewText}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.letter}>Beskrivning: {item.description}</Text>
              <Text style={styles.letter}>Ingredienser: {item.ingredients}</Text>
            </View>
            
            <Image source={item.image} style={styles.image} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    borderRadius: 50,
    backgroundColor: "#432517ff",
    alignItems: "center",
    justifyContent: "center",
  },

  text: {
    fontSize: 40,
    fontWeight: "PlayfairDisplayItalic",
    marginBottom: 20,
    color: "#F3EADF",
  },

  card: {
    backgroundColor: "#f3eadfff",
    padding: 15,
    borderRadius: 30,
    marginBottom: 10,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },

  viewText:{
    width: "50%",
    height: "50%",
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    fontSize: 40,
    fontWeight: "PlayfairDisplayItalic",
    color: "#4A2A1B",
  },

  image: {
    borderRadius: 20,
    width: "30%",
    height: "70%"
  },

  letter: {
    fontSize: 20,
    fontWeight: "PlayfairDisplayItalic",
    color: "#4A2A1B",
  },
});
