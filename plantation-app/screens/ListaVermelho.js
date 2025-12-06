import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { API } from "../api";
export default function ListaVermelho({ navigation }) {
  const [dados, setDados] = useState([]);

  const carregar = async () => {
    try {
      const r = await fetch(`${API}/api/vermelho`);
      const json = await r.json();
      setDados(json);
    } catch (err) {
      console.error("Erro:", err);
    }
  };

  useEffect(() => {
    const un = navigation.addListener("focus", carregar);
    return un;
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.title}>Protocolo: {item.protocolo || "-"}</Text>
      <Text>OME: {item.ome || "-"}</Text>
      <Text>Grupo: {item.grupo || "-"}</Text>
      <Text>Subgrupo: {item.subgrupo || "-"}</Text>

      {item.endereco ? (
        <Text style={styles.small}>
          Lat: {item.endereco.latitude} | Lng: {item.endereco.longitude}
        </Text>
      ) : (
        <Text style={styles.small}>Sem localização</Text>
      )}

      <TouchableOpacity
        style={styles.editBtn}
        onPress={() => navigation.navigate("FormVermelho", { dados: item })}
      >
        <Text style={styles.editText}>Editar</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => navigation.navigate("FormVermelho")}
      >
        <Text style={styles.addText}>+ Novo Registro</Text>
      </TouchableOpacity>

      <FlatList
        data={dados}
        keyExtractor={(i) => i._id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, flex: 1 },
  addBtn: {
    backgroundColor: "#e00000",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },
  addText: { color: "#fff", textAlign: "center", fontWeight: "700" },
  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  title: { fontWeight: "700", marginBottom: 4 },
  small: { marginTop: 8, fontStyle: "italic", color: "#666" },
  editBtn: {
    backgroundColor: "#1E90FF",
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
  },
  editText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});
