# Calculadora de CheckPoints - Gestão Escolar

Um aplicativo móvel "premium" desenvolvido para professores que desejam gerenciar as notas de CheckPoints de seus alunos de forma prática, moderna e em tempo real.

## 🚀 Sobre o Projeto

Este projeto foi criado como parte de um desafio de desenvolvimento mobile, utilizando as melhores práticas de **React Native** com **Expo Router** e integração total com o **Firebase**.

O aplicativo permite que o professor:
- Realize login seguro e cadastro de conta.
- Visualize sua lista de alunos cadastrados em tempo real.
- Adicione, edite nomes e gerencie três notas de CheckPoints por aluno.
- Tenha o cálculo automático da média com status instantâneo de **Aprovação** (Média ≥ 6.0).

---

## 🛠️ Tecnologias Utilizadas

- **Framework**: [Expo](https://expo.dev/) (React Native)
- **Navegação**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based Routing)
- **Linguagem**: [TypeScript](https://www.typescriptlang.org/)
- **Backend**: [Firebase](https://firebase.google.com/) (Authentication & Firestore Database)
- **Ícones**: [@expo/vector-icons](https://icons.expo.fyi/) (Ionicons)

---

## 🏗️ Estrutura de Pastas

```text
app/
├── aluno/           # Rota dinâmica para edição e notas
├── auth/            # Contexto de autenticação e sessão
├── components/      # Componentes de UI reutilizáveis (Botões, Inputs, Cards)
├── services/        # Configuração do Firebase
├── index.tsx        # Tela de Login e Cadastro
├── home.tsx         # Tela Principal (Lista de Alunos)
└── novo-aluno.tsx   # Tela de Cadastro de Aluno
```

---

## 🏁 Como Rodar o Projeto

Siga os passos abaixo para configurar o ambiente e executar o app:

### 1. Pré-requisitos
- Node.js instalado.
- Terminal configurado.

### 2. Instalação
No diretório raiz do projeto, instale as dependências necessárias:
```bash
npm install
```

### 3. Configuração do Firebase
Certifique-se de que suas credenciais estão corretas no arquivo:
`app/services/firebase.ts`

### 4. Executando o App
Inicie o servidor do Expo limpando o cache para garantir que as rotas localizadas funcionem corretamente:
```bash
npx expo start -c
ou npm start
```

- Pressione **w** para abrir no navegador.
- Ou escaneie o QR Code com o app **Expo Go** no seu celular.

---

## ✍️ Desenvolvido por Ranaldo Silva.


## Telas

1. Tela de Login e Cadastro
![alt text](image.png)

2. Tela Principal (Lista de Alunos)
![alt text](image-1.png)

3. Tela de Cadastro de Aluno
![alt text](image-2.png)

4. Tela de Gestão de Notas (Detalhes do Aluno)
![alt text](image-3.png)  