import React, {createContext, useContext, useEffect, useState} from "react";
import {View, Text, StyleSheet, TouchableOpacity, Dimensions, Alert, ScrollView} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const MissingContext: any = createContext({});

export interface MissingPerson {
    id: number;
    nome: string;
    idade: number;
    ultimaLocalizacao: string;
    ultimoDia: string;
    aparencia: string;
}

export const MissignProvider = (props: any): any => {
    const [perfis, setPerfis] = useState<Array<MissingPerson>>([]);
    const [backupPerfis, setBackupPerfis] = useState<Array<MissingPerson>>([]);

    useEffect(() => {
        loadPerfis();
    }, [])

    const loadPerfis = async () => {
        try {
            const storage = await AsyncStorage.getItem("missingPerfis");
            const data = storage ? JSON.parse(storage) : [];
            setPerfis(data)
            setBackupPerfis(data)
        } catch (err) {
            console.log("Erro ao carregar perfis", err)
        }
    }

    const savePerfis = async (pessoa: MissingPerson) => {
        try {
            let updated = [...perfis];
            const index = updated.findIndex(p => p.id === pessoa.id);

            if (index >= 0) {
                updated[index] = pessoa
            } else {
                updated.push(pessoa)
            }

            await AsyncStorage.setItem("missingProfiles", JSON.stringify(updated));
            setPerfis(updated);
            setBackupPerfis(updated)
        } catch (err) {
            Alert.alert("Erro", "Não foi possível salvar o perfil.")
        }
    }

    const deletePerfis = async (pessoa: MissingPerson) => {
        try {
            const filtered = perfis.filter(p => p.id !== pessoa.id)
            await AsyncStorage.setItem("missingProfiles", JSON.stringify(filtered))
            setPerfis(filtered)
            setBackupPerfis(filtered)
        } catch (err) {
            console.log("Erro ao excluir", err)
        }
    }
    
    const filter = (text: string) => {
        if (!text) return setPerfis(backupPerfis);
        const term = text.toLowerCase().trim();

        const filtered = backupPerfis.filter(p => 
            p.nome.toLowerCase().includes(term) ||
            p.ultimaLocalizacao.toLowerCase().includes(term)
        );
        setPerfis(filtered)
    }
    
    const Card = ({pessoa}: {pessoa: MissingPerson}) => (
        <View style={styles.card}>
            <Text style={styles.nome}>{pessoa.nome}</Text>
            <Text>Idade: {pessoa.idade}</Text>
            <Text>Visto pela última vez em: {pessoa.ultimaLocalizacao}</Text>
            <Text>Quando: {pessoa.ultimoDia}</Text>
            <Text>Como estava: {pessoa.aparencia}</Text>
        </View>
    )

    const ListContainer = () => (
        <ScrollView contentContainerStyle={{padding: 20}}>
            {perfis.map((p) => (
                <Card key={p.id} pessoa={p} />
            ))}
        </ScrollView>
    )

    return (
        <MissingContext.Provider value={{ savePerfis, deletePerfis, filter, perfis}}>
            {props.children}
            <ListContainer />
        </MissingContext.Provider>
    )
}

export const useMissing = () => useContext(MissingContext)

const styles = StyleSheet.create({
    card: {
        width: "100%",
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 12,
        marginBottom: 15,
        elevation: 3
    },
    nome: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 5
    }
})