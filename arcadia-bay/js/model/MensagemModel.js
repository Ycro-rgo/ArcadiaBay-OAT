// MODEL: salva as mensagens de contato no banco.
const MensagemModel = {
  async enviar(mensagem) {
    if (!supabaseConfigurado) {
      throw new Error('Configure o Supabase para enviar a mensagem.');
    }

    const { error } = await banco
      .from('mensagens')
      .insert(mensagem);

    if (error) throw error;
  }
};
