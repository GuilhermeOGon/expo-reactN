import { StyleSheet, Text, View, TextInput, Button } from 'react-native';

export default function App() {
  return(
    <View style={styles.container}>
        <Text style={styles.texto, styles.input}> Meu nome é Pandora, sera a nova gatinha do ser humano: Guilherme. Dia 02/03</Text>
        <TextInput style={styles.input} placeholder="Meu primeiro app"> </TextInput>
        <Button title="Salvar" />
    </View>
  );
}   

const styles = StyleSheet.create({
  texto:{
    fontsize: 200,
    color: "#6a00ff"
},

  container:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#240202"
  },

  input:{
    backgroundColor: "#070b3d",
    textAlign: "center",
    width: "40%",
    borderRadius: 0,
    height: "5%"
  }

});
