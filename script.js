const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Ao sair da escola, você percebe uma grande quantidade de lixo espalhado pelas ruas e percebe que isso está ligado ao problema da poluição. Qual o primeiro pensamento? que saiu da escola você se depara com uma nova tecnologia, um chat que consegue responder todas as dúvidas que uma pessoa pode ter, ele também gera imagens e áudios hiper-realistas. Qual o primeiro pensamento?",
        alternativas: [
            {
                texto: "Isso é assustador!",
                afirmacao: "No início ficou preocupado com o impacto que a poluição pode causar no meio ambiente e na saúde das pessoas."
            },
            {
                texto: "Isso é um alerta importante!",
                afirmacao: "Quis saber como poderia ajudar a reduzir a poluição no seu dia a dia."
            }
        ]
    },
    {
        enunciado: "Na aula de ciências, a professora pede que você faça um trabalho sobre os impactos da poluição no meio ambiente e nas cidades. Qual atitude você toma?",
        alternativas: [
            {
                texto: "Pesquisa em sites de meio ambiente e em notícias para encontrar informações relevantes e explicar de forma clara no trabalho.",
                afirmacao: "Conseguiu reunir dados importantes sobre como a poluição afeta o planeta."
            },
            {
                texto: "Escreve o trabalho com base nas conversas que teve com colegas, algumas pesquisas e suas próprias reflexões sobre o tema.",
                afirmacao: "Sentiu mais facilidade em utilizar seus próprios recursos para organizar o trabalho."
            }
        ]
    },
    {
        enunciado: "Após a entrega do trabalho, a professora organizou um debate sobre como a poluição impacta a vida das pessoas e o futuro da sociedade. Nesse debate, como você se posiciona?",
        alternativas: [
            {
                texto: "Defende a ideia de que é possível reduzir a poluição com tecnologias sustentáveis e atitudes conscientes.",
                afirmacao: "Vem incentivando práticas sustentáveis e buscando soluções para diminuir a poluição."
            },
            {
                texto: "Mostra preocupação com as pessoas que sofrem mais diretamente com a poluição e defende ações de proteção e conscientização.",
                afirmacao: "Sua preocupação com as pessoas motivou a criar um grupo de estudos sobre saúde e meio ambiente para discutir soluções."
            }
        ]
    },
    {
        enunciado: "Ao final da discussão, você precisou criar uma imagem no computador que representasse sua visão sobre poluição. E agora?",
        alternativas: [
            {
                texto: "Notou que mesmo ferramentas simples podem transmitir mensagens importantes e decidiu compartilhar seus conhecimentos de design digital.",
                afirmacao: "Notou que mesmo ferramentas simples podem transmitir mensagens importantes e decidiu compartilhar seus conhecimentos de design digital."
            },
            {
                texto: "Criar uma imagem utilizando um gerador de imagens online.",
                afirmacao: "Acelerou o processo de criação e conseguiu compartilhar ideias visuais sobre poluição de forma criativa."
            }
        ]
    },
    {
        enunciado: "Você tem um trabalho em grupo de biologia sobre poluição para entregar na próxima semana. Uma pessoa do grupo trouxe um texto pronto da internet, mas ele está igual a um artigo já publicado. O que você faz?",
        alternativas: [
            {
                texto: "Acha que não tem problema usar o texto inteiro, já que foi difícil encontrar informações.",
                afirmacao: "Infelizmente, passou a copiar conteúdos prontos e percebeu que deixou de desenvolver suas próprias ideias sobre poluição."
            },
            {
                texto: "Decide revisar o texto, acrescentar suas próprias opiniões e adaptar com as reflexões do grupo.",
                afirmacao: "Percebeu que é importante usar informações como apoio, mas dar seu próprio ponto de vista para tornar o trabalho original e mais consciente."
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "No futuro";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();