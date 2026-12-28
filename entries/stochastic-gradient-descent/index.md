Taking a small step based on a few examples can be quicker than inspecting every example first. **Stochastic gradient descent** (SGD) uses that idea to fit models. It estimates the direction in which the training error rises by looking at a random sample, then takes a step in the opposite direction. One step can be cheap when a dataset is large, although the estimated direction can vary from step to step.

## How it works

The loss is a number that measures prediction error. In ordinary [gradient descent](entry:gradient-descent) on a dataset, the gradient describes how the average loss changes as the model parameters change. Write $w$ for those parameters and $\ell_i(w)$ for the loss on example $i$. SGD makes an update in three steps.

1. Draw one example or a small group of examples. The group is called a mini-batch.
2. Compute the gradient of the loss for each chosen example at the current parameters. Take their arithmetic mean.
3. Subtract the mean gradient times the learning rate, the setting that controls the step size.

For a batch $B$ of size $b$ and a learning rate $\eta$, the update is

$$w \leftarrow w - \eta\,\frac{1}{b}\sum_{i\in B}\nabla \ell_i(w).$$

Here $\nabla \ell_i(w)$ is the gradient for example $i$. If each draw is uniform from the dataset at a fixed $w$, the average of this estimate over repeated draws equals the full gradient. Individual batches can point in different directions. In a neural network, [backpropagation](entry:backpropagation) computes the gradients and SGD uses them to update the weights.

## A worked example

Fit the line with prediction $wx$ to three invented examples $(x,y)$, where $x$ is the input and $y$ is the target. Use $(1,1)$, $(2,2)$ and $(3,3)$. For the loss $\tfrac12(wx-y)^2$, the gradient with respect to the single weight is $x(wx-y)$. Start at $w=0$ and use a learning rate of $\eta=0.1$.

**First update.** Suppose the batch contains the first two examples. Their gradients are $-1$ and $-4$, so the mean is $-2.5$. The new weight is $0-0.1(-2.5)=0.25$.

**Second update.** Suppose the next batch contains the second and third examples. At $w=0.25$ their gradients are $-3$ and $-6.75$, so the mean is $-4.875$. The new weight is $0.25-0.1(-4.875)=0.7375$.

For comparison, a full-data step from the same starting point would also include the third example's gradient of $-9$. The full mean is $(-1-4-9)/3=-14/3$, giving a weight of about $0.4667$ after one update. The two methods can take different steps from the same point.

## Batch size and step size

A batch of one gives a cheap, noisy estimate. Larger batches generally give a steadier estimate, but they process more examples per update. For $n$ examples, a full-data update computes $n$ example gradients, while a mini-batch update computes $b$. That is the work per update when each example costs about the same to process. The time to reach a useful result also depends on the number of updates and how the work is parallelized.

One common procedure shuffles the dataset and reads it in successive batches. An epoch is one pass through the training examples. A learning-rate schedule changes the step size as training proceeds. A step size that is too large can overshoot, and a very small one can make progress slow. Even near a minimum, a fixed step size can let noisy gradients keep moving the parameters. For convex objectives, convergence guarantees depend on conditions such as controlled gradient noise and suitable step sizes. Where the loss is nonconvex, a small gradient alone cannot establish that the model has reached a global minimum.

## Variants and history

Momentum maintains a running direction from past gradients. Averaged SGD can return an average of parameter values from several updates. [Adam](entry:adam-optimizer) uses running estimates of gradients and their squares to adapt the step for each parameter. Its performance depends on the problem and settings.

Herbert Robbins and Sutton Monro presented a stochastic approximation method in 1951 for finding a target when the observed response is noisy. Léon Bottou discussed the cost and benefits of stochastic gradients and parameter averaging for large datasets in 2010. Bottou, Frank Curtis and Jorge Nocedal surveyed stochastic gradient methods and their convergence conditions in 2018.
