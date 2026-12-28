A few worked examples can show how to answer a question even before anyone explains the rule. **In-context learning** is a similar behavior in which a [large language model](entry:large-language-model) uses examples in its current input to guide its answer to a new case. Change those examples and the answer may change, even though the model's learned weights stay the same.

## What changes during a request

The model receives a prompt, or input text, that can contain instructions, examples and a query. It uses that text when generating the next part of the response. Inference is the use of an already learned model to produce an answer. GPT-3 experiments by Brown and colleagues in 2020 compared different ways of giving a task in text, including examples, while using the same weights for inference.

Training changes numerical weights and can use gradients computed by [backpropagation](entry:backpropagation). Fine-tuning continues training for a task or domain, and adapter training can learn small extra modules while leaving the base weights fixed. In-context learning happens at inference with the trained weights and any installed adapters held fixed. The examples affect the current request while they are available in the context, the portion of the text the model can use.

## A worked example

Imagine a prompt that asks for a label based on whether a number is even or odd. The prompt says to learn the two label names from the examples. The names are arbitrary, and each column below is a separate prompt.

| Role | Prompt A | Prompt B |
| --- | --- | --- |
| Example | 14 → tav | 14 → mep |
| Example | 27 → mep | 27 → tav |
| Example | 32 → tav | 32 → mep |
| Example | 45 → mep | 45 → tav |
| Query | 58 → ? | 58 → ? |

The query is the same in both prompts, and 58 appears in neither set of examples. Since 58 is even, the stated rule gives **tav** for Prompt A and **mep** for Prompt B. Prompt B swaps the two label names consistently across all four examples. These answers follow by hand from the stated rule. A language model asked to answer the prompts could still make a mistake.

## How examples guide answers

A few-shot prompt includes a few worked examples. A one-shot prompt includes one. A zero-shot prompt asks for the task without worked examples, often by giving an instruction. These names count examples supplied in the prompt for that request.

Examples can convey the expected input, the set of possible answers and how to format the output. A model can fit only a limited amount of text into its context at one time, so instructions, examples and the query compete for space. Example order can also matter. Lu and colleagues (2022) found that rearranging the same examples changed performance in their few-shot experiments.

## When the labels matter

Min and colleagues (2022) randomly replaced individual demonstration labels in classification and multiple-choice experiments. In many of their settings, the change had a small effect on performance. Their experiments identified other useful signals, including the kinds of inputs, possible labels and the demonstration format.

A consistent swap preserves a rule connecting each input category to its label. Random replacement can break that connection. Wei and colleagues (2023) tested consistent reversals of familiar labels and labels whose meaning was unrelated to the task. In many of the settings they tested, larger models followed these mappings more readily, while smaller models often relied on associations from training. The results describe particular tasks, prompts and models. Checking a prompt on fresh queries helps detect [overfitting](entry:overfitting) to the questions used to choose it.
