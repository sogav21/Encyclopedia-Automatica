A perceptron is the simplest kind of [artificial neuron](entry:artificial-neuron) that can learn. It takes a list of numbers, multiplies each by a weight, adds them up, and answers yes or no depending on whether the total is above a threshold.

Frank Rosenblatt described the perceptron and reported computer simulations in a 1958 paper. The later Mark I Perceptron used a 20×20 grid of light sensors. Motor-driven potentiometers adjusted weights on connections between its intermediate units and output units. A 1958 United Press International report in *The New York Times* said the Navy expected such a machine to walk, talk and be conscious.

## How it works

For an input `x` with features `x₁ … xₙ`, the perceptron computes

```
output = 1 if w₁x₁ + … + wₙxₙ + b > 0 else 0
```

Geometrically, the weights `w` and the bias `b` define a straight line (in two dimensions) or a flat plane (in more) that splits the space in two. Everything on one side is "yes", everything on the other is "no".

## The learning rule

Training goes through the examples one at a time:

1. If the perceptron classifies the example correctly, do nothing.
2. If it says "no" when the answer is "yes", add the example to the weights: `w = w + x`, `b = b + 1`.
3. If it says "yes" when the answer is "no", subtract it: `w = w − x`, `b = b − 1`.

The bias changes by one because it is the weight of an extra feature whose value is always 1. Each correction tilts and shifts the line towards the misclassified point. If the rule repeatedly goes through a finite set of examples that a straight line can separate perfectly, the **perceptron convergence theorem** guarantees that it finds such a line after finitely many mistakes.

## The catch

If no straight line can separate the classes, the rule never settles. The classic example is the [XOR problem](entry:xor-problem): the points (0,0) and (1,1) in one class, (0,1) and (1,0) in the other. Try placing those four points in the demo.

In their 1969 book *Perceptrons*, Marvin Minsky and Seymour Papert analysed the limits of single-layer perceptrons.

The fix was already known in principle: stack perceptrons into layers. A [multilayer perceptron](entry:multilayer-perceptron) can carve out curved and disconnected regions, but training one needed a smoother activation and a way to assign blame to hidden layers. In a 1986 paper, David Rumelhart, Geoffrey Hinton and Ronald Williams showed how to train networks with hidden units using [backpropagation](entry:backpropagation).
