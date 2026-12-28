Deep learning uses models that learn a series of transformations of their input. One layer might turn a row of numbers into signals for simple patterns, and the next might combine those signals into a more useful description. The intermediate descriptions are called representations. Learning determines how the layers produce and use those representations.

## What a layer does

A layer takes numbers from earlier parts of the model and produces new numbers. In a common type of layer, each unit multiplies its inputs by weights, adds the results and a constant called a bias, and applies an [activation function](entry:activation-function). The weights and biases are trainable parameters. Layers can be organized in different ways, and there is no universal number of layers at which a model starts to count as deep.

A weighted sum plus a bias is an **affine** operation. Combining affine operations still gives an affine operation: the combined weights and bias can describe the same input-to-output rule in one step. A nonlinear activation changes what is possible. It lets a network express a non-affine rule, although particular weights can still make its output affine or constant.

## A peak made from two hidden values

For a small calculation, use the rectified linear unit, or ReLU. It returns $x$ when $x$ is positive and 0 otherwise, so $\operatorname{ReLU}(x)=\max(0,x)$. Let one hidden layer compute two numbers from a single input $x$:

$$
h_+=\operatorname{ReLU}(x-1),\qquad h_-=\operatorname{ReLU}(1-x).
$$

The output clips one minus those two numbers at zero:

$$
y=\operatorname{ReLU}(1-h_+-h_-).
$$

| Input $x$ | $h_+$ | $h_-$ | Output $y$ |
| ---: | ---: | ---: | ---: |
| 0 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 |
| 2 | 1 | 0 | 0 |

An affine rule would give an output of 0 at the midpoint because its two endpoint outputs are both 0. This network gives 1 there. Replacing all three ReLUs with the identity function, which passes its input through unchanged, would give $1-(x-1)-(1-x)=1$, so the three outputs would all be 1. The numbers in this example were chosen by hand to show what the layers compute.

## Making a prediction and training a network

A **forward pass** computes an output for an input using the current parameter values. It gives the table above when those values are held fixed. During training, the forward result is used to calculate a loss, a number that the training procedure tries to reduce. For example, the loss can measure disagreement with known answers. [Backpropagation](entry:backpropagation) computes how the loss changes with each parameter, and an optimizer uses that information to update the parameters.

## Checking what a model learned

A low loss on examples used for training can coexist with poor performance on new examples. This is [overfitting](entry:overfitting). Validation examples held out from parameter fitting can help choose model settings. A separate test set can assess the selected model after those choices are fixed. Adding depth can change which rules the model can express, but the number of layers alone gives no guarantee of better predictions.
