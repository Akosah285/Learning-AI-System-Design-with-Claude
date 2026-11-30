# Chapters 4–11 Research Notes

Primary sources for course lessons. Examples and calculations are illustrative; provider behavior, prices, and model availability can change.

## Chapter 4: Serving and inference

- Autoregressive generation produces tokens over multiple iterations. **Continuous batching** can change batch membership between iterations rather than waiting for every request in a fixed batch. See [Orca: A Distributed Serving System for Transformer-Based Generative Models](https://www.usenix.org/conference/osdi22/presentation/yu).
- The **KV cache** holds attention state for previously processed tokens; its memory grows with active sequence length. PagedAttention manages this memory in blocks to reduce fragmentation and enable sharing. Reported speedups are experimental results, not universal guarantees. See [Efficient Memory Management for Large Language Model Serving with PagedAttention](https://arxiv.org/abs/2309.06180).
- Measure time to first token, inter-token latency, end-to-end latency, throughput, and memory separately. More batching can improve throughput without necessarily improving an individual request's latency. **vLLM-specific:** its disaggregated-prefill documentation describes separate prefill and decode instances for latency tuning; results and trade-offs are workload-specific. See [vLLM: Disaggregated Prefilling](https://docs.vllm.ai/en/v0.10.2/features/disagg_prefill.html).

## Chapter 5: Prompts, testing, and guardrails

- Define success criteria and an evaluation set before iterating on a prompt. Test representative cases, edge cases, and regressions; calibrate automated grading against human judgment. See [Anthropic: Prompt Engineering Overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview) and [OpenAI: Evaluation Best Practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices).
- Explicit instructions, examples, and structured input can help communicate a task, but delimiters alone are **not a security boundary**. Untrusted documents, tool results, and images can contain prompt injections. Use layered controls: least-privilege tools, argument validation, output checks, and approval for consequential actions. See [OWASP: LLM Prompt Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html).

## Chapter 6: Fine-tuning, data, and evaluation

- Supervised fine-tuning trains on examples of inputs and desired outputs. Establish a prompt-only baseline and evaluate the tuned model against it on representative held-out data. Fine-tuning is not a substitute for an evaluation plan. See [OpenAI: Supervised Fine-Tuning](https://developers.openai.com/api/docs/guides/supervised-fine-tuning.md).
- LoRA freezes base weights and trains smaller low-rank update matrices; QLoRA additionally uses a quantized frozen base. These methods reduce training resource requirements, but quality and savings depend on the task and setup. LoRA's no-added-latency result assumes its update is merged into the base weights. See [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/html/2106.09685v2) and [QLoRA: Efficient Finetuning of Quantized LLMs](https://arxiv.org/abs/2305.14314).
- Keep training and evaluation examples separate, including related or duplicated examples where possible; compare task quality, safety, and cost rather than training loss alone. See [OpenAI: Supervised Fine-Tuning](https://developers.openai.com/api/docs/guides/supervised-fine-tuning.md) and [Evaluation Best Practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices).

## Chapter 7: Agents and tools

- ReAct illustrates a loop that interleaves reasoning, actions, and observations; tool access can provide external information, but does not guarantee correctness. See [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629).
- In a typical function-calling flow, the model proposes a call, application code executes it, and the result is returned to the model. The application remains responsible for authorization and validation. See [OpenAI: Function Calling](https://developers.openai.com/api/docs/guides/function-calling) and [MCP Specification: Tools](https://modelcontextprotocol.io/specification/2025-06-18/server/tools).
- Multiple agents can divide work and use distinct tools or roles, but add coordination and model calls. Compare them against a simpler single-agent baseline on task success, latency, cost, and failure handling rather than assuming improvement. See [AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation](https://arxiv.org/abs/2308.08155).

## Chapter 8: Multimodal systems

- A vision transformer can process an image as a sequence of patches; CLIP learns image and text representations from paired examples, enabling text-to-image matching. These are examples of architectures, not descriptions of every vision model. See [An Image is Worth 16×16 Words](https://arxiv.org/abs/2010.11929) and [Learning Transferable Visual Models From Natural Language Supervision](https://arxiv.org/abs/2103.00020).
- Speech recognition converts audio to text, but a transcript can omit non-speech sounds. Video systems may need frames, timestamps, speech, and environmental audio; sampling fewer frames saves work but can miss brief events. See [Robust Speech Recognition via Large-Scale Weak Supervision](https://arxiv.org/abs/2212.04356) and [Gemini API: Video understanding](https://ai.google.dev/gemini-api/docs/video-understanding).

## Chapter 9: Caching, limits, cost, and observability

- **Prefix caching** reuses computation for an unchanged prompt prefix; it is different from returning a previously generated answer. **OpenAI-specific:** cache eligibility, pricing, and matching rules are provider behavior and should be checked in current documentation. See [OpenAI: Prompt Caching](https://developers.openai.com/api/docs/guides/prompt-caching).
- A token bucket models a sustained refill rate plus a bounded burst capacity. HTTP `429` indicates too many requests and can include `Retry-After`; clients should apply bounded retries rather than retrying indefinitely. See [RFC 2697: A Single Rate Three Color Marker](https://www.rfc-editor.org/rfc/rfc2697.html) and [RFC 6585 §4: 429 Too Many Requests](https://www.rfc-editor.org/rfc/rfc6585.html#section-4).
- Trace a request across retrieval, model calls, tools, and retries; a span represents one unit of work. Track latency distributions, errors, token use, and estimated spend while limiting sensitive data in telemetry. See [OpenTelemetry: Traces](https://opentelemetry.io/docs/concepts/signals/traces/) and [Google SRE: Implementing SLOs](https://sre.google/workbook/implementing-slos/).
- **Illustrative cost equation:** `requests × (input tokens × input price + output tokens × output price)`, with consistent price units. Add embedding, storage, tool, cache, retry, and infrastructure costs where applicable. Prices and billing rules are provider- and time-specific; use the current rate card.

## Chapter 10: Estimation

- For a stable system and consistently defined boundaries, **Little's Law** relates average in-flight work, throughput, and time: `L = λW`. For example, 10 requests/second at 2 seconds average end-to-end time implies 20 requests in the system on average. This does not predict peak concurrency or tail latency. See [Little's Law as Viewed on Its 50th Anniversary](https://projectproduction.org/journal/reprint-littles-law-as-viewed-on-its-50th-anniversary/).
- State assumptions and units: traffic rate, prompt and output lengths, cache hit rate, peak-to-average ratio, retries, and measured capacity at the target latency. Validate capacity under representative load rather than sizing solely from average traffic. See [Google SRE: Implementing SLOs](https://sre.google/workbook/implementing-slos/).

## Chapter 11: Interview case-study rubric

**Proposed teaching rubric, not an external standard:** assess whether the candidate:

1. Clarifies users, task, constraints, and success criteria.
2. Draws an end-to-end data flow and explains component choices.
3. Estimates traffic, latency, capacity, and cost with stated assumptions.
4. Plans task-specific evaluation and distinguishes model quality from service reliability.
5. Addresses security, privacy, failure modes, and operational monitoring.
6. Compares alternatives and identifies what to measure next.

The rubric combines evaluation and reliability practices from [OpenAI: Evaluation Best Practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices), [Google SRE: Implementing SLOs](https://sre.google/workbook/implementing-slos/), and [OWASP: LLM Prompt Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html).

**Availability caveat:** OpenAI's cited fine-tuning guide currently announces its platform wind-down; its data and evaluation principles remain useful, but the platform should not be presented as a durable setup recommendation.
