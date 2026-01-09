"# Angola Connect Backend

Backend para o sistema Angola Connect, um sistema governamental desenvolvido com Node.js, Express, Prisma e PostgreSQL.

## Tecnologias

- **Node.js** com **TypeScript**
- **Express.js** para API REST
- **Prisma** como ORM para PostgreSQL
- **JWT** para autenticação
- **bcrypt** para hash de senhas
- **Zod** para validação de dados
- **Jest** + **Supertest** para testes

## Instalação

1. Clone o repositório
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Configure as variáveis de ambiente:
   - Copie `.env.example` para `.env`
   - Preencha `DATABASE_URL`, `JWT_SECRET` e `PORT`
4. Execute as migrações do Prisma:
   ```bash
   npx prisma migrate dev
   ```
5. Gere o cliente Prisma:
   ```bash
   npx prisma generate
   ```

## Executando

### Desenvolvimento
```bash
npm run dev
```

### Produção
```bash
npm start
```

### Testes
```bash
npm test
```

## API Endpoints

### Autenticação
- `POST /governments/register` - Registrar governo
- `POST /governments/login` - Login governo

### Municípios (requer autenticação)
- `POST /municipalities` - Criar município
- `GET /municipalities` - Listar municípios do governo

### Posts (requer autenticação)
- `GET /posts` - Listar todos os posts
- `POST /posts/nova-postagem` - Criar post

## Estrutura de Resposta da API

Todas as respostas seguem o padrão:

### Sucesso
```json
{
  "success": true,
  "message": "Descrição da operação",
  "data": { ... }
}
```

### Erro
```json
{
  "success": false,
  "message": "Mensagem de erro",
  "error": "DETALHE_TECNICO"
}
```

## Testes

Os testes cobrem:
- Registro e login de governos
- Criação e listagem de municípios
- Criação e listagem de posts
- Validações de entrada
- Autenticação e autorização

## Segurança

- Senhas hasheadas com bcrypt
- Tokens JWT para autenticação
- Validação de entrada com Zod
- Middleware de autenticação para rotas protegidas
- Não exposição de dados sensíveis

## Desenvolvimento

O código está organizado em:
- `controllers/` - Lógica HTTP
- `services/` - Lógica de negócio
- `routes/` - Definição de rotas
- `middlewares/` - Middlewares customizados
- `lib/` - Utilitários e configurações" 
