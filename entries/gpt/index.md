Give a GPT model the start of a sentence and it can produce a continuation, one piece of text at a time. GPT stands for Generative Pre-trained Transformer and names a family of [language models](entry:large-language-model) developed by OpenAI. Each generation step begins with a set of probabilities for what might come next.

## How a prefix becomes a continuation

The model reads tokens, small pieces of text such as a word, part of a word, or a punctuation mark. A stack of Transformer decoder layers uses [self-attention](entry:attention-mechanism) to combine information from token positions. In a GPT-style decoder, attention at a position can use that position and earlier ones. This restriction is called *causal attention*. A prediction for the next token uses the available prefix, the sequence already supplied or generated.

At each step the decoder assigns probabilities to possible next tokens. A selection rule can choose the most probable token or sample from a distribution. Once selected, the token becomes part of the prefix for the next prediction. The process repeats until a stopping condition, such as a length limit, is reached.

## Two steps on paper

Suppose *Keep* is the prompt, each of the following words stands for one token, and the next token is *left* with probability 0.60 or *right* with probability 0.40. The probabilities below are made up for this example. After *Keep left*, the probability of *now* is 0.25, while after *Keep right* it is 0.75. In this example the only other option for the second token is *later*.

| Continuation | First token | Second token, given the first | Probability of the two tokens |
| --- | ---: | ---: | ---: |
| left now | 0.60 | 0.25 | 0.15 |
| right now | 0.40 | 0.75 | 0.30 |
| left later | 0.60 | 0.75 | 0.45 |
| right later | 0.40 | 0.25 | 0.10 |

Multiply the probability of the first token by the probability of the second given that first token. *Right now* is twice as probable as *left now* under these assumptions. *Left later* is more probable than either. The comparison depends on which continuations are under consideration.

## Pretraining, prompting, and post-training

In the 2018 work by Alec Radford and colleagues, pretraining used the tokens already present in text as targets: the model learned to assign higher probability to an observed next token given its preceding context. This changes the model's parameters, the numerical settings that determine its predictions. The same paper adapted the pretrained model further for specific tasks using labeled examples.

A prompt works at generation time by changing the supplied text. For example, the 2020 GPT-3 study by Tom Brown and colleagues used text prompts to specify tasks, sometimes including a few worked examples. In those evaluations the model's parameters stayed fixed as it processed each task.

Post-training uses a pretrained model as its starting point and adjusts the parameters for a different objective. In the 2022 InstructGPT study, Long Ouyang and colleagues first adapted GPT-3 using examples of responses written by people. They then used human rankings of responses to train a separate model that scored them, and used its scores as feedback to further adapt the language model. These stages are one historical approach to [AI alignment](entry:ai-alignment). The study still found mistakes in the resulting models, and a high probability for a continuation gives no guarantee that its claims are correct.
