# Tài liệu khoá học

[English](README.md) · **Tiếng Việt** · [← Về trang tổng quan](../README.vi.md)

Notebook thực hành và slide của khoá NVIDIA DLI *Building Transformer-Based Natural Language Processing Applications*, lưu ở đây để xem lại. GitHub hiển thị notebook trực tiếp trên trình duyệt. Notebook cần môi trường GPU của khoá học (NeMo, TensorRT, Triton) để chạy, nên được lưu không kèm kết quả.

## Phần 2 · Tự giám sát, BERT và hơn thế (NVIDIA NeMo)

Cả hai bài toán dùng [bộ dữ liệu NCBI-disease](https://www.ncbi.nlm.nih.gov/CBBresearch/Dogan/DISEASE/): 793 bản tóm tắt PubMed có gán nhãn.

| Notebook | Nội dung |
|---|---|
| [000 · Giới thiệu](part2-bert-nemo/000_Introduction.ipynb) | Tổng quan: học chuyển giao từ mô hình ngôn ngữ Transformer tiền huấn luyện |
| [010 · Khám phá dữ liệu](part2-bert-nemo/010_ExploreData.ipynb) | Kho văn bản gán nhãn, tập tóm tắt ba lớp (ung thư, thần kinh, khác) và tập NER định dạng IOB |
| [020 · Phân loại văn bản](part2-bert-nemo/020_TextClassification.ipynb) | Tinh chỉnh BERT bằng NeMo từ dòng lệnh (cấu hình Hydra), theo dõi bằng TensorBoard, thay bằng Megatron-BERT 345M, rồi huấn luyện và truy vấn mô hình trong Python với PyTorch Lightning |
| [030 · Nhận dạng thực thể](part2-bert-nemo/030_NamedEntityRecognition.ipynb) | Tinh chỉnh `bert-base-cased` để gán nhãn tên bệnh, rồi huấn luyện lại với BioMegatron 345M chuyên ngành y sinh, đánh giá và chạy suy luận |

## Phần 3 · Suy luận và triển khai (TensorRT, Triton)

| Notebook | Nội dung |
|---|---|
| [010 · Xuất mô hình](part3-triton-deployment/010_ExportingTheModel.ipynb) | Xuất mô hình hỏi đáp BERT-Large (tinh chỉnh trên SQuAD) sang TorchScript và ONNX, rồi bật TensorRT FP16 và so sánh độ trễ |
| [020 · Phục vụ mô hình](part3-triton-deployment/020_HostingTheModel.ipynb) | Cấu hình Triton: chạy song song bằng instance group, chiến lược lập lịch và dynamic batching |
| [030 · Hiệu năng máy chủ](part3-triton-deployment/030_ServerPerformance.ipynb) | Đo hiệu năng máy chủ khi có tải và đọc chỉ số Prometheus (số lần suy luận, công suất GPU) |
| [040 · Sử dụng mô hình](part3-triton-deployment/040_UsingTheModel.ipynb) | Chuẩn bị yêu cầu, gọi API suy luận và xử lý câu trả lời cho bài toán hỏi đáp |

## Slide

- [Transformers and their deployment (PDF, 231 trang)](slides/transformers-and-their-deployment.pdf): toàn bộ bài giảng
- [Phần 2: Tự giám sát và BERT (PPTX)](slides/part2-self-supervision-bert.pptx)
- [Phần 3: Triển khai với Triton (PPTX)](slides/part3-deploy-triton.pptx)

## Ghi chú

- Phần 1 (tự dựng Transformer bằng PyTorch, dịch Anh → Đức) là bài hướng dẫn trực tiếp, không có notebook ở đây.
- Notebook bài thi được cố ý bỏ ra vì đó chính là bài kiểm tra cấp chứng chỉ.
- Hình ảnh notebook tải từ máy chủ khoá học (`images/…`) không đi kèm, nên vài ô sẽ hiện ảnh lỗi.

## Ghi công

Notebook và slide © NVIDIA Deep Learning Institute; bài giảng của PD Dr. Juan J. Durillo.
