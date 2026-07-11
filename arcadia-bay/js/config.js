// Dados públicos do projeto Supabase.
const SUPABASE_URL = 'https://ferbeaszzroafiwausse.supabase.co';
const SUPABASE_KEY = 'sb_publishable_BIfpAbCXN68fxWvTjsB44Q_fAOTnJjN';

const supabaseConfigurado =
  !SUPABASE_URL.includes('COLE_AQUI') &&
  !SUPABASE_KEY.includes('COLE_AQUI');

const banco = supabaseConfigurado
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
  : null;
