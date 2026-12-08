# 💰 Minha Carteira — Dashboard de Finanças Pessoais

Aplicação web desenvolvida em **React + TypeScript + Vite** para controle e visualização de finanças pessoais (entradas, saídas, saldo mensal, histórico anual e proporção entre gastos recorrentes e eventuais).

> **Objetivo do Repositório:** Projeto estruturado com foco em **boas práticas de engenharia frontend, responsividade, documentação funcional e garantia de qualidade (QA)** utilizando **Vitest** e **React Testing Library**.

---

## 📋 Índice

- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura e Estrutura de Pastas](#-arquitetura-e-estrutura-de-pastas)
- [Regras de Negócio Documentadas](#-regras-de-negócio-documentadas)
- [Estratégia de QA e Pirâmide de Testes](#-estratégia-de-qa-e-pirâmide-de-testes)
- [Matriz de Casos de Teste (BDD)](#-matriz-de-casos-de-teste-bdd)
- [Bugs Identificados e Resolvidos durante o QA](#-bugs-identificados-e-resolvidos-durante-o-qa)
- [Como Executar o Projeto e os Testes](#-como-executar-o-projeto-e-os-testes)

---

## 🛠 Tecnologias Utilizadas

- **Core:** React, TypeScript, Vite
- **Roteamento:** React Router DOM (v6+)
- **Visualização de Dados:** Recharts (`PieChart`, `LineChart`, `BarChart`, `ResponsiveContainer`)
- **Qualidade & Testes:** Vitest, React Testing Library, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`

---

## 📂 Arquitetura e Estrutura de Pastas

```text
src/
├── assets/          # Ícones e ilustrações SVG (logo, happy, sad, moedas)
├── components/      # Componentes reutilizáveis isolados (TSX + CSS)
│   ├── Aside/       # Menu lateral fixo no desktop e drawer responsivo no mobile
│   ├── BarChartBox/ # Gráfico de barras (Recorrentes vs. Eventuais)
│   ├── Button/      # Botão estilizado tipado
│   ├── Content/     # Área principal de conteúdo
│   ├── ContentHeader/ # Cabeçalho de página com filtros
│   ├── HistoryBox/  # Gráfico de linha (Histórico anual de entradas e saídas)
│   ├── Input/       # Campo de formulário tipado
│   ├── Layout/      # Grid principal da aplicação (AS, MH, CT)
│   ├── MainHeader/  # Barra superior com saudação e seletor de tema
│   ├── MessageBox/  # Card dinâmico de feedback financeiro
│   ├── PieChart/    # Gráfico de pizza (Relação percentual Entradas vs. Saídas)
│   ├── SelectInput/ # Seletor dinâmico de mês e ano
│   └── WalletBox/   # Cards de resumo financeiro (Saldo, Entradas, Saídas)
├── hooks/           # Context API (auth.tsx para gerenciamento de sessão)
├── pages/           # Páginas da aplicação (DashBoard, Lista, SignIn)
├── repositories/    # Massa de dados estruturada (gains.ts e expenses.ts)
├── routes/          # Separação entre rotas públicas (AuthRoutes) e privadas (AppRoutes)
├── utils/           # Funções puras (formatCurrency, formatDate, months)
└── setupTests.ts    # Configuração global dos matchers do jest-dom
```

---

## 📐 Regras de Negócio Documentadas

1. **Autenticação e Persistência de Sessão (`RN01`):**
   - O acesso ao painel exige autenticação via formulário (`SignIn`).
   - Ao validar credenciais válidas, a flag `@minha-carteira:logged` é persistida no `localStorage`, liberando as rotas privadas (`AppRoutes`).
   - O acionamento de **Sair (`signOut`)** limpa a chave do `localStorage` e redireciona imediatamente para a tela de login.

2. **Cálculo de Indicadores Mensais (`RN02`):**
   - **Total de Entradas:** Soma de todos os registros de `gains` filtrados pelo mês e ano selecionados.
   - **Total de Saídas:** Soma de todos os registros de `expenses` filtrados pelo mês e ano selecionados.
   - **Saldo (`totalBalance`):** Calculado dinamicamente por `totalGains - totalExpenses`.

3. **Feedback Contextual no `MessageBox` (`RN03`):**
   - `Saldo > 0`: Exibe feedback positivo (*"Muito Bem! Sua carteira está positiva!"*).
   - `Saldo < 0`: Exibe alerta preventivo (*"Cuidado com as despesas! Sua carteira está negativa!"*).
   - `Saldo === 0`: Exibe aviso neutro (*"Ufa! Neste mês, você gastou exatamente o que ganhou."*).

4. **Classificação de Frequência (`RN04`):**
   - Movimentações são categorizadas em **Recorrentes** (contas fixas/salário) e **Eventuais** (gastos esporádicos/freelances), exibindo a distribuição percentual por valor financeiro nos gráficos de barra (`BarChartBox`).

---

## 🧪 Estratégia de QA e Pirâmide de Testes

A suíte de testes foi desenhada seguindo a **Pirâmide de Testes**, priorizando feedback rápido e confiabilidade nas regras críticas:

- **Testes Unitários (`src/utils/formatCurrency.test.ts`):**
  - Validação de funções puras isoladas (`Intl.NumberFormat` em `pt-BR`), cobrindo valores positivos, zero e valores negativos sem efeitos colaterais.
- **Testes de Integração (`src/pages/SignIn.test.tsx`):**
  - Validação da comunicação real entre interface (`SignIn`), gerenciamento de estado global (`AuthProvider`) e armazenamento do navegador (`localStorage`), simulando interações reais do usuário via `userEvent`.
- **Testes Exploratórios e Responsividade:**
  - Validação manual de quebras de layout em viewports Mobile (`375px` / `420px`), Tablet (`768px`) e Desktop (`1366px+`).

---

## 📊 Matriz de Casos de Teste (BDD)

| ID | Cenário | Dado (Pré-condição) | Quando (Ação) | Então (Resultado Esperado) | Status |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **CT-01** | Formatação monetária positiva | Um valor numérico `1500.5` | A função `formatCurrency` é executada | Deve retornar `"R$ 1.500,50"` | ✅ Automatizado |
| **CT-02** | Formatação monetária zerada | O valor numérico `0` | A função `formatCurrency` é executada | Deve retornar `"R$ 0,00"` | ✅ Automatizado |
| **CT-03** | Formatação monetária negativa | Um valor negativo `-250.75` | A função `formatCurrency` é executada | Deve retornar `"-R$ 250,75"` | ✅ Automatizado |
| **CT-04** | Login com credenciais válidas | Usuário na tela de `SignIn` deslogado | Preenche e-mail/senha válidos e clica em **Acessar** | Salva `@minha-carteira:logged = "true"` no `localStorage` e libera o Dashboard | ✅ Automatizado |
| **CT-05** | Login com credenciais inválidas | Usuário na tela de `SignIn` deslogado | Preenche e-mail/senha incorretos e clica em **Acessar** | Exibe alerta `"Senha ou usuário inválidos!"` e mantém `localStorage` vazio | ✅ Automatizado |
| **CT-06** | Filtro dinâmico por Ano e Mês | Usuário autenticado no `DashBoard` | Altera o `SelectInput` de Ano ou Mês | Recalcula `WalletBox`, `PieChart`, `HistoryBox` e `BarChartBox` conforme o período | ✅ Validado |
| **CT-07** | Menu Drawer em dispositivos móveis | Resolução de tela `<= 600px` | Clica no botão hamburguer no canto superior esquerdo | Expande o `Aside` sobre a tela e alterna o ícone para fechar (`X`) | ✅ Validado |

---

## 🐛 Bugs Identificados e Resolvidos durante o QA

Durante os ciclos de teste e revisão de código, foram identificados e corrigidos os seguintes defeitos:

1. **Deslocamento de Fuso Horário em Datas ISO (`Timezone Offset`):**
   - *Sintoma:* Registros datados no dia `01` do mês (ex: `"2026-01-01"`) eram interpretados em UTC e convertidos para o último dia do mês anterior no fuso `UTC-3`, omitindo valores nos filtros mensais.
   - *Correção:* Extração explícita de ano/mês da string de data (`split('-')`), eliminando dependência do fuso local do navegador.
2. **Conflito de Tipagem na Comparação de Filtros (`number` vs `string`):**
   - *Sintoma:* Valores selecionados via `<select>` retornavam como `string`, causando falha silenciosa na comparação estrita (`===`) com o retorno numérico de `Date.getFullYear()`.
   - *Correção:* Normalização explícita com `Number(yearSelected)` e `Number(monthSelected)`.
3. **Inconsistência de Case-Sensitivity em Seletor CSS Responsivo:**
   - *Sintoma:* Em viewports abaixo de `600px`, o grid principal mantinha a coluna lateral de `250px` devido à divergência entre `.main-Layout` e `.main-layout`.
   - *Correção:* Padronização do seletor `.main-Layout` na media query e ajuste do `Aside` para modo overlay (`position: fixed`).

---

## 🚀 Como Executar o Projeto e os Testes

### Pré-requisitos
- Node.js (v18 ou superior)
- npm

### Instalação e Execução
```bash
# 1. Clone o repositório
git clone <URL_DO_SEU_REPOSITORIO>

# 2. Acesse a pasta do projeto
cd Aplicativo-de-Finan-as-Pessoais

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

### Executando a Suíte de Testes (Vitest)
```bash
# Roda os testes unitários e de integração em modo watch
npm test

# Roda todos os testes uma única vez (ideal para pipelines de CI/CD)
npx vitest run
```

