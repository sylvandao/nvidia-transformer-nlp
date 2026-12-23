/* Bilingual EN / VI. English lives in the HTML; Vietnamese for [data-i18n]
 * elements is below. All strings are authored here (trusted).
 */
(function () {
  const VI = {
    'brand.sub': '/ NLP với Transformer', 'nav.portfolio': 'Danh mục', 'nav.about': 'Giới thiệu', 'nav.back': '← Sylvan Dao · Danh mục',
    'nav.all': '← Tất cả bài thực hành', 'nav.here': '/ NLP với Transformer', 'toc.title': 'Trên trang này',
    'list.title': 'NLP với Transformer',
    'list.intro': 'Khoá học <i>Building Transformer-Based Natural Language Processing Applications</i> của NVIDIA Deep Learning Institute, hoàn thành với Chứng chỉ Năng lực. Ba phần thực hành: bản thân kiến trúc Transformer, tinh chỉnh các mô hình họ BERT bằng NeMo, và phục vụ mô hình bằng TensorRT và Triton.',
    'ov.title': 'Tổng quan', 'ov.sub': 'NVIDIA DLI · khoá C-FX-03 · tháng 12/2024 · 8 giờ · có bài thi',
    'ov.cap': 'Cả khoá học trên một trang: bốn bước, quy trình tinh chỉnh và phục vụ, và bằng chứng năng lực. Bấm để phóng to.',
    'cert.title': 'Chứng chỉ', 'cert.sub': 'Do NVIDIA cấp sau bài đánh giá kỹ năng lập trình. Có thể kiểm chứng trực tuyến.',
    'cert.k1': 'Chứng nhận', 'cert.v1': 'Chứng chỉ Năng lực NVIDIA DLI', 'cert.k2': 'Cấp cho', 'cert.k3': 'Ngày cấp', 'cert.v3': '26/12/2024',
    'cert.k4': 'Mã', 'cert.k5': 'Đánh giá', 'cert.v5': 'Xây dựng một bài toán NLP bằng pipeline neural module và huấn luyện nó, kèm câu hỏi khái niệm',
    'cert.verify': 'Kiểm chứng trên learn.nvidia.com ↗', 'cert.pdf': 'Chứng chỉ (PDF)',
    'cert.note': 'Dòng "Access Expires 2027-06-01" trên chứng chỉ là thời hạn truy cập nền tảng khoá học, không phải thời hạn của chứng chỉ.',
    'labs.title': 'Bài thực hành', 'labs.sub': 'Ba phần. Mở từng phần để xem đã xây dựng gì và notebook đi kèm.',
    'p1.t': 'Transformer, dựng từ đầu', 'p1.tag': 'PyTorch · Self-attention · Encoder-decoder · Anh → Đức',
    'p2.t': 'Tinh chỉnh BERT bằng NeMo', 'p2.tag': 'Phân loại văn bản · NER · Megatron-BERT · BioMegatron',
    'p3.t': 'Phục vụ bằng TensorRT và Triton', 'p3.tag': 'TorchScript · ONNX · TensorRT FP16 · Dynamic batching',
    'tk.title': 'Công cụ', 'tk.models': 'Mô hình', 'tk.tasks': 'Bài toán NLP', 'tk.train': 'Huấn luyện', 'tk.serve': 'Phục vụ', 'tk.compute': 'Hạ tầng',
    'tk.tasksv': 'Dịch máy · phân loại văn bản · nhận dạng thực thể (IOB) · hỏi đáp trích xuất',
    'tk.computev': 'Máy chủ đám mây có GPU',
    built: 'Đã xây dựng', nbs: 'Notebook', 'l.slides': 'Slide bài giảng (PDF) ↗', 'l.nbs': 'Notebook trên GitHub ↗', 'l.pptx': 'Slide (PPTX) ↗',

    'p1.eye': 'Phần 1 · Giới thiệu Transformer', 'p1.h': 'Transformer, lắp ráp từ từng thành phần',
    'p1.lead': 'Bài giảng đi từ word embedding và mạng hồi quy đến cơ chế attention. Bài thực hành lắp ráp Transformer bằng PyTorch, tính ma trận self-attention và dùng một mô hình có sẵn để dịch tiếng Anh sang tiếng Đức.',
    'p1.built': '<li>Kiến trúc Transformer, lắp ráp bằng PyTorch</li><li>Ma trận self-attention, tính từng bước</li><li>Dịch Anh → Đức bằng một Transformer tiền huấn luyện</li><li>Nền tảng từ bài giảng: word embedding, mạng hồi quy, và vì sao attention thay thế chúng</li>',
    'p1.nb': 'Phần này là bài hướng dẫn trực tiếp trên lớp; nội dung nằm trong slide bài giảng.',

    'p2.eye': 'Phần 2 · Tự giám sát, BERT và hơn thế', 'p2.h': 'Tinh chỉnh các mô hình họ BERT cho văn bản y khoa bằng NeMo',
    'p2.lead': 'Cả hai bài toán dùng bộ NCBI-disease gồm 793 tóm tắt PubMed có gán nhãn. Một encoder tiền huấn luyện học bài toán mới qua một đầu nhỏ: một nhãn cho mỗi tóm tắt khi phân loại, một nhãn cho mỗi token khi nhận dạng thực thể. Sau đó so sánh checkpoint tổng quát với checkpoint y sinh.',
    'p2.built': '<li>Bộ phân loại tóm tắt ba lớp: ung thư, thần kinh hoặc khác</li><li>Bộ gán nhãn tên bệnh huấn luyện trên nhãn IOB</li><li>Thí nghiệm chạy từ dòng lệnh với cấu hình Hydra, theo dõi bằng TensorBoard</li><li>Cùng các bài toán với Megatron-BERT 345M và BioMegatron 345M chuyên ngành y sinh</li>',
    'p2.nblist': '<li><a href="https://github.com/sylvandao/nvidia-transformer-nlp/blob/main/workshop/part2-bert-nemo/010_ExploreData.ipynb">010 · Khám phá dữ liệu</a><span>Kho văn bản gán nhãn, tập phân loại và tập NER gán nhãn IOB.</span></li><li><a href="https://github.com/sylvandao/nvidia-transformer-nlp/blob/main/workshop/part2-bert-nemo/020_TextClassification.ipynb">020 · Phân loại văn bản</a><span>NeMo từ dòng lệnh, TensorBoard, Megatron-BERT, rồi vòng huấn luyện PyTorch Lightning và truy vấn trực tiếp.</span></li><li><a href="https://github.com/sylvandao/nvidia-transformer-nlp/blob/main/workshop/part2-bert-nemo/030_NamedEntityRecognition.ipynb">030 · Nhận dạng thực thể</a><span><code>bert-base-cased</code>, rồi BioMegatron; đánh giá và suy luận.</span></li>',

    'p3.eye': 'Phần 3 · Suy luận và triển khai', 'p3.h': 'Phục vụ mô hình hỏi đáp BERT-Large bằng TensorRT và Triton',
    'p3.lead': 'Một checkpoint BERT-Large tinh chỉnh trên SQuAD được xuất, tăng tốc và đặt sau Triton Inference Server. Mỗi bước đều được đo: độ trễ theo từng định dạng xuất, tác động của chạy song song và gom lô, và chỉ số của chính máy chủ.',
    'p3.built': '<li>Bản xuất TorchScript và ONNX trong model repository của Triton</li><li>Chạy TensorRT FP16, so với các bản xuất thông thường</li><li>Instance group để chạy song song, và dynamic batching</li><li>Client gửi câu hỏi kèm ngữ cảnh và giải mã đoạn trả lời</li>',
    'p3.nblist': '<li><a href="https://github.com/sylvandao/nvidia-transformer-nlp/blob/main/workshop/part3-triton-deployment/010_ExportingTheModel.ipynb">010 · Xuất mô hình</a><span>TorchScript, ONNX và ONNX-TensorRT FP16, kèm so sánh độ trễ.</span></li><li><a href="https://github.com/sylvandao/nvidia-transformer-nlp/blob/main/workshop/part3-triton-deployment/020_HostingTheModel.ipynb">020 · Phục vụ mô hình</a><span>Instance group, chiến lược lập lịch và dynamic batching.</span></li><li><a href="https://github.com/sylvandao/nvidia-transformer-nlp/blob/main/workshop/part3-triton-deployment/030_ServerPerformance.ipynb">030 · Hiệu năng máy chủ</a><span>Đo hiệu năng khi có tải và đọc chỉ số Prometheus.</span></li><li><a href="https://github.com/sylvandao/nvidia-transformer-nlp/blob/main/workshop/part3-triton-deployment/040_UsingTheModel.ipynb">040 · Sử dụng mô hình</a><span>Tạo yêu cầu, gọi API suy luận, xử lý câu trả lời.</span></li>',

    'footer.note': 'Đề cương và tài liệu thực hành © NVIDIA Deep Learning Institute. Lưu trữ miễn phí trên GitHub Pages.',
  };

  const DYN = {
    en: { prev: 'Previous', next: 'Next' },
    vi: { prev: 'Trước', next: 'Tiếp' },
  };

  const originals = new Map();
  let lang = 'en';

  function apply(next) {
    lang = next === 'vi' ? 'vi' : 'en';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (!originals.has(el)) originals.set(el, el.innerHTML);
      el.innerHTML = lang === 'vi' && VI[key] ? VI[key] : originals.get(el);
    });
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    try { localStorage.setItem('lang', lang); } catch (e) {}
    const url = new URL(location.href);
    if (lang === 'vi') url.searchParams.set('lang', 'vi'); else url.searchParams.delete('lang');
    history.replaceState(null, '', url);
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  window.I18N = {
    t: (k) => (DYN[lang] && DYN[lang][k]) || DYN.en[k] || k,
    get lang() { return lang; },
    set: apply,
  };

  document.addEventListener('DOMContentLoaded', () => {
    const param = new URLSearchParams(location.search).get('lang');
    let saved = null; try { saved = localStorage.getItem('lang'); } catch (e) {}
    document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => apply(b.dataset.lang)));
    apply(param || saved || (navigator.language || '').toLowerCase().startsWith('vi') && 'vi' || 'en');

    const themeBtn = document.getElementById('theme');
    themeBtn.addEventListener('click', () => {
      const cur = document.documentElement.dataset.theme ||
        (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      document.dispatchEvent(new CustomEvent('themechange'));
    });
    document.getElementById('year').textContent = new Date().getFullYear();
  });
})();
