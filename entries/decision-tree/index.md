A decision tree predicts by asking a series of questions about an example. Each answer sends the example down a branch, and the last stop supplies the prediction. A tree can assign a category, such as a label on a parcel, or estimate a number, such as its weight. In a learned tree, labelled examples determine the questions and the predictions.

## From root to leaf

The first node is the **root**. A node inside the tree tests an input feature, a measured or recorded property. A test might ask whether the parcel's width is at most a given value. The branches follow the possible answers. The path ends at a **leaf**, where there are no more tests.

A classification leaf can predict the most frequent label among the training examples that reached it. A regression leaf can predict their mean target value when the criterion is squared error. The tree keeps the same tests and leaf predictions for new examples.

## Choosing a split

In the CART family described by Breiman and colleagues, a split separates the examples at a node into two groups. A classification tree can use **Gini impurity** to measure how mixed the labels are. For two labels A and B, use their fractions $p_A$ and $p_B$ within the node.

$$
I=1-(p_A^2+p_B^2).
$$

The symbol $I$ denotes the impurity. It is zero when all labels agree and equals one half when the two classes are equally frequent. To score a split, average the two child impurities with weights equal to their shares of the examples in the parent node. The gain is the parent's impurity minus that weighted average. A greedy tree chooses a split for its local gain at the current node. That choice gives no guarantee that the finished tree will be best among all trees.

## A worked split

Take eight fictional parcels whose widths in centimeters are 1 through 8. Their labels in that order are A, B, A, A, B, B, A, B. The root has four examples of each label, so its Gini impurity is $1/2$. Compare two candidate thresholds. For each, the left group contains widths at or below the threshold and the right group contains the rest.

| Threshold (cm) | Left counts (A, B) | Right counts (A, B) |
| --- | ---: | ---: |
| 4.5 | (3, 1) | (1, 3) |
| 1.5 | (1, 0) | (3, 4) |

At 4.5, both groups have impurity $3/8$ and contain four examples, so the weighted impurity is $3/8$ and the gain is $1/8$. At 1.5, the one-example group is pure and the seven-example group has impurity $24/49$. The weighted impurity is

$$
\frac{1}{8}\cdot0+\frac{7}{8}\cdot\frac{24}{49}=\frac37.
$$

The gain at 1.5 is $1/14$, so 4.5 wins **between these two candidates**. Giving both children equal weight would make the score at 1.5 look like $12/49$, which is lower than $3/8$ and would reverse the ranking. The pure child represents only one of the eight parcels. If the tree stops after the chosen split, a new width of 3 cm goes left and predicts A, while 6 cm goes right and predicts B.

## Keeping the tree small

Each additional split can fit finer differences in the training examples. Some of those differences may be accidental, which can lead to [overfitting](entry:overfitting). A depth limit stops growth after a chosen number of tests along a path. A minimum leaf size requires each resulting group to contain enough examples. **Pruning** removes branches after growth, replacing a subtree with a leaf when a simpler tree is preferred.

A smaller tree can also miss useful patterns. Validation data or [cross-validation](entry:cross-validation) can help compare different depths or pruning settings. Use a separate test set for a final check on examples that were not used to fit the tree or choose those settings.
