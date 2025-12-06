import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import { API } from "../api";

export default function ListaAmarelo({ navigation }) {
  const [lista, setLista] = useState([]);

  const carregar = async () => {
    try {
      const resp = await fetch(`${API}/api/amarelo/`);
      const dados = await resp.json();
      setLista(dados);
    } catch (error) {
      console.error("Erro ao carregar:", error);
    }
  };

  useEffect(() => {
    const un = navigation.addListener("focus", carregar);
    return un;
  }, []);

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => navigation.navigate("FormAmarelo")}
      >
        <Text style={styles.addText}>+ Novo Registro</Text>
      </TouchableOpacity>

      <Text style={styles.titulo}>Registros Amarelos</Text>

      {lista.map((item) => (
        <View key={item._id} style={styles.card}>
          <Text style={styles.info}>Protocolo: {item.protocolo}</Text>
          <Text style={styles.info}>OME: {item.ome}</Text>
          <Text style={styles.info}>Descrição: {item.descricao}</Text>
          <Text style={styles.info}>Responsável: {item.responsavel}</Text>
          <Text style={styles.info}>Viatura: {item.viatura}</Text>

          {item.endereco ? (
            <Text style={styles.coords}>
              Lat: {item.endereco.latitude}
              {"\n"}Lng: {item.endereco.longitude}
            </Text>
          ) : (
            <Text style={styles.coords}>Sem localização</Text>
          )}

          <TouchableOpacity
            style={styles.botao}
            onPress={() => navigation.navigate("FormAmarelo", { dados: item })}
          >
            <Text style={styles.botaoTexto}>Editar</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  titulo: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  card: {
    backgroundColor: "#f3f3f3",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  info: { fontSize: 16 },
  coords: { fontStyle: "italic", marginTop: 5 },
  botao: {
    backgroundColor: "#0066cc",
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
  },
  botaoTexto: { color: "white", textAlign: "center", fontWeight: "bold" },
  addBtn: {
    backgroundColor: "#ffb200",
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },
  addText: { color: "#fff", fontWeight: "700", textAlign: "center" },
});
