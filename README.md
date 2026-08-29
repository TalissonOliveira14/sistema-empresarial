markdown

# Sistema Empresarial Inteligente 💼🤖

Um ecossistema corporativo completo (Fullstack) projetado para automatizar a gestão de negócios e fornecer insights estratégicos em tempo real. O sistema integra uma API robusta de retaguarda com uma interface administrativa dinâmica e fluida.

> 🚧 **Status do Projeto:** Em desenvolvimento ativo / Fase de Formação.

---

## 🌟 Diferenciais e Futuras Atualizações

O grande objetivo deste sistema é ir além de um ERP tradicional, transformando dados brutos em decisões de negócios automáticas:

*   **📊 Módulo Financeiro Preditivo:** Cálculo automático de margens, apontamento preciso de lucros e prejuízos operacionais.
*   **💡 Diagnóstico de Gargalos:** O sistema não apenas mostra os números ruins, mas aponta as causas raiz e gera soluções sugeridas.
*   **🤖 IA Nativa Integrada:** Uma Inteligência Artificial integrada diretamente no ecossistema para responder dúvidas dos gestores, analisar relatórios de vendas e sugerir cortes de custos ou investimentos baseados no histórico da empresa.

---

## 🏗️ Estrutura do Repositório

O projeto adota uma arquitetura limpa e desacoplada:
*   `/backend`: API RESTful de alta performance construída com .NET 8 (C#).
*   `/frontend`: Interface web administrativa rica e responsiva desenvolvida em Angular.
*   `/docker`: Configurações de containers para facilidade de ambiente.

---

## 🛠️ Tecnologias Utilizadas

*   **Frontend:** Angular, TypeScript, SCSS, RxJS.
*   **Backend:** .NET 8 Web API, C#, Swagger/OpenAPI para documentação.
*   **Infraestrutura:** Docker, Makefile para automação de comandos.

---

## 📦 Como Executar o Ambiente Local

### 🟢 1. Executando o Backend (.NET)
1. Certifique-se de ter o SDK do .NET 8 instalado.
2. Navegue até a pasta correspondente:
   ```bash
   cd backend
   ```
3. Restaure as dependências e inicie o servidor:
   ```bash
   dotnet run
   ```
4. Visualize os endpoints documentados via Swagger no seu navegador padrão.

### 🔵 2. Executando o Frontend (Angular)
1. Certifique-se de ter o Node.js e o Angular CLI instalados.
2. Navegue até a pasta da interface:
   ```bash
   cd frontend
   ```
3. Instale os módulos necessários:
   ```bash
   npm install
   ```
4. Inicie o servidor de desenvolvimento:
   ```bash
   ng serve
   ```
5. Acesse a aplicação em: [http://localhost:4200](http://localhost:4200)

---

## 🚀 Próximos Passos do Roadmap
- [ ] Finalizar as rotas base e models da API de Vendas (`/backend`)
- [ ] Conectar os serviços do Angular (`/frontend`) para consumir a API local
- [ ] Implementar as telas de Dashboard de Lucros e Prejuízos
- [ ] Acoplar o serviço de IA para leitura de relatórios financeiros
