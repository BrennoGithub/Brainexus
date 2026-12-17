# Brainexus
Plataforma de cursos online desenvolvida como Trabalho de Conclusão de Curso (TCC) do IFRN Parnamirim. O projeto permite a gestão de conteúdo educativos, cadastro de alunos e professores e acompanhamento de progresso de aprendizagem em ambiente digital.

## Como executar o Brainexus

Para executar a aplicação localmente, é necessário iniciar o backend e o frontend em terminais separados.

### 1. Backend (Node.js + Express)

É preciso abrir o terminal na pasta `backend`:

```bash
cd backend
```

Instalar as dependências:

```bash
npm install
```

É configurado o arquivo `.env` com as informações de conexão do MySQL e a chave secreta JWT.

Iniciar o servidor:

```bash
npm start
```

O backend será executado na porta **3000**.

Para executar em modo de desenvolvimento, é utilizado:

```bash
npm run dev
```

### 2. Frontend (Angular)

Abrir outro terminal na pasta principal do projeto:

```bash
npm install
```

Iniciar a aplicação:

```bash
ng serve
```

Acessar a aplicação pelo navegador:

```text
http://localhost:4200
```

### 3. Banco de dados (MySQL)

O banco de ados utiliza um servidor MySQL.

As credenciais do banco de dados se encontram no arquivo `.env` localizado na pasta `backend`.

### Observações

- O backend utiliza Node.js, Express e MySQL.
- O frontend utiliza Angular.
- O backend e o frontend devem permanecer em execução em terminais separados.
- As portas padrão são `3000` para o backend e `4200` para o frontend.
