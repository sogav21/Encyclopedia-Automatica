Fine-tuning adapts a model that has already been trained by changing some or all of its trainable parameters. For example, a model that can already represent many kinds of text may be adapted to sort short messages into a particular set of categories. The adaptation starts from what the model has learned and uses a training objective for the new task or domain.

## Starting from an existing model

Training from scratch starts without learned parameter values. **Pretraining** is an earlier training stage that gives the model a starting point for later tasks. Fine-tuning begins with those learned values instead of resetting them. Howard and Ruder's ULMFiT method illustrates the distinction: it first learned from general text, then adapted the language model to task text, and finally fine-tuned it with a classifier for the target labels.

An update can reach every layer, or some layers can be **frozen**, meaning that their parameters stay fixed. A procedure can also start with most layers frozen and allow more to change as training proceeds. One kind of fine-tuning uses supervised pairs, such as a request and a desired reply. The loss is a number that measures how far the current result is from the training objective. Some adaptations use unlabeled text and a language-modeling objective instead.

## One change on paper

Take a toy rule with one adjustable number $\theta$ and prediction $f_\theta(1)=\theta$ at input 1. Treat $\theta=2$ as the value inherited from an earlier stage. The new target is $y=4$. Define the loss on this one example as half the squared difference:

$$
L(\theta)=\frac{(\theta-4)^2}{2}.
$$

At $\theta=2$ the loss is 2. Its slope with respect to $\theta$ is $\theta-4$, so the slope at the starting point is $-2$. A [gradient descent](entry:gradient-descent) step subtracts the slope times a step size. With step size $0.25$, the new value is

$$
2-0.25(-2)=2.5.
$$

The rule now predicts 2.5 at the same input, giving loss $9/8=1.125$. Using the opposite sign would move the parameter to 1.5 and raise the loss to $25/8=3.125$. With no update the rule keeps its starting prediction and loss of 2. This calculation measures the error on one example and gives no result about performance on other examples.

## Examples in a prompt

A [large language model](entry:large-language-model) can also receive examples as part of the text it is asked to respond to. In this use of **in-context learning**, the examples can change the response with the model's parameter values held fixed. Brown and colleagues used this setup in their GPT-3 study by supplying task demonstrations as text without gradient updates. Fine-tuning changes parameter values that subsequent requests can use even when the training examples are absent from the prompt.

## Checking what improved

A rule can fit its new training examples more closely and still make worse predictions on new examples. That is [overfitting](entry:overfitting). Evidence of improvement comes from examples held out from parameter fitting, ideally with a separate final test after choices about the adaptation are settled. The adapted model can also perform worse on tasks it previously handled well. Comparing the starting model with the adapted one on both the new task and earlier tasks can reveal which performance changed.
