// VIEW: lê e atualiza os elementos da página de contato.
const ContatoView = {
  obterDadosFormulario() {
    const formulario = document.querySelector('#form-contato');

    return {
      nome: formulario.nome.value.trim(),
      email: formulario.email.value.trim(),
      assunto: formulario.assunto.value.trim(),
      mensagem: formulario.mensagem.value.trim()
    };
  },

  limparFormulario() {
    document.querySelector('#form-contato').reset();
  },

  mostrarMensagem(texto, tipo = '') {
    const aviso = document.querySelector('#aviso');
    aviso.textContent = texto;
    aviso.className = `aviso ${tipo}`;
  }
};
