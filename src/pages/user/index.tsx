  import React, { useState, useEffect } from "react";
  import { View, Text, Image, TextInput, TouchableOpacity, Alert, ScrollView } from "react-native";
  import Ionicons from "react-native-vector-icons/Ionicons";
  import AsyncStorage from "@react-native-async-storage/async-storage";
  import { useNavigation, NavigationProp } from "@react-navigation/native";
  import { style } from "./styles";

  export default function User() {
    const navigation = useNavigation<NavigationProp<any>>();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [birthDate, setBirthDate] = useState("");
    const [isLogged, setIsLogged] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
      (async () => {
        const savedName = await AsyncStorage.getItem("user_name");
        const savedEmail = await AsyncStorage.getItem("user_email");
        const savedDate = await AsyncStorage.getItem("user_date");

        if (savedName || savedEmail || savedDate) {
          setName(savedName || "");
          setEmail(savedEmail || "");
          setBirthDate(savedDate || "");
          setIsLogged(true);
        }
      })();
    }, []);

    const handleSave = async () => {
      if (!name || !email || !birthDate) {
        return Alert.alert("Atenção", "Preencha todos os campos.");
      }

      await AsyncStorage.setItem("user_name", name);
      await AsyncStorage.setItem("user_email", email);
      await AsyncStorage.setItem("user_date", birthDate);

      setIsEditing(false);
      Alert.alert("Sucesso", "Informações salvas!");
    };


    const handleLogout = async () => {
      await AsyncStorage.clear();
      navigation.reset({ routes: [{ name: "Login" }] });
    };

    return (
      <ScrollView contentContainerStyle={style.scroll}>
        <View style={style.container}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/847/847969.png",
            }}
            style={style.profileImage}
          />

          <Text style={style.name}>{name || "Usuário"}</Text>

          <View style={style.inputArea}>
            <Text style={style.label}>Nome:</Text>
            {isEditing ? (
              <TextInput
                style={style.input}
                value={name}
                onChangeText={setName}
                placeholder="Digite seu nome"
              />
            ) : (
              <Text style={style.textInfo}>{name || "Não informado"}</Text>
            )}

            <Text style={style.label}>E-mail:</Text>
            {isEditing ? (
              <TextInput
                style={style.input}
                value={email}
                onChangeText={setEmail}
                placeholder="Digite seu e-mail"
                keyboardType="email-address"
              />
            ) : (
              <Text style={style.textInfo}>{email || "Não informado"}</Text>
            )}

            <Text style={style.label}>Data de nascimento:</Text>
            {isEditing ? (
              <TextInput
                style={style.input}
                value={birthDate}
                onChangeText={setBirthDate}
                placeholder="Digite a data (dd/mm/aaaa)"
                keyboardType="numeric"
              />
            ) : (
              <Text style={style.textInfo}>
                {birthDate || "Não informada"}
              </Text>
            )}
          </View>

          {isEditing ? (
            <TouchableOpacity style={style.saveButton} onPress={handleSave}>
              <Text style={style.saveButtonText}>Salvar Alterações</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={style.saveButton}
              onPress={() => setIsEditing(true)}
            >
              <Text style={style.saveButtonText}>Editar Informações</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={style.logoutButton} onPress={handleLogout}>
            <Ionicons name="exit-outline" size={30} color="gray" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }
