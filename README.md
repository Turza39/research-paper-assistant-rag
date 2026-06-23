# 🎓 Research Paper RAG Assistant

> An intelligent Retrieval-Augmented Generation (RAG) system that enables researchers to query and understand academic papers in seconds.

## 📚 Overview

The Research Paper RAG Assistant is a full-stack application that combines modern LLM technology with efficient vector search to provide intelligent, context-aware answers about research papers. Instead of manually reading through papers, users can upload PDFs and ask natural language questions to get accurate, cited answers.

**Key Benefits:**
- 🚀 **Fast Research** - Get answers from papers in seconds instead of hours
- 🎯 **Accurate Citations** - Every answer includes source references with page numbers
- 🔍 **Context-Aware** - Intelligent query classification and scope detection
- 📊 **Research Tracking** - Organize queries into research projects and track analytics
- 🛡️ **Hallucination Prevention** - LLM-enforced constraints to prevent false information

---

## 🎯 Core Features

### 1. **PDF Document Management**
- Upload research papers (PDF format)
- Intelligent text extraction with section awareness
- Metadata extraction (title, authors, page count)
- Automatic section detection (Abstract, Introduction, Methodology, Results, Conclusion, etc.)
- Semantic chunking with overlap for context preservation
- PDF storage in MongoDB for retrieval

### 2. **Smart Query System**
- Natural language question answering
- Query classification (single-paper, multi-paper, cross-domain)
- Scope detection (context-specific vs out-of-context)
- Section-specific retrieval when applicable
- Intelligent context scoring
- Response confidence indicators

### 3. **Advanced RAG Pipeline**
- Embedding generation using `sentence-transformers`
- Vector similarity search via Qdrant
- Multi-stage retrieval with context awareness
- LLM-based query classification
- Citation generation with page references
- Hallucination prevention mechanisms

### 4. **Research Project Management**
- Create and organize research topics
- Track related papers for each research
- Maintain research-specific chat history
- Tag-based organization
- Archive/restore research projects

### 5. **Analytics & History**
- General query history tracking
- Research-specific chat history
- Query performance metrics
- Popular topics analysis
- Success rate tracking
- Gemini-powered summary generation

### 6. **Interactive Web Interface**
- Modern React-based frontend
- File upload interface
- Real-time chat console
- Paper and research management
- Responsive design with dark mode support

---

## 🏗️ System Architecture

### Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                      Frontend Layer                             │
│                     React + Axios + Lucide                      │
│  ┌──────────────────┐  ┌──────────────────┐                     │
│  │  Paper Upload    │  │  Chat Console    │                     │
│  │  Management      │  │  Research Mgmt   │                     │
│  └──────────────────┘  └──────────────────┘                     │
└─────────────────────────────────────────────────────────────────┘
                              │
                    HTTP/REST API (FastAPI)
                              │
┌─────────────────────────────────────────────────────────────────┐
│                     API Layer (FastAPI)                         │
│  ┌─────────────────┐  ┌──────────────┐  ┌─────────────────────┐ │
│  │  /api/papers    │  │  /api/query  │  │  /api/analytics     │ │
│  │  Upload, List   │  │  Query & RAG │  │  History, Stats     │ │
│  └─────────────────┘  └──────────────┘  └─────────────────────┘ │
│                                                                 │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │            Request Processing & Validation                 │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
        ▼                     ▼                     ▼
┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│  PDF Processing  │  │  RAG Pipeline    │  │  Services Layer  │
│  - PDFProcessor  │  │  - Orchestration │  │  - Classification│
│  - Chunking      │  │  - Query Flow    │  │  - Embedding     │
│  - Section Match │  │  - Response Gen  │  │  - Vector Search │
└──────────────────┘  └──────────────────┘  └──────────────────┘
        │                     │                     │
        └─────────────────────┼─────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
        ▼                     ▼                     ▼
┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│   MongoDB        │  │   Qdrant         │  │   Google Gemini  │
│  - Papers        │  │   - Vectors      │  │   - Answer Gen   │
│  - Chunks        │  │   - Similarity   │  │   - Summarization│
│  - Chat History  │  │     Search       │  │                  │
│  - Researches    │  │                  │  │                  │
└──────────────────┘  └──────────────────┘  └──────────────────┘
```

### Component Breakdown

#### **Frontend (React)**
- **LeftSidebar**: Paper management, research selection, file upload
- **ChatConsole**: Query input, message display, response visualization
- **Components**: Modular, reusable UI elements
- **State Management**: React hooks with localStorage persistence

#### **API Layer (FastAPI)**
- **Papers Router** (`/api/papers`)
  - `POST /upload` - Upload PDF papers
  - `GET /` - List all papers
  - `GET /{id}` - Get paper details
  - `DELETE /{id}` - Remove paper and vectors

- **Query Router** (`/api/query`)
  - `POST /query` - Execute RAG query
  - `POST /research` - Research-specific query

- **Analytics Router** (`/api/analytics`)
  - `GET /queries/history` - Query history
  - `GET /analytics/popular` - Popular topics

- **Research Router** (`/api/researches`)
  - `POST /` - Create research topic
  - `GET /` - List researches
  - `PUT /{id}` - Update research
  - `DELETE /{id}` - Delete research

#### **Service Layer (Python)**

**PDF Processing**
- `PDFProcessor`: Extracts text, metadata, and creates semantic chunks
- Section detection with flexible keyword matching
- Intelligent overlap for context preservation

**Embeddings**
- `EmbeddingService`: Generates embeddings using sentence-transformers
- Integrates with Google Gemini for answer generation
- Implements hallucination prevention

**Vector Storage**
- `VectorStore`: Manages Qdrant collections
- Handles vector insertion, update, and similarity search
- Metadata preservation for citations

**Query Processing**
- `RAGPipeline`: Orchestrates the complete query flow
- `QueryClassifier`: Keyword-based query type detection
- `LLMQueryClassifier`: LLM-powered scope detection
- `SectionMatcher`: Maps queries to paper sections
- `ContextScoreTracker`: Evaluates context relevance
- `SequentialSummarizer`: Aggregates context from chunks

**Database**
- `MongoDBService`: Paper storage, chunk management, chat history
- Async operations with Motor
- Index optimization for performance

#### **Data Layer (Databases)**

**MongoDB**
- Collections:
  - `papers` - Paper metadata and PDF storage
  - `chunks` - Text chunks with vector IDs
  - `query_history` - General chat history
  - `research_chat_history` - Research-specific chat
  - `researches` - Research topics
  - `queries` - Detailed query analytics

**Qdrant**
- Single collection: `research_papers`
- Vector dimension: 384 (sentence-transformers/all-MiniLM-L6-v2)
- Distance metric: Cosine similarity
- Stores: Text chunks with full metadata payload

**Google Gemini**
- Answer generation with context
- Response formatting (JSON)
- Summary generation for analytics

---

## 🛠️ Tech Stack

| Component | Technology | Purpose |
|-----------|-----------|---------|
| **Backend** | Python 3.10+ | Server-side logic |
| **API Framework** | FastAPI | REST API service |
| **Async Runtime** | AsyncIO | Concurrent request handling |
| **Frontend** | React 18 | User interface |
| **HTTP Client** | Axios | API communication |
| **Embeddings** | sentence-transformers | Text vectorization |
| **Vector DB** | Qdrant | Similarity search |
| **Primary DB** | MongoDB | Metadata & history |
| **Async ORM** | Motor | Async MongoDB driver |
| **LLM** | Google Gemini 2.5 | Answer generation |
| **PDF Processing** | PyPDF2 | Text extraction |
| **Containerization** | Docker & Docker Compose | Environment management |

---

## 📁 Project Structure

```
research-paper-rag-assessment/
├── frontend/                        # React web interface
│   ├── src/
│   │   ├── components/
│   │   │   ├── LeftSidebar/        # Paper & research management
│   │   │   │   ├── FileUpload.jsx
│   │   │   │   ├── AllFilesSection.jsx
│   │   │   │   ├── ResearchesSection.jsx
│   │   │   │   └── GeneralChat.jsx
│   │   │   └── ChatConsole/         # Chat interface
│   │   │       └── ChatConsole.jsx
│   │   ├── App.jsx                 # Main app component
│   │   └── index.jsx               # Entry point
│   ├── package.json                # Frontend dependencies
│   └── Dockerfile                  # React containerization
│
├── src/                            # Python backend
│   ├── main.py                     # FastAPI app entry point
│   ├── config.py                   # Configuration settings
│   │
│   ├── api/                        # API routes
│   │   └── routes/
│   │       ├── papers.py           # Paper management endpoints
│   │       ├── query.py            # Query processing endpoints
│   │       ├── analytics.py        # Analytics endpoints
│   │       ├── research.py         # Research management endpoints
│   │       └── research_chat.py    # Research chat endpoints
│   │
│   ├── models/                     # Data models
│   │   ├── paper.py               # Paper, Chunk, Section models
│   │   ├── api_models.py          # API request/response models
│   │   ├── history.py             # History and analytics models
│   │   ├── research.py            # Research topic models
│   │   ├── research_history.py    # Research history models
│   │   └── api.py                 # General API models
│   │
│   └── services/                   # Business logic
│       ├── pdf_processor.py       # PDF text extraction & chunking
│       ├── embedding_service.py   # Embedding & answer generation
│       ├── vector_store.py        # Qdrant vector management
│       ├── rag_pipeline.py        # RAG orchestration
│       ├── query_classifier.py    # Query type classification
│       ├── llm_query_classifier.py # LLM-based classification
│       ├── mongodb_service.py     # MongoDB operations
│       ├── section_matcher.py     # Section detection & matching
│       ├── context_score_tracker.py # Context evaluation
│       ├── sequential_summarizer.py # Multi-chunk summarization
│       ├── research_chat_service.py # Research chat management
│       └── utils.py               # Utility functions
│
├── sample_papers/                  # Example research papers
├── data/                           # Data storage (uploads, etc.)
│
├── docker-compose.yml              # Container orchestration
├── Dockerfile                      # Backend containerization
├── requirements.txt                # Python dependencies
├── .env.example                    # Environment template
├── APPROACH.md                     # Technical approach documentation
├── SUBMISSION_GUIDE.md             # Submission guidelines
├── test_queries.json               # Sample queries for testing
└── README.md                       # This file
```

---

## 🚀 Getting Started

### Prerequisites

- **Docker & Docker Compose** (Recommended for easy setup)
- **Python 3.10+** (If running without Docker)
- **Node.js 16+** (For frontend development)
- **Google API Key** (For Gemini LLM integration)

### Installation & Running

#### **Option 1: Using Docker Compose (Recommended)**

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd research-paper-rag-assessment
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env and add your Google API Key
   # GOOGLE_API_KEY=your_key_here
   ```

3. **Build and start all services**
   ```bash
   docker-compose up --build
   ```

   This will:
   - Start MongoDB on port 27017
   - Start Qdrant on port 6333
   - Start Backend API on port 8000
   - Start Frontend on port 3000

4. **Access the application**
   - Frontend: http://localhost:3000
   - API Docs: http://localhost:8000/docs
   - Qdrant Dashboard: http://localhost:6333/dashboard

#### **Option 2: Manual Setup (Linux/Mac)**

1. **Install system dependencies**
   ```bash
   # macOS
   brew install python@3.10 node mongodb-community

   # Ubuntu/Debian
   sudo apt-get update
   sudo apt-get install python3.10 nodejs npm mongodb
   ```

2. **Start MongoDB and Qdrant**
   ```bash
   # MongoDB
   mongod --config /usr/local/etc/mongod.conf

   # Qdrant (via Docker)
   docker run -p 6333:6333 qdrant/qdrant
   ```

3. **Set up backend**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

4. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your settings
   ```

5. **Start backend**
   ```bash
   uvicorn src.main:app --reload --host 0.0.0.0 --port 8000
   ```

6. **Set up frontend**
   ```bash
   cd frontend
   npm install
   npm start
   ```

#### **Option 3: Windows Batch Script**

A convenient batch script is provided for Windows users:
```bash
# Make sure Docker Desktop is running
start.bat
```

---

## 📖 Usage Guide

### 1. Upload Research Papers

1. Open the application at http://localhost:3000
2. In the left sidebar, use **"Upload Papers"** section
3. Select one or more PDF files
4. Click "Upload" and wait for processing
5. Papers appear in **"All Files"** section once complete

### 2. Query Papers

#### General Chat
- Select **"General Chat"** mode
- Ask any question about your papers
- Examples:
  - "What methodology was used in the transformer paper?"
  - "Compare the results across all papers"
  - "Summarize the key findings"

#### Research-Specific Queries
1. Create a research topic (click "New Research")
2. Add relevant papers to the research
3. Ask questions in the research chat
4. Answers are tracked separately for that research

### 3. Manage Research Projects

- **Create**: Click "New Research" to create a research topic
- **Edit**: Click edit icon to rename or update
- **Add Papers**: Select papers relevant to your research
- **View History**: Access all previous queries for a research
- **Archive**: Archive completed research projects
- **Delete**: Remove research and associated history

### 4. View Analytics

- **Query History**: See all previous queries and responses
- **Popular Topics**: View trending questions and topics
- **Performance Metrics**: Response time, success rate, confidence scores

---

## 🔌 API Endpoints

### Papers Management
```
POST   /api/v1/papers/upload         Upload a new paper
GET    /api/v1/papers                List all papers
GET    /api/v1/papers/{paper_id}     Get paper details
DELETE /api/v1/papers/{paper_id}     Delete a paper
GET    /api/v1/papers/{paper_id}/stats  Get paper statistics
```

### Query & RAG
```
POST   /api/v1/query                 Execute query on papers
```

**Request:**
```json
{
  "id": 1,
  "question": "What is the main methodology?",
  "expected_papers": ["paper1.pdf"],
  "difficulty": "medium",
  "type": "single-paper"
}
```

**Response:**
```json
{
  "answer": "The main methodology uses...",
  "citations": [
    {
      "paper_title": "Paper Title",
      "section": "Methodology",
      "page": 3,
      "relevance_score": 0.95
    }
  ],
  "sources_used": ["paper1.pdf"],
  "confidence": 0.92,
  "context_score": 0.88,
  "context_level": "high",
  "query_type": "section_specific",
  "detected_section": "Methodology",
  "is_out_of_context": false,
  "retrieval_count": 5,
  "response_time_ms": 2450.5
}
```

### Research Management
```
POST   /api/v1/researches            Create research topic
GET    /api/v1/researches            List all researches
GET    /api/v1/researches/{id}       Get research details
PUT    /api/v1/researches/{id}       Update research
DELETE /api/v1/researches/{id}       Delete research
GET    /api/v1/researches/{id}/chat  Get research chat history
```

### Analytics
```
GET    /api/v1/queries/history       Get query history
GET    /api/v1/analytics/popular     Get popular topics
```

---

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the project root:

```env
# Google AI
GOOGLE_API_KEY=your_google_api_key_here

# MongoDB
MONGODB_URL=mongodb://admin:password123@localhost:27017

# Qdrant
QDRANT_HOST=localhost
QDRANT_PORT=6333

# Embedding Model
EMBEDDING_MODEL=sentence-transformers/all-MiniLM-L6-v2

# Frontend API URL
REACT_APP_API_URL=http://localhost:8000/api/v1

# Application
ENVIRONMENT=development
LOG_LEVEL=INFO
```

### Advanced Configuration (config.py)
```python
# Default settings
DATABASE_URL: str = "sqlite:///./papers.db"
QDRANT_HOST: str = "localhost"
QDRANT_PORT: int = 6333
LLM_MODEL: str = "llama3"
EMBEDDING_MODEL: str = "sentence-transformers/all-mpnet-base-v2"
```

---

## 🧠 How It Works

### Query Processing Flow

```
1. USER QUERY
   ↓
2. QUERY VALIDATION
   - Check format and length
   - Validate input parameters
   ↓
3. QUERY CLASSIFICATION
   - Keyword-based classification
   - LLM-powered scope detection
   - Detect query type & section
   ↓
4. EMBEDDING GENERATION
   - Convert query to embedding vector
   - Use sentence-transformers model
   ↓
5. VECTOR SEARCH
   - Search Qdrant for similar chunks
   - Apply paper filters if specified
   - Rank by relevance score
   ↓
6. CONTEXT EVALUATION
   - Score retrieved chunks
   - Check context adequacy
   - Detect out-of-context queries
   ↓
7. ANSWER GENERATION
   - Feed context to Gemini LLM
   - Apply hallucination prevention
   - Format response with citations
   ↓
8. RESPONSE FORMATTING
   - Validate answer quality
   - Extract used sources
   - Calculate confidence score
   ↓
9. HISTORY TRACKING
   - Store query in MongoDB
   - Log analytics metadata
   - Update statistics
   ↓
10. RESPONSE DELIVERY
    - Return to frontend
    - Display with citations
```

### PDF Processing Flow

```
1. PDF UPLOAD
   ↓
2. BINARY STORAGE
   - Store PDF bytes in MongoDB
   - Generate metadata
   ↓
3. TEXT EXTRACTION
   - Use PyPDF2 for extraction
   - Preserve page markers
   ↓
4. SECTION DETECTION
   - Identify paper sections
   - Match against keywords
   - Create section hierarchy
   ↓
5. SEMANTIC CHUNKING
   - Split by sections
   - Create overlapping chunks
   - Preserve page references
   ↓
6. METADATA ENRICHMENT
   - Add source info
   - Add section tags
   - Add page numbers
   ↓
7. EMBEDDING GENERATION
   - Generate vector for each chunk
   - Store chunk metadata
   ↓
8. VECTOR STORAGE
   - Store vectors in Qdrant
   - Store chunks in MongoDB
   - Create indexes
   ↓
9. COMPLETION
   - Mark paper as ready
   - Return upload confirmation
```

---

## 📊 Key Design Decisions

### 1. **Dual Database Approach**
- **Qdrant** for vector similarity search (fast, specialized)
- **MongoDB** for metadata and chat history (flexible, scalable)
- Synced via `vector_id` field for consistency

### 2. **Semantic Chunking with Overlap**
- Preserves context across chunk boundaries
- Section-aware splitting
- Configurable chunk size and overlap (default: 1000 chars, 150 overlap)

### 3. **Hallucination Prevention**
- Strict prompt engineering with "answer only from context" directive
- Confidence scoring based on context quality
- Out-of-context detection for off-topic queries
- Validates answer against retrieved chunks

### 4. **Query Classification**
- Two-stage classification: keyword-based + LLM-based
- Detects: query type, section, scope, context relevance
- Enables intelligent retrieval strategies

### 5. **Async-First Architecture**
- All database operations are async
- Non-blocking concurrent requests
- Improved throughput and responsiveness

---

## 📈 Performance Characteristics

| Operation | Time | Notes |
|-----------|------|-------|
| PDF Upload (5 pages) | ~2-5 sec | Depends on text complexity |
| Query Processing | ~2-4 sec | Embedding + Search + LLM |
| Vector Search | ~100-300 ms | Qdrant similarity search |
| Embedding Generation | ~500-1000 ms | Sentence-transformers |
| LLM Answer Gen | ~1-2 sec | Gemini API latency |
| Paper Listing | ~100-200 ms | MongoDB query |

---

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
ps aux | grep mongod

# Check connection
mongo mongodb://localhost:27017

# In Docker
docker logs research-mongodb
```

### Qdrant Connection Issues
```bash
# Check Qdrant health
curl http://localhost:6333/health

# Check Docker logs
docker logs research-qdrant
```

### API Not Responding
```bash
# Check backend logs
docker logs research-backend

# Verify API is running
curl http://localhost:8000/docs
```

### Frontend Connection Issues
```bash
# Check if React is running
curl http://localhost:3000

# Check environment variable
echo $REACT_APP_API_URL

# Frontend logs
docker logs research-frontend
```

### Out of Memory Errors
```bash
# Increase Docker memory limits
# Edit docker-compose.yml:
services:
  backend:
    deploy:
      resources:
        limits:
          memory: 4G
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Create a feature branch from `main`
2. Make your changes with clear commit messages
3. Test your changes thoroughly
4. Submit a pull request with detailed description
5. Ensure all CI/CD checks pass

---

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

---

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing documentation in APPROACH.md
- Review SUBMISSION_GUIDE.md for deployment guidance

---

## 🙏 Acknowledgments

- **sentence-transformers** for embeddings
- **Qdrant** for vector database
- **MongoDB** for data persistence
- **Google Gemini** for LLM capabilities
- **FastAPI** for REST framework
- **React** for frontend framework

---

## 📚 Additional Resources

- [APPROACH.md](./APPROACH.md) - Technical design decisions
- [SUBMISSION_GUIDE.md](./SUBMISSION_GUIDE.md) - Deployment guide
- [test_queries.json](./test_queries.json) - Example queries
- FastAPI Docs: http://localhost:8000/docs
- Qdrant Dashboard: http://localhost:6333/dashboard
