import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import {Ionicons} from "@expo/vector-icons";
import { style } from "./styles";

export default function Cadastro() {
  const navigation = useNavigation<NavigationProp<any>>();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  async function handleRegister() {
    if (
      !name ||
      !email ||
      !birthDate ||
      !password ||
      !confirmPassword ||
      !address ||
      !phone
    ) {
      return Alert.alert("Atenção", "Preencha todos os campos.");
    }

    if (password !== confirmPassword) {
      return Alert.alert("Erro", "As senhas não coincidem!");
    }

    try {
      // salva dados no AsyncStorage
      await AsyncStorage.setItem("user_name", name);
      await AsyncStorage.setItem("user_email", email);
      await AsyncStorage.setItem("user_date", birthDate);
      await AsyncStorage.setItem("user_password", password);
      await AsyncStorage.setItem("user_address", address);
      await AsyncStorage.setItem("user_phone", phone);

      Alert.alert("Sucesso", "Cadastro realizado com sucesso!");
      navigation.reset({ routes: [{ name: "Login" }] });
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível salvar os dados.");
    }
  }

  return (
    <ScrollView contentContainerStyle={style.scroll}>
      <View style={style.container}>
        <Text style={style.title}>Crie sua conta</Text>

        <Text style={style.label}>Nome completo:</Text>
        <TextInput
          style={style.input}
          placeholder="Digite seu nome"
          value={name}
          onChangeText={setName}
        />

        <Text style={style.label}>E-mail:</Text>
        <TextInput
          style={style.input}
          placeholder="Digite seu e-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <Text style={style.label}>Data de nascimento:</Text>
        <TextInput
          style={style.input}
          placeholder="Digite a data (dd/mm/aaaa)"
          value={birthDate}
          onChangeText={setBirthDate}
          keyboardType="numeric"
        />

        <Text style={style.label}>Senha:</Text>
        <TextInput
          style={style.input}
          placeholder="Digite sua senha"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Text style={style.label}>Confirmar senha:</Text>
        <TextInput
          style={style.input}
          placeholder="Confirme sua senha"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />

        <Text style={style.label}>Endereço:</Text>
        <TextInput
          style={style.input}
          placeholder="Digite seu endereço"
          value={address}
          onChangeText={setAddress}
        />

        <Text style={style.label}>Telefone:</Text>
        <TextInput
          style={style.input}
          placeholder="(00) 00000-0000"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />

        <TouchableOpacity style={style.saveButton} onPress={handleRegister}>
          <Text style={style.saveButtonText}>Cadastrar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={style.backButton}
          onPress={() => navigation.navigate("Login")}
        >
          <Ionicons name="arrow-back-outline" size={24} color="#555" />
          <Text style={style.backText}>Voltar para o login</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
