import type { FigureId } from '../../../types/lesson'

export interface FigureMeta {
  width: number
  height: number
  scenes: string[]
}

export const FIGURES: Record<FigureId, FigureMeta> = {
  'genai-product-flow': {
    width: 360,
    height: 236,
    scenes: [
      'A support message enters a product flow. Classification, retrieval, and generation are available as separate jobs.',
      'A classifier routes the refund request to the billing category.',
      'A retriever finds the current refund policy, and the product checks relevance and access.',
      'A generative model drafts a response from the question and policy evidence; the answer is checked against its source.',
    ],
  },
  'embedding-space': {
    width: 360,
    height: 236,
    scenes: [
      'Four help articles pass through the embedding model and become points in a two-dimensional sketch of vector space. The refund and return articles land close together; the password and shipping articles land farther away.',
      'The question "Where is my refund?" passes through the same embedding model and lands as a highlighted point beside the refund and return articles.',
      'A search radius widens around the question and takes in its three nearest articles. The article list reorders by rank: refund timing, return label, shipping zones; reset password falls outside. A note reads: ranked candidates, not answers.',
    ],
  },
  'rag-request': {
    width: 360,
    height: 256,
    scenes: [
      'Ahead of time, a help article is split into three chunks that are filed into a shared search index. The per-request path below is idle.',
      'The customer question "Where is my refund?" travels to the index, and two matching chunks light up.',
      'The question and the two retrieved passages, labelled p1 and p2, move into the model input.',
      'The model input flows into the model, which writes an answer. The answer cites p1 and p2, the passages it was given.',
    ],
  },
  'continuous-batching': {
    width: 360,
    height: 236,
    scenes: [
      'Seven requests, R1 to R7, arrive in a queue. Each carries a bar showing how long its output will be.',
      'R1 to R4 move into the four GPU slots. R5, R6 and R7 wait in the queue. All four slots are in use.',
      'A playhead sweeps across nine iterations while the bars fill. When R4 finishes after iteration 2, R5 takes its slot straight away; R6 and R7 join the same way when R2 and R3 finish.',
      'A burst arrives while the batch is full. R8 to R10 fill the queue up to its limit of three; R11 and R12 are rejected with a retry-later response instead of waiting without bound.',
    ],
  },
  'prompt-assembly': {
    width: 360,
    height: 236,
    scenes: [
      'The prompt starts with an explicit task: answer a policy question from supplied evidence.',
      'Relevant policy passages and the user question are added as labeled context.',
      'A boundary tells the model to acknowledge missing evidence and not invent policy details.',
      'The assembled prompt requests a concise answer and source title in a format the application can validate.',
    ],
  },
  'adaptation-path': {
    width: 360,
    height: 236,
    scenes: [
      'An inconsistent answer is a symptom, not yet a reason to fine-tune; the team first identifies the failure type.',
      'Prompting addresses unclear instructions, while retrieval supplies current or private facts at request time.',
      'Fine-tuning is considered for a repeated behavior gap when representative training and evaluation examples are available.',
      'Prompt, retrieval, and tuning are compared with the same held-out examples across quality, safety, latency, and cost.',
    ],
  },
  'agent-control-loop': {
    width: 360,
    height: 236,
    scenes: [
      'A support task has a goal and a set of permitted actions; a fixed retrieval-and-answer workflow is enough when the path is predictable.',
      'A controller can choose the next action when intermediate observations change what is useful.',
      'The agent loop is bounded by an allowed tool set, step and time limits, and an explicit stopping condition.',
      'Missing data, tool errors, or uncertain results lead to a defined stop, retry, or human handoff.',
    ],
  },
  'image-job-lifecycle': {
    width: 360,
    height: 236,
    scenes: [
      'The image request is checked for permission, content policy, input limits, and quota before generation capacity is used.',
      'Accepted work receives a job record and waits in a queue instead of blocking the request.',
      'The model runs as a job; the system records progress, errors, and any required output checks.',
      'The output is stored with access and retention metadata, then delivered through an authorized path.',
    ],
  },
  'cache-rate-limit': {
    width: 360,
    height: 236,
    scenes: [
      'A response is reusable only when the cache key includes the user and the context that affects the answer.',
      'A time-to-live or invalidation rule prevents reuse after source, permission, or prompt changes.',
      'A token bucket admits a bounded burst and refills at a sustained rate.',
      'Excess requests receive a clear limit response; clients retry with bounded backoff instead of amplifying overload.',
    ],
  },
  'capacity-estimate': {
    width: 360,
    height: 236,
    scenes: [
      'The estimate boundary is one user request, kept distinct from downstream model calls.',
      'The assumptions are 100,000 requests per day, 86,400 seconds per day, and two seconds average time in the system.',
      'Dividing gives about 1.16 requests per second; multiplying by two seconds gives about 2.3 average in-flight requests.',
      'This average is not peak capacity: bursts, long-tail requests, and retries add uncertainty to measure.',
    ],
  },
  'tenant-chatbot': {
    width: 360,
    height: 236,
    scenes: [
      'A multi-tenant chatbot starts with tenant setup, user roles, connected data, and product requirements.',
      'An authenticated request flows through conversation state, model routing, retrieval or tools, and a response stream.',
      'Tenant identity scopes configuration, history, and retrieval results at every data boundary.',
      'Per-tenant quotas, failure handling, and latency and isolation signals keep the shared platform operable.',
    ],
  },
}
