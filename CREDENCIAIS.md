# 🔐 Credenciais de Acesso

## Sistema de Autenticação Mock

A aplicação Stack Digital atualmente utiliza um sistema de autenticação mock (simulado) para demonstração.

### Como Fazer Login

Para acessar a plataforma, você pode usar **qualquer e-mail e senha válidos**.

#### Exemplos:

```
E-mail: joao@stackdigital.com
Senha: 12345678
```

```
E-mail: usuario@exemplo.com
Senha: senha123
```

```
E-mail: teste@email.com
Senha: minhasenha
```

**Importante:** O sistema apenas valida se os campos não estão vazios. A autenticação real será implementada quando o backend for integrado.

## Dados do Usuário Mock

Após o login, você verá o perfil de:

- **Nome:** João Silva
- **E-mail:** joao@stackdigital.com
- **Nível:** 12
- **XP:** 2450
- **Aulas Concluídas:** 45

## Persistência de Sessão

Os dados de login são salvos no `localStorage` do navegador, então você permanecerá logado mesmo após fechar e reabrir o navegador.

### Para Fazer Logout:

1. Clique no botão "Sair" na sidebar
2. Ou limpe o localStorage manualmente no DevTools

## Próxima Versão

Na versão com backend integrado (Node.js + PostgreSQL), teremos:

- Sistema completo de cadastro e login
- Recuperação de senha por e-mail
- Autenticação JWT
- Validação de e-mail
- Autenticação em dois fatores
- Integração com OAuth (Google, Facebook, etc.)

