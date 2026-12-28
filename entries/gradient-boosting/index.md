A model that gives every runner the same finishing time misses the difference between short and long courses. **Gradient boosting** makes an initial prediction and then adds a series of small models, each fitted to improve the predictions made so far. The small models are often decision trees. Their combined prediction can estimate a number, such as a finishing time, or produce scores used to classify an input.

## How it works

The **loss** assigns a penalty to each prediction using its known target. For example, squared-error loss gives a larger penalty when a prediction is farther from the target. Jerome H. Friedman presented a general version of gradient boosting for differentiable losses in 2001.

1. Choose a constant prediction that minimizes the training loss among constant predictions. For squared-error loss this is the mean of the targets.
2. For each training example, take the negative derivative of the loss with respect to the current prediction. The sign gives the direction in which to move that prediction to reduce its loss locally. For half squared-error loss, this quantity is the **residual**, the target minus the prediction. For other losses the quantity can differ from the residual.
3. Fit a small model, called a **base learner**, to approximate these values from the inputs. A tree can group examples with similar corrections. Some versions also choose a multiplier for the fitted learner or adjust the leaf values using the original loss.
4. Add the new learner's correction, scaled by a learning rate, to the current prediction. Recompute the quantities in step 2 before fitting the next learner.

Each stage keeps the earlier learners and adds a new term to the prediction function. This is like [gradient descent](entry:gradient-descent) applied to a function. The derivative gives a desired change at each training input, and the base learner turns those changes into a rule that can also be evaluated on new inputs.

## A worked example

Consider two fictional courses with finishing times of 2 and 10 minutes. A tree with one split can separate the short course from the long course. The mean is 6 minutes, so the initial prediction is 6 for both. In each round fit one such tree to the current residuals. Each leaf holds just one example, so its correction is that example's residual. Use a learning rate of one half.

**First round.** The short and long course residuals are $(-4, 4)$. Adding half of each correction to the respective initial prediction gives

$$
(6,6) + \tfrac12(-4,4) = (4,8).
$$

**Second round.** The new residuals are $(-2, 2)$. Half of those corrections gives

$$
(4,8) + \tfrac12(-2,2) = (3,9).
$$

Both predictions are now a minute from their targets. The mean half squared error on these two examples falls from $8$ to $2$ to $0.5$ square minutes. This calculation is about the fitting examples. A new course would need a separate check.

## Choosing its parameters

The learning rate controls the size of each added correction. Scaling down the corrections is called **shrinkage**. A smaller rate generally needs more trees to reach a similar training loss. With a fixed number of rounds, the steps can be too small to capture useful patterns. Many rounds or deep trees can fit incidental details of the training examples and lead to [overfitting](entry:overfitting).

With **early stopping**, monitor a score on a separate validation set as trees are added and stop when that score stops improving for a chosen number of rounds. Training loss may continue to fall in those rounds. A separate test set can then measure the performance of the model selected using validation.

## Cost and limits

A run ends when it reaches the chosen round limit or meets its stopping rule. The stagewise choices give no general guarantee of finding the best ensemble or improving predictions on new data. With $n$ training examples, calculating the derivatives at each stage requires $n$ evaluations in addition to the work of fitting the learner. For $M$ trees of maximum depth $d$, a prediction follows at most $Md$ split decisions, plus the work of adding the outputs.

The mechanics also apply to classification with a different loss. With binary logistic loss, for instance, the trees add up to a numerical score that is converted to a probability by a [sigmoid function](entry:sigmoid-function).
