# Xây dựng ứng dụng NLP dựa trên Transformer · NVIDIA DLI

[English](README.md) · **Tiếng Việt** · **[✓ Kiểm chứng chứng chỉ](https://learn.nvidia.com/certificates?id=HNF0xrWARqCvzohGQEeV_Q)** · [Chứng chỉ PDF](certificate/nvidia-dli-transformer-nlp-certificate.pdf) · [Notebook & slide](workshop/README.vi.md)

Khoá học có đánh giá của NVIDIA Deep Learning Institute, đã hoàn thành, đi qua toàn bộ vòng đời của một mô hình ngôn ngữ Transformer. Khoá học giải thích cơ chế self-attention và vì sao tiền huấn luyện tự giám sát chuyển giao tốt. Một encoder BERT tiền huấn luyện được tinh chỉnh cho phân loại văn bản và nhận dạng thực thể có tên, rồi được xuất, tối ưu bằng TensorRT và phục vụ trực tiếp trên Triton Inference Server.

![Từ self-attention đến máy chủ suy luận trực tiếp](assets/solution_vi.png)

## Chứng chỉ

<a href="https://learn.nvidia.com/certificates?id=HNF0xrWARqCvzohGQEeV_Q"><img src="certificate/nvidia-dli-transformer-nlp-certificate.png" alt="Chứng chỉ Năng lực NVIDIA DLI: Building Transformer-Based Natural Language Processing Applications" width="560"></a>

| | |
|---|---|
| Chứng nhận | **Certificate of Competency** (Chứng chỉ Năng lực) của NVIDIA DLI |
| Khoá học | Building Transformer-Based Natural Language Processing Applications (mã C-FX-03) |
| Cấp cho | Tung Dao |
| Ngày cấp | 26/12/2024 |
| Mã chứng chỉ | `HNF0xrWARqCvzohGQEeV_Q` · [kiểm chứng trên learn.nvidia.com](https://learn.nvidia.com/certificates?id=HNF0xrWARqCvzohGQEeV_Q) |
| Đánh giá | Bài thi lập trình (xây dựng một bài toán NLP với pipeline neural module và huấn luyện) cùng câu hỏi khái niệm |

Dòng "Access Expires 2027-06-01" trên chứng chỉ là thời hạn truy cập nền tảng khoá học. Bản PDF của chứng chỉ được lưu trong [`certificate/`](certificate/) để luôn xem được.

## Nội dung khoá học

| Phần | Thực hành |
|---|---|
| **1 · Giới thiệu Transformer** | Tự dựng kiến trúc Transformer bằng PyTorch · tính ma trận self-attention · dịch Anh sang Đức bằng Transformer tiền huấn luyện |
| **2 · Tự giám sát, BERT và hơn thế** | Tiền huấn luyện masked language model, BERT, Megatron và các biến thể LLM · với NVIDIA NeMo: phân loại văn bản tóm tắt, nhận dạng tên bệnh trong văn bản, tăng độ chính xác bằng mô hình chuyên ngành |
| **3 · Suy luận và triển khai** | Chuẩn bị mô hình để triển khai · tối ưu bằng NVIDIA TensorRT · triển khai trên NVIDIA Triton Inference Server và kiểm tra từ client |
| **Đánh giá** | Bài thi lập trình và trắc nghiệm, đạt để nhận chứng chỉ |

Notebook và slide của phần 2 và 3: **[workshop/](workshop/README.vi.md)**. Đề cương theo [trang khoá học chính thức](https://learn.nvidia.com/courses/course-detail?course_id=course-v1:DLI+C-FX-03+V3).

## Kỹ năng thể hiện

| Lĩnh vực | Kỹ năng |
|---|---|
| Kiến trúc mô hình | Transformer encoder-decoder, multi-head self-attention, positional encoding, encoder kiểu BERT |
| Học chuyển giao | Tiền huấn luyện tự giám sát, tinh chỉnh checkpoint có sẵn, mô hình chuyên ngành (văn bản y sinh) |
| Bài toán NLP | Phân loại văn bản, phân loại token / nhận dạng thực thể (gán nhãn BIO), dịch chuỗi sang chuỗi |
| Framework | PyTorch, pandas, NVIDIA NeMo |
| Suy luận sản xuất | Xuất ONNX, tối ưu NVIDIA TensorRT, NVIDIA Triton Inference Server, gửi yêu cầu từ client và kiểm tra hiệu năng |
| Hạ tầng tính toán | Huấn luyện và phục vụ có tăng tốc GPU trên máy chủ đám mây |

## Dự án liên quan

- [Tóm tắt văn bản pháp lý với Llama 3.1 và QLoRA](https://github.com/sylvandao/llama31-legal-summarization-qlora): tinh chỉnh hiệu quả tham số cho một Transformer chỉ-decoder hiện đại.
- [Cloud Run AI Agents](https://github.com/sylvandao/cloud-run-ai-agents): agent Gemini, RAG và công cụ MCP triển khai thành dịch vụ trực tiếp.
- [Kỹ thuật Tài chính](https://github.com/sylvandao/wqu-financial-engineering): mô hình LSTM và CNN cho thị trường, với kiểm định chống rò rỉ.

## Về kho mã này

Kho mã này gồm chứng chỉ, tóm tắt chương trình học, notebook thực hành và slide trong [`workshop/`](workshop/README.vi.md), cùng hình tổng hợp một trang. Tài liệu khoá học © NVIDIA Deep Learning Institute; ghi công ở [`workshop/README.vi.md`](workshop/README.vi.md). Hình được vẽ từ `tools/synthesis/solution.html` (`python tools/render_synthesis.py`, cần Chrome).

NVIDIA, NeMo, TensorRT và Triton là nhãn hiệu của NVIDIA Corporation. Chứng chỉ do NVIDIA cấp; văn bản và công cụ trong kho mã theo giấy phép MIT.
