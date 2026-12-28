A model that memorizes the quirks of its practice examples can score well on those examples and stumble on new ones. **Regularization** changes how a model learns to help it work on data it has never seen. One common approach makes large weights costly, so the model needs stronger evidence before it relies heavily on any one measurement.

## The idea

A flexible model can fit genuine patterns alongside accidents in its training data. A curve that bends to pass through every point might be following measurement noise. This is [overfitting](entry:overfitting). Regularization can make the fitted curve less sensitive to which examples happened to be collected.

That stability can come at a price. The model may miss a real pattern that a more flexible fit could follow. The tendency to miss a pattern systematically is called bias, while variance describes how much the fitted model changes when it learns from a different sample. A modest constraint can increase bias and reduce variance enough to improve predictions on new data. The balance depends on the data and the model.

## Penalties on weights

A penalty gives training a second quantity to minimize alongside prediction error. A common training objective is

$$J(w) = L_{\mathrm{train}}(w) + \lambda P(w).$$

Here $w$ is the collection of model weights, $J$ is the score training minimizes, $L_{\mathrm{train}}$ measures error on the training examples, and $P$ measures the size of the weights. The setting $\lambda$ controls how much the penalty counts. At $\lambda = 0$ the penalty has no effect.

Ridge regression uses an L2 penalty, the sum of the squared coefficients. It shrinks the coefficient vector toward zero. The lasso uses an L1 penalty, the sum of the absolute values of the coefficients. Depending on the data and the strength of the penalty, the fitted model can set some coefficients exactly to zero, so those features contribute nothing to its predictions.

## A small example

Imagine two candidate models, each with a single weight. Model A has training loss 1 and weight 3, giving a squared penalty of 9. Model B has training loss 2 and weight 1, giving a squared penalty of 1.

| Candidate | Training loss | Squared penalty | Score with $\lambda = 0$ | Score with $\lambda = 1$ |
| --- | --- | --- | --- | --- |
| A | 1 | 9 | 1 | $1 + 9 = 10$ |
| B | 2 | 1 | 2 | $2 + 1 = 3$ |

With no penalty, the training objective favors A. With $\lambda = 1$, it favors B even though B has the higher training loss. The example compares two training scores. To compare their predictions, evaluate both on held-out validation examples.

## Other ways to regularize

- **Early stopping** periodically checks performance on a validation set and keeps the model from the best observed checkpoint. Continuing to train may improve the fit to the training set while making validation performance worse.
- **[Data augmentation](entry:data-augmentation)** adds changed versions of training examples. Shifting a picture slightly can help a model recognize the subject in different positions, provided the shift preserves the correct label.
- **Noise injection** can add small random changes to training inputs when their answers still apply. The model then sees variations of a measurement that might otherwise look more precise than it is.
- **Dropout** temporarily switches off randomly chosen units in a neural network during training. This makes the other units learn to work without always relying on the same partners. Ordinary prediction uses the network with dropout switched off.

## Choosing the strength

Use a validation set, or [cross-validation](entry:cross-validation), to choose a penalty strength or another regularization setting. Keep the final test set aside until those choices are finished. A penalty that is too weak may leave overfitting in place. One that is too strong can make the model underfit, missing patterns even in the training data.

## History

Andrey Tikhonov described a regularization method in 1963 for problems whose solutions can change sharply when their inputs change slightly. Arthur Hoerl and Robert Kennard studied ridge regression in 1970, and Robert Tibshirani described the lasso in 1996. Nitish Srivastava and colleagues published a study of dropout in neural networks in 2014.
