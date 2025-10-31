import { Servico } from "./interfacesRequisicao";

export const servicosMocados: Servico[] = [
  {
    id: 1,
    nome: "Hotel Pousada Sol",
    descricao: "Localizado de frente para o mar, o Hotel Pousada Sol combina charme rústico e conforto moderno. Suas suítes possuem varanda privativa, ar-condicionado, TV a cabo e Wi-Fi gratuito. O café da manhã é servido diariamente com produtos regionais e frutas frescas. A pousada oferece piscina, bar e estacionamento gratuito, sendo o destino ideal para quem busca descanso, tranquilidade e um amanhecer inesquecível à beira-mar.",
    capacidade_maxima: 80,
    preco_minimo: "180.00",
    preco_maximo: "400.00",
    preco_medio: "250.00",
    ativo: true,
    avaliacao_geral: 4.7,
    imagem_capa: "/imagens/hospedagem.png",
    parceiro: {
      id: 1,
      nome: "Pousada Sol LTDA",
      username: "pousadasol",
      email: "contato@pousadasol.com",
      telefone: "84999998888",
      foto_perfil: "/imagens/perfis/pousada.png",
      urls_redes: [{ url: "https://instagram.com/pousadasol" }],
      cnpj: "12345678000199",
      ativo: true,
      data_admissao: new Date("2023-05-10T09:00:00"),
    },
    categoria: { id: 1, nome: "Hospedagem" },
    cidade: {
      id: 1,
      nome: "Tibau do Sul",
      estado: { id: 1, nome: "Rio Grande do Norte", sigla: "RN" }
    },
    endereco: { id: 1, cep: "59178000", logradouro: "Avenida Beira-Mar", numero: "100" },
    tags: [
      { id: 1, nome: "Conforto", descricao: "Quartos amplos e bem equipados", categoria: { id: 1, nome: "Hospedagem" } },
      { id: 2, nome: "Vista para o mar", descricao: "Aproveite a paisagem litorânea", categoria: { id: 1, nome: "Hospedagem" } }
    ],
    avaliacoes: [
      { id: 1, nota: 5, comentario: "Funcionários extremamente atenciosos.", rudiero: { id: 1, nome: "Maria Silva", username: "mariasilva", email: "maria@gmail.com", telefone: "84991234567", foto_perfil: "/imagens/usuarios/maria.png", urls_redes: [], data_nascimento: new Date("1995-06-12"), genero: "F" } }
    ],
    imagens: [{ id: 1, imagem: "/imagens/hospedagem/quarto1.png" }],
    horarios_funcionamento: [{ id: 1, hora_abertura: "08:00:00", hora_fechamento: "22:00:00", dia_semana: "Segunda" }]
  },

  {
    id: 2,
    nome: "Parque de Aventuras Serra Verde",
    descricao: "O Parque de Aventuras Serra Verde é o destino perfeito para quem ama adrenalina e natureza. Com trilhas ecológicas, tirolesa, rapel e escalada, o local oferece atividades seguras com instrutores especializados. Há ainda restaurante, áreas de descanso e uma vista panorâmica da serra que torna a experiência única. Ideal para famílias e grupos de amigos que buscam diversão e contato direto com o meio ambiente.",
    capacidade_maxima: 120,
    preco_minimo: "80.00",
    preco_maximo: "200.00",
    preco_medio: "120.00",
    ativo: true,
    avaliacao_geral: 4.8,
    imagem_capa: "/imagens/lazer.png",
    parceiro: {
      id: 2,
      nome: "Aventuras Serra Verde LTDA",
      username: "serraverde",
      email: "contato@serraverde.com",
      telefone: "84998887777",
      foto_perfil: "/imagens/perfis/serraverde.png",
      urls_redes: [{ url: "https://instagram.com/serraverde" }],
      cnpj: "11222333000111",
      ativo: true,
      data_admissao: new Date("2022-08-15T10:00:00"),
    },
    categoria: { id: 2, nome: "Lazer" },
    cidade: {
      id: 1,
      nome: "Tibau do Sul",
      estado: { id: 1, nome: "Rio Grande do Norte", sigla: "RN" }
    },
    endereco: { id: 2, cep: "59178000", logradouro: "Rua das Árvores", numero: "45" },
    tags: [
      { id: 3, nome: "Aventura", descricao: "Atividades radicais e trilhas ecológicas", categoria: { id: 2, nome: "Lazer" } },
      { id: 4, nome: "Natureza", descricao: "Contato direto com o ambiente natural", categoria: { id: 2, nome: "Lazer" } }
    ],
    avaliacoes: [
      { id: 2, nota: 5, comentario: "Tirolesa sensacional! Instrutores muito atenciosos.", rudiero: { id: 2, nome: "João Alves", username: "joaoalves", email: "joao@gmail.com", telefone: "84997654321", foto_perfil: "/imagens/usuarios/joao.png", urls_redes: [], data_nascimento: new Date("1992-09-03"), genero: "M" } },
    ],
    imagens: [{ id: 2, imagem: "/imagens/lazer/tirolesa.png" }],
    horarios_funcionamento: [{ id: 2, hora_abertura: "09:00:00", hora_fechamento: "18:00:00", dia_semana: "Sábado" }]
  },

  {
    id: 3,
    nome: "Restaurante Sabor da Terra",
    descricao: "O Restaurante Sabor da Terra é um convite à gastronomia nordestina. Ingredientes frescos, receitas tradicionais e cardápio diversificado. Ambiente rústico, música ao vivo e atendimento cordial proporcionam uma experiência completa. Ideal para almoços em família, encontros românticos ou confraternizações com amigos. Experimente pratos típicos da região e aproveite cada detalhe da cultura local.",
    capacidade_maxima: 60,
    preco_minimo: "50.00",
    preco_maximo: "120.00",
    preco_medio: "80.00",
    ativo: true,
    avaliacao_geral: 4.6,
    imagem_capa: "/imagens/alimentacao.png",
    parceiro: {
      id: 3,
      nome: "Restaurante Sabor LTDA",
      username: "sabordaterra",
      email: "contato@sabordaterra.com",
      telefone: "84997778888",
      foto_perfil: "/imagens/perfis/sabordaterra.png",
      urls_redes: [{ url: "https://instagram.com/sabordaterra" }],
      cnpj: "22334455000166",
      ativo: true,
      data_admissao: new Date("2021-07-20T11:00:00"),
    },
    categoria: { id: 3, nome: "Alimentação" },
    cidade: {
      id: 1,
      nome: "Tibau do Sul",
      estado: { id: 1, nome: "Rio Grande do Norte", sigla: "RN" }
    },
    endereco: { id: 3, cep: "59178000", logradouro: "Rua Gov. Aluizio Alves", numero: "282" },
    tags: [
      { id: 5, nome: "Culinária local", descricao: "Sabores autênticos da região nordestina", categoria: { id: 3, nome: "Alimentação" } },
      { id: 6, nome: "Música ao vivo", descricao: "Apresentações culturais nos fins de semana", categoria: { id: 3, nome: "Alimentação" } }
    ],
    avaliacoes: [
      { id: 3, nota: 5, comentario: "A carne de sol estava incrível!", rudiero: { id: 3, nome: "Ana Costa", username: "anacosta", email: "ana@gmail.com", telefone: "84998334455", foto_perfil: "/imagens/usuarios/ana.png", urls_redes: [], data_nascimento: new Date("1997-03-15"), genero: "F" } }
    ],
    imagens: [{ id: 3, imagem: "/imagens/alimentacao/prato1.png" }],
    horarios_funcionamento: [{ id: 3, hora_abertura: "11:00:00", hora_fechamento: "23:00:00", dia_semana: "Quarta" }]
  },

  {
    id: 4,
    nome: "Aluguel de Carros Express",
    descricao: "A Aluguel de Carros Express oferece praticidade e conforto desde o primeiro contato. Frota moderna, veículos revisados e higienizados, disponíveis para todos os perfis de viagem. Processo de retirada ágil, atendimento digital e planos flexíveis diários, semanais e mensais. Ideal para quem busca liberdade, mobilidade e uma experiência sem complicações, garantindo confiança e segurança durante toda a locação.",
    capacidade_maxima: 40,
    preco_minimo: "120.00",
    preco_maximo: "250.00",
    preco_medio: "150.00",
    ativo: true,
    avaliacao_geral: 4.5,
    imagem_capa: "/imagens/transporte.png",
    parceiro: {
      id: 4,
      nome: "Aluguel Express LTDA",
      username: "carrosexpress",
      email: "contato@carrosexpress.com",
      telefone: "84996665555",
      foto_perfil: "/imagens/perfis/carrosexpress.png",
      urls_redes: [{ url: "https://instagram.com/carrosexpress" }],
      cnpj: "33445566000177",
      ativo: true,
      data_admissao: new Date("2020-03-12T08:30:00"),
    },
    categoria: { id: 4, nome: "Transporte" },
    cidade: {
      id: 1,
      nome: "Tibau do Sul",
      estado: { id: 1, nome: "Rio Grande do Norte", sigla: "RN" }
    },
    endereco: { id: 4, cep: "59178000", logradouro: "Av. Aeroporto", numero: "200" },
    tags: [
      { id: 7, nome: "Frota nova", descricao: "Carros modernos e revisados regularmente", categoria: { id: 4, nome: "Transporte" } },
      { id: 8, nome: "Atendimento rápido", descricao: "Processo de retirada e devolução simplificado", categoria: { id: 4, nome: "Transporte" } }
    ],
    avaliacoes: [
      { id: 4, nota: 5, comentario: "Veículo em ótimo estado, atendimento excelente.", rudiero: { id: 4, nome: "Lucas Lima", username: "lucaslima", email: "lucas@gmail.com", telefone: "84995554433", foto_perfil: "/imagens/usuarios/lucas.png", urls_redes: [], data_nascimento: new Date("1993-11-25"), genero: "M" } }
    ],
    imagens: [{ id: 4, imagem: "/imagens/transporte/carro1.png" }],
    horarios_funcionamento: [{ id: 4, hora_abertura: "07:00:00", hora_fechamento: "19:00:00", dia_semana: "Segunda" }]
  }
];



export const cidadesMocadas = [
  { "id": 1, "nome": "Rio Branco", "estado": "AC" },
  { "id": 2, "nome": "Cruzeiro do Sul", "estado": "AC" },
  
  { "id": 3, "nome": "Maceió", "estado": "AL" },
  { "id": 4, "nome": "Arapiraca", "estado": "AL" },
  
  { "id": 5, "nome": "Macapá", "estado": "AP" },
  { "id": 6, "nome": "Santana", "estado": "AP" },
  
  { "id": 7, "nome": "Manaus", "estado": "AM" },
  { "id": 8, "nome": "Parintins", "estado": "AM" },
  
  { "id": 9, "nome": "Salvador", "estado": "BA" },
  { "id": 10, "nome": "Feira de Santana", "estado": "BA" },
  
  { "id": 11, "nome": "Fortaleza", "estado": "CE" },
  { "id": 12, "nome": "Juazeiro do Norte", "estado": "CE" },
  
  { "id": 13, "nome": "Brasília", "estado": "DF" },
  { "id": 14, "nome": "Ceilândia", "estado": "DF" },
  
  { "id": 15, "nome": "Vitória", "estado": "ES" },
  { "id": 16, "nome": "Vila Velha", "estado": "ES" },
  
  { "id": 17, "nome": "Goiânia", "estado": "GO" },
  { "id": 18, "nome": "Anápolis", "estado": "GO" },
  
  { "id": 19, "nome": "São Luís", "estado": "MA" },
  { "id": 20, "nome": "Imperatriz", "estado": "MA" },
  
  { "id": 21, "nome": "Cuiabá", "estado": "MT" },
  { "id": 22, "nome": "Rondonópolis", "estado": "MT" },
  
  { "id": 23, "nome": "Campo Grande", "estado": "MS" },
  { "id": 24, "nome": "Dourados", "estado": "MS" },
  
  { "id": 25, "nome": "Belo Horizonte", "estado": "MG" },
  { "id": 26, "nome": "Uberlândia", "estado": "MG" },
  
  { "id": 27, "nome": "Belém", "estado": "PA" },
  { "id": 28, "nome": "Santarém", "estado": "PA" },
  
  { "id": 29, "nome": "João Pessoa", "estado": "PB" },
  { "id": 30, "nome": "Campina Grande", "estado": "PB" },
  
  { "id": 31, "nome": "Curitiba", "estado": "PR" },
  { "id": 32, "nome": "Londrina", "estado": "PR" },
  
  { "id": 33, "nome": "Recife", "estado": "PE" },
  { "id": 34, "nome": "Caruaru", "estado": "PE" },
  
  { "id": 35, "nome": "Teresina", "estado": "PI" },
  { "id": 36, "nome": "Parnaíba", "estado": "PI" },
  
  { "id": 37, "nome": "Rio de Janeiro", "estado": "RJ" },
  { "id": 38, "nome": "Niterói", "estado": "RJ" },
  
  { "id": 39, "nome": "Natal", "estado": "RN" },
  { "id": 40, "nome": "Mossoró", "estado": "RN" },
  
  { "id": 41, "nome": "Porto Alegre", "estado": "RS" },
  { "id": 42, "nome": "Caxias do Sul", "estado": "RS" },
  
  { "id": 43, "nome": "Porto Velho", "estado": "RO" },
  { "id": 44, "nome": "Ji-Paraná", "estado": "RO" },
  
  { "id": 45, "nome": "Boa Vista", "estado": "RR" },
  { "id": 46, "nome": "Rorainópolis", "estado": "RR" },
  
  { "id": 47, "nome": "Florianópolis", "estado": "SC" },
  { "id": 48, "nome": "Joinville", "estado": "SC" },
  
  { "id": 49, "nome": "São Paulo", "estado": "SP" },
  { "id": 50, "nome": "Campinas", "estado": "SP" },
  
  { "id": 51, "nome": "Aracaju", "estado": "SE" },
  { "id": 52, "nome": "Nossa Senhora do Socorro", "estado": "SE" },
  
  { "id": 53, "nome": "Palmas", "estado": "TO" },
  { "id": 54, "nome": "Araguaína", "estado": "TO" }
]
