// MENU (celular)
function abrirMenu() {
  document.getElementById('menu').classList.toggle('hidden');
}

// FILTRO DAS DICAS (guia.html)
function filtrar(perfil) {
  var dicas = document.getElementsByClassName('dica');
  for (var i = 0; i < dicas.length; i++) {
    if (perfil == 'todos' || dicas[i].getAttribute('data-perfil') == perfil) {
      dicas[i].style.display = 'block';
    } else {
      dicas[i].style.display = 'none';
    }
  }
}

// QUIZ (quiz.html)
var perguntas = [
  {
    texto: 'Qual o principal risco de usar o celular ao dirigir?',
    opcoes: ['Gasta bateria', 'Tira a atenção da via', 'Só é perigoso em alta velocidade', 'Não atrapalha no viva-voz'],
    certa: 1,
    explicacao: 'Olhar ou digitar tira os olhos da via.'
  },
  {
    texto: 'Se a velocidade dobra, o que acontece com a distância para frear?',
    opcoes: ['Dobra', 'Fica igual', 'Fica umas 4 vezes maior', 'Diminui'],
    certa: 2,
    explicacao: 'A distância para frear cresce com o quadrado da velocidade.'
  },
  {
    texto: 'Qual a atitude mais segura sobre bebida e direção?',
    opcoes: ['Beber pouco e ir devagar', 'Tomar café antes', 'Se beber, não dirigir', 'Dirigir só perto de casa'],
    certa: 2,
    explicacao: 'Mesmo pouco álcool reduz os reflexos e a atenção.'
  },
  {
    texto: 'Como manter distância segura do carro da frente?',
    opcoes: ['Regra dos 3 segundos', 'Ficar bem colado', 'Seguir o carro de trás', 'Não precisa'],
    certa: 0,
    explicacao: 'Conte pelo menos 3 segundos entre o carro da frente e você.'
  },
  {
    texto: 'Como o pedestre deve atravessar a rua?',
    opcoes: ['Entre dois carros parados', 'Correndo', 'Na faixa, olhando os dois lados', 'Olhando o celular'],
    certa: 2,
    explicacao: 'Use a faixa e olhe para os dois lados antes de atravessar.'
  }
];

var atual = 0;
var pontos = 0;

function mostrarPergunta() {
  var p = perguntas[atual];
  document.getElementById('contador').innerHTML = 'Pergunta ' + (atual + 1) + ' de ' + perguntas.length;
  document.getElementById('pergunta').innerHTML = p.texto;
  document.getElementById('opA').innerHTML = p.opcoes[0];
  document.getElementById('opB').innerHTML = p.opcoes[1];
  document.getElementById('opC').innerHTML = p.opcoes[2];
  document.getElementById('opD').innerHTML = p.opcoes[3];

  var radios = document.getElementsByName('resp');
  for (var i = 0; i < radios.length; i++) {
    radios[i].checked = false;
  }

  document.getElementById('explicacao').style.display = 'none';
  document.getElementById('enviar').style.display = 'inline-block';
  document.getElementById('proxima').style.display = 'none';
  document.getElementById('barra').style.width = (atual * 20) + '%';
}

function enviarResposta() {
  var radios = document.getElementsByName('resp');
  var escolhida = -1;
  for (var i = 0; i < radios.length; i++) {
    if (radios[i].checked) {
      escolhida = i;
    }
  }

  if (escolhida == -1) {
    alert('Escolha uma alternativa!');
    return;
  }

  var p = perguntas[atual];
  var texto = '';
  if (escolhida == p.certa) {
    pontos = pontos + 1;
    texto = 'Acertou! ';
  } else {
    texto = 'Errou. ';
  }

  document.getElementById('explicacao').innerHTML = texto + p.explicacao;
  document.getElementById('explicacao').style.display = 'block';
  document.getElementById('enviar').style.display = 'none';
  document.getElementById('proxima').style.display = 'inline-block';
}

function proximaPergunta() {
  atual = atual + 1;
  if (atual < perguntas.length) {
    mostrarPergunta();
  } else {
    document.getElementById('contador').innerHTML = 'Fim do quiz';
    document.getElementById('pergunta').innerHTML = 'Você acertou ' + pontos + ' de ' + perguntas.length;
    document.getElementById('opcoes').style.display = 'none';
    document.getElementById('explicacao').style.display = 'none';
    document.getElementById('proxima').style.display = 'none';
    document.getElementById('barra').style.width = '100%';
  }
}

// só inicia o quiz se estiver na página do quiz
if (document.getElementById('pergunta')) {
  mostrarPergunta();
}
