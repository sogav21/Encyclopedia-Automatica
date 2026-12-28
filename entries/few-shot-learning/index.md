A system may have to sort new items into categories after seeing only a handful of labelled examples. **Few-shot learning** is the setting in which only a small number of examples of a new task or class are available for this adaptation. The examples might guide a model through a prompt, or they might be used by a method that builds a classifier from them. The term describes how much task-specific evidence is available, while the method determines how the system uses it.

## Support and query examples

In a classification benchmark, the labelled examples that the method can use make up the **support set**. It predicts labels for other examples, called **queries**. A query's true label is held back from the predictor and used to score the result afterward. Vinyals and colleagues used this separation in their work on matching networks, which predict a query's label by comparing it with labelled support examples.

An $N$-way $K$-shot classification task has $N$ classes and $K$ support examples per class. A two-way, two-shot task therefore has four labelled support examples in total. In prompt-based experiments, a shot often means one demonstration in the prompt as a whole. A two-shot prompt in that convention contains two demonstrations in total, so the counting convention matters.

## Different ways to use a few examples

Brown and colleagues gave a [large language model](entry:large-language-model) examples as text in its prompt and held its weights fixed. This is a form of **in-context learning**. A one-shot prompt contains one demonstration. A zero-shot prompt contains no task demonstrations, although it can still include instructions.

Other methods use support examples differently. Snell and colleagues classify a query by comparing its representation with a **prototype** for each class, the mean of that class's support representations. The prototypes change with the examples. Finn and colleagues take a different approach: they use a small number of gradient updates to adapt model parameters to a new task. Few-shot learning can describe any of these settings, even though what changes during task adaptation differs.

## Two labels on a number line

Suppose LUM has support values 1 and 3, and TAV has support values 7 and 9. Use the raw number as its representation. The class prototypes are

$$
c_{\mathrm{LUM}}=(1+3)/2=2,\qquad c_{\mathrm{TAV}}=(7+9)/2=8.
$$

Here each $c$ is the mean of the values for its class. Measure distance by the absolute difference from a prototype and choose the closer one.

| Query | To LUM | To TAV | Result |
| ---: | ---: | ---: | --- |
| 4 | 2 | 4 | LUM |
| 6 | 4 | 2 | TAV |
| 5 | 3 | 3 | Tie |

The rule as stated cannot choose a label for 5. If the labelled support examples are removed, the two names alone give no way to assign them to positions on the number line. This particular prototype rule then has neither a class mean nor a label mapping defined by the data.

## What a result can show

There is no general accuracy guarantee from a small support set. Performance can depend on which examples it contains, how observations are represented, and how the evaluation queries differ from the support. Letting a query's label or a duplicate of the same observation into the support would make an evaluation less informative about new observations. Keeping those roles separate helps distinguish learning a pattern from [overfitting](entry:overfitting) to the examples available for adaptation.
