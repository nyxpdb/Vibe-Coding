import { seedDatabase } from './data/seedData.js';

// Executar o seed
seedDatabase().then(() => {
  console.log('Banco de dados populado com sucesso!');
  process.exit(0);
});