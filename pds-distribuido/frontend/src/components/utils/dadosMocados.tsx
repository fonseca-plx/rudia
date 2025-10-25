
import { Cidade, Servico } from "@/components/utils/interfaces";

export const servicosMocados: Servico[] = [
  {
    id: 1,
    nome: "Hotel Pousada Sol",
    descricao: `Localizado de frente para o mar, o Hotel Pousada Sol combina charme rústico com conforto moderno. 
As suítes possuem varanda privativa, ar-condicionado, TV a cabo e Wi-Fi gratuito. 
O café da manhã, incluso na diária, oferece uma variedade de opções regionais e frutas frescas. 
A pousada dispõe de piscina, bar e estacionamento gratuito, além de um ambiente acolhedor e familiar. 
Ideal para quem busca descanso, contato com a natureza e um amanhecer inesquecível à beira-mar.`,
    imagem: "/imagens/hospedagem.png",
    preco_medio: "R$ 250,00",
    avaliacao: 4.7,
    endereco: "Av. Beira-Mar, 100 - Praia do Sol, Tibau do Sul - RN, 59178-000",
    categoria: { id: 1, nome: "Hospedagem" },
    tags: [
      { id: 1, nome: "Conforto", descricao: "Quartos amplos e bem equipados" },
      { id: 2, nome: "Café da manhã", descricao: "Buffet variado incluso na diária" },
      { id: 3, nome: "Vista para o mar", descricao: "Desfrute da brisa e da paisagem litorânea" },
    ],
    avaliacoes: [
      { id: 1, usuario: "Maria", descricao: "Excelente hotel, funcionários muito atenciosos e simpáticos.", nota: 5 },
      { id: 2, usuario: "João", descricao: "A vista do quarto é incrível, mas o Wi-Fi oscilava um pouco.", nota: 4.5 },
      { id: 3, usuario: "Carla", descricao: "Café da manhã delicioso e variado, recomendo fortemente!", nota: 5 },
      { id: 4, usuario: "Felipe", descricao: "Lugar tranquilo e confortável, ótimo para relaxar.", nota: 4.5 },
      { id: 5, usuario: "Tatiane", descricao: "Preço justo e atendimento impecável. Voltarei com certeza.", nota: 5 },
    ],
  },
  {
    id: 2,
    nome: "Parque de Aventuras Serra Verde",
    descricao: `O Parque de Aventuras Serra Verde é um refúgio natural para os amantes de adrenalina. 
Com trilhas ecológicas, rapel, tirolesa e escalada, o local oferece atividades seguras e supervisionadas. 
Os visitantes podem aproveitar áreas de piquenique, restaurante e espaços para descanso. 
O ambiente é cercado por mata nativa e oferece uma vista panorâmica deslumbrante da serra. 
Uma experiência inesquecível para famílias, grupos de amigos e aventureiros.`,
    imagem: "/imagens/lazer.png",
    preco_medio: "R$ 120,00",
    avaliacao: 4.8,
    endereco: "Rua das Árvores, 45 - Zona Rural, Tibau do Sul - RN, 59178-000",
    categoria: { id: 2, nome: "Lazer" },
    tags: [
      { id: 4, nome: "Aventura", descricao: "Atividades emocionantes ao ar livre" },
      { id: 5, nome: "Natureza", descricao: "Contato direto com o meio ambiente" },
      { id: 6, nome: "Família", descricao: "Diversão segura para todas as idades" },
    ],
    avaliacoes: [
      { id: 6, usuario: "Ana", descricao: "Adorei a tirolesa! Equipe super preparada e simpática.", nota: 5 },
      { id: 7, usuario: "Carlos", descricao: "Estrutura excelente, mas poderia ter mais sombra nas áreas de espera.", nota: 4.5 },
      { id: 8, usuario: "Larissa", descricao: "O passeio foi incrível, natureza exuberante e tudo bem cuidado.", nota: 5 },
      { id: 9, usuario: "Rafael", descricao: "Fui com meus filhos e todos se divertiram muito. Super seguro.", nota: 5 },
      { id: 10, usuario: "Juliana", descricao: "Preço justo e experiência maravilhosa, voltarei com amigos.", nota: 4.5 },
    ],
  },
  {
    id: 3,
    nome: "Restaurante Sabor da Terra",
    descricao: `O Restaurante Sabor da Terra é um convite à gastronomia nordestina. 
Com ingredientes frescos e receitas tradicionais, o cardápio celebra os sabores autênticos da região. 
O ambiente é rústico e acolhedor, com música ao vivo e decoração inspirada nas fazendas locais. 
O atendimento é ágil e cordial, proporcionando uma experiência completa. 
Ideal para almoços em família, encontros românticos ou confraternizações entre amigos.`,
    imagem: "/imagens/alimentacao.png",
    preco_medio: "R$ 80,00",
    avaliacao: 4.6,
    endereco: "Rua Gov. Aluizio Alves, 282 - Centro, Tibau do Sul - RN, 59178-000",
    categoria: { id: 3, nome: "Alimentação" },
    tags: [
      { id: 7, nome: "Culinária local", descricao: "Sabores autênticos da região nordestina" },
      { id: 8, nome: "Vegetariano", descricao: "Opções saudáveis e saborosas sem carne" },
      { id: 9, nome: "Música ao vivo", descricao: "Apresentações culturais nos fins de semana" },
    ],
    avaliacoes: [
      { id: 11, usuario: "Lucas", descricao: "A carne de sol com macaxeira estava sensacional!", nota: 5 },
      { id: 12, usuario: "Beatriz", descricao: "Ambiente aconchegante e ótimo atendimento.", nota: 4.5 },
      { id: 13, usuario: "Ricardo", descricao: "Demorou um pouco pra servir, mas a comida compensou.", nota: 4 },
      { id: 14, usuario: "Gabriela", descricao: "Comida regional de verdade, sabores incríveis.", nota: 5 },
      { id: 15, usuario: "Fernando", descricao: "Bom custo-benefício, ótimo pra ir com a família.", nota: 4.5 },
    ],
  },
  {
    id: 4,
    nome: "Aluguel de Carros Express",
    descricao: `A Aluguel de Carros Express oferece praticidade e conforto desde o primeiro contato. 
A frota é composta por veículos novos, revisados e higienizados, disponíveis para todos os perfis de viagem. 
O processo de retirada é ágil, especialmente no aeroporto, com atendimento digital e eficiente. 
Os preços são competitivos e há planos diários, semanais e mensais. 
Ideal para quem busca liberdade e mobilidade sem complicações.`,
    imagem: "/imagens/transporte.png",
    preco_medio: "R$ 150,00",
    avaliacao: 4.5,
    endereco: "Av. Aeroporto, 200 - Bela Vista, Tibau do Sul - RN, 59178-000",
    categoria: { id: 4, nome: "Transporte" },
    tags: [
      { id: 10, nome: "Frota nova", descricao: "Carros modernos e revisados regularmente" },
      { id: 11, nome: "Atendimento rápido", descricao: "Processo de retirada e devolução simplificado" },
      { id: 12, nome: "Planos flexíveis", descricao: "Locações personalizadas para qualquer necessidade" },
    ],
    avaliacoes: [
      { id: 16, usuario: "Sofia", descricao: "Atendimento excelente e veículos em ótimo estado.", nota: 5 },
      { id: 17, usuario: "Pedro", descricao: "Preço justo, mas o carro poderia estar mais limpo.", nota: 4 },
      { id: 18, usuario: "Mariana", descricao: "Tudo muito prático, fiz a reserva pelo app e funcionou perfeito.", nota: 5 },
      { id: 19, usuario: "Eduardo", descricao: "Motorista para entrega super pontual e educado.", nota: 4.5 },
      { id: 20, usuario: "Vanessa", descricao: "Serviço rápido, fácil e confiável. Recomendo muito!", nota: 5 },
    ],
  },
];


export const cidadesMocadas: Cidade[] = [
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
