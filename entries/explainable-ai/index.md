A system gives an item a score of five. Which parts of the input contributed to that score, and would a small change have made a difference? **Explainable AI** studies ways to help people understand how an AI system produces its outputs and to check whether those explanations reflect how the system behaves.

## One case or many

A **local explanation** concerns one input. It might name the measurements that contributed to a particular score or show how much that score would change if one input were adjusted. A **global explanation** describes behavior across a wider range of inputs. A pattern found in one case may disappear elsewhere, especially when the effect of one input depends on the value of another.

With an [expert system](entry:expert-system), it may be possible to list the explicit rules that fired for a particular case. For a more complex model, one option is to build a simple approximation for the area around the input of interest. LIME, introduced by Ribeiro and colleagues in 2016, obtains model predictions for modified inputs and gives nearby cases more weight when fitting the approximation. Its explanation applies to the region it was built to describe.

## A score that can be checked by hand

Suppose an invented scoring rule takes two numbers, $x$ and $y$, and returns a score $f(x,y)$.

$$
f(x,y)=2x+y
$$

Relative to the reference $(0,0)$, which scores zero, the input $(2,1)$ scores $5=4+1$. The first term contributes four points and the second contributes one. Those contributions are tied to the chosen reference. To check how sensitive the score is around $(2,1)$, start there and change one input at a time.

| Input | Score | Change from $(2,1)$ |
| --- | ---: | ---: |
| $(2,1)$ | 5 | 0 |
| $(1,1)$ | 3 | −2 |
| $(3,1)$ | 7 | +2 |
| $(2,2)$ | 6 | +1 |

Raising $x$ by one adds two points. Raising $y$ by one adds a single point. An explanation saying that the same one-unit increase in $y$ has the larger effect fails this check. The rule here was chosen by hand so the explanation and its check can be followed exactly.

## What makes an explanation useful

**Faithfulness** is how closely an explanation matches the system's behavior for the cases it claims to describe. One check is to compare the changes it predicts with the changes the model actually produces on nearby, meaningful inputs. Those inputs need to make sense for the task. Changing just one measurement may produce an impossible combination when measurements depend on each other.

A clear graphic can still give a false impression of faithfulness. Adebayo and colleagues found that some image explanations could remain visually plausible even after they randomized a model's weights. Their experiments illustrate why visual appeal alone is insufficient evidence that a graphic explains a particular model's behavior.

Changing an input in a scoring rule establishes what that rule does. Finding causes in the world takes separate evidence. Judging whether the scores are accurate or fair also takes separate evidence about what the system is meant to do and how it performs. For instance, a readable explanation can help investigate [overfitting](entry:overfitting), while performance on new examples remains a separate test.
