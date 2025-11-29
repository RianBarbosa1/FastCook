import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  ScrollView,
  Modal,
  StyleSheet
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { Switch } from "react-native";
import Slider from "@react-native-community/slider";
import { loadRecipes, saveRecipes } from "../storage/recipesStorage";

export default function CreateRecipeScreen({ navigation }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("doces");
  const [time, setTime] = useState(10);
  const [favorite, setFavorite] = useState(false);
  const [instructions, setInstructions] = useState("");
  const [modalVisible, setModalVisible] = useState(false);

  const save = async () => {
    if (!title.trim()) {
      alert("Digite o nome da receita.");
      return;
    }

    const list = await loadRecipes();

    const newRecipe = {
      id: Date.now().toString(),
      title,
      category,
      time,
      favorite,
      instructions,
      createdAt: new Date().toISOString()
    };

    list.push(newRecipe);
    await saveRecipes(list);

    setModalVisible(true);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Nome da Receita</Text>
      <TextInput
        style={styles.input}
        value={title}
        placeholder="Ex: Omelete rápido"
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
        placeholder="Explique como fazer a receita..."
        multiline
        onChangeText={setInstructions}
      />

      <Button title="Salvar Receita" onPress={save} />

      {/* MODAL */}
      <Modal visible={modalVisible} transparent>
        <View style={styles.modalBg}>
          <View style={styles.modalBox}>
            <Text style={{ marginBottom: 10 }}>Receita criada com sucesso!</Text>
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
  container: {
    padding: 16
  },
  label: {
    marginTop: 12,
    marginBottom: 6,
    fontWeight: "600"
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 6
  },
  pickerBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    overflow: "hidden"
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 12
  },
  instructions: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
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
    backgroundColor: "white",
    padding: 24,
    borderRadius: 10,
    width: 250,
    alignItems: "center"
  }
});
