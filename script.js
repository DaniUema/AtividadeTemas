function selecionarTema() {
    const escolha = parseInt(document.getElementById('tema').value);
    let mensagem = '';

    switch(escolha) {
      case 1:
        mensagem = 'Você escolheu Tecnologia!';
        break;
      case 2:
        mensagem = 'Você escolheu História!';
        break;
      case 3:
        mensagem = 'Você escolheu Turismo!';
        break;
      case 4:
        mensagem = 'Você escolheu Conhecimentos Gerais!';
        break;
      default:
        mensagem = null;
    }

    const resultado = document.getElementById('resultadoTema');
    if (mensagem) {
      resultado.textContent = mensagem + ' Continue explorando e desenvolvendo suas habilidades nessa área!';
    } else {
      resultado.textContent = 'Opção inválida, por favor escolha um número entre 1 e 4.';
    }
  }