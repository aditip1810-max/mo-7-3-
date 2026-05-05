import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  TouchableOpacity
} from "react-native";

export default function App() {
  const [screen, setScreen] = useState("people");

  return (
    <View style={{ flex: 1 }}>
      {/* NAVIGATION */}
      <View style={styles.nav}>
        <TouchableOpacity onPress={() => setScreen("people")}>
          <Text style={styles.navText}>People</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setScreen("planets")}>
          <Text style={styles.navText}>Planets</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setScreen("films")}>
          <Text style={styles.navText}>Films</Text>
        </TouchableOpacity>
      </View>

      {screen === "people" && <PeopleScreen />}
      {screen === "planets" && <PlanetsScreen />}
      {screen === "films" && <FilmsScreen />}
    </View>
  );
}

/* ================= PEOPLE ================= */
function PeopleScreen() {
  const [search, setSearch] = useState("");

  const data = [
    { name: "Luke Skywalker" },
    { name: "Darth Vader" },
    { name: "Leia Organa" },
    { name: "Han Solo" },
    { name: "Yoda" },
    { name: "Obi-Wan Kenobi" }
  ];

  const filtered = data.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchBox}
        placeholder="Search characters..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <Text style={styles.item}>{item.name}</Text>
        )}
      />
    </View>
  );
}

/* ================= PLANETS ================= */
function PlanetsScreen() {
  const [search, setSearch] = useState("");

  const data = [
    { name: "Tatooine" },
    { name: "Naboo" },
    { name: "Hoth" },
    { name: "Endor" },
    { name: "Coruscant" }
  ];

  const filtered = data.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchBox}
        placeholder="Search planets..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <Text style={styles.item}>{item.name}</Text>
        )}
      />
    </View>
  );
}

/* ================= FILMS ================= */
function FilmsScreen() {
  const [search, setSearch] = useState("");

  const data = [
    { title: "A New Hope" },
    { title: "The Empire Strikes Back" },
    { title: "Return of the Jedi" },
    { title: "The Phantom Menace" },
    { title: "Attack of the Clones" }
  ];

  const filtered = data.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchBox}
        placeholder="Search films..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.title}
        renderItem={({ item }) => (
          <Text style={styles.item}>{item.title}</Text>
        )}
      />
    </View>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  nav: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 15,
    backgroundColor: "#222"
  },
  navText: {
    color: "white",
    fontSize: 16
  },
  container: {
    flex: 1,
    padding: 10
  },
  searchBox: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 8
  },
  item: {
    padding: 10,
    fontSize: 16,
    borderBottomWidth: 1
  }
});