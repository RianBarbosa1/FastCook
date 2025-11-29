import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

export default function RecipeItem({ recipe, onPress, onDelete }) {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <Text style={styles.title}>{recipe.title}</Text>
      <Text style={styles.sub}>Categoria: {recipe.category}</Text>
      <Text style={styles.sub}>Tempo: {recipe.time} min</Text>

      {recipe.favorite && <Text style={styles.sub}>⭐ Favorita</Text>}

      <Pressable onPress={onDelete} style={styles.deleteBtn}>
        <Text style={{ color: "white" }}>Apagar</Text>
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f4f4f4",
    padding: 12,
    marginVertical: 10,
    borderRadius: 8
  },
  title: { fontSize: 18, fontWeight: "bold" },
  sub: { color: "#555" },
  deleteBtn: {
    marginTop: 8,
    backgroundColor: "red",
    padding: 8,
    borderRadius: 6,
    width: 80,
    alignItems: "center"
  }
});
