An evolutionary algorithm starts with several possible answers to a problem and scores each one. It uses some of those answers to make new ones, then decides which candidates to keep. Repeating this process can turn modest improvements into a better answer. The method is a family of search procedures with different rules for choosing, changing and retaining candidates.

## One round of search

The current set of candidates is called a **population**. Each candidate has a representation, such as a number or a list of choices. An evaluation rule gives it a score, often called **fitness**. The rule must say what a better answer means for this problem. In a maximization problem, the higher score is better.

**Parent selection** chooses candidates to use in making new ones. It can favor stronger candidates without always requiring the highest-scoring one. **Mutation** changes one candidate. Some methods also use **recombination**, which takes parts or values from more than one parent and combines them in a child. After scoring the children, **survivor selection** decides which old or new candidates enter the next population. The choice of parents and the choice of survivors answer different questions.

[Genetic algorithms](entry:genetic-algorithm), discussed in John Holland's early work, are one branch of this family. Other branches include evolution strategies and evolutionary programming. They can differ in their representations and in how they use mutation or recombination. A round can be repeated until a stopping rule applies, such as reaching a target score or using a budget of evaluations.

## A round on paper

Let a candidate be an integer $x$ from 0 through 7. The score is highest near 3:

$$
s(x)=8-(x-3)^2.
$$

Here $s(x)$ is the score of candidate $x$. Start with 0, 2 and 6. Their scores are -1, 7 and -1, respectively. Suppose the parent selection rule chooses 2. A mutation could add or subtract 1, giving two possible outcomes for a single hypothetical draw.

| Change to the parent | Child | Child's score |
| --- | ---: | ---: |
| Add 1 | 3 | 8 |
| Subtract 1 | 1 | 4 |

For this example, keep the better of the parent and child in the parent's slot, and keep 0 and 6 in the other two slots. An upward mutation leaves 3 with score 8 as the best candidate. A downward mutation leaves 2 with score 7 as the best candidate. This rule is **elitist** because it preserves a candidate at least as good as the previous best. It can still keep weaker candidates in other slots.

## What replacement changes

A different rule could replace the parent with its child regardless of the score. If the child is 1, the next population is 0, 1 and 6. Its best score is 4, down from 7. The mutation is the same in both cases. The difference is which candidate survives.

An elitist rule can protect a score already reached, but it does not ensure that the method finds the highest possible score before it stops. Random choices can yield different candidates in different runs. Unlike ordinary [gradient descent](entry:gradient-descent), which uses slopes to guide updates, the round above only evaluates the scores of the candidates it considers.
