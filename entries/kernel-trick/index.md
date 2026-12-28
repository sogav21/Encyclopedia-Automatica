Two measurements can be useful together even when each one tells little on its own. An algorithm might compare the products of those measurements for two examples. The **kernel trick** computes the inner product that the algorithm would obtain in a new set of features, without constructing those features one by one. It works when the algorithm can use pairwise inner products in place of the transformed coordinates.

## What the kernel computes

A feature is a value used to represent an example. A **feature map** $\phi$ takes an input and returns a new representation, such as a list of products of its measurements. An inner product between two lists of the same length is their dot product, the sum of the products of matching entries. A kernel $k$ for the map computes

$$
k(x,z)=\langle \phi(x),\phi(z)\rangle.
$$

Here $x$ and $z$ are the original inputs, and the angle brackets mean the inner product in the new feature space. A linear classifier such as a [perceptron](entry:perceptron) uses an inner product with a vector of weights. To use the kernel trick, the algorithm must be written so that its comparisons use inner products between examples. Replacing those inner products by their kernel values keeps the same comparisons as the explicit feature map.

## A worked example

Take two inputs $x=(1,2)$ and $z=(3,4)$. A quadratic feature map takes the square of each coordinate and a scaled product of the two coordinates. For an input with coordinates $u$ and $v$, it is

$$
\phi(u,v)=(u^2,\sqrt{2}\,uv,v^2).
$$

In these features the dot product is $9+48+64=121$. The three terms come from the first-coordinate squares, the scaled cross-products and the second-coordinate squares, respectively. Using the kernel, make the comparison directly from the original inputs.

$$
k(x,z)=(x\cdot z)^2=(1\cdot3+2\cdot4)^2=121.
$$

The square root of two makes the middle term count twice when the dot product multiplies the two mapped coordinates. This is the cross term in the square of a sum. Omitting that factor gives $9+24+64=97$, which corresponds to a different feature map. In scikit-learn's polynomial kernel formula, the squared-dot-product example uses degree $2$, multiplier gamma $1$ and offset coef0 $0$.

## Which similarities count

For any finite list of inputs, put all pairwise kernel values in a **Gram matrix** $G$. Its entry in row $i$ and column $j$ compares inputs $i$ and $j$. A real-valued function has an inner-product representation exactly when every such matrix is symmetric and **positive semidefinite**. The latter means that $c^\mathsf{T}Gc$ is nonnegative for every real vector of weights $c$. For inner products, this quantity is the squared length of the weighted sum of the mapped inputs.

Symmetry alone is too weak. The symmetric matrix below has positive entries, yet the weights $c=(1,-1)$ give $c^\mathsf{T}Gc=-2$, so it cannot be a Gram matrix of real feature vectors.

$$
G=\begin{pmatrix}1&2\\2&1\end{pmatrix}.
$$

## Where it helps and what it costs

Boser, Guyon and Vapnik used kernels in a 1992 method for building support vector classifiers, which look for a separating boundary with a wide margin between classes. A linear boundary in the mapped space can correspond to a curved boundary in the original coordinates. Schölkopf, Smola and Müller used kernel values for kernel PCA, a method that finds directions of variation in the mapped data.

Skipping the feature coordinates can avoid a large intermediate representation. A dense Gram matrix still has $n^2$ entries for $n$ examples, so storing it needs memory that grows quadratically with the sample count. The choice of kernel also determines what patterns the algorithm can express. A highly flexible choice can lead to [overfitting](entry:overfitting), so it is useful to compare kernels on held-out data.
