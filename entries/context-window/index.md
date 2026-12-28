A chat application can show an entire conversation even when its language model has room for only part of it in the next request. The **context window** is the model's capacity for the sequence it is processing, measured in tokens. A token is a unit produced by the model's tokenizer. How much text fits depends on how that tokenizer splits it.

## What counts toward the window?

A [large language model](entry:large-language-model) receives text as tokens. A tokenizer such as one based on [byte pair encoding](entry:byte-pair-encoding) can keep one word in one piece and split another into several pieces. Different tokenizers can give the same passage different token counts, so a word count cannot settle whether a request fits.

The input may include a new question, earlier messages, and text from a document. The application decides which material to send. It can keep a longer history in storage and later retrieve parts of it. A retrieved passage counts when the application adds it to the input. A passage that stays only in storage is not part of that request, even if it is still visible in the chat.

## Capacity and the answer limit

Some systems count input and generated tokens against one shared window. A service can also impose a separate maximum on generated output. For example, the Gemini API lists distinct maximums for input and output in its model metadata. Available space and a maximum answer length are different constraints, and the details vary by model and API.

Handling an overlong request also varies. An application can shorten the input or leave out earlier messages before sending it. A service can reject a request at its limit or stop generation when the window fills, depending on the model. The context window size alone does not say which behavior to expect.

## A twelve-token example

Suppose a fictional system shares 12 token slots between input and output. It reserves 3 for the answer and has a separate maximum output of 3 tokens. That leaves an input budget of

$$
12-3=9\ \text{tokens}.
$$

Imagine these counts have already been measured with the system's tokenizer.

| Input section | Tokens |
| --- | ---: |
| Older message | 4 |
| Recent message | 4 |
| New question | 3 |

The three sections use 11 tokens. Although 11 is less than 12, the input exceeds the reserved budget by 2 tokens. With the 3-token reservation the total would be 14. If the application explicitly leaves out the older 4-token message, the input falls to 7, and 7 plus 3 uses 10 slots, leaving 2 spare.

Exactly 9 input tokens plus the 3 reserved tokens would fill all 12 slots. After the older message is left out, the 7-token input leaves 5 slots in the shared window before any answer is generated. The separate output cap is still 3 tokens, so those 5 free slots do not allow a 5-token answer.

## What fitting into the window tells us

An input that fits can still be hard for a model to use well. In *Lost in the Middle* (2024), Nelson F. Liu and colleagues tested models on question answering across multiple documents and on finding a value for a given key. In those experiments, models often did worse when the relevant material appeared in the middle rather than near an end. The window measures how much material can fit. How reliably a model uses that material depends on the model and the task.
