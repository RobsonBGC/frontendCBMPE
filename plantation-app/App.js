import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./screens/HomeScreen";

import ListaVermelho from "./screens/ListaVermelho";
import FormVermelho from "./screens/FormVermelho";
import DetalheVermelho from "./screens/DetalheVermelho";
import Mapascreen from "./screens/MapaScreen";
import ListaAmarelo from "./screens/ListaAmarelo";
import FormAmarelo from "./screens/FormAmarelo";
import DetalheAmarelo from "./screens/DetalheAmarelo";


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerTitleAlign: "center" }}>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Menu Principal" }}
        />

        <Stack.Screen
          name="ListaVermelho"
          component={ListaVermelho}
          options={{ title: "Registros Vermelhos" }}
        />
        <Stack.Screen
          name="FormVermelho"
          component={FormVermelho}
          options={{ title: "Formulário Vermelho" }}
        />
        <Stack.Screen
          name="DetalheVermelho"
          component={DetalheVermelho}
          options={{ title: "Detalhes Vermelho" }}
        />

        <Stack.Screen
          name="ListaAmarelo"
          component={ListaAmarelo}
          options={{ title: "Registros Amarelos" }}
        />
        <Stack.Screen
          name="FormAmarelo"
          component={FormAmarelo}
          options={{ title: "Formulário Amarelo" }}
        />
        <Stack.Screen
          name="MapaScreen"
          component={Mapascreen}
          options={{ title: "Mapa" }}
        />
        <Stack.Screen
          name="DetalheAmarelo"
          component={DetalheAmarelo}
          options={{ title: "Detalhes Amarelo" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
