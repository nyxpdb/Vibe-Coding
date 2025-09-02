import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

// Rotas
import appointmentRoutes from './routes/appointmentRoutes.js';
import doctorRoutes from './routes/doctorRoutes.js';
import specialtyRoutes from './routes/specialtyRoutes.js';

// Configuração
import corsOptions from './config/corsConfig.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(morgan('dev'));

// Conexão com o MongoDB (comentado até configurar o banco de dados)
// mongoose.connect(process.env.MONGODB_URI)
//   .then(() => console.log('Conectado ao MongoDB'))
//   .catch(err => console.error('Erro ao conectar ao MongoDB:', err));

// Rotas
app.use('/api/appointments', appointmentRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/specialties', specialtyRoutes);

// Rota padrão
app.get('/', (req, res) => {
  res.json({ message: 'API MedEase funcionando!' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

export default app;