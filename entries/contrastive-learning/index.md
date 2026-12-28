Two pictures of the same cup can look different if one is cropped or darkened. A system that needs to recognize the cup should still connect those views. **Contrastive learning** shapes a representation by comparing examples that should match with alternatives that should match less closely. Which examples count as a match depends on the task.

## What the model compares

An **encoder** turns an input into a vector, a list of numbers that represents features of that input. A contrastive objective scores how similar two representations are. In a common setup, a reference example is called the **anchor**, a chosen match is a **positive**, and a chosen alternative is a **negative**. The objective favors a higher similarity for the positive than for the alternatives. Different methods choose the comparisons and score them in different ways.

An [autoencoder](entry:autoencoder) learns by trying to reconstruct its input from a representation. A contrastive objective instead learns from comparisons between representations. For instance, Contrastive Predictive Coding compares a representation of a later part of a sequence with alternatives, using the earlier part as context. It can ask which later representation belongs with the context without asking the model to reproduce the original input.

## Choosing what counts as a match

SimCLR is an example of **self-supervised** learning, in which the training signal comes from the inputs themselves. It makes two views of one image using [data augmentation](entry:data-augmentation) and treats them as a positive pair. A supervised method can use human-provided labels instead. In supervised contrastive learning, examples with the same class label can be positives for one another.

A change may preserve what one task cares about while removing what another task needs. Darkening the picture might preserve the identity of the cup. Removing its color would be a poor choice if the goal were to distinguish cups by color. An example chosen as a negative can also be a valid match for the task, such as a different picture of the same kind of cup. This is called a **false negative**. Pushing such examples apart can work against the similarity the system is meant to learn.

## Three arrows on paper

Take three unit vectors, each of length 1. Let the anchor be $A=(1,0)$, the positive $P=(3/5,4/5)$, and the negative $N=(-1,0)$. For nonzero vectors $u$ and $v$, cosine similarity divides their dot product by the product of their lengths. For these unit vectors, that denominator is 1.

$$
\cos(A,P)=3/5=0.6,\qquad \cos(A,N)=-1.
$$

The dot product multiplies corresponding coordinates and adds the products. Since the anchor's second coordinate is zero, the score in each case is just the other vector's first coordinate. The scores below show what changes when the pair assignments are reversed or when the representations become identical.

| Arrangement | Anchor to positive | Anchor to negative |
| --- | ---: | ---: |
| Original | 0.6 | -1 |
| Swap positive and negative | -1 | 0.6 |
| All three equal to A | 1 | 1 |

In the last row, every example has the same representation. This is **collapse**. Both pairs score as perfect matches, so the scores provide no way to tell the intended match from the alternative.

## What the representation keeps

A useful comparison is one that rewards similarities relevant to the intended use. The example shows how a score can distinguish selected pairs. It does not show that an encoder will learn the right features for new inputs. That depends on the comparisons, the data beyond those comparisons, and how the representation is evaluated.
