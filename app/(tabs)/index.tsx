import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Image
          source={require('../../assets/images/prime_video.png')}
          style={styles.logo}
        />
        <Image
          source={require('../../assets/images/amazon_logo.png')}
          style={styles.logoAmazon}
        />
      </View>

      <View style={styles.menu}>
        <Text style={styles.menuItem}>Home</Text>
        <Text style={styles.menuItem}>TV Shows</Text>
        <Text style={styles.menuItem}>Filmes</Text>
        <Text style={styles.menuItem}>Infantis</Text>
      </View>

        <Image
          source={require('../../assets/images/movies/the_wheel_of_time.png')}
          style={styles.filmeCartaz}
        />
        <Text style={styles.assistindo}>Continue Assistindo</Text>

      <View style={styles.listaFilmes}>
        <Image
          source={require('../../assets/images/movies/wheel_of_time.png')}
          style={styles.filme}
        />
        <Image
          source={require('../../assets/images/movies/inception.png')}
          style={styles.filme}
        />
      </View>

      <Text style={styles.crime}>Filmes Criminais</Text>

      <View style={styles.listaFilmes}>
        <Image
          source={require('../../assets/images/movies/dark-knight.png')}
          style={styles.filme}
        />
        <Image
          source={require('../../assets/images/movies/sherlock_holmes.png')}
          style={styles.filme}
        />
        <Image
          source={require('../../assets/images/movies/american.png')}
          style={styles.filme}
        />
      </View>

      <Text style={styles.crime}>Outras linguagens</Text>

      <View style={styles.listaFilmes}>
        <Image
          source={require('../../assets/images/movies/English.png')}
          style={styles.filme1}
        />
        <Image
          source={require('../../assets/images/movies/Hindi.png')}
          style={styles.filme1}
        />
        <Image
          source={require('../../assets/images/movies/Telugu.png')}
          style={styles.filme1}
        />
      </View>


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2C3A4B",
  },

  header: {
    position: "absolute",
    top: 40,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },

  logo: {
    width: 140,
    height: 50,
    resizeMode: "contain",
  },

  logoAmazon: {
    width: 320,
    height: 80,
    resizeMode: "contain",
    marginTop: -60,
    marginLeft: 30,
  },

  menu: {
    position: "absolute",
    top: 130,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-around",
  },

  menuItem: {
    color: "#fff",
    fontSize: 14,
  },

  filmeCartaz: {
    position: "absolute",
    top: 170,
    width: "100%",
    height: 205,
    alignItems: "center",
    justifyContent: "center",
  },

  assistindo: {
    color: "#fff",
    fontSize: 22,
    marginTop: 375,
    marginLeft: 20,
  },

  listaFilmes: {
    flexDirection: "row",
    marginTop: 10,
    marginLeft: 10,
  },

  filme: {
    marginRight: 15,
    height: 95,
    width: 150,
    borderRadius: 10,
  },

  filme1: {
    marginRight: 15,
    height: 140,
    width: 150,
    borderRadius: 10,
  },

  crime: {
    color: "#fff",
    fontSize: 22,
    marginTop: 5,
    marginLeft: 20,
  },

  button: {
    backgroundColor: "#1f80e0",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 5,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});