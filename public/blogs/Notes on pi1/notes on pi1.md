---
title: "Notes on π₁"
description: "Action native pre-training for long horizon reasoning and dexterous control"
date: 2026-12-23
---

Action native pre-training for long horizon reasoning and dexterous control.

## 1. Overview

- π₁ is a multi-modal model with action-native pre-training.
- Currently robot models are good at doing one specialised thing but robot foundation models need to do long horizon tasks like cleaning a kitchen or bedroom which requires following complex prompts, common-sense reasoning, long-horizon planning and intelligent error handling. This is where π₁ has advanced.
- Current VLA models work well for short skills but not longer tasks.
- General models (LLMs) have understanding but are clumsy and robot models are good at skills but lose track in longer tasks.

## 2. Background

### 2.1 Generalist robot policies:

- VLA: A language model backbone input with visual data is trained to produce robot actions and these actions are discrete tokens which are directly predicted by the model or a diffusion/flow matching action expert is attached.
- Video diffusion model with action as an additional modality which is denoised alongside future frames where language is input through a frozen text encoder.
- Using large pre-trained VLM to control robots through explicit interfaces.
- Action chunk - many moments of actions at once instead of a calculating each step.

### 2.2 Actions as tokens

How some models produce action:
- Convert actions to tokens by dividing the joint range into 256 bins.

![action tokens](action_tokens.png)

```
Simplified formula for a joint that moves from 0° to 180°.
round((angle / 180) * 255) = token
```

RT-2 uses this idea:
- These same tokens are used to teach a pre-trained VLM, so the same network can describe an image and move an arm.

But a dexterous robot needs 50 commands in a second.
For example, 7 dof x 50 = 350 tokens per second.

Better representation of motion for reduced token representation - FAST (Frequency-space Action Sequence Tokenization).

### 2.3 Backbone + action expert

- The architecture uses VLM + action expert method like in π₀.₅, where the VLM has 3 Billion parameters whereas the Action Expert has 0.3 B parameters.
- The VLM backbone outputs the KV (Key-Value) cache. The Action Expert queries it and outputs the action chunks.
- Images and words have its own weights and the action expert has its own weight - Mixture of Transformers method.
- The backbone learns action chunks as discrete tokens while action expert learns the same chunks as continuous motion.

## 3. What Action-native pre-training means

- π₁ starts as a  Qwen3 LLM (8B, no multi-modal).
- In this method instead of starting with a pretrained vision-language model, they paired a language only model, with their own vision encoder and jointly trained vision and action for better action representations.
- This makes the model reason at multiple levels before predicting actions.
- This pre-training also grounds strong spatial perception capabilities, making it competitive with SOTA multi-modal LLMs that have orders of magnitude more parameters.
- To put it simply, the model understands the environment with actions in mind.

## 4. Architecture

- It consists of a VLM backbone, a generation expert and a value expert.
- It has a Mixture of Transformers architecture where the experts can access the KV cache of the backbone.
- The training recipe for the value, action and video generation follows Knowledge Insulation so that the weights of the backbone do not get infected by the gradients.

![Architecture](Architecture.png)

### 4.1 VLM backbone

- VLM backbone is trained on action prediction and general vision language and language data with a mix of internet data, egocentric data and robot data.
- (Qwen3 LLM) was used as the language model initialisation.

### 4.2 Vision encoder

- The vision transformer was trained with image-text contrastive and image captioning objectives along with action prediction loss and action contrastive objective with an object bounding box and keypoint prediction as caption prediction targets with training task specific heads to predict depth, surface normals and segmentation masks.

### 4.3 Visual memory

- The memory is input as a sliding window of the current observations and the five preceding ones at 1 Hz, while the task prompt, metadata and advantage conditioning remain visible throughout the episode window. During inference the new observations are added and the old ones are deleted to keep computational costs constant.
- Visual memory holds 5 preceding images and current image.


### 4.4 Action and video generation expert

- This predicts both the video and the action through flow-matching, we call it the generation expert.
- For actions the flow matching occurs in the action space while the video prediction happens in the latent space of a variational autoencoder (VAE).
- The expert is trained on both action chunks and future video latents within a single sequence.
- Conditional flow matching is used to model action chunks and future video latents in a single forward pass. An asymmetric attention mask lets the future video latents attend to the action embeddings, but not vice versa, so action prediction never depends on future video tokens.
- This results in video generation not required during inference.
- Knowledge insulation is used to attend to KV cache without the gradient affecting the backbone.

### 4.5 Value expert

It asks the question during training: Which action is better?
But this is not enough to determine whether the action is optimal or not.

So a better question is asked: Is this action better or worse than what usually happens here?

- For this we use another expert to make this prediction of whether this attempt will end well and predicts, for example, a single float between 0 and 1 (simplified), where
  - Successful attempt - 1
  - Failed - 0.
 - This tells us whether things are getting better or worse.
- Value expert model gives V and Q.
- V: how often the robot succeeds from this situation, acting as it usually does.
- Q: how often it succeeds from the same situation if it takes this particular action chunk first, then carries on as usual.
- It then converts it into a rank so that we can get the best motion in every task actions.
- The value expert is used only in training, to calculate the rank. The backbone receives a rank as input in both training and inference, where we choose it.

### 4.6 Advantage conditioning

- Advantage = Q - V
- Continuous quantile representation, rank = q ∈ [0, 1],  where q → 1 gives near-optimal behaviour and q = 0 gives standard behaviour cloning.
- Using distributional Temporal Difference (TD) - learning loss both V (value function) and Q-function.
- V and Q are learned at the same time as the policy training via a value expert attached to the back bone.

## 5. Multi-level embodied reasoning:

- You need to reason when doing a task because it's not only about what to do next but also deciding how to do it.
- Instead of outputting low level action π₁ has intermediate reasoning like tracking task progress, maintain internal state, and plan future actions.
- These operate at different time scales.
- The reasoning is structured as the following.

### 5.1 Task-level reasoning

- Keeps track of the progress in a long horizon task and decides what to do next.
- First describes the scene and then checks the status of the most recent subtask and whether the active plan is complete and corrects memory if it disagrees with the observation and finally picks the next subtask after checking preconditions such as reachability and gripper availability.
- The same base of action-native robot data teaches the model to produce diverse motions and to reason on various planes like task progress and recover from failures.
- This reasoning lets the common sense the model already has shape its motion.
- Embodied CoT found that training a policy to reason before acting improves generalization.

### 5.2 Motion level reasoning

- This connects the current subtask to the low level actions of the next few seconds.
- It describes the task relevant state of the manipulated objects and their spatial and contact relations to the robot and then states the goal for the next few seconds for a desired change in state and finally describes the motion of the actuators to achieve this goal.
- The action expert is conditioned on the latest motion-level reasoning and generates the finer-grained actions at a higher frequency.

### 5.3 How π₁ reasons from various concepts:

Memory (MEM) -> Plan, list of objects (New in π₁) -> last step done (Inner Monologue) -> possible now? (SayCan)-> reason then act (ECoT)-> one short subtask (π₀.₅) -> motion in words (EgoLAP) -> slow plan, fast motion (Hi Robot).

- The model holds the scene, plan and memory and subtask which are in an asynchronous feedback loop.

### 5.4 Real-time inference

- Reasoning-effort token is available which switches between fast, low-reasoning steps and slower, high-reasoning steps depending on the situation (allowing the model to decide on reasoning amount at inference time).
- The two reasoning levels operate on different time scales e.g. task-level reasoning every 1-2s and motion-level reasoning every 250ms.
- Multi level async reasoning, i.e. reasoning at various frequencies is done so that higher dexterity is achieved.

#### To make it faster:

- The model decides how much to think based on situations and a draft model guesses the next few tokens and the large model only verifies, this is known as speculative decoding.

## 6. Evaluation

For evaluation, the model's physical task horizon is taken:
- It is the length of task for which its estimated probability of making meaningful task progress is 50%. i.e. meaningful task progress is completing more than 50% of the steps involved in the task.

## 7. Experiments

- Over 10,000 episodes and 600 hours of evaluation in unseen environments. About half of the shortest quarter of tasks resembled a training example, but none of the longest quarter did.

### 7.1 Task horizon
Task length is measured by expert human teleoperation time.
- π₀.₅ - 8 s
- Frontier LLMs: Fable 5.2 - 20 s and GPT-6.2 Astra - 32 s
- π₀.₇ - 39s
- π₁ - 6 min and 53 s

GPT-6.2 Astra and Fable 5.2 struggle the most with the dextrous components of a task, especially in cluttered environments.

### 7.2 Success throughput

Success throughput was also calculated to know how quickly the model completes the task:

- π₁ achieves a success throughput of 30.6 successes/hour, compared to 3.3  successes/hour and 9.9 successes/hour for π₀.₅ and π₀.₇ respectively.
- Models like GPT-6.2 Astra and Fable 5.2 achieve success throughputs of 4.6 successes/hour and 2.3 successes/hour, respectively.

### 7.3 Ablations

![Ablations](Ablations.png)
*Ablations: Figure 17 from the π₁ paper*

The PI team took ablations of key design decisions such as:
- no video co-training: remove the video prediction loss in the generation expert at training time.
- no reasoning: removes advance inference-time reasoning and directly maps from instruction to subtask to action similar to π₀.₅.
- no advantage: sets the inference-time advantage quantile to q = 0, mimicking a standard behaviour cloning policy without advantage conditioning, to evaluate the contribution from RL.
- Qwen3-VL base: fine-tunes the off-the-shelf Qwen3-VL VLM of the same size as π₁ as opposed to the action native VLM recipe (conventional VLA training recipe).

The ablations chart tells that successes and task progress dropped significantly when the conventional VLA training recipe was used and this had the largest effect of the changes tested.
These results come from Physical Intelligence's own evaluation.

## 8. References

- <a id="ref-π₁"></a>**Physical Intelligence** (2026). *Action-native pre-training for long-horizon reasoning and dexterous control* (π₁). [Paper PDF](https://www.pi.website/download/pi1.pdf) | [Project Page](https://www.pi.website/blog/pi1)
- [How This Robot Brain Learned to Do Long Tasks [Pi-1]](https://youtu.be/v3gYns1j3iY)
