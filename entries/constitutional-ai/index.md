A written rule can give an editor a reason to change a draft and a judge a reason to prefer one draft over another. **Constitutional AI** uses written principles in those two roles when adapting a [language model](entry:large-language-model). The name comes from the authors’ term for the set of principles, a constitution. The method is one approach to [AI alignment](entry:ai-alignment), the study of how to make AI behavior match intended goals.

## Revisions as examples

Yuntao Bai and colleagues described a two-stage method in 2022. In the first stage, a model produces a draft response. The researchers ask it to assess that draft against a written principle, then use the critique to produce a revised answer. They may repeat the process with other principles.

The researchers use the resulting revisions as examples of responses for the language model to learn from. This is **supervised fine-tuning**: the training adjusts a pretrained model using a specified target response for each input. A revised answer is the target in this stage.

## Comparisons as feedback

In the second stage, the adapted language model supplies pairs of candidate answers. A separate feedback model compares each pair in light of a principle. The resulting preferences help train a **preference model**, which gives scores to candidate answers. Those scores then serve as rewards during further training of the language model.

A 2022 study by Long Ouyang and colleagues used human rankings as the basis for this kind of reward learning. In Bai and colleagues’ experiment, AI supplied the preference judgments about harmlessness. People wrote the principles and provided preference labels for helpfulness. The preference model learned from those two sources of judgments.

## Three notebooks

Consider a fictional note that says a shelf holds three notebooks. The rule is to preserve quantities from the source. These examples are invented to show what each stage produces.

| Role in the example | Text or judgment |
| --- | --- |
| Source | The shelf holds three notebooks. |
| Draft | The shelf holds four notebooks. |
| Critique | The draft changes the number from three to four. |
| Revision | The shelf holds three notebooks. |
| Separate comparison | Prefer three notebooks over four notebooks under the rule. |

The revision supplies a full answer that could serve as a training example. The comparison supplies a preference between two candidate answers. A sentence about three pencils would keep the quantity while changing the object. Checking the number alone therefore leaves another possible error unchecked.

## What the principles can establish

Written principles make the intended criteria visible. Their effect depends on how well a model applies them and which examples it encounters. A preference judgment shows which of two responses scores better under the stated criterion. Both responses can still contain mistakes, and a good score gives no guarantee that a response is suitable in a new case.
