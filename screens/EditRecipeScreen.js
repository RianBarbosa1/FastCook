import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  ScrollView,
  Modal,
  StyleSheet,
  Alert
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { Switch } from "react-native";
import Slider from "@react-native-community/slider";
import { loadRecipes, saveRecipes } from "../storage/recipesStorage";

export default function EditRecipeScreen({ route, navigation }) {
  const { id } = route.params;

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("doces");
  const [time, setTime] = useState(10);
  const [favorite, setFavorite] = useState(false);
  const [instructions, setInstructions] = useState("");
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const list = await loadRecipes();
    const recipe = list.find(r => r.id === id);

    if (!recipe) {
      alert("Receita não encontrada.");
      navigation.goBack();
      return;
    }

    setTitle(recipe.title);
    setCategory(recipe.category);
    setTime(recipe.time);
    setFavorite(recipe.favorite);
    setInstructions(recipe.instructions);
  };

  const saveEdit = async () => {
    const list = await loadRecipes();
    const index = list.findIndex(r => r.id === id);

    list[index] = {
      ...list[index],
      title,
      category,
      time,
      favorite,
      instructions
    };

    await saveRecipes(list);

    setModalVisible(true);
  };

  const deleteRecipe = async () => {
    Alert.alert("Apagar", "Deseja realmente excluir esta receita?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Apagar",
        style: "destructive",
        onPress: async () => {
          const list = await loadRecipes();
          const next = list.filter(r => r.id !== id);
          await saveRecipes(next);
          navigation.goBack();
        }
      }
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Nome da Receita</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Categoria</Text>
      <View style={styles.pickerBox}>
        <Picker selectedValue={category} onValueChange={setCategory}>
          <Picker.Item label="Doces" value="doces" />
          <Picker.Item label="Salgados" value="salgados" />
          <Picker.Item label="Bebidas" value="bebidas" />
          <Picker.Item label="Lanches" value="lanches" />
        </Picker>
      </View>

      <Text style={styles.label}>Tempo de Preparo: {time} min</Text>
      <Slider
        minimumValue={1}
        maximumValue={120}
        step={1}
        value={time}
        onValueChange={setTime}
      />

      <View style={styles.switchRow}>
        <Text style={styles.label}>Favorita</Text>
        <Switch value={favorite} onValueChange={setFavorite} />
      </View>

      <Text style={styles.label}>Modo de Preparo</Text>
      <TextInput
        style={styles.instructions}
        value={instructions}
        onChangeText={setInstructions}
        multiline
      />

      <Button title="Salvar Alterações" onPress={saveEdit} />

      <View style={{ height: 10 }} />

      <Button title="Apagar Receita" onPress={deleteRecipe} color="red" />

      {/* MODAL */}
      <Modal visible={modalVisible} transparent>
        <View style={styles.modalBg}>
          <View style={styles.modalBox}>
            <Text style={{ marginBottom: 10 }}>Receita alterada com sucesso!</Text>
            <Button
              title="OK"
              onPress={() => {
                setModalVisible(false);
                navigation.goBack();
              }}
            />
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  label: { marginTop: 12, fontWeight: "600" },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 6 },
  pickerBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    overflow: "hidden",
    marginTop: 6
  },
  switchRow: {
    marginVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  instructions: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 6,
    height: 150,
    textAlignVertical: "top"
  },
  modalBg: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.4)"
  },
  modalBox: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    width: 250,
    alignItems: "center"
  }
});
