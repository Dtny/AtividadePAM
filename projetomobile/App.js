import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Image,
  Pressable,
  ImageBackground,
} from "react-native";

export default function App() {
  const [nome, setNome] = useState("");
  const [showNomes, setShowNomes] = useState(false);

  const imagens = {
    marceline: require("./assets/marceline.webp"),
    finn: require("./assets/finn.jpg"),
    jake: require("./assets/jake.webp"),
    bonnie: require("./assets/bonnie.jpg"),
    simon: require("./assets/simon.jpg"),
    phibi: require("./assets/phibi.jpg"),
  };

  const getImagem = () => {
    const chave = nome.trim().toLowerCase();
    return imagens[chave] || require("./assets/imagem1.jpeg");
  };

  return (
    <ImageBackground
      source={require("./assets/fundo.jpg")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.tituloBox}>
        <Text style={styles.tituloTexto}>Adventure Time: Personagens</Text>
      </View>

      <View style={styles.container}>
        <View style={styles.textBox}>
          <Text style={styles.label}>
            Digite o nome do personagem que você deseja:
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Digite aqui..."
            onChangeText={setNome}
            placeholderTextColor="#ccc"
          />

          <Text style={styles.label}>Nome Digitado: {nome}</Text>
        </View>

        <View style={styles.moldura}>
          <Image source={getImagem()} style={styles.imagem} />
        </View>

        <Pressable
          style={styles.botao}
          onPress={() => setShowNomes(!showNomes)}
        >
          <Image
            source={require("./assets/icone.png")}
            style={styles.botaoImagem}
          />
        </Pressable>

        {showNomes && (
          <View style={styles.caixaNomes}>
            <Text style={styles.textoNomes}>
              Nomes disponíveis: {Object.keys(imagens).join(", ")}
            </Text>
          </View>
        )}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  tituloBox: {
    position: "absolute",
    top: 40,
    left: 20,
    right: 20,
    backgroundColor: "rgba(13,27,42,0.85)",
    borderRadius: 15,
    padding: 15,
    alignItems: "center",
  },
  tituloTexto: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  },
  textBox: {
    backgroundColor: "rgba(13,27,42,0.7)",
    padding: 15,
    borderRadius: 15,
    width: "90%",
    marginBottom: 20,
  },
  label: {
    color: "#FFFFFF",
    marginBottom: 8,
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#00CED1",
    width: "100%",
    marginBottom: 10,
    height: 50,
    padding: 10,
    color: "#FFFFFF",
  },
  imagem: {
    width: 200,
    height: 200,
    borderRadius: 20,
    resizeMode: "cover",
  },
  moldura: {
    borderWidth: 4,
    borderColor: "#00CED1",
    borderRadius: 20,
    padding: 5,
    backgroundColor: "rgba(255,255,255,0.1)",
    marginBottom: 30,
  },
  botao: {
    position: "absolute",
    bottom: 80,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    overflow: "hidden",
    backgroundColor: "#00CED1",
  },
  botaoImagem: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  caixaNomes: {
    position: "absolute",
    bottom: 160,
    left: 20,
    right: 20,
    backgroundColor: "rgba(13,27,42,0.9)",
    borderWidth: 2,
    borderColor: "#00CED1",
    borderRadius: 10,
    padding: 15,
  },
  textoNomes: {
    color: "#FFFFFF",
    fontSize: 16,
    textAlign: "center",
  },
});
