// Inicialização exclusiva para desenvolvimento local.
import app from './app';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor Ponto Vital rodando em http://localhost:${PORT}`);
});
