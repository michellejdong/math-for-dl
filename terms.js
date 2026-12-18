const terms=Object.fromEntries(`Neuron|A unit that combines input signals with weights and a bias, then usually applies an activation. For example, ρ(2x + 1).
Weight|A learned multiplier on one input or connection. Negative weights reverse a signal’s contribution.
Bias|An additive parameter. In wx + b it is b, the value at x = 0 before any activation.
Affine map|A linear transformation followed by a translation, x ↦ Wx + b. It preserves midpoints.
Dot product|Multiply matching coordinates and sum. For (1,2) and (3,4), the result is 11.
Decision boundary|The set where the predicted class changes. For a zero-threshold affine score this is wᵀx + b = 0.
Activation function|A scalar transformation such as ReLU or sigmoid applied to preactivations. It enables nonlinear responses.
ReLU|The rectified linear unit ρ(z) = max(0,z). Its derivative is zero on the left and one on the right. At zero it has a corner.
Sigmoid|The logistic curve σ(z) = 1/(1 + exp(−z)). It maps real inputs into (0,1), with σ(0) = ½.
Saturation|A region in which a large input change barely affects output. The sigmoid flattens near both extremes.
Nonlinearity|In a network, a departure from affine behavior. It allows a layer to respond differently in different regions.
XOR|Exclusive OR returns 1 when exactly one of two bits is 1 and 0 otherwise.
Neural network|A parameterized function built by composing layers. Training adjusts its parameters using examples.
Hidden layer|An intermediate layer whose outputs become features for the next transformation.
Width|The number of units in a layer. Network width often means the largest hidden-layer width.
Depth|How many transformations are composed. Check whether a source includes the output layer when counting.
Loss|A penalty ℓ(ŷ,y) for predicting ŷ when the target is y. Squared loss gives 9 for a miss of 3.
Residual|The signed discrepancy between a prediction and its target. We use prediction minus target.
Empirical risk|Mean loss over the observed examples. It is a random quantity before the sample is drawn.
Mean squared error|The sum of squared residuals divided by their count. Shortened to MSE.
Population risk|Expected loss on a fresh example drawn from the underlying distribution. A held-out set estimates it.
ERM|Empirical risk minimization selects a predictor with the smallest training-sample average loss in a chosen class.
Backpropagation|An efficient reverse application of the chain rule. It reuses intermediate derivatives to compute many parameter gradients.
Chain rule|For f(g(x)) the derivative is f′(g(x))g′(x). Sum over paths when several intermediate quantities depend on x.
Gradient|The vector of first partial derivatives. Its dot product with a small displacement gives the first-order change.
Forward pass|Evaluation from inputs through hidden layers to the final prediction. Intermediate values can be stored for differentiation.
Universal approximation|A density result for a specified target space, domain, norm and family of networks. It guarantees existence for arbitrary positive accuracy.
Density|A class is dense in a target space if every target can be approached to any positive tolerance in the chosen distance.
Compact interval|A closed bounded real interval [a,b]. A continuous function there is uniformly continuous and attains its extrema.
Uniform error|The supremum of the absolute pointwise difference over the domain. Even one narrow spike matters.
Interpolation|Matching the given samples exactly. Between the samples, different interpolants may disagree.
Approximation rate|How the best achievable error decreases with resources such as width, pieces or parameter count.
Upper bound|A number at least as large as the quantity of interest. One explicit construction can upper-bound the best possible error.
Lower bound|A number no larger than the quantity of interest. For best approximation it must hold for every admissible fit.
Depth separation|A provable efficiency gap where a deeper architecture represents or approximates a target with fewer resources than a specified shallower class.
Composition|Applying one function to the output of another. T² here means T(T(x)) when discussing iterates.
Curse of dimensionality|A cost that grows extremely quickly with dimension, such as the mᵈ cells of an equal-resolution grid.
Additive model|A sum of functions of individual coordinates, f(x) = ∑gⱼ(xⱼ). This structure excludes interactions between different coordinates.
Dimension|The number of independent coordinates needed to specify a point in a vector space.
Random feature|A function with randomly sampled parameters, such as ρ(x − U). A collection can be combined to approximate targets.
Variance|The expected squared deviation from the mean. The standard deviation is its square root.
L² norm|The square root of the integral of the squared magnitude with respect to a chosen measure. Under a probability law this is root mean square.
Barron space|A class of functions with controlled integral representations by simple units. Definitions vary by activation and norm. Such control enables sampling bounds.
Monte Carlo|Approximating an expectation by a sample average. With finite variance, independent draws give root mean squared error proportional to 1/√m.
Gradient descent|An iterative update x ← x − η∇f(x). The step uses the gradient of the full objective.
Learning rate|The step multiplier η. For a quadratic of curvature λ > 0, stable contraction requires 0 < η < 2/λ.
Convergence|Approach to a limit. Always specify whether it is the iterates, objective values or gradient norms that approach a limit.
Smoothness|L-smooth means the gradient changes by at most L times the distance between inputs. For a twice differentiable function on Euclidean space this bounds the Hessian operator norm.
Hessian|The matrix of second partial derivatives. The quadratic form vᵀHv gives curvature along a unit vector v.
Eigenvalue|The scalar λ in Av = λv for some nonzero v. A negative Hessian eigenvalue signals negative curvature.
Eigenvector|A nonzero vector v mapped to a scalar multiple of itself. For a symmetric matrix one may choose an orthonormal eigenbasis.
Condition number|For a positive definite Hessian, the largest eigenvalue divided by the smallest. A large ratio creates competing step sizes.
PL inequality|The Polyak–Łojasiewicz condition ½‖∇f‖² ≥ μ(f − f★) for μ > 0. With smoothness it yields geometric objective decrease without requiring convexity.
Strong convexity|A differentiable function is μ-strongly convex if it lies above every tangent plane by at least μ/2 times squared distance to the tangency point.
Nesterov acceleration|A first-order method taking a gradient step from a momentum-extrapolated point. With suitable assumptions and tuning it improves worst-case rates.
Momentum|Using previous motion to influence a new update. The coefficient β controls how much velocity persists.
SGD|Stochastic gradient descent updates parameters using a sampled gradient estimate. A mini-batch is a common choice.
Mini-batch|A subset or sampled collection of examples used for a single parameter update.
Unbiased estimator|A random estimate whose expectation equals the target. Its individual values may still be far away.
Saddle point|A stationary point with both higher and lower function values arbitrarily nearby. A strict saddle in optimization has a negative curvature direction.
Stationary point|A point with zero gradient. It can be a minimum, maximum or saddle.
Stable manifold|The set of initial conditions that approach a particular fixed point under the dynamics, locally a manifold under appropriate conditions.
Generalization gap|Population risk minus training risk. Bounds often control the absolute value of this difference.
Uniform convergence|Control of the largest empirical-to-population gap across the whole class as sample size grows.
Hypothesis class|The set of predictors under consideration, such as all intervals on a line.
Hoeffding inequality|For independent [0,1] variables, the probability their mean differs from its expectation by at least ε is at most 2 exp(−2nε²).
Union bound|The probability of at least one of several events is at most the sum of their probabilities. Independence is unnecessary.
VC dimension|The largest size of a point set shattered by a binary classifier class. If arbitrarily large sets can be shattered, it is infinite.
Shattering|Realizing all 2ⁿ possible binary labelings of a given n-point set using members of a class.
Classifier|A rule that assigns a category to each input. A binary classifier can be written as an indicator function.
Growth function|The maximum number of distinct binary patterns a class produces on any n inputs, viewed as a function of n.
Rademacher complexity|Expected best correlation with independent random signs. Empirical complexity fixes the sample. Population complexity averages over samples too.
Rademacher sign|A random variable taking +1 and −1 with probability ½ each.
Supremum|The least upper bound. Unlike a maximum, it need not be attained. For example, sup(0,1) = 1.
PAC-Bayes|High-probability risk guarantees for distributions over hypotheses, often using a divergence from a fixed prior.
Prior|A reference probability distribution P on predictors. For the elementary PAC-Bayes bound it is fixed before observing the training sample.
Posterior|A distribution Q on predictors that can depend on the sample. PAC-Bayes allows choices beyond Bayesian updating.
KL divergence|The expectation under Q of ln(dQ/dP). In the discrete case sum q ln(q/p) over positive q. It is infinite if p = 0 there.
Gibbs predictor|A randomized predictor drawing a hypothesis from Q for each prediction. Its risk averages the risks of hypotheses under Q.
Pinsker inequality|Total variation distance is at most √(KL/2) with natural logarithms. For Bernoulli variables this controls the difference of their success probabilities.
Memorization|Fitting sample-specific details such as independent label noise. Training fit alone cannot measure performance away from the sample.
Implicit bias|The preference for certain solutions induced by an optimization method and initialization even without an explicit penalty.
Minimum norm|Among feasible solutions, one with smallest norm. For consistent linear systems the minimum Euclidean norm solution is perpendicular to the null space.
Double descent|A test-error curve that can decrease, peak near interpolation, then decrease again as capacity increases. Its shape depends on the model and data.
Neural tangent kernel|The inner product of parameter gradients K(x,x′) = ∇f(x)ᵀ∇f(x′) for a scalar network. It describes how a gradient step at one input changes predictions at another.`.split('\n').map(line=>line.split('|')))
