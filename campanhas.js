/* =====================================================================
   CAMPANHAS DA DRA. YÓRICA – um só ficheiro para as três páginas
   (campanha.html, dra-yorica.html e yorica.html)

   COMO LIGAR / DESLIGAR UMA CAMPANHA:
     1. No GitHub, abra este ficheiro (campanhas.js) e toque no lápis ✏️.
     2. Mude  ativa: true  para  ativa: false  (ou ao contrário).
     3. Toque em "Commit changes". Em 1 a 2 minutos o site fica atualizado.

   Mesmo ligada, uma campanha só funciona entre as suas datas
   (antes do início a página mostra a contagem e já deixa marcar).
   Desligar uma campanha não tira o preço a quem já marcou por ela.

   Datas no formato AAAA-MM-DD. Preço em meticais, sem pontos.
   ===================================================================== */

window.CAMPANHAS_DRA = [
  {
    codigo: "ano-novo-2027",                 // vai no link: yorica.html?campanha=ano-novo-2027
    ativa: true,                             // ← true = ligada · false = desligada
    nome: "Campanha de Ano Novo",
    datas: "4 a 15 de janeiro",
    inicio: "2027-01-04",
    fim: "2027-01-15",
    precoPlanoMensal: 3500,                  // preço normal: 7000
    titulo: "2027 começa <span>por si.</span>",   // o texto entre <span> fica amarelo
    fita: "PREÇO ESPECIAL DE ANO NOVO",
    motivo: "preço especial de Ano Novo",
    faixa: "Campanha de Ano Novo"            // texto da faixa na página da Dra.
  },
  {
    codigo: "fevereiro-2027",
    ativa: true,
    nome: "Campanha de fevereiro",
    datas: "25 de janeiro a 5 de fevereiro",
    inicio: "2027-01-25",
    fim: "2027-02-05",
    precoPlanoMensal: 3500,
    titulo: "Ainda vai a tempo <span>de começar.</span>",
    fita: "PREÇO ESPECIAL DE FEVEREIRO",
    motivo: "preço especial só até 5 de fevereiro",
    faixa: "Campanha de fevereiro"
  },
  {
    codigo: "marco-2027",
    ativa: true,
    nome: "Campanha de março",
    datas: "25 de fevereiro a 5 de março",
    inicio: "2027-02-25",
    fim: "2027-03-05",
    precoPlanoMensal: 3500,
    titulo: "O seu recomeço <span>é agora.</span>",
    fita: "PREÇO ESPECIAL DE MARÇO",
    motivo: "preço especial só até 5 de março",
    faixa: "Campanha de março"
  }
];
