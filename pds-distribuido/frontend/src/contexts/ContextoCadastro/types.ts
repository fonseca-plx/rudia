// TIPO DO CONTEXTO DE CADASTRO
export type TipoContextoCadastro = {
    secao: 1 | 2;
    setSecao: (secao: 1 | 2) => void;
    carregando: boolean;
    setCarregando: (carregando: boolean) => void;
}