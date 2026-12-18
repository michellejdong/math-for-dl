# Math for DL

[**Open Math for DL**](https://michellejdong.github.io/math-for-dl/) · [Playground](https://michellejdong.github.io/math-for-dl/#play) · [Python labs](https://michellejdong.github.io/math-for-dl/#labs) · [Glossary](https://michellejdong.github.io/math-for-dl/#glossary)

An independent, interactive companion to the mathematics of deep learning for [Waterloo AMATH 446 / 646](https://uwaterloo.ca/applied-mathematics/current-undergraduates/undergraduate-course-list). Follow Pixel the cat through four worlds, from a single affine neuron to a bound on how well a model might generalize.

[![Math for DL course map with Pixel overlooking four illustrated worlds for neural networks, approximation, optimization and generalization](https://github.com/user-attachments/assets/8bf1ff99-753c-4cce-8ba5-b931b0e55922)](https://michellejdong.github.io/math-for-dl/)

## Try a ten-minute experiment

Open [The power of depth](https://michellejdong.github.io/math-for-dl/#lesson/7/graph). Predict how many peaks you will see after five folds. Move the depth slider, inspect the graph, then open **Python lab** and implement the same map. The **Lesson** tab explains why every fold doubles the number of linear pieces.

## Course map

| World | Five lessons | One challenge |
| --- | --- | --- |
| [Neural Networks](https://michellejdong.github.io/math-for-dl/#world/0) | Affine maps, activations, XOR, empirical risk, backpropagation | Fit XOR with two ReLUs. |
| [Approximation](https://michellejdong.github.io/math-for-dl/#world/1) | Density, rates and lower bounds, depth, dimensionality, random features | Balance the worst errors of a piecewise affine fit. |
| [Optimization](https://michellejdong.github.io/math-for-dl/#world/2) | Gradient descent, conditioning, acceleration, SGD, saddles | Escape a saddle with a tiny perturbation. |
| [Generalization](https://michellejdong.github.io/math-for-dl/#world/3) | Uniform bounds, VC dimension, Rademacher complexity, PAC-Bayes, memorization | Find a labeling that breaks an interval classifier. |

## Study at your own pace

- **Learn** with 40 worked examples, proof sketches, clickable definitions and personal notes.
- **Experiment** with 20 live graphs. Each has a measurable goal, adjustable parameters, a hint and immediate feedback.
- **Code** in 20 in-browser Python labs. Edit the starter, run the numerical checks with Ctrl or Command + Enter and compare your approach with the solution.
- **Review** with 40 quiz questions, a missed-question queue, world quizzes and flashcards for 85 terms. The [resource shelf](https://michellejdong.github.io/math-for-dl/#resources) pairs each video or reading with a study prompt.
- **Track progress** with daily quests and up to 1,600 XP. Completing the lesson, graph, lab and both questions fills one map slot. Replaying an activity does not award duplicate XP.

Use the **/** shortcut to search. Select Pixel in the opening landscape for a timed study suggestion. Progress, notes and code drafts are kept in local storage for the current browser and origin. Clearing site data clears those records.

## Run locally

Serve the repository root with `python3 -m http.server 8000` and visit [localhost:8000](http://localhost:8000). No package installation or build step is needed. Python runs through Skulpt in a web worker and supports a subset of Python 3. The core lessons use local assets. External videos and papers need an internet connection.

Run `node verify.cjs` to check the lesson references, graph challenges and Python reference solutions. GitHub Pages serves the root of `main`.

## Sources and credits

The guide follows the public course topics. The explanations, exercises and illustrations are independently prepared. The linked resources are suggested study aids, and do not represent an official reading list. No instructor handouts or third-party lecture PDFs are redistributed.

The reading paths draw on Tengyu Ma’s CS229M notes, Bruno Loureiro’s mathematical deep learning lectures, Chinmay Hegde’s Foundations of Deep Learning and Mufan Li’s STAT 946 scaling notes. Additional videos include 3Blue1Brown, MIT OpenCourseWare, Caltech, CMU and StatQuest. See [Resources](https://michellejdong.github.io/math-for-dl/#resources) for authors and direct links.

[Outfit](assets/outfit-license.txt) and [Pixelify Sans](assets/pixel-license.txt) use the SIL Open Font License. The Python runtime and standard library are from [Skulpt](https://github.com/skulpt/skulpt) ([license](assets/skulpt-license.txt)). Landscape art was generated for Math for DL.

