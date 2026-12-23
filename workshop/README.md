# Workshop materials

**English** · [Tiếng Việt](README.vi.md) · [← Back to overview](../README.md)

Lab notebooks and slides from the NVIDIA DLI workshop *Building Transformer-Based Natural Language Processing Applications*, kept here for review. GitHub renders the notebooks directly in the browser. They need the course's GPU environment (NeMo, TensorRT, Triton) to run, so they are stored without outputs.

## Part 2 · Self-supervision, BERT and beyond (NVIDIA NeMo)

Both tasks use the [NCBI-disease corpus](https://www.ncbi.nlm.nih.gov/CBBresearch/Dogan/DISEASE/): 793 annotated PubMed abstracts.

| Notebook | What it does |
|---|---|
| [000 · Introduction](part2-bert-nemo/000_Introduction.ipynb) | Lab overview: transfer learning from pretrained Transformer language models |
| [010 · Explore the data](part2-bert-nemo/010_ExploreData.ipynb) | Annotated corpus, the three-class abstract dataset (cancer, neurological, other) and the NER dataset in IOB format |
| [020 · Text classification](part2-bert-nemo/020_TextClassification.ipynb) | Fine-tune BERT with NeMo from the command line (Hydra config), track runs in TensorBoard, swap in Megatron-BERT 345M, then train and query the model in Python with PyTorch Lightning |
| [030 · Named-entity recognition](part2-bert-nemo/030_NamedEntityRecognition.ipynb) | Fine-tune `bert-base-cased` to tag disease names, then retrain with the biomedical BioMegatron 345M, evaluate and run inference |

## Part 3 · Inference and deployment (TensorRT, Triton)

| Notebook | What it does |
|---|---|
| [010 · Exporting the model](part3-triton-deployment/010_ExportingTheModel.ipynb) | Export a BERT-Large question-answering model (fine-tuned on SQuAD) to TorchScript and ONNX, then enable TensorRT FP16 and compare latency |
| [020 · Hosting the model](part3-triton-deployment/020_HostingTheModel.ipynb) | Configure Triton: concurrent execution with instance groups, scheduling strategies and dynamic batching |
| [030 · Server performance](part3-triton-deployment/030_ServerPerformance.ipynb) | Profile the server under load and read its Prometheus metrics (inference count, GPU power) |
| [040 · Using the model](part3-triton-deployment/040_UsingTheModel.ipynb) | Prepare a request, call the inference API and post-process the answer for a question-answering task |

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
