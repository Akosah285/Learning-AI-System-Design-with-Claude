# Chapter 2 Research Notes: Embeddings and Retrieval

Primary sources for the Chapter 2 lesson revision. General principles are separated from implementation-specific behavior.

## Embeddings and similarity

- Embeddings map content to numeric vectors. For asymmetric search, a short query and a longer passage may use different encoding methods; matching vector dimensions alone does not establish compatibility. See [Sentence Transformers: Semantic Search](https://www.sbert.net/examples/sentence_transformer/applications/semantic-search/README.html).
- Cosine similarity measures vector direction, while dot product also depends on vector magnitude. For normalized vectors, cosine and dot-product rankings agree. See [Faiss: MetricType and distances](https://github.com/facebookresearch/faiss/wiki/MetricType-and-distances).

## Exact and approximate search

- Exact search compares against the indexed vectors; approximate nearest-neighbor (ANN) indexes trade some recall for reduced search work. HNSW navigates a graph, while IVF searches selected clusters. Compare ANN against an exact baseline rather than assuming one index is best. See [Faiss: Indexes](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes).
- Product quantization compresses vector representations and can affect ranking quality. Evaluate recall, latency, and memory together on representative queries. See [Faiss: Indexes](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes).
- **Implementation-specific:** pgvector documents that approximate-index scans apply filters after scanning the index, which can return fewer matches; iterative scans can help. Its index behavior and limits vary by index and vector type. See [pgvector: Indexing and Filtering](https://github.com/pgvector/pgvector#indexing).

## Retrieval pipelines and reranking

- A retrieval-augmented generation (RAG) pipeline retrieves source passages to condition a language model's response; retrieval can help ground generation but does not guarantee a correct answer. See the original [Retrieval-Augmented Generation paper](https://arxiv.org/abs/2005.11401).
- A reranker can rescore a smaller candidate set, but cannot recover relevant material absent from that set. See [Sentence Transformers: Retrieve & Re-Rank](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html).
