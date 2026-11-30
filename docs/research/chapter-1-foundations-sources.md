# Chapter 1 Research Notes: Foundations

Primary sources for the introductory lessons. The chapter uses these as grounding examples, not as claims that one architecture or statistic applies universally.

## Generative and discriminative models

- In the GAN formulation, the generator models the data distribution while the discriminator estimates whether a sample came from the data or the generator. Use this as an example of complementary generative and discriminative tasks, not as a definition of every modern model. See [Generative Adversarial Networks](https://arxiv.org/abs/1406.2661).

## Scaling and training data

- The Chinchilla study examined model size and training-token count under a fixed compute budget; it found that the tested models were undertrained and that compute-optimal training required balancing model size with data. Treat its results as evidence against "bigger is always better," not as a universal ratio for every model, dataset, or budget. See [Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556).

## Risk framing

- Generative AI risk assessment should cover multiple sources of risk and context rather than treating a model score as a full safety assessment. See [NIST AI 600-1: Artificial Intelligence Risk Management Framework - Generative Artificial Intelligence Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) and [OWASP: LLM Prompt Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html).
