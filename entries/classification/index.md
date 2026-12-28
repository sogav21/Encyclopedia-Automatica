A sorter receives an item and must label it as paper or glass. In **classification**, a model uses measurements or other inputs to predict a category from a defined set. It learns from examples with known labels, which makes this a supervised learning task. The label is a discrete outcome, even when it is stored as a number such as 0 or 1.

## What kind of label?

**Binary classification** assigns one of two labels to each example, such as paper or glass. **Multiclass classification** also assigns one label, with more than two options, such as paper, glass or metal. In **multilabel classification**, several labels can apply to the same example, and sometimes none apply. A book could be tagged both mystery and historical fiction.

**Regression** predicts a numerical quantity, such as the weight of an item. A classification model might use weight as an input and still output a category. **Clustering** groups examples by patterns in the inputs without learning from known target labels. The groups found by a method such as [k-means](entry:k-means) do not automatically have the meanings of categories supplied for a classification task.

## From scores to labels

Some classifiers produce scores before they produce labels. In a binary task, a rule can predict glass when its score passes a chosen cutoff, called a **threshold**. Some scores estimate probabilities. Others simply rank evidence for a label on a different scale, so the same numerical cutoff has no universal meaning.

In a single-label multiclass task, one common rule chooses the class with the highest score. In a multilabel task, separate cutoffs can decide which labels to include. A rule for making a label decision is separate from how the model learns its scores. For example, [cross-entropy](entry:cross-entropy) can be used to train a classifier that predicts class probabilities.

## A worked example

Consider ten held-out items whose material is known, eight paper and two glass. Two fictional classifiers make the predictions below. Each table is a **confusion matrix**, which counts predictions for each combination of actual class and predicted class. Rows show actual classes, and columns show predicted classes. Both use the order paper, then glass.

**Classifier A**

| Actual class | Predicted paper | Predicted glass |
| --- | ---: | ---: |
| Paper | 8 | 0 |
| Glass | 2 | 0 |

**Classifier B**

| Actual class | Predicted paper | Predicted glass |
| --- | ---: | ---: |
| Paper | 7 | 1 |
| Glass | 1 | 1 |

**Accuracy** is the fraction of all predictions that are correct. These are the diagonal counts of each table. Both classifiers get 8 out of 10 right, for 80% accuracy.

For a particular class, **recall** is the fraction of its actual items that the classifier finds. A finds 0 of the 2 glass items, so its glass recall is 0%. B finds 1 of 2, giving 50% glass recall. **Precision** is the fraction of items predicted as that class that really belong to it. B calls two items glass and one really is glass, so its glass precision is 50%. A never predicts glass, so its glass precision is undefined.

## Choosing what to measure

The same accuracy hides different mistakes. B finds a glass item that A misses and also sends one paper item to the glass category. Which mistakes matter depends on the task. The ten items illustrate how to count the errors. A larger evaluation would give more evidence about how often either pattern occurs.

Assess a classifier on held-out examples that were used neither to fit it nor to select its decision rule. If the threshold is chosen using validation data or [cross-validation](entry:cross-validation), keep a separate test set for the final estimate. Alongside accuracy, report metrics for the classes and mistakes that matter in the intended use.
