Two ways of fitting a prediction rule can make the same average error for different reasons. One can miss the typical answer in a consistent direction, while another can swing between answers when the training sample changes. The **bias–variance tradeoff** describes how these effects can compete. For squared prediction error, they appear as separate pieces of the error, alongside the variation in the outcome itself.

## One input, many possible predictions

Imagine estimating the weight of a parcel from just its width. Fix the width at $x$. Even at this exact width, new parcels may have different weights. Write $Y$ for the weight of a fresh parcel and $m(x)=\mathbb{E}[Y\mid X=x]$ for the average weight among parcels at that width, where $X$ denotes the width.

Write $F$ for the fitted rule's prediction at $x$. The input stays fixed while the training sample can change. If fitting also involves random choices, those can change the prediction too. The prediction's bias is its average minus $m(x)$, and its variance measures the spread of predictions around their average.

## Three pieces of squared error

Suppose the prediction and outcome have finite second moments, so their average squares are finite. At the fixed input, assume the fresh outcome is independent of the training sample and any random choices made by the fitting procedure. Use $\mathbb{E}_x$ and $\operatorname{Var}_x$ for averages and variances at that input. The mean squared prediction error is

$$
\begin{aligned}
\mathrm{MSE}(x) &= \mathbb{E}_x[(Y-F)^2] \\
&= (\mathbb{E}_x[F]-m(x))^2 + \operatorname{Var}_x(F) \\
&\quad + \operatorname{Var}_x(Y).
\end{aligned}
$$

The first term on the right of the second line is squared bias. Next comes the prediction variance across fits. The last term, sometimes called irreducible noise, comes from outcomes differing at the same input. Even a rule that always predicts the exact conditional mean still has this last term when predicting a new outcome.

## Same error, different reasons

At one fixed width, let the fresh weight be 2 or 4 kilograms with equal probability. The mean is 3 kilograms and the outcome variance is 1 square kilogram. In this example, procedure A predicts 2 or 4 with equal probability across fits, independently of the fresh weight. Procedure B always predicts 4.

| Component (square kilograms) | A | B |
| --- | ---: | ---: |
| Squared bias | 0 | 1 |
| Prediction variance | 1 | 0 |
| Outcome variance | 1 | 1 |
| Mean squared error | 2 | 2 |

For A, the four equally likely prediction and outcome pairs give squared errors 0, 4, 4, and 0, so the average is $(0+4+4+0)/4=2$. For B the two outcomes give errors 4 and 0, with average $(4+0)/2=2$. A's mean prediction is exactly 3. Squaring the difference between the two means gives zero, which would miss the error in individual predictions.

## Why the tradeoff matters

A flexible fit can capture patterns a simpler rule misses, but it can also respond strongly to chance details in the sample. This sensitivity can contribute to [overfitting](entry:overfitting). The decomposition alone does not say how either term changes as a rule gets more flexible. [Cross-validation](entry:cross-validation) can compare prediction errors on held-out examples when choosing among fitting procedures. The identity above is for squared error at a fixed input. Counting correct and incorrect labels uses a different loss, so the same identity does not directly apply.
