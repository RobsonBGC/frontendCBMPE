import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import MapPicker from "../components/MapPicker";
import { API } from "../api";

export default function FormAmarelo({ route, navigation }) {
  const dados = route?.params?.dados;

  const [form, setForm] = useState({
    protocolo: "",
    pontoBase: "",
    ome: "",
    data: "",
    hora: "",
    descricao: "",
    viatura: "",
    responsavel: "",
    natureza: "",
    aviso: "",
    dataAviso: "",
    desastre: "",
    codDesastre: "",
    tipoProduto: "",
    situacaoProduto: "",
    regularidades: "",
    razao: "",
    cnpj: "",
    validade: "",
    encaminhado: "",
  });

  const [foto, setFoto] = useState(null);
  const [localizacao, setLocalizacao] = useState(
    dados?.endereco || {
      latitude: -8.05,
      longitude: -34.9,
    }
  );
  const [loading, setLoading] = useState(false);

  // Lista de campos para renderizar
  const campos = [
    "protocolo",
    "pontoBase",
    "ome",
    "data",
    "hora",
    "descricao",
    "viatura",
    "responsavel",
    "natureza",
    "aviso",
    "dataAviso",
    "desastre",
    "codDesastre",
    "tipoProduto",
    "situacaoProduto",
    "regularidades",
    "razao",
    "cnpj",
    "validade",
    "encaminhado",
  ];

  useEffect(() => {
    if (dados) {
      setForm(dados);
      setLocalizacao(dados.endereco || { latitude: -8.05, longitude: -34.9 });
      if (dados.foto) {
        // Verifica se a foto já é uma URL completa
        if (dados.foto.startsWith("http")) {
          setFoto(dados.foto);
        } else {
          setFoto(`${API}${dados.foto}`);
        }
      }
    }
  }, [dados]);

  const atualizar = (campo, valor) => {
    setForm({ ...form, [campo]: valor });
  };

  const escolherFoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
      allowsEditing: true,
      aspect: [4, 3],
    });

    if (!result.canceled) {
      setFoto(result.assets[0].uri);
    }
  };

  const tirarFoto = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();

    if (!perm.granted) {
      Alert.alert("Permissão negada", "Ative a câmera para tirar fotos.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.8,
      allowsEditing: true,
      aspect: [4, 3],
    });

    if (!result.canceled) {
      setFoto(result.assets[0].uri);
    }
  };

  const salvar = async () => {
    try {
      setLoading(true);

      // Validação básica
      if (!form.protocolo) {
        Alert.alert("Atenção", "Preencha o protocolo!");
        setLoading(false);
        return;
      }

      const method = dados ? "PUT" : "POST";
      const url = dados
        ? `${API}/api/amarelo/${dados._id}`
        : `${API}/api/amarelo`;

      const formData = new FormData();

      // Adiciona todos os campos do formulário
      campos.forEach((campo) => {
        if (form[campo] !== null && form[campo] !== undefined) {
          formData.append(campo, String(form[campo]));
        }
      });

      // Adiciona localização
      if (localizacao) {
        formData.append("endereco", JSON.stringify(localizacao));
        formData.append("latitude", String(localizacao.latitude));
        formData.append("longitude", String(localizacao.longitude));
      }

      // Adiciona foto se for uma nova
      if (foto && !foto.startsWith("http")) {
        const filename = foto.split("/").pop();
        const match = /\.(\w+)$/.exec(filename);
        const type = match ? `image/${match[1]}` : `image/jpeg`;

        formData.append("foto", {
          uri: foto,
          name: filename || "foto.jpg",
          type,
        });
      }

      console.log("Enviando para:", url);

      const response = await fetch(url, {
        method,
        body: formData,
      });

      console.log("Status:", response.status);
      const responseText = await response.text();
      console.log("Resposta:", responseText);

      if (!response.ok) {
        throw new Error(`Erro ${response.status}: ${responseText}`);
      }

      Alert.alert("Sucesso", "Dados salvos com sucesso!");
      navigation.goBack();
    } catch (error) {
      console.error("Erro ao salvar:", error);
      Alert.alert("Erro", `Falha ao salvar: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const deletar = async () => {
    Alert.alert(
      "Confirmar exclusão",
      "Tem certeza que deseja deletar este registro?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Deletar",
          style: "destructive",
          onPress: async () => {
            try {
              await fetch(`${API}/api/amarelo/${dados._id}`, {
                method: "DELETE",
              });
              Alert.alert("Sucesso", "Registro deletado!");
              navigation.goBack();
            } catch (error) {
              Alert.alert("Erro", "Falha ao deletar: " + error.message);
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>
        {dados ? "Editar Formulário Amarelo" : "Novo Formulário Amarelo"}
      </Text>

      {campos.map((campo) => (
        <View key={campo} style={styles.box}>
          <Text style={styles.label}>
            {campo.replace(/([A-Z])/g, " $1").toUpperCase()}
          </Text>
          <TextInput
            style={styles.input}
            value={form[campo] || ""}
            onChangeText={(v) => atualizar(campo, v)}
            placeholder={`Digite ${campo}`}
          />
        </View>
      ))}

      {/* FOTO */}
      <Text style={styles.label}>FOTO</Text>
      <View style={styles.btnContainer}>
        <TouchableOpacity style={styles.btn} onPress={escolherFoto}>
          <Text style={styles.btnTxt}>Escolher Foto</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={tirarFoto}>
          <Text style={styles.btnTxt}>Tirar Foto</Text>
        </TouchableOpacity>
      </View>

      {foto && (
        <Image source={{ uri: foto }} style={styles.foto} resizeMode="cover" />
      )}

      {/* MAPA */}
      <Text style={styles.label}>LOCALIZAÇÃO</Text>
      <Text style={styles.coords}>
        {localizacao
          ? `Lat: ${localizacao.latitude.toFixed(
              6
            )}\nLon: ${localizacao.longitude.toFixed(6)}`
          : "Nenhum ponto selecionado"}
      </Text>

      <View style={styles.mapaContainer}>
        <MapPicker
          initialLocation={localizacao}
          onLocationSelect={(coord) => {
            setLocalizacao(coord);
          }}
        />
      </View>

      {/* BOTÕES */}
      <TouchableOpacity
        style={[styles.save, loading && styles.disabled]}
        onPress={salvar}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.saveTxt}>{dados ? "Atualizar" : "Salvar"}</Text>
        )}
      </TouchableOpacity>

      {dados && (
        <TouchableOpacity style={styles.del} onPress={deletar}>
          <Text style={styles.delTxt}>Deletar</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f5f5f5",
    flex: 1,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#ffaa00", // Amarelo para diferenciar
  },
  box: {
    marginBottom: 12,
  },
  label: {
    fontWeight: "bold",
    marginBottom: 6,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  btnContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 15,
  },
  btn: {
    backgroundColor: "#0044aa",
    padding: 12,
    borderRadius: 8,
    flex: 1,
    alignItems: "center",
  },
  btnTxt: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
  foto: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginBottom: 15,
  },
  coords: {
    marginBottom: 10,
    fontStyle: "italic",
    color: "#666",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 6,
  },
  mapaContainer: {
    height: 280,
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 20,
  },
  save: {
    backgroundColor: "#008f17",
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
  },
  disabled: {
    backgroundColor: "#aaa",
  },
  saveTxt: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },
  del: {
    backgroundColor: "#d00000",
    padding: 16,
    borderRadius: 10,
    marginBottom: 30,
  },
  delTxt: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },
});
