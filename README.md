# Orbis Desenvolvimento Profissional

Portal de vagas e desenvolvimento de carreira para Catanduva e região. É um projeto acadêmico do SENAI Catanduva.

> As vagas são demonstrativas. Os dados de usuários (cadastro, perfil, candidaturas) ficam salvos **apenas no navegador** (localStorage), sem servidor.

## Como rodar

O site é estático (HTML, CSS e JavaScript puro). Ele não precisa de build nem de dependências.

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

Também dá para abrir o `index.html` direto no navegador.

**Conta de demonstração:** na tela de login, clique em **“Explorar com uma conta de demonstração”** (demo@orbis.com.br / Demo@2026).

## Funcionalidades

**Candidatos**
- Busca de vagas com filtros (cidade, área, nível, modalidade, data, salário, PcD), ordenação, paginação, visualização em grade ou lista e filtros na URL
- Página de vaga com compatibilidade com o perfil, candidatura, vagas salvas, compartilhamento, denúncia e vagas similares
- Cadastro em 2 etapas, login com limite de tentativas, recuperação de senha e senhas com hash SHA-256 + salt
- Painel com indicadores, recomendações, alertas de vagas e notificações
- Candidaturas com linha do tempo de status
- Perfil completo (foto, experiências, formação, idiomas, habilidades, currículo em PDF) e currículo pronto para imprimir/salvar em PDF
- Configurações: troca de e-mail e senha, tema claro/escuro, exportação de dados (LGPD) e exclusão de conta

**Desenvolvimento**
- Diagnóstico de orientação de carreira com plano e vagas recomendadas
- Trilha de 20 habilidades com plano pessoal e progresso
- Preparação para entrevistas com checklist, guia de perguntas e simulador com avaliação das respostas
- Blog de conteúdos

**Empresas**
- Diretório de empresas com avaliações e vagas abertas
- Página “Para empresas” com planos e formulário de contato comercial

**Acessibilidade**
- Ajuste de fonte, alto contraste, destaque de links, espaçamento, cursor grande, redução de movimento e filtros para daltonismo
- Leitura em voz alta, VLibras, navegação por teclado e link “pular para o conteúdo”

## Estrutura

```
*.html                 páginas (geradas com cabeçalho e rodapé comuns)
assets/css/main.css    design system e estilos
assets/js/boot.js      aplica tema e acessibilidade antes da renderização
assets/js/app.js       núcleo: utilitários, autenticação, layout, widgets
assets/js/data-*.js    vagas, empresas, artigos, FAQ e equipe
assets/js/pages/*.js   script de cada página
assets/img/            logos das empresas e marca
docs/                  manual e referências visuais
```

### Adicionar uma vaga
Inclua um objeto em `ORBIS_DATA.jobs` (`assets/js/data-jobs.js`) seguindo o formato das demais. Use em `company` o `slug` de uma empresa de `ORBIS_DATA.companies`.

## Equipe
- Ana Lívia: CEO e gerente de projetos
- Isadora: front-end e UX
- Caroline: marketing
- José Pietro: back-end e banco de dados
