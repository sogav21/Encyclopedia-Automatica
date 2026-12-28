A wet patch of ground can make rain seem more likely. If a sprinkler was on, the same observation gives less reason to suspect rain. A **Bayesian network** represents such reasoning with a graph of variables and the probabilities that connect them. Together the graph and its probabilities describe which combinations of events can occur and how likely those combinations are.

## From arrows to probabilities

A Bayesian network uses a **directed acyclic graph**. Its nodes are variables, and its edges are arrows. The graph is acyclic because following arrows in their stated directions never brings a reader back to the starting node. The nodes with arrows pointing directly into a node are called its **parents**. A node with no parents is a **root**.

For discrete variables, each root has a probability distribution over its possible values. Each other node has a conditional distribution for every possible combination of its parents' values. These distributions can be written as tables. Each row, with the parents' values fixed, gives probabilities that sum to 1 over the child's possible values.

For variables $X_1,\ldots,X_n$, write $x_i$ for a possible value of $X_i$ and $\mathrm{pa}_i$ for the values of its parents in a particular assignment. The probability of that whole assignment, called its **joint probability**, is

$$
P(x_1,\ldots,x_n)=\prod_{i=1}^{n}P(x_i\mid \mathrm{pa}_i).
$$

For a root, its factor is just $P(x_i)$. A question about only some variables can be answered by adding the probabilities of all complete assignments that match the question.

## Rain or sprinkler

Let $R$, $S$, and $W$ stand for rain, sprinkler, and wet ground, with 1 meaning yes and 0 meaning no. In this toy model $R$ and $S$ are independent roots, each with a probability of $1/2$ of being 1. Both point to $W$. The ground is wet exactly when at least one of the two is on.

| Rain | Sprinkler | P(wet = 0) | P(wet = 1) |
| --- | --- | ---: | ---: |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 0 | 1 |

The joint probability here is $P(r,s,w)=P(r)P(s)P(w\mid r,s)$, where $r,s,w$ are the chosen values of the three variables. The four rain and sprinkler combinations are equally likely, with probability $1/4$ each. Three have wet ground, so $P(W=1)=3/4$. Two of those three have rain, so $P(R=1\mid W=1)=2/3$.

## What an observation changes

Before observing wet ground, knowing that the sprinkler was on leaves the chance of rain at $P(R=1\mid S=1)=1/2$. When the ground is known to be wet and the sprinkler was on, the two sprinkler-on cases are still possible, so $P(R=1\mid W=1,S=1)=1/2$. When the ground is wet and the sprinkler was off, the only remaining case has rain, so $P(R=1\mid W=1,S=0)=1$.

The roots were independent at first. Once wet ground is observed, their joint probability of both being on is $P(R=1,S=1\mid W=1)=1/3$. The two separate probabilities in the wet cases are each $2/3$, whose product is $4/9$. The mismatch shows that the roots are no longer independent after conditioning on their common effect. This is often called **explaining away**: evidence for one explanation can reduce the need for another.

## Reading the arrows carefully

An absent arrow between two variables does not in general make them independent. The paths through other nodes and the variables already observed matter. An arrow in a probability model also does not by itself establish what would happen if someone intervened. That requires an additional causal interpretation and assumptions about how the variables are generated.

A [hidden Markov model](entry:hidden-markov-model) can be drawn as a Bayesian network with a chain of hidden states, each linked to an observation. A [graph neural network](entry:graph-neural-network) uses a graph for computation and need not define a joint probability distribution over its nodes.
