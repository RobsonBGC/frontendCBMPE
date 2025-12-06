import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import { API } from "../api";

export default function DetalheVermelho({ route, navigation }) {
  const { id } = route.params;
  const [item, setItem] = useState(null);

  const carregar = async () => {
    try {
      const r = await fetch(`${API}/amarelo/${id}`);
      const json = await r.json();
      setItem(json);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    carregar();
  }, []);

  if (!item) return <Text>Carregando...</Text>;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Protocolo: {item.protocolo}</Text>

      <Text>OME: {item.ome}</Text>
      <Text>Razão: {item.razao}</Text>
      <Text>CNPJ: {item.cnpj}</Text>
      <Text>Validade: {item.validade}</Text>
      <Text>Encaminhado: {item.encaminhado}</Text>
      <Text>Processo: {item.processo}</Text>
      <Text>Ambiente: {item.ambiente}</Text>
      <Text>Atuação: {item.atuacao}</Text>
      <Text>Ponto Base: {item.pontoBase}</Text>
      <Text>Aviso: {item.aviso}</Text>
      <Text>Data Aviso: {item.dataAviso}</Text>
      <Text>Desastre: {item.desastre}</Text>
      <Text>Código Desastre: {item.codDesastre}</Text>
      <Text>Grupo: {item.grupo}</Text>
      <Text>Subgrupo: {item.subgrupo}</Text>
      <Text>Tipo Classificação: {item.tipoClassificacao}</Text>

      <Text style={{ marginTop: 10, fontWeight: "bold" }}>Localização:</Text>
      {item.endereco ? (
        <>
          <Text>Latitude: {item.endereco.latitude}</Text>
          <Text>Longitude: {item.endereco.longitude}</Text>

          <MapView
            style={styles.map}
            initialRegion={{
              latitude: item.endereco.latitude,
              longitude: item.endereco.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
          >
            <Marker
              coordinate={{
                latitude: item.endereco.latitude,
                longitude: item.endereco.longitude,
              }}
            />
          </MapView>
        </>
      ) : (
        <Text>Sem localização</Text>
      )}

      <TouchableOpacity
        style={styles.editBtn}
        onPress={() => navigation.navigate("FormVermelho", { dados: item })}
      >
        <Text style={styles.editText}>Editar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  map: { width: "100%", height: 220, borderRadius: 10, marginTop: 12 },
  editBtn: {
    backgroundColor: "#00b31e",
    padding: 12,
    borderRadius: 10,
    marginVertical: 20,
  },
  editText: { textAlign: "center", color: "#fff", fontWeight: "700" },
});
