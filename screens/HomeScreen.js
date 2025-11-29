import React, { useEffect, useState } from "react";
import { View, Text, Button, FlatList, Alert } from "react-native";
import RecipeItem from "../components/RecipeItem";
import { loadRecipes, saveRecipes } from "../storage/recipesStorage";

export default function HomeScreen({ navigation }) {
  const [recipes, setRecipes] = useState([]);

  const reload = async () => {
    const data = await loadRecipes();
    setRecipes(data);
  };

  useEffect(() => {
    reload();
    const unsub = navigation.addListener("focus", reload);
    return unsub;
  }, [navigation]);

  const del = (id) => {
    Alert.alert("Apagar", "Deseja realmente apagar?", [
      { text: "Cancelar" },
      {
        text: "Sim",
        onPress: async () => {
          const next = recipes.filter(r => r.id !== id);
          await saveRecipes(next);
          setRecipes(next);
        }
      }
    ]);
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Button title="Adicionar Receita" onPress={() => navigation.navigate("Criar")} />
      <Button title="Estatísticas" onPress={() => navigation.navigate("Estatísticas")} />

      <FlatList
        style={{ marginTop: 16 }}
        data={recipes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <RecipeItem
            recipe={item}
            onPress={() => navigation.navigate("Editar", { id: item.id })}
            onDelete={() => del(item.id)}
          />
        )}
      />
    </View>
  );
}
