A bit can end up at zero because it never changed or because it flipped twice. Seeing the final zero leaves both histories possible. A **diffusion model** uses that distinction between adding noise and reasoning backward: it defines a process that gradually randomizes data and learns a reverse process that can turn noise into a new sample.

## The forward process and the learned reverse

In the diffusion approach described by Jascha Sohl-Dickstein and colleagues in 2015, each forward step randomly perturbs the current state. A noise schedule specifies the amount of noise at each step. After enough steps, the distribution of possible states is designed to be close to a simple noise distribution.

The reverse process learns how to take a noisy state and describe plausible states one step earlier. The noise level matters, so the model also receives the step number. Jonathan Ho and colleagues used a fixed forward noise schedule in their 2020 denoising diffusion model and trained the model to predict the noise added to a clean example. This is related to a denoising [autoencoder](entry:autoencoder), which learns to recover a clean input from a corrupted version.

To draw a new sample in this formulation, the reverse process starts from a draw of simple noise and proceeds one step at a time toward less noisy states. Each step uses the current state and the learned rule. The result is a sample from the learned model, so its quality depends on how accurately those rules capture the distribution of the data.

## Two steps on paper

Start with a bit at $X_0=0$, and let $X_1$ and $X_2$ be its values after one and two steps. At each step the bit flips with probability $1/4$ and stays the same with probability $3/4$. The two chances to flip are independent. Multiply the two step probabilities to find each history's probability.

| First step | Second step | $X_1$ | $X_2$ | Probability |
| --- | --- | ---: | ---: | ---: |
| Stay | Stay | 0 | 0 | 9/16 |
| Stay | Flip | 0 | 1 | 3/16 |
| Flip | Stay | 1 | 1 | 3/16 |
| Flip | Flip | 1 | 0 | 1/16 |

The chance of a one rises from zero at the start to $1/4$ after one step and $3/8$ after two. The bit's value becomes less predictable in this example because its two possible values move closer to being equally likely.

## What the last bit tells us

Suppose the final bit is one. Two histories end at one, each with probability $3/16$. Given that ending, the previous bit was zero or one with probability $1/2$ each. If the final bit is zero, the history with previous bit one has probability $1/16$ out of the total $10/16$ for that ending. Its conditional probability is $1/10$.

The $1/4$ flip probability applies before observing the ending. The probability of an earlier state given the ending depends on which histories could have produced it and how likely those histories were. The reverse rule in this toy can be calculated exactly from the table. In a diffusion model, the learned reverse steps approximate such conditional distributions. They describe plausible earlier states without identifying the particular sequence of noise that produced any given observation.
