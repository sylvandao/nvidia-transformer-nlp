# Workshop materials

**English** · [Tiếng Việt](README.vi.md) · [← Back to overview](../README.md)

Lab notebooks and slides from the NVIDIA DLI workshop *Building Transformer-Based Natural Language Processing Applications*, kept here for review. GitHub renders the notebooks directly in the browser. They need the course's GPU environment (NeMo, TensorRT, Triton) to run, so they are stored without outputs.

## Part 2 · Self-supervision, BERT and beyond (NVIDIA NeMo)

Both tasks use the [NCBI-disease corpus](https://www.ncbi.nlm.nih.gov/CBBresearch/Dogan/DISEASE/): 793 annotated PubMed abstracts.

| Notebook | What it does |
|---|---|
| [000 · Introduction](part2-bert-nemo/000_Introduction.ipynb) | Lab overview: transfer learning from pretrained Transformer language models |
| [010 · Explore the data](part2-bert-nemo/010_ExploreData.ipynb) | Annotated corpus, the classification dataset and the NER dataset in BIO format |
| [020 · Text classification](part2-bert-nemo/020_TextClassification.ipynb) | Fine-tune a BERT model with NeMo to classify abstracts by topic |
| [030 · Named-entity recognition](part2-bert-nemo/030_NamedEntityRecognition.ipynb) | Fine-tune a token classifier to tag disease names, then compare a domain-specific (biomedical) checkpoint |

## Part 3 · Inference and deployment (TensorRT, Triton)

| Notebook | What it does |
|---|---|
| [010 · Exporting the model](part3-triton-deployment/010_ExportingTheModel.ipynb) | Export the trained model to ONNX and TensorRT formats |
| [020 · Hosting the model](part3-triton-deployment/020_HostingTheModel.ipynb) | Write the model configuration and serve it on Triton Inference Server |
| [030 · Server performance](part3-triton-deployment/030_ServerPerformance.ipynb) | Measure latency and throughput with Triton's performance analyser |
| [040 · Using the model](part3-triton-deployment/040_UsingTheModel.ipynb) | Query the served model from a Python client |

## Slides

- [Transformers and their deployment (PDF, 231 pages)](slides/transformers-and-their-deployment.pdf): the full lecture deck
- [Part 2: Self-supervision and BERT (PPTX)](slides/part2-self-supervision-bert.pptx)
- [Part 3: Deploying with Triton (PPTX)](slides/part3-deploy-triton.pptx)

## Notes

- Part 1 (building the Transformer in PyTorch, English → German translation) ran as a guided tutorial and has no notebook here.
- The graded assessment notebook is left out on purpose: it is the certification test itself.
- Images the notebooks load from the course server (`images/…`) are not included, so those few cells show a broken picture.

## Credits

Notebooks and slides © NVIDIA Deep Learning Institute; lecture deck by PD Dr. Juan J. Durillo.
