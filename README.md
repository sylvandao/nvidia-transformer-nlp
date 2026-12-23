# Building Transformer-Based NLP Applications · NVIDIA DLI

**English** · [Tiếng Việt](README.vi.md) · **[Website](https://sylvandao.github.io/nvidia-transformer-nlp/)** · **[✓ Verify the certificate](https://learn.nvidia.com/certificates?id=HNF0xrWARqCvzohGQEeV_Q)** · [Certificate PDF](certificate/nvidia-dli-transformer-nlp-certificate.pdf) · [Lab notebooks & slides](workshop/)

A completed, assessed NVIDIA Deep Learning Institute workshop on the full life of a Transformer language model: how self-attention works, why self-supervised pre-training transfers, how pretrained BERT encoders are fine-tuned for text classification and named-entity recognition, and how a BERT model is exported, optimised with TensorRT and served live on Triton Inference Server.

![From self-attention to a live inference server](assets/solution_en.png)

## Certificate

<a href="https://learn.nvidia.com/certificates?id=HNF0xrWARqCvzohGQEeV_Q"><img src="certificate/nvidia-dli-transformer-nlp-certificate.png" alt="NVIDIA DLI Certificate of Competency: Building Transformer-Based Natural Language Processing Applications" width="560"></a>

| | |
|---|---|
| Credential | NVIDIA DLI **Certificate of Competency** |
| Workshop | Building Transformer-Based Natural Language Processing Applications (course C-FX-03) |
| Awarded to | Tung Dao |
| Issued | 26 December 2024 |
| Certification ID | `HNF0xrWARqCvzohGQEeV_Q` · [verify on learn.nvidia.com](https://learn.nvidia.com/certificates?id=HNF0xrWARqCvzohGQEeV_Q) |
| Assessment | Skills-based coding assessment (build an NLP task with a neural-module pipeline and training) plus concept questions |

The "Access Expires 2027-06-01" tag printed on the certificate refers to access to the course platform. A PDF copy of the certificate is kept in [`certificate/`](certificate/) so the credential stays viewable either way.

## What the workshop covered

| Part | Hands-on work |
|---|---|
| **1 · Introduction to Transformers** | Build the Transformer architecture in PyTorch · calculate the self-attention matrix · translate English to German with a pretrained Transformer |
| **2 · Self-supervision, BERT and beyond** | Masked-language-model pre-training, BERT, Megatron and LLM variants · with NVIDIA NeMo: classify PubMed abstracts as cancer, neurological or other; tag disease names (IOB); swap in Megatron-BERT and the biomedical BioMegatron |
| **3 · Inference and deployment** | Export a BERT-Large question-answering model (SQuAD) to TorchScript and ONNX · run it with TensorRT FP16 · serve it on Triton with instance groups and dynamic batching · profile latency, read Prometheus metrics · query it from a client |
| **Assessment** | Coding assessment and multiple-choice questions, passed for the certificate |

Notebooks and slides for parts 2 and 3: **[workshop/](workshop/)**. Outline as published on the [official course page](https://learn.nvidia.com/courses/course-detail?course_id=course-v1:DLI+C-FX-03+V3).

## Skills on show

| Area | Skills |
|---|---|
| Model architecture | Transformer encoder-decoder, multi-head self-attention, positional encoding, BERT-style encoders |
| Transfer learning | Self-supervised pre-training, fine-tuning pretrained checkpoints, domain-specific models (biomedical text) |
| NLP tasks | Text classification, token classification / named-entity recognition (IOB tagging), extractive question answering, sequence-to-sequence translation |
| Frameworks | PyTorch, PyTorch Lightning, Hydra / OmegaConf, pandas, NVIDIA NeMo, TensorBoard |
| Production inference | TorchScript and ONNX export, TensorRT FP16, Triton Inference Server (model repository, instance groups, dynamic batching), latency profiling, Prometheus metrics |
| Compute | GPU-accelerated training and serving on a cloud server |

## Related work

- [Llama 3.1 legal summarisation with QLoRA](https://github.com/sylvandao/llama31-legal-summarization-qlora): parameter-efficient fine-tuning of a modern decoder-only Transformer.
- [Cloud Run AI Agents](https://github.com/sylvandao/cloud-run-ai-agents): Gemini agents, RAG and MCP tools deployed as live services.
- [Financial Engineering](https://github.com/sylvandao/wqu-financial-engineering): LSTM and CNN models for markets, with leakage-aware validation.

## About this repository

This repository holds the certificate, a summary of the curriculum, the workshop's lab notebooks and slides in [`workshop/`](workshop/), and the one-page synthesis image. Workshop materials © NVIDIA Deep Learning Institute; credits are in [`workshop/README.md`](workshop/README.md). The image is drawn from `tools/synthesis/solution.html` (`python tools/render_synthesis.py`, needs Chrome). The website lives in `docs/` and is served by GitHub Pages; `python tools/check_site.py` checks its links and translations.

NVIDIA, NeMo, TensorRT and Triton are trademarks of NVIDIA Corporation. The certificate is issued by NVIDIA; repository text and tooling are MIT-licensed.
