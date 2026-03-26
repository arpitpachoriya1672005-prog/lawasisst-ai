# ⚖️ JusticeMind AI

**The Intellectual Intelligence Engine for Indian Jurisprudence.**

JusticeMind is a modern, modular legal-tech platform designed to democratize access to legal clarity. Powered by advanced AI inference, it bridges the gap between complex Indian statutes and citizen understanding.

## 🚀 Key Modules

*   **⚡ Inference Engine**: Dynamic, multi-turn AI consultation that asks specialized follow-up questions tailored to the Indian legal context.
*   **📂 Matter Management**: A professional inquiry registry for tracking legal matters, case history, and dialogue logs.
*   **📜 Statutory Context**: Grounded analysis across IPC, CrPC, Property Acts, and family law frameworks.
*   **📑 Perspective Synthesis**: Automated generation of professional preliminary legal drafts, exportable as structured PDF documents.
*   **🔐 Identity Protection**: Secure Google-federated authentication with end-to-end private matter storage.

## 🏗️ Architecture

The project follows a **Feature-Driven Clean Architecture**:

- `src/app`: Next.js 15 App Router (Routes & Entry Points)
- `src/core`: Foundational logic (Inference Service, Database Connection, Schemas)
- `src/modules`: Domain-specific features (Chat, Matters, Landing)
- `src/components`: Shared UI library and Layout components
- `src/types`: Centralized TypeScript definitions

## 🛠️ Technology Stack

- **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS 4
- **Backend**: Next.js API Routes, MongoDB (Mongoose)
- **AI**: Google Gemini 2.0 Flash (`gemini-flash-latest`)
- **Authentication**: NextAuth (Google OAuth)
- **Document Engine**: jsPDF

## ⚙️ Quick Start

1.  **Clone the workspace**
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Configure Environment**:
    Create a `.env.local` file with:
    ```env
    MONGODB_URI=your_mongodb_connection_string
    GOOGLE_CLIENT_ID=your_google_id
    GOOGLE_CLIENT_SECRET=your_google_secret
    GEMINI_API_KEY=your_gemini_api_key
    NEXTAUTH_SECRET=your_secret
    NEXTAUTH_URL=http://localhost:3000
    ```
4.  **Execute Development Server**:
    ```bash
    npm run dev
    ```

---
*Disclaimer: JusticeMind AI is an experimental AI research platform. It does not provide professional legal advice. Users should consult with qualified advocates for all legal matters.*
