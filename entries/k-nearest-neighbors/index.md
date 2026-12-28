Suppose a plant needs a label, and the only clue is the length of one leaf. A useful starting point is to find plants with leaves of nearly the same length and see which label appears most often. **K-nearest neighbors** (k-NN) turns this idea into a rule: it predicts the answer for a new example from the $k$ stored examples that are closest to it. The rule can return a category, such as a plant type, or a number, such as a house price.

## How it works

The stored examples have measurements, called features, and known answers. Let $n$ be the number of examples and choose an integer $k$ from 1 to $n$.

1. Measure the distance from the new example to each stored example. For a single feature, use the absolute difference. For several numerical features, one option is Euclidean distance, the straight-line distance between points.
2. Sort the examples by distance and take the first $k$. If two distances tie at the cutoff, a fixed order of the stored examples makes the choice reproducible.
3. For classification, let each neighbor cast one vote for its category and choose the category with the most votes. A fixed category order can break a tie in the vote. For regression, where the answer is a number, take the arithmetic mean of the neighbors’ known answers when they have equal weight.

The rule works directly with the stored examples and does most of its work at prediction time. A version that gives nearer examples more weight can change the vote or the average.

## A worked example

Imagine five plants labeled A or B. A new plant has a leaf 10 cm long. The table puts the stored plants in order of increasing distance from that measurement.

| Stored leaf length | Category | Distance from 10 cm |
| --- | --- | --- |
| 9 cm | A | 1 cm |
| 12 cm | B | 2 cm |
| 7 cm | B | 3 cm |
| 14 cm | A | 4 cm |
| 15 cm | A | 5 cm |

With $k = 1$, only the 9 cm leaf votes, so the prediction is A. With $k = 3$, the first three leaves vote B twice and A once, so the prediction is B. With $k = 5$, all the leaves vote, and A wins again by three votes to two.

## Choosing the number of neighbors

A small $k$ can pick up real local differences, but one mislabeled or unusual point can sway the result. A larger $k$ pools more examples and can smooth out local noise, at the risk of overlooking a small cluster. Increasing $k$ can improve or worsen predictions. Comparing candidate values with [cross-validation](entry:cross-validation) on the training data helps choose one without tuning it on the final test set.

An odd $k$ prevents a tied vote when there are two categories and all votes have equal weight. With three classes, three neighbors can vote for three different categories. An odd $k$ also leaves open the separate question of equal distances at the cutoff.

## Distance and cost

Feature scales matter. If one feature has much larger numerical differences than another, it can dominate the distance. For example, changing a length from meters to millimeters can change which examples appear closest when the other feature keeps its original units. Putting features on comparable scales can help when neither should dominate. With many features, nearby examples can be hard to find at all unless the stored data covers the space well, a problem called the [curse of dimensionality](entry:curse-of-dimensionality).

For one query, a full scan computes $n$ distances. With $d$ numerical features and Euclidean distance, that takes $O(nd)$ time. An ordinary comparison sort of all $n$ distances takes another $O(n \log n)$ time. Together the steps take $O(nd + n \log n)$ time. It is also possible to select the closest examples without sorting the entire list.

## History

Thomas Cover and Peter Hart analyzed the one-neighbor case in a 1967 paper. They credited earlier work by Evelyn Fix and Joseph Hodges on rules that use several neighbors.
