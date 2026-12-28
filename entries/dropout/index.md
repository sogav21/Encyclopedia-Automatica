A neural network can depend too much on a particular combination of signals that happened to work in its training examples. **Dropout** temporarily sets some of those signals to zero while the network is learning. Each training pass can hide a different set, giving the model practice working with different combinations. This is one way to reduce [overfitting](entry:overfitting), when a model fits the training examples more closely than it fits new ones.

## What gets dropped

An **activation** is the number a unit sends to the next part of the network. A forward pass computes these numbers from an input. Where a dropout layer is applied during training, a random **mask** decides which activations to keep in that pass and which to replace with zero. The zeroed activations send no signal in that pass. The mask is temporary, so the units can contribute on another pass.

Let $p$ be the probability of dropping an activation and $q=1-p$ the probability of keeping it. In ordinary dropout the keep decisions are sampled independently. The training objective still guides which patterns the network learns. The random masks change which signals can work together on each pass.

## Two ways to scale

If a fixed activation $x$ is passed through unchanged when kept, its average over masks is $qx$. One convention compensates at evaluation time. Hinton and colleagues showed this with a keep probability of one half in 2012. Srivastava and colleagues described the general rule in 2014. They wrote $p$ for the keep probability, which is $q$ here. At evaluation all units contribute, and the outgoing weights of each affected unit are multiplied by $q$. This matches the average weighted contribution of that fixed activation under training masks.

**Inverted dropout** compensates at training time. PyTorch's standard dropout layer uses this convention. For $q>0$, it divides a surviving activation by $q$, so larger surviving values make up for the zeros in the average over masks. In evaluation mode the layer passes the input through unchanged. Each convention uses its own scaling rule at one stage.

## A worked example

Consider one activation, $x=3$, and set the drop probability to $p=0.25$. The keep probability is $q=0.75$. With inverted dropout the training output is 0 with probability 0.25 or $3/0.75=4$ with probability 0.75. Its expected value, the average over repeated draws of the mask for this same input, is

$$
0.25\cdot 0+0.75\cdot 4=3.
$$

At evaluation the layer returns 3. Dividing by the drop probability instead would give a surviving value of 12 and a training average of 9. Applying the keep factor again at evaluation would give 2.25. Both mistakes arise from mixing up which probability or which stage the convention uses.

## When dropout helps

Training with different masks can make a network less dependent on particular combinations of units. For example, [AlexNet](entry:alexnet) applied dropout to units in its first two fully connected layers. Dropout can also make learning harder if too many activations are removed. A useful rate depends on where it is applied and on performance on data held out from training.

Matching the average of one activation says something about the scale of that signal. A nonlinear computation downstream can respond differently to a fluctuating signal and to its fixed average, so this calculation gives no guarantee that the evaluation prediction equals an average of masked predictions. Dropout changes training behavior, and whether it improves performance on new examples is an empirical question.
