import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./screens/HomeScreen";
import CreateRecipeScreen from "./screens/CreateRecipeScreen";
import EditRecipeScreen from "./screens/EditRecipeScreen";
import StatsScreen from "./screens/StatsScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "FastCook" }} />
        <Stack.Screen name="Criar" component={CreateRecipeScreen} options={{ title: "Nova Receita" }} />
        <Stack.Screen name="Editar" component={EditRecipeScreen} options={{ title: "Editar Receita" }} />
        <Stack.Screen name="Estatísticas" component={StatsScreen} options={{ title: "Estatísticas" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
