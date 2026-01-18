---
title: "Building a Markdown Knowledge Ingestor for RAG with LangChain"
source: "https://medium.com/@vishalkhushlani123/building-a-markdown-knowledge-ingestor-for-rag-with-langchain-ba201515f6c4"
author:
  - "[[vishal khushlani]]"
published: 2025-06-25
created: 2026-01-12
description: "Building a Markdown Knowledge Ingestor for RAG with LangChain Retrieval-Augmented Generation (RAG) is becoming an essential technique for building LLM-powered systems that go beyond static …"
tags:
  - "clippings"
---
[Sitemap](https://medium.com/sitemap/sitemap.xml)

Get unlimited access to the best of Medium for less than $1/week.[Become a member](https://medium.com/plans?source=upgrade_membership---post_top_nav_upsell-----------------------------------------)

[

Become a member

](https://medium.com/plans?source=upgrade_membership---post_top_nav_upsell-----------------------------------------)

![](https://miro.medium.com/v2/resize:fit:640/format:webp/1*palCQnjDG6HNit7HzUNNOw.png)

Retrieval-Augmented Generation (RAG) is becoming an essential technique for building LLM-powered systems that go beyond static, pre-trained knowledge. In a recent experiment, I focused on one of the most overlooked yet critical parts of a RAG pipeline: document ingestion.

In this post, I’ll walk through a lightweight, scalable ingestion pipeline built with Python and LangChain. The goal was to process a folder-based knowledge base of Markdown documents and prepare it for downstream use in RAG systems, such as vector search or semantic retrieval.

## Why Document Ingestion Matters

A typical RAG system has three key components:

1. A language model (e.g., GPT-4, Mistral)
2. A retriever that fetches relevant context
3. A knowledge base embedded and indexed for retrieval

Before any retrieval can happen, your documents need to be normalized, enriched with metadata, and split into manageable chunks. The ingestion phase directly influences how well the retriever can do its job.

## Setting Up the Knowledge Base

For this experiment, I worked with a structured folder of Markdown files resembling an internal wiki:

```c
knowledge-base/
├── company-handbook/
├── developer-guides/
├── team-policies/
```

Each folder contained multiple `.md` files grouped by topic.

To load and process this data, I used LangChain’s `DirectoryLoader` and `TextLoader`:

```c
folders = glob.glob("knowledge-base/*")
```
```c
def add_metadata(doc, doc_type):
    doc.metadata["doc_type"] = doc_type
    return docdocuments = []
for folder in folders:
    doc_type = os.path.basename(folder)
    loader = DirectoryLoader(
        folder,
        glob="**/*.md",
        loader_cls=TextLoader,
        loader_kwargs={"encoding": "utf-8"}
    )
    folder_docs = loader.load()
    documents.extend([add_metadata(doc, doc_type) for doc in folder_docs])
```

This approach preserved the structure of the knowledge base by tagging each document with a `doc_type` based on its parent folder. That metadata later helps filter or score documents during retrieval.

## Splitting into Chunks

Next, I split the documents into overlapping chunks using LangChain’s `CharacterTextSplitter`:

```c
text_splitter = CharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
chunks = text_splitter.split_documents(documents)
```

The overlapping context ensures that important information isn’t lost between segments, which is especially useful when working with transformer-based models that have fixed context windows.

## Why Chunking and Metadata Matter

Chunking and metadata directly impact retrieval quality. Some lessons from experimentation:

- Smaller chunks improve retrieval precision, but too many can increase the computational cost.
- Overlapping chunks maintain semantic continuity, which reduces hallucinations.
- Adding metadata like `doc_type` allows smarter filtering, for example, restricting answers to documents in the “developer-guides” section.

Here’s how I quickly verified the quality of the ingestion:

```c
print(f"Total number of chunks: {len(chunks)}")
print(f"Document types found: {set(doc.metadata['doc_type'] for doc in documents)}")
```

## Key Learnings

1. Markdown parsing works reliably with LangChain loaders, though encoding issues can crop up on certain systems.
2. Folder-based metadata is a simple but effective strategy for organizing document context.
3. Chunking is not one-size-fits-all for different use cases (e.g., chatbot vs. summarizer); you may want different sizes and overlaps.

## Putting It All Together: Enabling Conversational RAG

After setting up the ingestion pipeline and preparing the chunked documents, the next step was to connect it all to a language model capable of intelligent retrieval and dialogue. This is where LangChain’s ConversationalRetrievalChain comes in.

 [![Become a member](https://miro.medium.com/v2/da:true/resize:fit:0/60026f4340686a391639ac58864da18070aa773cea45de6e55fa47fd56bfdb74) ![Become a member](https://miro.medium.com/v2/da:true/resize:fit:0/c061bd6cb52734164bf0c66f2543a6bc2acbe24ae3985dc15c898b3ddb2e1940)](https://medium.com/plans?source=upgrade_membership---post_li_non_moc_upsell--ba201515f6c4---------------------------------------)

Below is the core logic that connects the vector store, the retriever, and the LLM to create a production-ready RAG pipeline:

```c
# Create a new Chat with OpenAI
llm = ChatOpenAI(temperature=0.7, model_name=MODEL)

# Alternative - if you'd like to use Ollama locally, uncomment this line instead
# llm = ChatOpenAI(temperature=0.7, model_name='llama3.2', base_url='http://localhost:11434/v1', api_key='ollama')

# Set up the conversation memory for the chat
memory = ConversationBufferMemory(memory_key='chat_history', return_messages=True)

# The retriever is an abstraction over the VectorStore used during RAG
retriever = vectorstore.as_retriever()

# Combine everything into a Conversational Retrieval Chain
conversation_chain = ConversationalRetrievalChain.from_llm(llm=llm, retriever=retriever, memory=memory)
```

## What Each Component Does:

- **ChatOpenAI or Ollama LLM**: This initializes the language model used for generating responses. You can swap between OpenAI (cloud-based) and Ollama (local) based on your setup.
- **ConversationBufferMemory**: Stores the ongoing chat history, allowing the model to maintain conversational context. This is crucial for follow-up questions or multi-turn interactions.
- **retriever**: Wraps around your vector store and handles the logic for fetching the most relevant chunks based on the user’s query. This is the retrieval part of RAG.
- **ConversationalRetrievalChain**: This ties it all together. It enables the LLM to retrieve relevant knowledge from the vector store, maintain chat history, and respond in context.

## Why This Is Powerful

By combining retrieval with chat memory, your LLM becomes not just a static responder but a **conversational knowledge assistant**. It can look up the most relevant documents, keep track of past queries, and handle follow-ups, all without needing to re-engineer prompts or context every time.

## Next Steps

Now that the ingestion pipeline is in place, the next logical step is to embed the chunks using models like OpenAI, HuggingFace Transformers, or Ollama, and store them in a vector store such as FAISS or Chroma.

This lays the groundwork for building intelligent retrieval systems powered by real company or project documentation no fine-tuning required.

## Final Thoughts

Building a robust ingestion pipeline is foundational for any successful RAG system. This experiment helped me appreciate how thoughtful pre-processing can dramatically influence retrieval quality and the final output from a language model.

If you’re working with internal documentation or enterprise knowledge, getting this step right will save you a lot of downstream pain.

You can check out the full code and other projects in this public GitHub repository:

🔗 [github.com/VishalKhushlani/llm-portfolio](https://github.com/VishalKhushlani/llm-portfolio)

Feel free to connect or reach out on LinkedIn always happy to exchange ideas and collaborate:

👤 [linkedin.com/in/vishal-khushlani-982177175](https://www.linkedin.com/in/vishal-khushlani-982177175/)

Let me know if you’re experimenting with similar setups or want to share feedback!

👨💻 Senior Software Engineer | MSc in Computer Science (Distinction) | AI & ML Enthusiast

## More from vishal khushlani

## Recommended from Medium

[

See more recommendations

](https://medium.com/?source=post_page---read_next_recirc--ba201515f6c4---------------------------------------)