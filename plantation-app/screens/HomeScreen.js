import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CBMPE - Formulários</Text>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#c1121f" }]}
        onPress={() => navigation.navigate("ListaVermelho")}
      >
        <Text style={styles.text}>Formulário Vermelho</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#fdbf00" }]}
        onPress={() => navigation.navigate("ListaAmarelo")}
      >
        <Text style={styles.text}>Formulário Amarelo</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 26, textAlign: "center", marginBottom: 24, fontWeight: "bold" },
  button: { padding: 18, borderRadius: 12, marginBottom: 12 },
  text: { color: "#fff", textAlign: "center", fontSize: 18, fontWeight: "bold" }
});
