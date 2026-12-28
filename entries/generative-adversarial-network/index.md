Imagine a bag that produces mostly A tokens and a second bag that produces mostly B tokens. A judge sees one token and tries to guess which bag it came from. A **generative adversarial network** (GAN) uses a related contest to train two models, a generator that produces samples and a discriminator that tries to tell generated samples from examples in the data.

## How the two models interact

Ian Goodfellow and colleagues introduced GANs in 2014. In their setup, the **generator** turns random input into a sample. The **discriminator** sees either a data example or a generated sample and gives it a score between zero and one. A higher score means that the discriminator judges the sample more likely to come from the data.

The discriminator learns from the known source of each example. In the original game it aims to reduce its [binary cross-entropy](entry:cross-entropy) loss, which penalizes assigning low probability to the correct source. The generator learns through the discriminator's response, changing the samples it tends to produce so that they score more like data examples. As the generator changes, the discriminator faces a different mix of samples to distinguish.

## The best judge in an idealized game

Suppose the generator is fixed, the two sources are chosen equally often, and the discriminator can attain the optimum of the original log-loss objective. For any outcome $x$ that occurs in at least one source, its best score is

$$
D^*(x)=\frac{p_{\mathrm{data}}(x)}{p_{\mathrm{data}}(x)+p_g(x)}.
$$

Here $p_{\mathrm{data}}(x)$ and $p_g(x)$ are the probabilities of outcome $x$ from the data and the generator in a discrete example. The score $D^*(x)$ is the chance that an observed $x$ came from the data in this equal mixture. If both probabilities are zero, the fraction is undefined and the training objective gives no information about the score there.

## Two outcomes on paper

Take a toy problem with two possible outcomes, A and B. The data favors A, while the initial generator favors B. Now consider what changes if the generator matches the data. These are invented probabilities.

| Outcome | Data | Initial generator | Best score, initial generator | Best score, matching generator |
| --- | ---: | ---: | ---: | ---: |
| A | 0.75 | 0.25 | 0.75 | 0.50 |
| B | 0.25 | 0.75 | 0.25 | 0.50 |

For A in the first case, three out of four occurrences in the equal mixture come from the data. When the two distributions match, seeing A or B gives the judge no new information about the source, so its score stays at the starting chance of 0.50. If the judge instead receives data examples only one quarter of the time and the generator still favors B, the best scores change to 0.50 for A and 0.10 for B. Each source's contribution is then weighted by how often it was chosen.

## What the ideal result tells us

In the original idealized game, matching the distributions is the generator's best outcome when the discriminator responds optimally. Actual training can leave the discriminator far from that optimum. A score of 0.50 from a particular trained discriminator is therefore insufficient evidence that the generator matches the data.

The generator can also learn to produce too narrow a range of samples, a failure called **mode collapse**. In the toy setup, a generator that always returns A leaves B out altogether, even though A is a valid outcome. Evaluating a generator calls for checking what it leaves out as well as what it produces.
