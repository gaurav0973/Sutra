<h1 align="center">🧵 Sutra AI</h1>
<p align="center">
  <em>A thread connecting ideas: AI-powered research assistant built with LangGraph agentic workflows</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-blue?logo=react" alt="React" />
  <img src="https://img.shields.io/badge/LangGraph-Agentic-purple" alt="LangGraph" />
  <img src="https://img.shields.io/badge/OpenAI-GPT--4.1--mini-green?logo=openai" alt="OpenAI" />
  <img src="https://img.shields.io/badge/Tavily-Research-orange" alt="Tavily" />
  <img src="https://img.shields.io/badge/Prisma-ORM-teal?logo=prisma" alt="Prisma" />
  <img src="https://img.shields.io/badge/Clerk-Auth-blueviolet?logo=clerk" alt="Clerk" />
  <img src="https://img.shields.io/badge/TypeScript-5-blue?logo=typescript" alt="TypeScript" />
</p>

---

## Screenshots

### Landing page

<img src="docs/screenshots/landing-dark.png" alt="Sutra landing page in the dark theme" />

### Chat

<img src="docs/screenshots/chat-dark.png" alt="Sutra chat screen for a new thread in the dark theme" />

### Light theme

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/landing-light.png" alt="Sutra landing page in the light theme" /></td>
    <td width="50%"><img src="docs/screenshots/chat-light.png" alt="Sutra chat screen in the light theme" /></td>
  </tr>
</table>

---

## Introduction

**Sutra** (Sanskrit for *"thread"*) is a full-stack AI research assistant that goes beyond simple chatbots. It uses a **LangGraph agentic architecture** where an AI agent can autonomously decide to invoke research tools (web search, deep research, website extraction, sitemap mapping, and website crawling) to provide grounded, real-world-accurate answers.

The application features **real-time token streaming**, persistent conversation history, and a UI built on the ChaiUI design system, with dark and light themes.

---

## Features

- **Agentic AI Architecture**: Built with LangGraph's `StateGraph`, the agent autonomously decides when to use tools vs. respond directly via conditional edges
- **Web Research Tools**: Powered by Tavily API with 5 specialized tools:
  - **Web Search**: Search the web for recent information
  - **Deep Research**: In-depth research on any topic
  - **Website Extraction**: Extract content from a specific URL
  - **Sitemap Mapping**: Generate a sitemap of any website
  - **Website Crawling**: Crawl websites with custom instructions
- **Real-time Streaming**: Token-by-token response streaming via NDJSON over `ReadableStream`
- **Conversation Persistence**: Full conversation history stored in PostgreSQL via Prisma ORM
- **Authentication**: User authentication and session management with Clerk
- **Rich Markdown Rendering**: AI responses rendered with GitHub Flavored Markdown, including code blocks, tables, and more

## Planned features

Not available yet:

- **Branching conversations**
- **Thread search**
- **Bookmarks**

---

## 🏗️ Architecture
<p align="center">
  <img src="public/image.png" alt="Sutra AI agent architecture" width="700" />
</p>


**How it works:**

1. **Start Node** → receives the user's prompt
2. **Agent Node** → LLM (GPT-4.1-mini) processes the message with tool bindings
3. **Conditional Edge** → If the LLM response contains `tool_calls`, route to **Tools Node**; otherwise route to **END**
4. **Tools Node** → Executes the requested Tavily tool(s) and returns results
5. **Loop** → Tools output feeds back into the Agent for further reasoning
6. **END Node** → Final response is streamed back to the user

---


## Getting started

### Prerequisites

- Node.js 20.19+, 22.12+ or 24+
- pnpm
- A PostgreSQL database
- API keys for [Clerk](https://clerk.com), [OpenAI](https://platform.openai.com) and [Tavily](https://tavily.com)

### Setup

1. Clone the repository and install dependencies (this also generates the Prisma client):

   ```bash
   git clone https://github.com/gaurav0973/Sutra.git
   cd Sutra
   pnpm install
   ```

2. Create a `.env` file in the project root:

   ```bash
   DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE"
   OPENAI_API_KEY=""
   TAVILY_API_KEY=""
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=""
   CLERK_SECRET_KEY=""
   ```

3. Apply the database migrations:

   ```bash
   pnpm exec prisma migrate deploy
   ```

4. Start the development server and open http://localhost:3000:

   ```bash
   pnpm dev
   ```

### Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Run ESLint |
| `pnpm db:migrate` | Create and apply a migration during development |

---

## 📁 Project Structure

```
Sutra/
├── app/
│   ├── (auth)/
│   │   ├── sign-in/             # Clerk sign-in page
│   │   ├── sign-up/             # Clerk sign-up page
│   │   └── layout.tsx           # Shared auth layout
│   ├── api/
│   │   ├── chat/
│   │   │   └── route.ts         # POST /api/chat: streaming AI endpoint
│   │   └── conversations/
│   │       └── [conversationId]/
│   │           └── route.ts     # DELETE conversation endpoint
│   ├── chat/
│   │   ├── layout.tsx           # Auth-protected chat layout
│   │   ├── page.tsx             # Redirects to /chat/[userId]
│   │   └── [userId]/
│   │       ├── page.tsx         # Server component that loads conversations
│   │       └── chat-client.tsx  # Client component: chat UI + streaming
│   ├── globals.css              # Design system & custom theme
│   ├── layout.tsx               # Root layout (Clerk, fonts, metadata)
│   └── page.tsx                 # Landing page
│
├── components/
│   ├── chat/
│   │   ├── chat-input.tsx       # Message input with send button
│   │   ├── chat-layout.tsx      # Main chat shell (header + messages + input)
│   │   ├── markdown-renderer.tsx# GFM markdown renderer
│   │   ├── message-bubble.tsx   # Individual message bubble
│   │   ├── message-list.tsx     # Scrollable message list
│   │   ├── sidebar.tsx          # Conversation history sidebar
│   │   ├── streaming-indicator.tsx  # Typing indicator animation
│   │   └── welcome-screen.tsx   # New chat welcome view
│   └── ui/                      # ChaiUI components
│
├── features/
│   ├── ai/
│   │   ├── client/
│   │   │   └── index.ts         # OpenAI LLM + ToolNode initialization
│   │   ├── tools/
│   │   │   └── travily/
│   │   │       ├── index.ts     # Tavily client setup
│   │   │       ├── research.ts  # Starts a research job and waits for it
│   │   │       └── tools.ts     # 5 Tavily tool definitions
│   │   ├── call-model.ts        # Agent node: invokes LLM with tools
│   │   ├── graph.ts             # LangGraph StateGraph definition
│   │   └── system-prompt.ts     # System prompt (markdown formatting rules)
│
├── lib/
│   ├── db.ts                    # Prisma client singleton
│   ├── user-sync.ts             # Clerk → DB user sync utility
│   ├── utils.ts                 # cn() utility (clsx + tailwind-merge)
│   └── generated/prisma/        # Prisma generated client (gitignored)
│
├── prisma/
│   ├── schema.prisma            # Database schema (User, Conversation, Message)
│   └── migrations/              # Prisma migration history
│
├── public/
│   ├── chaiui/                  # Background artwork
│   ├── DB.png                   # Database schema diagram
│   └── image.png                # Architecture diagram
│
├── docs/
│   └── screenshots/             # Screenshots used in this README
│
├── proxy.ts                     # Clerk middleware configuration
├── package.json
├── tsconfig.json
├── next.config.ts
├── prisma.config.ts
└── pnpm-workspace.yaml
```

---

## 📊 Database Schema
<p align="center">
  <img src="public/DB.png" alt="Sutra AI database schema" width="700" />
</p>

**Relationships:**
- One **User** → Many **Conversations**
- One **Conversation** → Many **Messages**
- Cascade delete ensures cleanup when users or conversations are removed

---

## How the Streaming Works

1. **Client** sends a `POST /api/chat` with `{ message, conversationId? }`
2. **Server** saves the user message to the database
3. **LangGraph** processes all conversation messages through the agentic workflow
4. **Streaming**: The server creates a `ReadableStream` and uses `app.streamEvents()` to forward tokens:
   - `{ conversationId }`: sent once for new conversations
   - `{ token: "..." }`: individual streamed tokens
   - `{ done: true }`: signals end of stream
5. **Client** reads the NDJSON stream via `ReadableStream` reader and updates the UI in real-time

---

<p align="center">
  <strong>Sutra AI</strong>: <em>Every thought connected, every insight preserved.</em> 🧵
</p>
