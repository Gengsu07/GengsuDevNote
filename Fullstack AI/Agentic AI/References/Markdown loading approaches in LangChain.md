---
title: "Markdown loading approaches in LangChain"
source: "https://claude.ai/chat/bb877a3b-8366-44bd-bbca-9b4d620b0594"
author:
published:
created: 2026-01-12
description: "Talk with Claude, an AI assistant from Anthropic"
tags:
  - "clippings"
---
## UnstructuredMarkdownLoader vs DirectoryLoader with TextLoader

**UnstructuredMarkdownLoader:**

- **Parsing Intelligence**: Uses the `unstructured` library to parse Markdown structure (headers, lists, tables, etc.)
- **Content Processing**: Understands Markdown syntax and can preserve document structure
- **Element Detection**: Can identify and categorize different parts of the document (titles, narratives, lists) 
- **Dependencies**: Requires the `unstructured` package (heavier dependency)
- **Use Case**: When you need smart parsing that understands Markdown structure
- **Performance**: Slower due to parsing overhead, but "fast" strategy helps

**DirectoryLoader + TextLoader:**

- **Simple Reading**: Treats Markdown as plain text, no special parsing
- **No Structure**: Doesn't understand Markdown syntax—just reads raw content
- **Lightweight**: No extra dependencies beyond LangChain
- **Bulk Loading**: Easy to load multiple files from directories
- **Use Case**: When you just need the raw text content
- **Performance**: Faster for simple text extraction

## What Should You Use?

**Use UnstructuredMarkdownLoader when:**

- You need to preserve document structure (sections, headers)
- You want to split documents intelligently by sections
- Your Markdown has complex formatting (tables, nested lists)
- You need element-level metadata (what type each chunk is)

**Use DirectoryLoader + TextLoader when:**

- You just need the raw text content
- You're processing many files and want speed
- You'll handle chunking/splitting yourself later
- You want minimal dependencies

**Best of Both Worlds:** You can actually combine them:

python

```
loader = DirectoryLoader(
    folder,
    glob="**/*.md",
    loader_cls=UnstructuredMarkdownLoader,  # Use Unstructured instead of TextLoader
    loader_kwargs={
        "mode": "single",
        "strategy": "fast"
    }
)
```

For most RAG applications where you're chunking documents anyway, **DirectoryLoader + TextLoader is sufficient and more practical**. Use UnstructuredMarkdownLoader only if you specifically need the structural parsing capabilities.

for the RAG accuracy, if client ask something. is the structure matter? or it just the matter of categorizing information before make embedding

5:16 PM

Great question! The structure **does matter** for RAG accuracy, but not in the way you might think. Let me break this down:

## Why Structure Matters for RAG

**1\. Chunk Quality (Most Important)**

- **With Structure Preservation**: You can split by semantic boundaries (headers, sections)

```
# Database Optimization
  Use indexes for faster queries...
  
  # Security Best Practices  
  Always validate input...
```

- **Without Structure**: You might split mid-topic, breaking context

```
Chunk 1: "...Use indexes for faster queries. Always validate"
  Chunk 2: "input to prevent SQL injection..."
```

**2\. Context Preservation**

- Structured parsing can keep header context with content
- Example: "In the 'API Authentication' section, use JWT tokens" vs just "use JWT tokens"
- This helps the LLM understand what the retrieved chunk is about

**3\. Metadata for Filtering**

- Structure lets you add useful metadata: section titles, hierarchy level
- You can filter: "Only search in 'Installation' sections" before embedding lookup

## When Structure Doesn't Matter Much

**If you're doing:**

- Simple Q&A where chunks are self-contained
- Using large chunk sizes (1000+ tokens) that naturally include context
- Semantic search on general content without clear sections

**Then**: Plain text + good chunking strategy is often enough

## Practical Recommendation for RAG

python

```
# Option 1: Simple but effective (most cases)
loader = DirectoryLoader(
    folder,
    glob="**/*.md",
    loader_cls=TextLoader
)
docs = loader.load()

# Good chunking is more important than parsing structure
splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200,
    separators=["\n## ", "\n### ", "\n\n", "\n", " "]  # Respect MD structure
)
chunks = splitter.split_documents(docs)
```

python

```
# Option 2: When structure really matters
loader = UnstructuredMarkdownLoader(...)
# This preserves headers as context in each chunk
```

## The Real Answer

**What matters most for RAG accuracy (in order):**

1. **Chunk size and overlap** - Getting semantic units right
2. **Retrieval strategy** - Good embedding model, hybrid search, reranking
3. **Metadata and filtering** - Doc type, source, date
4. **Structure preservation** - Helps, but not critical if chunking is good
5. **Categorization** - Useful for filtering before retrieval

**Bottom line**: For most RAG systems, `DirectoryLoader + TextLoader + smart chunking strategy` gives you 90% of the accuracy. Only use structured parsing if you have complex documents where preserving hierarchy significantly improves context.

oke, with directory loader i can add metadata like for several services of the store. each service is in each folder so has metadata for each. is this metadata when user query like: what is price of services A? is the RAG system will use the metadata? if not i can just make all services in one markdown

5:23 PM

Excellent question! The answer is: **it depends on how you implement your RAG pipeline**.

## How Metadata Works in RAG

**Metadata is NOT automatically used during retrieval by default.** Here's what actually happens:

### Default Behavior (No Metadata Filtering)

python

```
# User asks: "what is price of service A?"
retriever.get_relevant_documents("what is price of service A?")
# Searches ALL chunks across ALL services
# Returns top-k most similar by embedding similarity alone
```

The metadata is stored but **ignored** during vector search unless you explicitly use it.

### With Metadata Filtering (You Need to Enable This)

python

```
# You need to add filtering logic
retriever.get_relevant_documents(
    "what is price of service A?",
    filter={"doc_type": "service_a"}  # Now it uses metadata!
)
```

## Two Approaches

**Approach 1: Separate folders + metadata (Better for large systems)**

python

```
# Structure
/services/service_a/*.md  → metadata: {"service": "service_a"}
/services/service_b/*.md  → metadata: {"service": "service_b"}

# You need intent detection first:
user_query = "what is price of service A?"
detected_service = extract_service_from_query(user_query)  # Returns "service_a"

# Then filter during retrieval
retriever.get_relevant_documents(
    user_query,
    filter={"service": detected_service}
)
```

**Approach 2: All in one markdown (Simpler, works well for small systems)**

markdown

```
# Service A
Price: $100
Features: X, Y, Z

# Service B  
Price: $200
Features: A, B, C
```

- No metadata filtering needed
- Embedding naturally captures "Service A" context
- Simpler pipeline, fewer moving parts

## When to Use Each?

**Use separate folders + metadata when:**

- You have **many services** (10+) or large documents per service
- You want to **reduce search space** (faster, more focused results)
- Services have **very similar content** (metadata filtering prevents confusion)
- You can implement **intent detection** to identify which service user is asking about

**Use single markdown when:**

- You have **few services** (< 10)
- Documents are **small to medium** size
- Service names are **clearly mentioned** in content (embeddings handle it naturally)
- You want a **simpler pipeline** without intent detection logic

## Practical Example

python

```
# If you want to use metadata filtering:
from langchain.vectorstores import Chroma
from langchain.retrievers import ContextualCompressionRetriever

# Load with metadata
documents = []
for folder in ["service_a", "service_b", "service_c"]:
    loader = DirectoryLoader(f"./services/{folder}", glob="**/*.md")
    docs = loader.load()
    for doc in docs:
        doc.metadata["service"] = folder
    documents.extend(docs)

# Create vectorstore
vectorstore = Chroma.from_documents(documents, embeddings)

# Retrieve with filtering
def query_with_service_filter(query, service_name=None):
    if service_name:
        # Use metadata filter
        retriever = vectorstore.as_retriever(
            search_kwargs={"filter": {"service": service_name}, "k": 3}
        )
    else:
        # Search all services
        retriever = vectorstore.as_retriever(search_kwargs={"k": 3})
    
    return retriever.get_relevant_documents(query)
```

## My Recommendation

**Start simple**: Put all services in one markdown. If you later find:

- Retrieval is returning wrong service info
- Search is too slow
- You need better organization

**Then migrate** to folder structure + metadata filtering with intent detection.

For most small-to-medium RAG systems, a single well-organized markdown works great and the embeddings naturally understand "Service A" vs "Service B" context.