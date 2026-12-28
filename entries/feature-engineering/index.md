A record of a parcel might list its width and length separately. A model can use those measurements as they are, or it can use the area calculated from them. Each value given to the model is a **feature**. **Feature engineering** is the choice and preparation of those inputs so a machine learning model can use them to make a prediction.

## How inputs are prepared

Some transformations use a fixed rule for each record. Multiplying a parcel's width by its length gives its footprint area. The rule is the same for every parcel, and it needs only the two measurements.

Other transformations have a **fit** step that estimates quantities from the training records. For example, an encoder can learn which packaging categories occur in training and make one indicator per category. Each indicator is 1 when the record belongs to that category and 0 otherwise. Once fitted, the encoder uses the same columns for new parcels, so a column has the same meaning when the model learns and when it predicts.

## Example: scaling parcel widths

Suppose two training parcels are 2 and 6 centimeters wide. A third parcel, 10 centimeters wide, is set aside for evaluation. To **standardize** width, subtract the mean width of the training parcels and divide by their standard deviation, a measure of how far the widths spread around the mean.

The training mean is 4 centimeters. The widths are 2 centimeters below and above that mean, so the standard deviation is 2 centimeters when the squared deviations are averaged over both training parcels. That gives the training parcels standardized widths of $-1$ and $1$. Using those same fitted values, the third parcel gets

$$
\frac{10-4}{2} = 3.
$$

Its width is three training standard deviations above the training mean. If the third parcel is mistakenly included in the fitting step, the mean becomes 6 centimeters and the standard deviation becomes $\sqrt{32/3}$ centimeters. The standardized width would then be about $1.22$. The same parcel gets a different feature because its width influenced the transformation used to assess it.

## Keeping evaluation separate

Using held-out records to fit a transformation is a form of **data leakage**. It lets information reserved for evaluation influence the model's preparation, even if those records' target values are never read. In [cross-validation](entry:cross-validation), which rotates the set of records used for evaluation, fit the preprocessing separately on each round's training records and apply that fitted version to that round's held-out records.

A feature can also leak information that will arrive too late. For example, a model predicting a parcel's packing time when a job starts can use the parcel's dimensions at that moment. The recorded finish time becomes available only after packing, so an input derived from it would give the model information it could never use for that prediction.

## Choosing useful features

A useful representation depends on the model. Scaling can help when a model judges similarity by distances, because a feature measured on a much larger numerical scale can otherwise dominate the distance. A footprint area may help a model express a relationship that depends on both dimensions. Additional inputs can also be noisy, costly to collect or missing on new records. Trying many feature sets on the same evaluation records can lead to [overfitting](entry:overfitting), where the chosen inputs work well for those records and poorly on new ones.

A practical comparison starts with a simple set of inputs. Evaluate candidate transformations on the same validation splits, with each fitted transformation restricted to its training portion, and keep a separate test set for the final estimate. Feature engineering earns its place when the resulting model performs better under a fair comparison or meets a practical need, such as using measurements that are consistently available.
