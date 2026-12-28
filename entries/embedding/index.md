The word *bank* can refer to a place that handles money or the land beside a river. A language model works with numbers, so it needs a numerical way to represent the word and, in some models, the context around it. An **embedding** is a representation of an item as a vector, an ordered list of numbers. The vector can help a model use the item or compare it with others represented in the same space.

## Words, occurrences and sentences

A **static embedding** assigns one stored vector to each vocabulary item. Bengio and colleagues learned such vectors for words while training a model to predict the next word. A model that splits text into pieces with [byte pair encoding](entry:byte-pair-encoding) can store a vector for each piece, or token. In a fixed model, every occurrence of the same token starts with the same vector from that table.

A **contextual embedding** is computed for an occurrence of a token. The representation can change with the surrounding text, so *bank* in *river bank* can receive a different vector from *bank* in *bank account*. Peters and colleagues used the surrounding sentence to compute contextual word representations. A model can start with static token vectors and then produce contextual ones in later layers, for example by using an [attention mechanism](entry:attention-mechanism) to combine information across positions.

A **sentence embedding** describes the whole sequence with one vector, even when sentences have different lengths. A sentence encoder can combine the vectors at different positions, for example by taking their mean. Reimers and Gurevych's Sentence-BERT is an example of a model trained to produce sentence vectors for comparison. Token and sentence embeddings describe different units.

## How to compare vectors

A training objective shapes which properties the vector represents. For example, learning to predict the next word rewards distinctions that help with that prediction. The result is a space of possible vectors. Any comparison needs a shared space and a rule for scoring how similar two vectors are. Independently trained encoders can use different coordinate systems even when their vectors have the same number of entries.

One rule is **cosine similarity**. For two nonzero vectors $x$ and $y$, it is their dot product divided by the product of their lengths.

$$
\operatorname{cosine}(x,y)=\frac{x\cdot y}{\lVert x\rVert\,\lVert y\rVert}.
$$

Here $x\cdot y$ adds the products of matching coordinates, and $\lVert x\rVert$ and $\lVert y\rVert$ are the vector lengths. Dividing by the lengths makes the score depend on the angle between the vectors. A zero vector has no direction, so the mathematical formula is undefined for it.

## A worked comparison

Take a query vector $Q=(1,0)$ and three candidate vectors. These are synthetic inputs chosen to show how the scores behave.

| Candidate | Coordinates | Dot product with Q | Cosine with Q |
| --- | --- | ---: | ---: |
| A | $(2,1)$ | 2 | $2/\sqrt{5}$ |
| B | $(1,2)$ | 1 | $1/\sqrt{5}$ |
| C | $(20,10)$ | 20 | $2/\sqrt{5}$ |

The length of $Q$ is 1. Both A and B have length $\sqrt{5}$, so A gets the higher cosine because it points more nearly along Q. C is ten times A, so the dot product and length both grow tenfold and cancel in the cosine calculation. A and C tie even though the raw dot product ranks C ahead of A.

## What a score leaves out

A tie with one query does not establish that the items have the same meaning. The score is a comparison under a chosen encoder and metric. Even with an encoder designed for text similarity, whether a high score tracks the relation of interest needs to be checked on examples from that task. An embedding is a representation shaped by an objective. Its usefulness depends on which distinctions the objective taught it to keep.
