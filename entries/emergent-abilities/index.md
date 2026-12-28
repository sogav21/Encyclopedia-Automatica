A test can turn a small improvement into an abrupt change. An answer that falls just below the pass mark fails, while one that improves by a little can pass. In research on [large language models](entry:large-language-model), an ability is described as **emergent** when measured performance on a task appears to jump as models get larger or use more training computation.

## What the jump describes

In 2022, Jason Wei and colleagues reported tasks where smaller models performed near chance, the score expected from guessing, and larger ones performed substantially better. Their examples included versions of an arithmetic task. They compared models across different scales, such as the number of learned settings or the amount of computation used during training.

A jump between measured points is a statement about the observed scores on a task. It leaves questions about where the change began and what happened between the sizes tested. The paper also distinguished getting the entire answer right from giving it higher probability. On some tasks, the models' [cross-entropy loss](entry:cross-entropy) on the reference answers improved at sizes where exact answers were still rare.

## The same scores under two rules

Consider four fictional variants ordered by increasing size. Suppose the task gives each variant a score equal to the fraction of target items it gets right on a fixed set of items. The four scores are made up. The reporting rule gives a 1 if the score is at or above the pass mark and a 0 otherwise.

| Variant | Fraction correct | Pass at or above 0.50 | Pass at or above 0.52 |
| --- | ---: | ---: | ---: |
| 1 | 0.47 | 0 | 0 |
| 2 | 0.49 | 0 | 0 |
| 3 | 0.51 | 1 | 0 |
| 4 | 0.53 | 1 | 1 |

Every adjacent fraction increases by 0.02. At a cutoff of 0.50, the reported jump happens at variant 3. Raising the cutoff to 0.52 moves the jump to variant 4 with the same four fractions and the same answers. The step comes from the reporting rule in this example.

## What the metric can hide

Rylan Schaeffer, Brando Miranda and Sanmi Koyejo compared scoring rules on the same outputs in a 2023 study. On two arithmetic tasks they examined, requiring the whole answer to match produced sharp changes across model sizes. Token edit distance, which counts the fewest token insertions, deletions and replacements needed to reach the reference answer, showed more gradual improvements on those outputs.

An exact match can still be the appropriate test when an answer must be completely correct. Showing a graded measure alongside it can reveal progress the exact-match score leaves hidden. Measuring closely spaced model sizes or reporting how uncertain the scores are can also help distinguish gradual improvement from a sharp change in measured behavior. A jump that survives those checks warrants further study. The shape of the curve alone leaves open which changes inside a model, if any, produced the result.
