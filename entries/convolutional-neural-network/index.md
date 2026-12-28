A convolutional neural network (CNN) uses small filters that scan across grid-shaped data, such as an image. A filter might respond to a sharp change in brightness, wherever that change occurs in the image. Each response records what the filter found and where it found it. Later layers can combine these local responses into patterns that cover a larger area.

## A filter at each location

A filter applies a small grid of weights, called a kernel, to a patch of the input. It multiplies each patch value by the corresponding weight and adds the products. Each output value depends directly on a local patch. The layer uses the same weights at each location instead of learning separate weights for different positions. This is called **weight sharing**.

An image can have several **channels**, such as separate grids for red, green and blue. In a standard ungrouped layer, each filter has its own learned grid of weights for each input channel. At a given location it adds the products across both the patch and the channels. Scanning the input with one filter yields one **feature map**, a grid of responses from that filter. Two filters give two maps, even if the input has three channels. A layer can also add a bias and pass its responses to an [activation function](entry:activation-function).

## How many positions fit?

**Stride** is how many input positions the filter moves between placements. **Padding** adds values, often zeros, around the input so that the filter can also cover positions near its edges. For one spatial axis, let $n$ be the input length, $k$ the kernel length, $s$ the stride, and $p$ the padding on each side. If the kernel uses consecutive positions (dilation 1) and the padded input has room for at least one full placement, the output length is

$$
\left\lfloor\frac{n+2p-k}{s}\right\rfloor+1.
$$

The floor rounds down to count how many full strides fit after the first placement. Apply the rule separately to height and width. A valid layer with no padding uses only patches that fit inside the original input.

## A two-by-two filter by hand

Take one input channel with three identical rows $[0,0,2]$ and a two-by-two kernel with two identical rows $[-1,1]$. Omit bias and activation, use no padding, and start with stride 1. The top-left patch contains only zeros, so the first response is zero. One step to the right, each row contributes $0\cdot(-1)+2\cdot1=2$, so the response is 4. The rows below give the same responses.

Deep learning libraries commonly call this operation convolution, although the calculation uses **cross-correlation**, which applies the weights in their written order. Mathematical convolution reverses the kernel along both spatial axes before the same sum. Here the reversed rows are $[1,-1]$, so the signed edge response goes the other way. The two stride-1 outputs are

$$
\begin{bmatrix}0&4\\0&4\end{bmatrix}
\qquad\text{and}\qquad
\begin{bmatrix}0&-4\\0&-4\end{bmatrix}.
$$

With stride 2 and no padding, the only full patch is the top-left one. The output is $1\times1$, with the single value 0.

## What weight sharing does and does not give

A filter can respond to the same patch at different locations because its weights are shared. Its response is recorded at a corresponding output position, so moving a pattern can move the response instead of leaving the map unchanged. Near an edge the filter may see padding, and a shift by one position can move a pattern between the placements sampled by a stride greater than one. Weight sharing alone gives no guarantee that the whole network makes the same prediction after a shift. In networks such as [AlexNet](entry:alexnet), the maps are intermediate results that feed other layers.
