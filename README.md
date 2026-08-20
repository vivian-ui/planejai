# Planej.ai - Educador Financeiro Inteligente

O **Planej.ai** é uma aplicação web de planejamento financeiro pessoal moderna e interativa desenvolvida com **React 19**, **Vite**, **TypeScript** e **Tailwind CSS v4**.

Tudo funciona diretamente no navegador: os dados do formulário multi-step são salvos de forma segura no `localStorage` sob um identificador exclusivo e os diagnósticos são gerados em tempo real pela API do **Google Gemini**.

## 🚀 Como Executar o Projeto em sua Máquina Local:

1. certifique-se de que você possui o **Node.js** instalado (versão 20 ou superior recomendada).
2. Na raiz do projeto, instale as dependências:
   ```bash
   npm install
   ```
3. Crie o arquivo `.env.local` na pasta raiz do projeto:
   ```env
   VITE_GEMINI_API_KEY=sua_chave_de_api_do_gemini_aqui
   ```
   *Você pode obter sua chave de API gratuitamente no [Google AI Studio](https://aistudio.google.com/).*
4. Inicie o servidor de desenvolvimento ultra veloz do Vite:
   ```bash
   npm run dev
   ```
5. Abra o navegador no endereço exibido (geralmente `http://localhost:5173`).

## 🌟 Melhorias Implementadas:
* **Histórico Completo de Simulações:** Tela dedicada que lista todos os planejamentos armazenados localmente. Permite excluir registros do histórico e re-carregar as análises salvas do Gemini instantaneamente por meio do sistema de cache inteligente.

## 🛠️ Tecnologias Principais Utilizadas:
* **React 19 & TypeScript:** Construção da interface baseada em tipagem avançada e componentes reutilizáveis.
* **Vite:** Ferramenta de build de alto desempenho.
* **Tailwind CSS v4:** Estilização com design tokens, variáveis dinâmicas e suporte nativo ao modo escuro.
* **React Router v7:** Sistema de rotas do lado do cliente para a SPA.
* **Google Gemini API:** Geração de diagnósticos personalizados em formato JSON estruturado.
* **Lucide React:** Biblioteca de ícones vetoriais modernos.
* **React Loading Skeleton:** Skeletons de carregamento fluidos para os insights de IA.
