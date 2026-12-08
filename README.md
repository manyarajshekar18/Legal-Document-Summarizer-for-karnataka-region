# ⚖️ LawEase – Making Legal Language Easier to Understand

**Complex legal documents. Clear explanations. Better understanding.**

LawEase is an AI-powered legal document simplification platform developed with a focus on the Karnataka region. It aims to bridge the gap between complicated legal language and everyday understanding by transforming lengthy legal documents into simplified, meaningful information.

From understanding important clauses and identifying potential risks to comparing documents and exploring legal information, LawEase brings multiple legal assistance features together in one platform.

> 💡 Our vision: Make legal information easier to access, understand, and explore — without getting lost in complex legal terminology.

---

## 🌟 What Makes LawEase Special?

LawEase is more than a document summariser. It brings together AI-powered document understanding, machine learning, and intelligent information retrieval to support users throughout their document analysis journey.

### 📄 Understand Your Documents

- **Document Upload:** Upload PDF-based legal documents for processing and analysis.
- **Smart Summarisation:** Convert lengthy legal content into clear, simplified summaries using Google Gemini.
- **Important Information:** Extract essential details and present them in an organised format.
- **Bilingual Experience:** Navigate the platform with English and Kannada language options.

### 🔍 Explore and Analyse

- **Important Clauses:** Identify significant clauses and understand their meaning through simplified explanations.
- **Risk Analysis:** Highlight potentially concerning provisions that may need closer attention.
- **Document Comparison:** Compare two legal documents and understand the differences in their content and provisions.
- **Legal Research:** Explore legal information relevant to users' queries and research needs.

### 🤖 Get Intelligent Assistance

- **Question & Answers:** Ask questions about uploaded documents and receive context-based responses.
- **AI Legal Assistant:** Interact with an AI-powered assistant to explore document-related queries.
- **Action Guide:** Get guidance on possible next steps based on the information available in the document.
- **Notifications:** Stay informed through relevant platform notifications and document-related updates.

---

## 🧭 Explore the LawEase Experience

| Module | What It Does |
|---|---|
| 🏠 Dashboard | Provides an organised entry point to the platform |
| 📤 Document Upload | Accepts legal PDF documents for analysis |
| 📝 Document Summary | Simplifies lengthy legal content |
| 📌 Important Information | Highlights essential document details |
| ⚖️ Important Clauses | Explains significant legal provisions |
| 🚨 Risk Analysis | Highlights provisions that may require attention |
| 🗺️ Action Guide | Presents possible next steps |
| 🔔 Notifications | Displays relevant updates |
| 🔄 Document Comparison | Helps identify differences between documents |
| ❓ Question & Answers | Answers questions about document content |
| 📚 Legal Research | Supports exploration of legal information |
| 💬 AI Assistant | Provides an interactive AI-powered experience |

---

## ⚙️ Technology Behind LawEase

LawEase combines modern web development technologies with AI and machine learning to deliver its functionality.

| Technology | Purpose |
|---|---|
| React.js + Vite | Interactive frontend development |
| HTML, CSS, JavaScript | User interface and styling |
| Python | Backend processing |
| FastAPI | Backend APIs and communication |
| Google Gemini API | AI-powered summarisation and responses |
| ChromaDB | Persistent vector storage |
| all-MiniLM-L6-v2 | Text embedding generation |
| Logistic Regression | Machine learning-based clause classification |
| Random Forest | Machine learning-based clause classification |
| PyMuPDF | PDF text extraction |

---

## 🧠 How LawEase Works

The platform follows an intelligent document-processing workflow.

```mermaid
flowchart TD
    A["📄 Upload Legal Document"] --> B["Extract PDF Text"]
    B --> C["Clean and Process Text"]
    C --> D["Split Text into Chunks"]
    D --> E["Generate Embeddings"]
    E --> F[("ChromaDB Vector Storage")]
    F --> G["Retrieve Relevant Context"]
    G --> H["Google Gemini AI"]
    H --> I["Simplified Summary"]
    H --> J["Question & Answers"]
    H --> K["Document Insights"]
    K --> L["Clauses and Risk Analysis"]
    I --> M["LawEase Dashboard"]
    J --> M
    L --> M
```

**The process in simple terms:**

1. 📥 **Upload:** The user submits a legal document through the web interface.
2. 📖 **Extract:** PyMuPDF extracts text from the uploaded PDF.
3. 🧹 **Prepare:** The extracted text is cleaned and divided into manageable chunks.
4. 🧩 **Understand:** all-MiniLM-L6-v2 generates vector embeddings from the text.
5. 🗄️ **Store:** ChromaDB stores the document chunks and their embeddings.
6. 🔎 **Retrieve:** Relevant information is retrieved when a user asks a question.
7. ✨ **Generate:** Google Gemini processes the retrieved context to generate simplified explanations and responses.
8. 📊 **Present:** LawEase displays summaries, clauses, insights, and other analysis results through its frontend.

---

## 📁 Project Structure

The repository separates the frontend and backend to keep development organised.

```text
LawEase/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── main.py
│   ├── services/
│   │   ├── gemini_service.py
│   │   ├── rag_service.py
│   │   ├── pdf_service.py
│   │   └── extraction_service.py
│   ├── chroma_db/
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

*Note: This is an illustrative project structure. Individual filenames and folders may differ in the actual implementation.*

---

## 🚀 Getting Started

Want to explore LawEase locally? Follow these steps.

### Prerequisites

Make sure you have installed:

- Python
- Node.js and npm
- Git
- A Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/manyarajshekar18/Legal-Document-Summarizer-for-karnataka-region.git
```

```bash
cd Legal-Document-Summarizer-for-karnataka-region
```

### 2. Set Up the Backend

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install the required packages:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the backend directory:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Start the FastAPI application (assuming the entry point is `main.py` and the application instance is named `app`):

```bash
uvicorn main:app --reload
```

Backend documentation:

`http://127.0.0.1:8000/docs`

### 3. Set Up the Frontend

Open a second terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal to explore LawEase.

---

## 📡 API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/upload` | Upload and process a legal document |
| POST | `/ask` | Ask questions about processed document content |

Explore the available API operations through FastAPI's interactive documentation at `/docs`.

---

## 📊 Model Evaluation

The Question Answering module was evaluated using a sample set of 40 questions.

| Evaluation | Result |
|---|---:|
| Correct Answers | 34 |
| Partially Correct Answers | 4 |
| Incorrect Answers | 2 |
| ROUGE-1 | 0.78 |
| ROUGE-2 | 0.49 |
| ROUGE-L | 0.61 |

These are the reported project evaluation results. Performance may vary depending on the document and questions used.

---

## 🔮 What's Next?

LawEase provides a foundation for making legal information more approachable. Potential future improvements include:

- Expanding regional language support.
- Improving legal clause classification and risk identification.
- Enhancing the accuracy of AI-generated summaries and answers.
- Expanding legal research capabilities with additional legal resources.
- Improving document comparison and analysis.
- Strengthening accessibility and overall user experience.

---

## 🎓 Project & Research Information

**Project:** LawEase – Legal Document Summariser for Karnataka Region

**Department:** Information Science and Engineering

**Institution:** Sri Krishna Institute of Technology, Bengaluru, Karnataka, India

**Project Guide:** Mrs. Yuvashri C I

**Developed By:**
- Manya R
- Shobha G N
- Sachin S
- Srujan C M

### 🏅 Conference Presentation

The project research paper was accepted with minor revisions and presented at the **National Conference on Digital Technology and Engineering (NCDTE-26)**, organised by RV Institute of Technology and Management, Bengaluru, on December 4, 2026.

A certificate of presentation was received. Conference proceedings publication is currently pending.

---

## ⚠️ Disclaimer

LawEase is an academic project developed to simplify legal document understanding and support access to legal information. Its outputs are intended for informational and educational purposes only and should not be considered a substitute for professional legal advice or consultation with a qualified lawyer.

---

<div align="center">

### ⚖️ LawEase

**Making legal understanding simpler, one document at a time.**

*Built with AI, Machine Learning, and a vision for accessible legal information.*

</div>
