Four dots on a page can look like two rows or two columns. Clustering is the task of grouping observations according to a definition of what belongs together. It is unsupervised: the groups have no example labels supplied for the method to learn from. Which groups emerge depends on how the observations are represented and what the method counts as a good group.

## What makes a group?

An observation might be a point with two coordinates or an object described by several measurements. The chosen measurements and their units are part of the representation. A distance measure then says how far apart two observations are. For example, Euclidean distance measures the length of the straight line between two points. Changing the scale of one coordinate can make differences along that coordinate count more, even though the same observations are being grouped.

## Three ways to form clusters

**[K-means](entry:k-means)** asks for a number of clusters, $k$, up front. It represents each cluster by the mean of its points, called its center. Its objective is to make the sum of squared Euclidean distances from every point to its own center as small as possible. The usual algorithm alternates assigning points to their nearest center and recomputing the means. This objective favors compact groups, so it can give an awkward split when the data form long or curved groups.

**DBSCAN** forms groups from dense regions. It uses a neighborhood radius and a minimum number of points within that radius to identify a core point. In scikit-learn, the count includes the point itself. Chains of neighboring core points connect dense regions, and nearby non-core points can join them. Points outside every cluster are marked as noise. The number of groups is not an input, but the result still depends on the radius, minimum count and chosen distance.

**Agglomerative clustering** starts with each point in its own group and repeatedly joins two groups. A rule called linkage measures how far apart two groups are, for example by taking the smallest distance between any point in one and any point in the other. The merges build a tree. Cutting that tree at a chosen level gives one grouping, while making more merges gives fewer, larger groups.

## Four points, two groupings

Take points $(0,0)$, $(0,1)$, $(3,0)$ and $(3,1)$ and compare two candidate groupings for $k=2$. Grouping by equal $x$ gives two vertical pairs. In each pair the center is halfway between its points, and each point lies half a unit from its center. With four points the total squared distance is

$$
4 \times (1/2)^2 = 1.
$$

Grouping by equal $y$ gives two horizontal pairs. Each point is $3/2$ units from its center, so the total is $4 \times (3/2)^2 = 9$.

| Multiplier on the $y$ coordinate | Equal $x$ | Equal $y$ |
| --- | ---: | ---: |
| 1 | 1 | 9 |
| 3 | 9 | 9 |
| 4 | 16 | 9 |

Multiplying $y$ by four stretches each vertical pair to four units, so its points lie two units from their centers. The horizontal distances stay the same. Among these two groupings, the lower score switches from the vertical pairs to the horizontal pairs. A multiplier of three gives a tie. Comparing the two scores does not tell which grouping a particular run of k-means will return.

## Interpreting a result

Clustering helps explore how observations relate, but an assigned group does not by itself establish that its members share a real-world category. For distance-based methods, it is worth checking which measurements drive the distances and whether the grouping persists under other reasonable choices. In many dimensions, distances can become less informative, a part of the [curse of dimensionality](entry:curse-of-dimensionality). A useful grouping is one that can be interpreted in light of the task and the measurements.
