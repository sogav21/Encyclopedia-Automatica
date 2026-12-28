BERT is a language model that can use the words after a blank as clues for what belongs in it. Its name stands for Bidirectional Encoder Representations from Transformers. It learns to turn pieces of text into numerical representations that can be adapted for tasks such as classifying a sentence or finding an answer in a passage.

## How the encoder reads text

BERT breaks text into tokens, which can be whole words or pieces of words. It gives each token a numerical representation, called an embedding, that combines information about the token, its position and which text segment it belongs to. One input can contain a single span or a pair of spans. A special token, `[CLS]`, starts the sequence, and `[SEP]` marks the ends of spans.

The embeddings pass through a stack of Transformer encoder layers. Each layer uses [self-attention](entry:attention-mechanism) to combine information from positions in the input, giving different positions different weights. A small neural network in the layer then transforms the result at each position. The representation at a token can therefore depend on the surrounding text, including provided tokens on both sides.

## How BERT learns

The original BERT learns in two stages. In pretraining, it starts with ordinary text and uses that text to create its own targets. For masked language modeling, it selects 15% of token positions. Of the selected positions, 80% get the `[MASK]` marker, 10% get a random token and 10% are left as they were. The training target at each selected position is the original token in all three cases.

The original training also includes a task called next sentence prediction. BERT receives two text spans and learns to distinguish a span followed by its actual successor from one followed by a randomly sampled span. The target is a choice between two labels for the pair.

## A blank with two different clues

Consider these two inputs:

- She switched on the `[MASK]` to brighten the room.
- She switched on the `[MASK]` to hear the news.

The first ending makes *lamp* a plausible completion. The second makes *radio* plausible. Remove the endings and both inputs become “She switched on the `[MASK]`.” The clue that distinguished the two cases is gone. These are possible readings of invented examples, and several completions may fit each sentence.

## From pretraining to a task

For classification in the original paper, the authors add a layer that predicts a label from the final `[CLS]` representation. They train both that layer and the encoder on labeled examples, a process called fine-tuning. For answer extraction, a different output layer instead uses the representations at individual positions to predict where an answer starts and ends in a passage.

Jacob Devlin, Ming-Wei Chang, Kenton Lee and Kristina Toutanova reported BERT at NAACL in 2019. Their experiments used benchmarks such as GLUE to evaluate the adapted models on specific tasks. Bidirectional context can help with ambiguity when the clues are present, as in the two blanks. It gives the encoder no access to text outside its input. Filling a selected position in a supplied input also differs from how an autoregressive [language model](entry:large-language-model) generates a continuation one token at a time.
