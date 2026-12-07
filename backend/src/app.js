
import express from 'express';
import cors from 'cors';
import { logger } from './middleware/logger.js';
import { errorHandler } from './middleware/errorHandler.js';
import usuariosRouter from './routes/usuarios.js';
import projetosRouter from './routes/projetos.js';

const app = express();

app.use(cors({
  origin: [
    'http://localhost:5500',
    'http://127.0.0.1:5500',
  ],
}));

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
  res.json({ mensagem: 'TaskFlow API funcionando!' });
});

app.use('/usuarios', usuariosRouter);
app.use('/projetos', projetosRouter);

app.use((req, res, next) => {
  next(Object.assign(new Error('Rota não encontrada'), { status: 404 }));
});

app.use(errorHandler);

export default app;
