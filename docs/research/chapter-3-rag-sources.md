# Chapter 3 Research Notes: Retrieval-Augmented Generation

Primary sources for beginner lessons. Provider defaults are examples, not universal recommendations.

## Retrieve and generate

- RAG retrieves passages for a query and uses them, together with the query, to generate an answer. The original paper used a dense Wikipedia index and a sequence-to-sequence generator; that architecture is one implementation, not a requirement for every RAG system. See [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/html/2005.11401).

## Chunking and indexing

- Chunking balances focused retrieval against preserving surrounding context. In one multi-dataset study, retrieval-effective fixed chunk sizes varied with the dataset and embedding model, so its findings do not establish one universal size. See [Rethinking Chunk Size for Long-Document Retrieval](https://arxiv.org/html/2505.21700).
- Overlap can preserve context across boundaries but duplicates text. Azure's 512-token chunk and 25% overlap are a **starting recommendation**, not an optimum for every corpus. See [Chunk Documents - Azure AI Search](https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents).
- **Faiss-specific:** exact flat indexes scan vectors; IVF searches selected partitions and can miss the nearest neighbor. Its `nprobe` setting exposes a speed-accuracy trade-off. See [Faiss indexes](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes).

## Evaluation and tuning

- Evaluate retrieval separately from generation: check whether relevant evidence was retrieved, then whether the answer is relevant, complete, and supported by that evidence. Groundedness is not the same as correctness if the source itself is wrong. See [Ragas: Automated Evaluation of Retrieval Augmented Generation](https://arxiv.org/html/2309.15217) and [RAG Evaluators - Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rag-evaluators).
- Use representative queries and relevance labels to compare chunk sizes, search settings, and top-k; inspect answer quality separately. Automated judge scores are estimates, not ground truth. See [RAG Evaluators - Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rag-evaluators) and [Ragas](https://arxiv.org/html/2309.15217).

## Failure modes

- Relevant evidence can be missed, and a generator can fail to use evidence it receives. In tested models, relevant information placed in the middle of long contexts was often used less reliably. See [Lost in the Middle: How Language Models Use Long Contexts](https://arxiv.org/html/2307.03172).
- Retrieved material can itself be malicious or misleading: PoisonedRAG demonstrated attacker-inserted documents inducing targeted answers under its experimental conditions. See [PoisonedRAG](https://www.usenix.org/conference/usenixsecurity25/presentation/zou-poisonedrag).
