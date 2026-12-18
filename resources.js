// [kind, title, author, study prompt, link]. All external material stays at its source.
const resources={}
const rawResources=`nn|Video|But what is a neural network?|3Blue1Brown|Follow one handwritten digit through a layer. Can you identify the role of the bias?|https://www.3blue1brown.com/?lesson=neural-networks&topic=neural-networks
bp|Video|Backpropagation, intuitively|3Blue1Brown|Pause at the last layer and predict which weights should increase.|https://www.3blue1brown.com/lessons/backpropagation/
bpc|Video|Backpropagation calculus|3Blue1Brown|Label every factor in the chain rule with the edge it follows.|https://www.3blue1brown.com/lessons/backpropagation-calculus/
train|Video|How to train a neural net|MIT 6.7960 · Lecture 2|Separate the choice of loss from the rule used to minimize it.|https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/resources/mit6_7960f24_lec02_mp4/
approx|Video|Approximation theory|MIT 6.7960 · Lecture 3|Track the change from existence to an error estimate. Listen for the assumption in Barron’s theorem.|ySaoWrv3T_Q
cmu|Video|The universal approximation theorem|CMU Deep Learning|Draw the simplest network you can that produces a step-like function.|lkha188L4Gs
gd|Video|Gradient descent, how neural networks learn|3Blue1Brown|Sketch the loss as a function of one weight before following the downhill direction.|IHZwWFHWa-w
eigen|Video|Eigenvectors and eigenvalues|3Blue1Brown|Look for directions that keep their span under a linear transformation.|PFDu9oVAE-g
sgd|Video|Stochastic gradient descent|StatQuest · Josh Starmer|Compare how many examples contribute to each update.|vMh0zPT0tLI
gen|Video|Theory of generalization|Caltech · Yaser Abu-Mostafa|Ask where the number of hypotheses enters a probability bound.|6FWRijsmLtE
vc|Video|The VC dimension|Caltech · Yaser Abu-Mostafa|Pause before each coloring and see if a separator exists.|Dc0sr0kdBVI
mitgen|Video|Generalization theory|MIT 6.7960 · Lecture 6|Compare complexity-based guarantees with what trained networks do.|https://ocw.mit.edu/courses/6-7960-deep-learning-fall-2024/resources/mit6_7960f24_lec06_mp4/
pacvid|Video|PAC Bayes, introduction and overview|Pierre Alquier|Identify what is random in the risk and what is random in the confidence statement.|hT-dD56TN9Y
belvid|Video|From classical statistics to modern deep learning|Mikhail Belkin · Oxford ML and Physics|Locate the interpolation threshold and explain why the test curve can turn twice.|5-QjjOYfeSI
play|Interactive|A neural network playground|TensorFlow|Pick XOR. Change the number of hidden units and watch the decision boundary.|https://playground.tensorflow.org/
moment|Interactive|Why momentum really works|Gabriel Goh · Distill|Compare directions with different curvature. Contrast heavy-ball momentum with Nesterov’s look-ahead step.|https://distill.pub/2017/momentum/
nielsen|Interactive|A visual proof of universality|Michael Nielsen · Chapter 4|Combine sigmoid steps into a bump, then compare it to the ReLU construction.|https://neuralnetworksanddeeplearning.com/chap4
higham|Reading|Deep learning for applied mathematicians|Higham & Higham|Trace the matrix dimensions during training and reproduce one update.|1801.05894
ma|Reading|Machine learning theory|Tengyu Ma · Stanford CS229M|Start with section 1 for risk, section 3 for concentration or section 4.4 for Rademacher complexity.|https://github.com/tengyuma/cs229m_notes
lou|Reading|Topics on the mathematics of deep learning|Bruno Loureiro · ENS|Read chapters 1–3 in order for risk, dimensionality and the Barron representation.|https://brloureiro.github.io/teaching/iasd2026
hegde|Reading|Foundations of deep learning|Chinmay Hegde · NYU|Use chapters 1–3 for memorization and depth, 4–5 for training, 7–9 for implicit bias and bounds.|https://chinmayhegde.github.io/fodl/
li|Reading|Neural network scaling limits|Mufan Li · Waterloo STAT 946|In the scaling notes, compare chapter 2 on the NTK, chapter 3 on double descent and chapter 4 on moving features.|https://mufan-li.github.io/teaching/2025-fall-946
pz|Reading|Mathematical theory of deep learning|Petersen & Zech|Separate approximation, optimization and generalization errors in a single learning problem.|2407.18384
ml|Reading|Understanding machine learning|Shalev-Shwartz & Ben-David|Read chapters 6, 14, 26 and 31 for VC theory, SGD, Rademacher complexity and PAC-Bayes.|https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf
devore|Reading|Neural network approximation|DeVore, Hanin & Petrova|Track how the norm and the target class affect an approximation statement.|2012.14501
yar|Reading|Error bounds for deep ReLU networks|Dmitry Yarotsky|Compare the resources counted in upper and lower bounds.|1610.01145
pinkus|Reading|Approximation theory of the MLP model|Allan Pinkus|Read the density and degree of approximation sections side by side.|https://pinkus.net.technion.ac.il/files/2021/02/acta.pdf
depth|Reading|Benefits of depth in neural networks|Matus Telgarsky|Relate repeated triangle maps to the cost of approximating oscillations.|1602.04485
poggio|Reading|When can deep networks avoid the curse of dimensionality?|Poggio et al.|Draw the interaction graph of a compositional target.|1611.00740
barron|Reading|Universal approximation bounds|Andrew Barron|Check the Fourier condition behind the rate. Publisher access may be required.|https://doi.org/10.1109/18.256500
hand|Reading|Convergence theorems for gradient methods|Garrigos & Gower|Check the hypotheses beside each rate. Distinguish convexity, smoothness and PL.|2301.11235
pl|Reading|Linear convergence under the PL condition|Karimi, Nutini & Schmidt|Combine the descent lemma with PL to obtain a geometric decrease.|1608.04636
su|Reading|A differential equation for acceleration|Su, Boyd & Candès|Compare momentum in discrete time with damping in an ODE.|1503.01243
bottou|Reading|Optimization for large-scale machine learning|Bottou, Curtis & Nocedal|Identify where gradient noise enters the expected decrease.|1606.04838
lee|Reading|Gradient descent converges to minimizers|Lee et al.|Find the step-size and regularity assumptions in the stable manifold argument.|1602.04915
jin|Reading|How to escape saddle points efficiently|Jin et al.|Distinguish eventual escape from an iteration bound.|1703.00887
rad|Reading|Rademacher and Gaussian complexities|Bartlett & Mendelson|Compare a sample-dependent complexity with a worst-case count.|https://www.jmlr.org/papers/v3/bartlett02a.html
vcnet|Reading|VC-dimension bounds for piecewise linear networks|Bartlett et al.|Track both depth and parameter count in the bounds.|1703.02930
pac|Reading|An introduction to PAC-Bayes bounds|Pierre Alquier|Work through the prior, posterior and KL terms in a single theorem.|2110.11216
roy|Reading|Computing nonvacuous generalization bounds|Dziugaite & Roy|Ask how a perturbed network can keep both empirical risk and KL under control.|1703.11008
zhang|Reading|Understanding deep learning requires rethinking generalization|Zhang et al.|Compare the randomized-label control with the clean-label run.|1611.03530
bel|Reading|Reconciling modern practice and the bias–variance trade-off|Belkin et al.|Label the two regimes on a double-descent plot.|1812.11118`
for(const row of rawResources.split('\n')) {
 let [id,kind,title,author,prompt,url]=row.split('|')
 if(!url.startsWith('http'))url=(kind==='Video'?'https://www.youtube.com/watch?v=':'https://arxiv.org/abs/')+url
 resources[id]={kind,title,author,prompt,url}
}
