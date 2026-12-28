Two people can train a decision tree on the same examples and get different trees. If one allows only a few levels of questions, that tree may make broader guesses. A **hyperparameter** is a setting that controls how a model is built or trained, such as the greatest depth a tree is allowed to reach. Changing the setting can change which patterns the learner is able to capture.

## Settings and learned values

In a decision tree, the learner uses the training examples to choose which questions to ask and where to split the data. The maximum depth is supplied to the learner as a setting. In a model with weights, the learner fits the weights, and a hyperparameter can determine how strongly large weights are penalized. That penalty is a form of regularization, which can help control [overfitting](entry:overfitting).

Other settings control the steps taken during learning. In [gradient descent](entry:gradient-descent), the learning rate controls how large an update is. A run can use the same rate throughout, or follow a schedule that changes it as training proceeds. The chosen rule for changing the rate is part of the configuration. Hyperparameters can also be chosen automatically by a search that compares training runs.

## A worked example

Suppose there are ten labeled examples and two candidate maximum depths for a tree. Divide the examples into two folds of five. For each depth, fit on the second fold and score on the first, then fit a fresh tree on the first and score on the second. Both depths use the same folds. The following counts are invented to show how the comparison works.

| Maximum depth | Correct on fold 1 | Correct on fold 2 | Mean accuracy |
| --- | --- | --- | --- |
| 2 | 4 of 5 | 4 of 5 | 80% |
| 5 | 5 of 5 | 2 of 5 | 70% |

Depth 2 gets $4 + 4 = 8$ correct out of 10 across the two rounds. Depth 5 gets $5 + 2 = 7$ out of 10. The folds are the same size, so those totals give the same percentages as averaging the two fold accuracies. Depth 5 has the best single fold. If the selection rule is highest mean accuracy, depth 2 wins.

## Searching under a budget

When there is a separate validation set, train each candidate on the training data and compare its predictions on that validation set. [Cross-validation](entry:cross-validation) rotates which portion is held back and combines the validation scores. Use the same folds and scoring rule for each candidate so the scores are comparable.

A **grid search** systematically tries combinations from lists of settings. A grid with three maximum depths and four minimum leaf sizes contains twelve candidates. With two validation folds, that is twenty-four fits for the comparison. A **random search** can use the same budget of twelve candidates by sampling combinations from chosen lists or distributions. It may explore an important setting more widely if several of the others matter little. A small grid is useful when particular combinations should all be checked. The comparison depends on the budget, the ranges searched and the problem.

## The final check

The score used to pick a setting is a validation score. Trying many settings can favor one that happens to suit the validation examples especially well. Once the settings and the way of scoring are locked, use a separate test set for the final estimate. Repeatedly adjusting the settings in response to test scores turns that set into another source of feedback and makes the reported result less informative about new data.
