import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch08l02',
    chapter: 8,
    lesson: 2,
    title: 'Vision-Language Models',
    subtitle: 'Design image-and-text flows that account for visual ambiguity, resolution, and privacy.',
    estimatedMinutes: 9,
    tags: ['vision', 'multimodal', 'evaluation'],
    prerequisites: ['ch08l01'],
  },
  intro: '## Your goal\n\nBy the end, you can trace an image question through a vision-language model and identify what should be evaluated beyond fluent text.\n\n## Ask about a product photo\n\nA customer uploads a picture of a damaged package and asks whether the item is broken. The application validates the file, checks access and size limits, and sends the image with the question to a vision-language model. Depending on the architecture, the image may be encoded as patches or another visual representation. The answer can still miss a small detail or misread the scene.\n\nImage content is user input. Protect it as sensitive data where appropriate, and do not let text embedded in an image override application instructions. Define when the system should ask for another photo or hand off to a human.',
  stepsTitle: 'Trace an image question',
  steps: [
    { label: 'Validate the media', description: 'Check type, dimensions, size, and user permissions before processing or storing an image.' },
    { label: 'Pair image and task', description: 'Send the visual input with a precise question and any relevant context; avoid unrelated personal data.' },
    { label: 'Interpret cautiously', description: 'The model may identify objects or describe relationships, but ambiguity and fine details can lead to errors.' },
    { label: 'Act on evidence', description: 'Ask for clarification or human review when the image is unclear or the decision has significant consequences.' },
  ],
  firstCheck: {
    prompt: 'The image is blurry and the model cannot tell whether a seal is broken. What is a useful next step?',
    options: ['Ask for a clearer image or route to an appropriate review path', 'Accept the most fluent description as reliable visual evidence', 'Use the user’s wording to infer details missing from the image', 'Skip input-quality checks when the model returns an answer'],
    correctIndex: 0,
    explanation: 'When visual evidence is insufficient, request better input or use a defined human fallback rather than pretending certainty.',
  },
  continuation: '## Evaluate the visual task itself\n\nTest images that reflect the real capture conditions: varied lighting, orientation, occlusion, resolution, and relevant edge cases. Score the actual decision or description the product needs, not just whether the response sounds plausible. Break down errors by image type and user scenario, and ensure the evaluation set is handled with appropriate privacy protections.\n\nHigher resolution or more image crops may improve access to details but can increase latency, memory, or cost. Compare settings under the target workload and document their limits. If the task is important, provide a path for users to correct the model or request human assistance.',
  secondCheck: {
    prompt: 'What is the best way to assess a vision-language model for package-damage triage?',
    options: ['Evaluate decisions on representative images and capture conditions', 'Use text-only benchmark scores as a substitute for image tests', 'Score response length without checking the visual decision', 'Assume high resolution removes every source of model error'],
    correctIndex: 0,
    explanation: 'Evaluation should reflect the visual conditions and outcome the product actually needs.',
  },
  hint: { summary: 'Plan for visual uncertainty', content: 'A model can describe an image convincingly and still miss a relevant detail. Define confidence, clarification, and human-review paths.' },
  review: [
    { prompt: 'What does a vision-language model receive?', options: ['Visual input together with a language task or context', 'A user’s access rules without the visual input', 'A text embedding in place of the image', 'A label that guarantees the visual answer is correct'], correctIndex: 0, explanation: 'The model combines image information with text instructions or questions.' },
    { prompt: 'What can higher image resolution change?', options: ['Detail available and the compute or memory required', 'Which user is authorized to view the image', 'The number of people using the service', 'Whether the visual output needs evaluation'], correctIndex: 0, explanation: 'Higher resolution can expose more detail but also increase resource requirements.' },
    { prompt: 'What is a safe response to ambiguous visual evidence?', options: ['Ask for clarification or use a defined fallback', 'Fill in the most likely detail without evidence', 'Treat a confident response as certain', 'Remove user review from the decision path'], correctIndex: 0, explanation: 'Uncertainty should lead to clarification or review when the product decision depends on it.' },
    { prompt: 'How should visual quality be measured?', options: ['Against the intended task on representative images', 'By fluent wording without checking image decisions', 'By parameter count without task outcomes', 'By upload time without testing model behavior'], correctIndex: 0, explanation: 'The metric should match the visual behavior users rely on.' },
  ],
  recall: {
    type: 'fill_blank',
    prompt: 'When an uploaded image is unclear or the decision has significant consequences, the lesson says to ask for clarification or route the case to ____.',
    acceptedAnswers: ['human review', 'a human', 'human assistance', 'human handoff', 'manual review'],
    explanation: 'A vision-language model can describe an image convincingly and still miss a relevant detail. Clarification and human review are the defined fallbacks when visual evidence is insufficient.',
  },
})
