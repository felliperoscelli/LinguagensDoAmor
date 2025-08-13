// Perguntas do teste das Linguagens do Amor
const questions = [
  {
    text: "1. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Gosto de receber palavras de afirmação", points: { A: 1 } },
      { text: "Gosto de receber abraços", points: { E: 1 } },
    ]
  },
  {
    text: "2. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Gosto de passar tempo a sós com alguém especial para mim", points: { B: 1 } },
      { text: "Sinto-me amada quando alguém me oferece ajuda prática", points: { D: 1 } },
    ]
  },
  {
    text: "3. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Gosto quando ganho presentes", points: { C: 1 } },
      { text: "Gosto de visitas sem pressa com amigos e entes queridos", points: { B: 1 } },
    ]
  },
  {
    text: "4. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Sinto-me amado quando as pessoas fazem coisas para ajudar-me", points: { D: 1 } },
      { text: "Sinto-me amado quando as pessoas me tocam", points: { E: 1 } },
    ]
  },
  {
    text: "5. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Sinto-me amado quando alguém que amo ou admiro me rodeia com o braço", points: { E: 1 } },
      { text: "Sinto-me amado quando recebo um presente de alguém que amo e admiro", points: { C: 1 } },
    ]
  },
  {
    text: "6. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Gosto de sair com amigos e entes queridos", points: { B: 1 } },
      { text: "Gosto de bater palma com palma ou ficar de mãos dadas com pessoas especiais para mim", points: { E: 1 } },
    ]
  },
  {
    text: "7. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Símbolos visíveis de amor (presentes) são importantes para mim", points: { C: 1 } },
      { text: "Sinto-me amado quando as pessoas me afirmam", points: { A: 1 } },
    ]
  },
  {
    text: "8. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Gosto de sentar perto das pessoas a quem aprecio", points: { E: 1 } },
      { text: "Gosto de que me digam que sou atraente/bonito", points: { A: 1 } },
    ]
  },
  {
    text: "9. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Gosto de passar tempo com amigos e entes queridos", points: { B: 1 } },
      { text: "Gosto de receber presentinhos de amigos e entes queridos", points: { C: 1 } },
    ]
  },
  {
    text: "10. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Palavras de aceitação são importantes para mim", points: { A: 1 } },
      { text: "Sei que alguém me ama quando ele me ajuda", points: { D: 1 } },
    ]
  },
  {
    text: "11. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Gosto de estar junto e fazer coisas com amigos e entes queridos", points: { B: 1 } },
      { text: "Gosto quando me dizem palavras bondosas", points: { A: 1 } },
    ]
  },
  {
    text: "12. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "O que a pessoa faz me afeta mais que aquilo que ela diz", points: { D: 1 } },
      { text: "Os abraços me fazem sentir participante e apreciado", points: { E: 1 } },
    ]
  },
  {
    text: "13. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Aprecio o louvor e tento evitar as criticas", points: { A: 1 } },
      { text: "Vários presentes pequenos significam mais para mim que um grande", points: { C: 1 } },
    ]
  },
  {
    text: "14. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Sinto-me íntimo de alguém quando estamos conversando ou fazendo coisas juntos", points: { B: 1 } },
      { text: "Sinto-me mais perto dos amigos e entes queridos quando eles me tocam com frequência", points: { E: 1 } },
    ]
  },
  {
    text: "15. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Gosto que as pessoas elogiem minhas realizações", points: { A: 1 } },
      { text: "Sei que as pessoas me amam quando fazem coisas para mim que si mesma não apreciam", points: { D: 1 } },
    ]
  },
  {
    text: "16. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Gosto de ser tocado quando amigos e entes queridos passam perto de mim", points: { E: 1 } },
      { text: "Gosto quando as pessoas me ouvem e mostram interesse genuíno no que estou dizendo", points: { B: 1 } },
    ]
  },
  {
    text: "17. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Sinto-me amado quando amigos e entes queridos me ajudam nos trabalhos e projetos", points: { D: 1 } },
      { text: "Gosto realmente de receber presentes de amigos e entes queridos", points: { C: 1 } },
    ]
  },
  {
    text: "18. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Gosto que as pessoas elogiam minha aparência", points: { A: 1 } },
      { text: "Sinto-me amado quando as pessoas tomam tempo para entender meus sentimentos", points: { B: 1 } },
    ]
  },
  {
    text: "19. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Sinto-me seguro quando uma pessoa especial toca em mim", points: { E: 1 } },
      { text: "Atos de serviço fazem com que me sinta amado", points: { D: 1 } },
    ]
  },
  {
    text: "20. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Aprecio as muitas coisas que as pessoas especiais fazem para mim", points: { D: 1 } },
      { text: "Gosto de receber presentes que pessoas especiais fazem para mim", points: { C: 1 } },
    ]
  },
  {
    text: "21. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Aprecio realmente o sentimento que tenho quando alguém me dá total atenção", points: { B: 1 } },
      { text: "Aprecio realmente o sentimento que tenho quando alguém me presta algum ato de serviço", points: { D: 1 } },
    ]
  },
  {
    text: "22. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Sinto-me amado quando uma pessoa comemora meu aniversário com um presente", points: { C: 1 } },
      { text: "Sinto-me amado quando uma pessoa comemora meu aniversário com palavras significativas", points: { A: 1 } },
    ]
  },
  {
    text: "23. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Sei o que a pessoa está pensando de mim quando me dá um presente", points: { C: 1 } },
      { text: "Sinto-me amado quando a pessoa me ajuda nas tarefas diárias", points: { D: 1 } },
    ]
  },
  {
    text: "24. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Aprecio quando alguém ouve com paciência e não me interrompe", points: { B: 1 } },
      { text: "Aprecio quando alguém se lembra de dias especiais com um presente", points: { C: 1 } },
    ]
  },
  {
    text: "25. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Gosto de saber que os entes queridos estão preocupados em ajudar-me nas tarefas diárias", points: { D: 1 } },
      { text: "Gosto de fazer viagens longas com alguém que é especial para mim", points: { B: 1 } },
    ]
  },
  {
    text: "26. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Gosto de beijar ou ser beijado por pessoa de minha intimidade", points: { E: 1 } },
      { text: "Receber um presente sem qualquer razão especial me deixa contente", points: { C: 1 } },
    ]
  },
  {
    text: "27. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Gosto que me digam que sou querido", points: { A: 1 } },
      { text: "Gosto que a pessoa olhe para mim enquanto falamos", points: { B: 1 } },
    ]
  },
  {
    text: "28. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Presentes de um amigo ou ente querido são sempre especiais para mim", points: { C: 1 } },
      { text: "Sinto-me bem quando um amigo ou ente querido me toca", points: { E: 1 } },
    ]
  },
  {
    text: "29. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Sinto-me amado quando alguém faz com entusiasmo o que pedi", points: { D: 1 } },
      { text: "Sinto-me amado quando dizem quanto me apreciam", points: { A: 1 } },
    ]
  },
  {
    text: "30. Escolha a alternativa que mais se aplica a você",
    choices: [
      { text: "Preciso ser tocado todos os dias", points: { E: 1 } },
      { text: "Preciso de palavras de afirmação todos os dias", points: { A: 1 } },
    ]
  }
];

// Estado do teste
let currentQuestion = 0;
let scores = { A: 0, B: 0, C: 0, D: 0, E: 0 };
let showResults = false;

// Mapeamento das linguagens
const languageMap = {
    A: 'Palavras de Afirmação',
    B: 'Tempo de Qualidade',
    C: 'Receber Presentes',
    D: 'Atos de Serviço',
    E: 'Toque Físico'
};

// Função para mostrar uma página específica
function showPage(pageId) {
    // Esconder todas as páginas
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    // Mostrar a página solicitada
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Se for a página do teste, inicializar o teste
    if (pageId === 'teste-linguagens-do-amor') {
        initializeTest();
    }
}

// Função para inicializar o teste
function initializeTest() {
    currentQuestion = 0;
    scores = { A: 0, B: 0, C: 0, D: 0, E: 0 };
    showResults = false;
    
    document.getElementById('test-content').style.display = 'block';
    document.getElementById('results-content').style.display = 'none';
    
    displayCurrentQuestion();
}

// Função para exibir a pergunta atual
function displayCurrentQuestion() {
    const questionContainer = document.getElementById('question-container');
    const questionCounter = document.getElementById('question-counter');
    const questionText = document.getElementById('question-text');
    
    questionCounter.textContent = `Pergunta ${currentQuestion + 1} de ${questions.length}`;
    questionText.textContent = questions[currentQuestion].text;
    
    questionContainer.innerHTML = '';
    
    questions[currentQuestion].choices.forEach((choice, index) => {
        const button = document.createElement('button');
        button.className = 'choice-button';
        button.textContent = choice.text;
        button.onclick = () => handleChoiceClick(choice.points);
        questionContainer.appendChild(button);
    });
}

// Função para lidar com a resposta selecionada
function handleChoiceClick(points) {
    // Atualizar pontuações
    for (const key in points) {
        scores[key] += points[key];
    }
    
    const nextQuestion = currentQuestion + 1;
    
    if (nextQuestion < questions.length) {
        currentQuestion = nextQuestion;
        displayCurrentQuestion();
    } else {
        showTestResults();
    }
}

// Função para exibir os resultados
function showTestResults() {
    document.getElementById('test-content').style.display = 'none';
    document.getElementById('results-content').style.display = 'block';
    
    // Determinar linguagem predominante
    const dominantLanguage = getDominantLanguage();
    document.getElementById('dominant-language').textContent = `Sua Linguagem do Amor Principal: ${dominantLanguage}`;
    
    // Criar gráfico
    createChart();
}

// Função para obter a linguagem predominante
function getDominantLanguage() {
    const maxScore = Math.max(scores.A, scores.B, scores.C, scores.D, scores.E);
    
    for (const key in scores) {
        if (scores[key] === maxScore) {
            return languageMap[key];
        }
    }
    
    return 'Empate entre linguagens';
}

// Função para criar o gráfico de barras
function createChart() {
    const chartContainer = document.getElementById('chart-container');
    const total = scores.A + scores.B + scores.C + scores.D + scores.E;
    
    const data = [
        { label: 'Palavras de Afirmação', value: scores.A, class: 'palavras' },
        { label: 'Tempo de Qualidade', value: scores.B, class: 'tempo' },
        { label: 'Receber Presentes', value: scores.C, class: 'presentes' },
        { label: 'Atos de Serviço', value: scores.D, class: 'servico' },
        { label: 'Toque Físico', value: scores.E, class: 'toque' }
    ];
    
    chartContainer.innerHTML = '';
    
    data.forEach(item => {
        const percentage = total > 0 ? (item.value / total) * 100 : 0;
        
        const barContainer = document.createElement('div');
        barContainer.className = 'chart-bar';
        
        const label = document.createElement('div');
        label.className = 'chart-label';
        label.innerHTML = `<span>${item.label}</span><span>${item.value} (${percentage.toFixed(1)}%)</span>`;
        
        const progress = document.createElement('div');
        progress.className = 'chart-progress';
        
        const fill = document.createElement('div');
        fill.className = `chart-fill ${item.class}`;
        fill.style.width = '0%';
        
        progress.appendChild(fill);
        barContainer.appendChild(label);
        barContainer.appendChild(progress);
        chartContainer.appendChild(barContainer);
        
        // Animar a barra
        setTimeout(() => {
            fill.style.width = `${percentage}%`;
        }, 100 + (data.indexOf(item) * 200));
    });
}

// Inicializar a aplicação
document.addEventListener('DOMContentLoaded', function() {
    showPage('home-page');
});

