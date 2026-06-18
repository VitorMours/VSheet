import express from 'express';
import helmet from 'helmet';

/**
 * Criação da instância da aplicação Express.
 * Configuramos aqui os middlewares globais para segurança e logs.
 */
const app = express();

// Middleware de segurança: Adiciona vários headers HTTP de segurança
app.use(helmet());

// Middleware de logs: Monitora as requisições no console

// Middleware para interpretar JSON no corpo das requisições
app.use(express.json());

// Rota de saúde para verificar se a API está no ar
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

/**
 * Aqui você poderá importar suas rotas principais no futuro, ex:
 * import { router } from './routes';
 * app.use('/api', router);
 */



app.listen(3000, () => {});
