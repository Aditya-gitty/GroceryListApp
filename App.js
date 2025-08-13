import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function App() {
  const [item, setItem] = useState("");
  const [list, setList] = useState([]);

  // Load saved list when app starts
  useEffect(() => {
    loadList();
  }, []);

  // Save list whenever it changes
  useEffect(() => {
    saveList(list);
  }, [list]);

  const saveList = async (data) => {
    try {
      await AsyncStorage.setItem("groceryList", JSON.stringify(data));
    } catch (error) {
      console.log("Error saving list:", error);
    }
  };

  const loadList = async () => {
    try {
      const savedList = await AsyncStorage.getItem("groceryList");
      if (savedList) {
        setList(JSON.parse(savedList));
      }
    } catch (error) {
      console.log("Error loading list:", error);
    }
  };

  const addItem = () => {
    if (item.trim() === "") return;
    setList([...list, { id: Date.now().toString(), name: item }]);
    setItem("");
  };

  const deleteItem = (id) => {
    setList(list.filter((g) => g.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>🛒 Grocery List</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter item"
          value={item}
          onChangeText={setItem}
        />
        <TouchableOpacity style={styles.addButton} onPress={addItem}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={list}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.itemText}>{item.name}</Text>
            <TouchableOpacity onPress={() => deleteItem(item.id)}>
              <Text style={styles.deleteText}>❌</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5", padding: 20 },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  inputContainer: { flexDirection: "row", marginBottom: 20 },
  input: { flex: 1, borderWidth: 1, borderColor: "#ccc", borderRadius: 8, paddingHorizontal: 10 },
  addButton: { backgroundColor: "#4CAF50", paddingHorizontal: 20, justifyContent: "center", borderRadius: 8, marginLeft: 10 },
  addButtonText: { color: "white", fontWeight: "bold" },
  listItem: { flexDirection: "row", justifyContent: "space-between", padding: 10, backgroundColor: "#fff", borderRadius: 8, marginBottom: 8 },
  itemText: { fontSize: 16 },
  deleteText: { fontSize: 18, color: "red" },
});
