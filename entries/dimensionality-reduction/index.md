Imagine a table with two columns that record the same measurement in different units. One column is enough to recover the other. **Dimensionality reduction** represents each observation with fewer coordinates. The aim can be to simplify a model's inputs, save space or make a plot easier to read. A shorter representation can also leave out information.

## Selection and projection

A **feature** is a value used to describe an observation. Feature selection keeps some of the original features and drops the rest. In the two-column table, one measurement is redundant, so dropping its column keeps the other measurement intact. A selector fitted to data might rank columns by a statistical score and keep the highest-scoring ones.

Projection makes new coordinates. For example, it can replace two measurements with a weighted combination of them. A linear projection onto a line gives one number per observation. Fewer numbers can help when data vary mostly in a few directions, a point relevant to the [curse of dimensionality](entry:curse-of-dimensionality).

## Principal component analysis

**Principal component analysis**, or **PCA**, finds perpendicular directions in which centered data vary. Centering subtracts the mean of each feature across the training observations. The first direction accounts for the most variance, a measure of how spread out the projected values are. The second accounts for the most variance among directions perpendicular to the first, and so on. Keeping only the first few directions reduces the number of coordinates.

Centering and scaling are separate choices. Ordinary PCA centers features without automatically giving them equal variance, so a change of measurement units can change which directions explain the most variation. Even with sensible scaling, a small-variance direction might contain information useful for predicting an outcome. PCA chooses its directions using the input variation.

## A worked example

Consider three training points $(0,0)$, $(1,1)$ and $(2,2)$. Their mean is $\mu=(1,1)$. Once centered, they lie along the diagonal through the origin, with no variation perpendicular to it. Choose the unit direction $u=(1,1)/\sqrt{2}$ pointing toward larger coordinates. For an original point $x$, the score $z$ along that direction and its reconstruction $\hat x$ are

$$
z=(x-\mu)\cdot u,\qquad \hat x=\mu+zu.
$$

The dot product gives the coordinate along the line. To reconstruct a point from that coordinate, move along the line and add back the mean. The three training scores in order are $-\sqrt{2}$, $0$ and $\sqrt{2}$, and the formula reconstructs all three points exactly.

Now project the held-out point $(1,0)$ with the same mean and direction. Its score is $-1/\sqrt{2}$ and its reconstruction is $(0.5,0.5)$. The squared distance from the input to the reconstruction is

$$
(1-0.5)^2+(0-0.5)^2=0.5.
$$

The held-out point lies off the line. Its discarded perpendicular component cannot be recovered from its score.

## Choosing a representation

Nonlinear methods can arrange points in ways a linear projection cannot. For example, van der Maaten and Hinton's **t-SNE** places observations in a two- or three-dimensional map using similarities between points. It is mainly a visualization method. Near neighbors are a useful focus, and large gaps on the plot need care because t-SNE does not explicitly preserve global geometry. The standard scikit-learn implementation produces positions for the given observations and does not provide a transform for new points.

When a reusable reduction feeds a model, fit any data-dependent selector and PCA on the training data only. Keep the chosen columns or PCA mean and directions fixed when transforming validation and test examples. In [cross-validation](entry:cross-validation), which rotates the held-out split, fit the reduction again on each round's training portion. A good representation is judged by how well it serves the task on held-out data, including any information lost by dropping coordinates.
