# Tài liệu khoá học

[English](README.md) · **Tiếng Việt** · [← Về trang tổng quan](../README.vi.md)

Notebook thực hành và slide của khoá NVIDIA DLI *Building Transformer-Based Natural Language Processing Applications*, lưu ở đây để xem lại. GitHub hiển thị notebook trực tiếp trên trình duyệt. Notebook cần môi trường GPU của khoá học (NeMo, TensorRT, Triton) để chạy, nên được lưu không kèm kết quả.

## Phần 2 · Tự giám sát, BERT và hơn thế (NVIDIA NeMo)

Cả hai bài toán dùng [bộ dữ liệu NCBI-disease](https://www.ncbi.nlm.nih.gov/CBBresearch/Dogan/DISEASE/): 793 bản tóm tắt PubMed có gán nhãn.

| Notebook | Nội dung |
|---|---|
| [000 · Giới thiệu](part2-bert-nemo/000_Introduction.ipynb) | Tổng quan: học chuyển giao từ mô hình ngôn ngữ Transformer tiền huấn luyện |
| [010 · Khám phá dữ liệu](part2-bert-nemo/010_ExploreData.ipynb) | Kho văn bản gán nhãn, tập dữ liệu phân loại và tập NER định dạng BIO |
| [020 · Phân loại văn bản](part2-bert-nemo/020_TextClassification.ipynb) | Tinh chỉnh BERT bằng NeMo để phân loại tóm tắt theo chủ đề |
| [030 · Nhận dạng thực thể](part2-bert-nemo/030_NamedEntityRecognition.ipynb) | Tinh chỉnh bộ phân loại token để gán nhãn tên bệnh, rồi so sánh với checkpoint chuyên ngành y sinh |

## Phần 3 · Suy luận và triển khai (TensorRT, Triton)

| Notebook | Nội dung |
|---|---|
| [010 · Xuất mô hình](part3-triton-deployment/010_ExportingTheModel.ipynb) | Xuất mô hình đã huấn luyện sang ONNX và TensorRT |
| [020 · Phục vụ mô hình](part3-triton-deployment/020_HostingTheModel.ipynb) | Viết cấu hình mô hình và phục vụ trên Triton Inference Server |
| [030 · Hiệu năng máy chủ](part3-triton-deployment/030_ServerPerformance.ipynb) | Đo độ trễ và thông lượng bằng công cụ phân tích hiệu năng của Triton |
| [040 · Sử dụng mô hình](part3-triton-deployment/040_UsingTheModel.ipynb) | Gọi mô hình đang chạy từ client Python |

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
