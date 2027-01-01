---
title: "tweet-sentiment-analysis"
projectId: "tweet-sentiment-analysis"
kind: "Personal"
lead: "Six-class emotion classification of short social media posts with a fine-tuned Twitter-RoBERTa model."
problem: "Many ready-made sentiment tools are trained on clean, formal writing and do poorly on tweets, where slang, mentions, hashtags and emojis are common. I set out to fine-tune a language model for that kind of noisy text."
context: "This is a personal project. It started as three-class sentiment classification. I fine-tuned a Twitter RoBERTa model that had already been trained for sentiment, and the result came out 2.72 percent worse than the baseline. A per-class error analysis showed why: the starting model had already been trained on this task, so training it again on the same data only overfit it. I switched to a backbone that was not specialized for the task and moved to six-class emotion classification on the dair-ai/emotion dataset."
whatIBuilt: "I built the training and evaluation pipeline, the frozen-features baseline, and the text normalization shared by training, the baseline, batch inference and a Rust preprocessing tool. The fine-tuned model labels a post as anger, fear, joy, love, sadness or surprise. The baseline fits a logistic regression on embeddings from the frozen backbone, so the fine-tuned model is compared with the same starting model before fine-tuning. The Rust tool applies the same normalization in parallel, and the benchmark refuses to report a speedup if the Rust and Python outputs differ."
stack: ["Python", "Rust", "Hugging Face Transformers", "RoBERTa", "PyTorch", "Polars", "Rayon", "scikit-learn"]
howItWorks:
  steps:
    - "Training reads dair-ai/emotion (16k train, 2k validation, 2k test rows) and normalizes each text: mentions become @user and URLs become http, while case, hashtags and emojis stay."
    - "The Hugging Face Trainer fine-tunes cardiffnlp/twitter-roberta-base with balanced class weights and early stopping."
    - "Evaluation compares the fine-tuned model with the frozen-features baseline on the 2,000-row test split."
    - "For larger files, the Rust tool normalizes text in parallel, and batch inference streams a Parquet file and writes a label and a confidence score for each row."
results: "On the 2,000-row dair-ai/emotion test split, the published fine-tuned model reaches 0.882 macro F1, against 0.584 for the frozen-features baseline, a 51.0% relative gain. Its accuracy is 92.2%, against 67.5% for the baseline. In the original run, the largest per-class F1 gains were in love, fear and surprise, the rarer classes. The Rust preprocessing tool runs 4.1 times faster than the Python version at one million tweets (2.832 seconds down to 0.694), measured on one Windows laptop."
links:
  - label: "Demo"
    url: "https://huggingface.co/spaces/Luke254/tweet-emotion-classifier"
    external: true
  - label: "Model"
    url: "https://huggingface.co/Luke254/twitter-roberta-emotion"
    external: true
  - label: "Repo"
    url: "https://github.com/LukeSantossz/tweet-sentiment-analysis"
    external: true
whatNext: "The repository has no API, demo UI or container of its own yet; the demo runs separately on Hugging Face Spaces. The model revision is not pinned, so pinning it and adding a lockfile would make the results easier to reproduce."
---
