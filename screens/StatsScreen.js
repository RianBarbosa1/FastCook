import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { loadRecipes } from "../storage/recipesStorage";

export default function StatsScreen() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const list = await loadRecipes();
    setRecipes(list);
  };

  const totalRecipes = recipes.length;
  const totalFavorites = recipes.filter(r => r.favorite).length;
  const totalTime = recipes.reduce((acc, r) => acc + r.time, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Estatísticas</Text>

      <Text style={styles.stat}>Total de receitas: {totalRecipes}</Text>
      <Text style={styles.stat}>Receitas favoritas: {totalFavorites}</Text>
      <Text style={styles.stat}>Tempo total de preparo: {totalTime} min</Text>

      <Text style={[styles.title, { marginTop: 20 }]}>Resumo das receitas</Text>

      <FlatList
        data={recipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <Text style={{ flex: 1 }}>{item.title}</Text>
            <Text>{item.time} min</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ marginTop: 10 }}>Nenhuma receita cadastrada.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10
  },
  stat: {
    fontSize: 16,
    marginBottom: 4
  },
  itemRow: {
    flexDirection: "row",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#ddd"
  }
});
