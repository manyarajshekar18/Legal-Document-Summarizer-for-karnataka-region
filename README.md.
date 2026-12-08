# LawEase – Legal Document Summariser for Karnataka Region

LawEase is an AI-powered legal document simplification system designed to make legal documents easier to understand, particularly for users in Karnataka. It analyses uploaded legal documents, extracts important information, identifies significant clauses, highlights potential risks, and allows users to ask questions through an AI-powered assistant.

The system aims to reduce the complexity of legal language and help users understand important provisions in legal documents through simplified explanations in English and Kannada.

## Key Features

- **Document Upload:** Upload legal documents in PDF format for automated processing.
- **Document Summarisation:** Generate simplified summaries of complex legal documents using Generative AI.
- **Bilingual Support:** Access the platform with English and Kannada language options.
- **Important Clause Identification:** Identify significant clauses and display simplified explanations.
- **Risk Analysis:** Analyse document clauses and highlight provisions that may require additional attention.
- **AI Assistant:** Ask questions about uploaded legal documents and receive context-based answers.
- **Retrieval-Augmented Generation (RAG):** Retrieve relevant document information to support accurate, context-aware responses.
- **Machine Learning Classification:** Use Logistic Regression and Random Forest models for clause classification.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, HTML, CSS |
| Backend | Python, FastAPI |
| Generative AI | Google Gemini API |
| Vector Database | ChromaDB |
| Embeddings | all-MiniLM-L6-v2 |
| Machine Learning | Logistic Regression, Random Forest |
| PDF Processing | PyMuPDF |
| API Communication | REST API |

## System Architecture

1. **Document Upload:** The user uploads a legal document through the React frontend.
2. **Text Extraction:** The FastAPI backend processes the PDF and extracts its text using PyMuPDF.
3. **Text Processing:** Extracted content is cleaned, divided into smaller chunks, and prepared for analysis.
4. **Embedding Generation:** The all-MiniLM-L6-v2 model converts text chunks into vector embeddings.
5. **Vector Storage:** Chunks and their embeddings are stored in ChromaDB for retrieval.
6. **AI Processing:** Relevant document content is retrieved and passed to the Gemini API for summarisation and question answering.
7. **Clause and Risk Analysis:** Machine learning models support clause classification, while the platform presents important clauses and potential risks.
8. **Results Display:** The frontend displays the summary, identified clauses, risk analysis, and AI assistant responses.

## Project Modules

- Home Dashboard
- Document Upload
- Document Summary
- Important Information
- Important Clauses
- Risk Analysis
- AI Assistant

## Project Structure

The project contains separate frontend and backend applications. The structure below is illustrative; actual filenames may vary.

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

## Installation and Setup

### Prerequisites

- Python
- Node.js and npm
- Git
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/manyarajshekar18/Legal-Document-Summarizer-for-karnataka-region.git
```

Navigate into the project:

```bash
cd Legal-Document-Summarizer-for-karnataka-region
```

### 2. Backend Setup

Open a terminal and navigate to the backend folder:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder and add your Gemini API key:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Do not upload your `.env` file or API key to GitHub.

Start the FastAPI server using the correct application entry point for your project. For example, if the entry point is `main.py` and the FastAPI instance is named `app`:

```bash
uvicorn main:app --reload
```

### 3. Frontend Setup

Open a second terminal:

```bash
cd frontend
```

Install the frontend dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal to access LawEase.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/upload` | Upload and process a legal document |
| POST | `/ask` | Ask questions about the processed document |

The API can be accessed through the FastAPI documentation interface, generally available at:

```text
http://127.0.0.1:8000/docs
```

## Testing and Evaluation

The system was evaluated using a sample set of 40 question-answering test cases.

- Correct answers: 34
- Partially correct answers: 4
- Incorrect answers: 2
- ROUGE-1: 0.78
- ROUGE-2: 0.49
- ROUGE-L: 0.61

These results represent the project's reported evaluation results and may vary with different documents and test datasets.

## Future Enhancements

- Expand support for regional languages and additional legal document types.
- Improve clause classification and risk identification.
- Enhance the accuracy of document summarisation and question answering.
- Introduce additional legal document datasets for evaluation.
- Improve accessibility and user experience.

## Disclaimer

LawEase is an academic project intended to simplify legal document understanding. It does not replace professional legal advice, legal consultation, or interpretation by a qualified lawyer.

## Project Information

**Project Title:** LawEase – Legal Document Summariser for Karnataka Region

**Department:** Information Science and Engineering

**Institution:** Sri Krishna Institute of Technology, Bengaluru, Karnataka, India

**Project Guide:** Mrs. Yuvashri C I

**Team Members:**
- Manya R
- Shobha G N
- Sachin S
- Srujan C M

---

Developed as a Final Year Major Project.
