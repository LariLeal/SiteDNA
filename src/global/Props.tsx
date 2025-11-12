import { createContext, useContext } from "react";

export interface MissingContextType {
    perfis: MissingPerson[];
    savePerfis: (pessoa: MissingPerson) => void;
    deletePerfis: (id: number) => void;
    filter: (text: string) => void;
}

export interface MissingPerson {
    id: number;
    nome: string;
    idade: number;
    ultimaLocalizacao: string;
    ultimoDia: string;
    aparencia: string;
}

export const MissingContext = createContext<MissingContextType>({
    perfis: [],
    savePerfis: () => {},
    deletePerfis: () => {},
    filter: () => {}
});

export const useMissing = () => useContext(MissingContext);