// MODEL: cuida da autenticação do usuário administrativo.
const UsuarioModel = {
  async obterSessao() {
    if (!supabaseConfigurado) return null;

    const { data, error } = await banco.auth.getSession();
    if (error) throw error;
    return data.session;
  },

  async entrar(email, senha) {
    const { data, error } = await banco.auth.signInWithPassword({
      email,
      password: senha
    });

    if (error) throw error;
    return data.user;
  },

  async cadastrar(email, senha) {
    const { data, error } = await banco.auth.signUp({
      email,
      password: senha
    });

    if (error) throw error;
    return data.user;
  },

  async sair() {
    const { error } = await banco.auth.signOut();
    if (error) throw error;
  }
};
