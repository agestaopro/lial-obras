// Lista das obras do portfólio.
// situacao: "Disponível", "Vendida" ou "Sob consulta"
// cidade: nome e sigla do estado, como "Recife, PE". Obra vendida: cidade para onde ela foi.
const OBRAS = [
  {"titulo": "Confluência", "data": "2026-06", "medidas": "60 × 60", "serie": "Encantaria", "tecnica": "", "situacao": "Disponível", "cidade": "São Paulo, SP", "foto": "img/confluencia.jpg", "largura": 967, "altura": 1164},
  {"titulo": "Biomórfica ficção", "data": "2026-05", "medidas": "80 × 60", "serie": "Encantaria", "tecnica": "", "situacao": "Vendida", "cidade": "São Paulo, SP", "foto": "img/biomorfica.jpg", "largura": 913, "altura": 1227},
  {"titulo": "Lânguidos Topográficos", "data": "2026-05", "medidas": "78 × 67", "serie": "Encantaria", "tecnica": "", "situacao": "Disponível", "cidade": "São Paulo, SP", "foto": "img/languidos.jpg", "largura": 938, "altura": 1201},
  {"titulo": "Encantaria", "data": "2026-04", "medidas": "100 × 80", "serie": "Encantaria", "tecnica": "", "situacao": "Disponível", "cidade": "Teresina, PI", "foto": "img/encantaria.jpg", "largura": 949, "altura": 1180},
  {"titulo": "A Ponte", "data": "2026-12", "medidas": "80 × 50", "serie": "Encantaria", "tecnica": "", "situacao": "Disponível", "cidade": "Teresina, PI", "foto": "img/ponte.jpg", "largura": 1213, "altura": 907},
  {"titulo": "Encontros Consonantais com a Morte", "data": "2025-09", "medidas": "80 × 69", "serie": "", "tecnica": "", "situacao": "Sob consulta", "cidade": "São Paulo, SP", "foto": "img/encontros.jpg", "largura": 966, "altura": 1129},
  {"titulo": "Flúidos", "data": "2026-09", "medidas": "86 × 67", "serie": "", "tecnica": "", "situacao": "Disponível", "cidade": "São Paulo, SP", "foto": "img/fluidos.jpg", "largura": 925, "altura": 1176},
  {"titulo": "Fel", "data": "2026-05", "medidas": "113 × 80", "serie": "", "tecnica": "", "situacao": "Disponível", "cidade": "São Paulo, SP", "foto": "img/fel.jpg", "largura": 883, "altura": 1221},
  {"titulo": "Geológica", "data": "2021-06", "medidas": "62 × 32", "serie": "", "tecnica": "", "situacao": "Disponível", "cidade": "São Paulo, SP", "foto": "img/geologica.jpg", "largura": 930, "altura": 1163},
  {"titulo": "Sempre-vivas", "data": "2023-05", "medidas": "91 × 61", "serie": "", "tecnica": "", "situacao": "Disponível", "cidade": "São Paulo, SP", "foto": "img/semprevivas.jpg", "largura": 933, "altura": 1167},
  {"titulo": "Peristáutica", "data": "2025-06", "medidas": "105 × 102", "serie": "", "tecnica": "", "situacao": "Disponível", "cidade": "São Paulo, SP", "foto": "img/peristautica.jpg", "largura": 1052, "altura": 1039},
  {"titulo": "Mantos para não cobrir ataúdes", "data": "2025-02", "medidas": "100 × 100", "serie": "", "tecnica": "", "situacao": "Disponível", "cidade": "Teresina, PI", "foto": "img/ataudes.jpg", "largura": 941, "altura": 1149},
  {"titulo": "Mantos Para Almas Frias", "data": "2025-05", "medidas": "165 × 65", "serie": "", "tecnica": "", "situacao": "Disponível", "cidade": "Teresina, PI", "foto": "img/almas.jpg", "largura": 898, "altura": 1207},
  {"titulo": "O Nidificador e a máquina de moer entranhas", "data": "2025-11", "medidas": "147 × 102", "serie": "", "tecnica": "", "situacao": "Disponível", "cidade": "Teresina, PI", "foto": "img/nidificador.jpg", "largura": 860, "altura": 1255},
  {"titulo": "Pequeno portal para a inexistência", "data": "2025-05", "medidas": "41 × 41", "serie": "", "tecnica": "", "situacao": "Vendida", "cidade": "Teresina, PI", "foto": "img/portal.jpg", "largura": 1027, "altura": 1053},
  {"titulo": "A Lápide", "data": "2025-03", "medidas": "45 × 35", "serie": "", "tecnica": "", "situacao": "Vendida", "cidade": "Teresina, PI", "foto": "img/lapide.jpg", "largura": 919, "altura": 1183},
  {"titulo": "Flagelo", "data": "2025-10", "medidas": "83 × 70", "serie": "", "tecnica": "", "situacao": "Disponível", "cidade": "Teresina, PI", "foto": "img/flagelo.jpg", "largura": 935, "altura": 1168}
];
