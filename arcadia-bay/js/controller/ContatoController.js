// CONTROLLER: recebe o envio do formulário e chama Model e View.
const ContatoController = {
  iniciar() {
    const formulario = document.querySelector('#form-contato');
    if (!formulario) return;

    formulario.addEventListener('submit', evento => {
      this.enviar(evento);
    });
  },

  async enviar(evento) {
    evento.preventDefault();

    const mensagem = ContatoView.obterDadosFormulario();

    try {
      await MensagemModel.enviar(mensagem);
      ContatoView.mostrarMensagem('Mensagem enviada com sucesso!', 'sucesso');
      ContatoView.limparFormulario();
    } catch (erro) {
      ContatoView.mostrarMensagem(erro.message, 'erro');
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  ContatoController.iniciar();
});
