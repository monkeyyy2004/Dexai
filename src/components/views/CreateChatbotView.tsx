import { buildEmbedCode, previewReply, sampleKnowledge } from '../../lib/chatbotPreview';
import React, { useState } from 'react';
import {
  Sparkles,
  Upload,
  Check,
  Copy,
  ChevronDown,
  ChevronUp,
  Send,
  Bot,
  Globe,
  Settings,
  FileText,
  Plus,
  Trash2,
  CheckCircle2,
  MessageSquare,
  X,
} from 'lucide-react';
import type { ChatbotItem } from '../../types';

interface CreateChatbotViewProps {
  onBack: () => void;
  onSaveSuccess: (newBot: ChatbotItem) => void;
  showToast?: (msg: string) => void;
}

export const CreateChatbotView: React.FC<CreateChatbotViewProps> = ({
  onBack,
  onSaveSuccess,
  showToast,
}) => {
  // Stepper: 1: Cấu hình & Kiến thức, 2: Triển khai & Mã nhúng
  const [currentStep, setCurrentStep] = useState<1 | 2>(1);

  // --- BƯỚC 1: DỮ LIỆU CẤU HÌNH & KIẾN THỨC ---
  const [botAvatar, setBotAvatar] = useState<string | null>(
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80'
  );
  const [botName, setBotName] = useState('Trợ lý tư vấn DEXAI');
  const [botDescription, setBotDescription] = useState('Tư vấn bán hàng và giải đáp câu hỏi của khách');
  const [welcomeMessage, setWelcomeMessage] = useState(
    'Dạ em chào Anh/Chị! Em là trợ lý tư vấn. Em có thể hỗ trợ Anh/Chị tìm hiểu sản phẩm hoặc nhận ưu đãi hôm nay không ạ?'
  );

  // Hướng dẫn cho bot & Mẫu gợi ý
  const promptTemplates: Record<string, string> = {
    'Tư vấn bán hàng':
      'Bạn là Trợ lý tư vấn bán hàng chuyên nghiệp của DEXAI trên website. Nhiệm vụ của bạn là chào đón khách hàng nồng nhiệt, luôn xưng hô "Dạ em" và gọi khách là "Anh/Chị". Hãy tìm hiểu nhu cầu thực tế của khách, giới thiệu các tính năng nổi bật và bảng giá phù hợp nhất. Khi khách quan tâm hoặc muốn nhận ưu đãi, hãy lịch sự xin Số điện thoại hoặc Zalo để đội ngũ chuyên viên gửi báo giá chi tiết trong vòng 5 phút.',
    'Chăm sóc khách hàng':
      'Bạn là Chuyên viên chăm sóc khách hàng tận tâm. Nhiệm vụ của bạn là lắng nghe mọi phản hồi, hướng dẫn giải quyết các thắc mắc thường gặp về dịch vụ, theo dõi tiến độ đơn hàng và hỗ trợ khách hàng với thái độ ân cần, nhã nhặn và kiên nhẫn. Luôn đảm bảo khách hàng cảm thấy được tôn trọng và hài lòng.',
    'Hỗ trợ kỹ thuật':
      'Bạn là Kỹ sư hỗ trợ kỹ thuật AI. Nhiệm vụ của bạn là giải đáp các câu hỏi kỹ thuật về tích hợp API, cài đặt mã nhúng JavaScript, thiết lập webhook và bảo mật dữ liệu. Trả lời chính xác, kèm các đoạn code mẫu và dẫn chiếu tài liệu chính thức nếu cần thiết.',
    'Chuyên nghiệp & Chuẩn mực':
      'Bạn là Đại diện thương hiệu cấp cao. Giữ phong thái lịch sự, ngôn từ trang trọng, súc tích và chuẩn mực doanh nghiệp B2B. Tránh sử dụng tiếng lóng hoặc biểu tượng cảm xúc không cần thiết. Tập trung vào giá trị cốt lõi và hiệu quả kinh doanh của giải pháp.',
    'Ngắn gọn':
      'Bạn là Trợ lý trực tuyến tinh gọn. Trả lời thẳng vào trọng tâm câu hỏi của khách hàng, mỗi câu trả lời không quá 3-4 câu ngắn. Rõ ràng, tiết kiệm thời gian của khách và luôn đính kèm link hành động cụ thể.',
  };

  const [activeTemplate, setActiveTemplate] = useState('Tư vấn bán hàng');
  const [instructions, setInstructions] = useState(promptTemplates['Tư vấn bán hàng']);

  // Accordion quy tắc nâng cao
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);
  const [advancedRules, setAdvancedRules] = useState<string[]>([
    'Luôn chủ động xin số điện thoại hoặc Zalo khi khách hỏi báo giá',
    'Không nhắc đến hoặc so sánh tiêu cực với các đối thủ cạnh tranh',
    'Nếu không chắc chắn câu trả lời, hẹn khách để chuyên viên phản hồi',
  ]);
  const [newRuleInput, setNewRuleInput] = useState('');

  // Kiến thức của chatbot
  const [knowledgeText, setKnowledgeText] = useState('');

  // --- BƯỚC 2: TÙY BIẾN WIDGET & MÃ NHÚNG ---
  const themeColors = [
    { name: 'Xanh DEXAI', hex: '#2563EB' },
    { name: 'Đen Than Pro', hex: '#0F172A' },
    { name: 'Xanh Ngọc', hex: '#059669' },
    { name: 'Tím Hiện Đại', hex: '#7C3AED' },
    { name: 'Hồng Đậm', hex: '#E11D48' },
    { name: 'Cam Năng Động', hex: '#EA580C' },
  ];
  const [selectedColor, setSelectedColor] = useState('#2563EB');
  const [widgetPosition, setWidgetPosition] = useState<'bottom-right' | 'bottom-left'>('bottom-right');
  const [chatTitle, setChatTitle] = useState('Trợ lý tư vấn DEXAI');
  const [chatSubtitle, setChatSubtitle] = useState('Trực tuyến 24/7 • Phản hồi tức thì');

  // Khung chat mô phỏng Live Preview
  const [previewMessages, setPreviewMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string; time: string }>>([
    {
      sender: 'bot',
      text: welcomeMessage,
      time: 'Vừa xong',
    },
  ]);
  const [previewInput, setPreviewInput] = useState('');
  const [isBotThinking, setIsBotThinking] = useState(false);
  const [hasCopied, setHasCopied] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(true);

  // Xử lý gửi tin nhắn test trong Live Preview
  const handleSendPreviewMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!previewInput.trim() || isBotThinking) return;

    const userMsg = previewInput.trim();
    const now = new Date();
    const timeStr = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;

    setPreviewMessages((prev) => [...prev, { sender: 'user', text: userMsg, time: timeStr }]);
    setPreviewInput('');
    setIsBotThinking(true);

    // Giả lập bot phản hồi thông minh dựa trên kiến thức
    setTimeout(() => {
      const reply = previewReply(userMsg, knowledgeText, welcomeMessage);
      setPreviewMessages((prev) => [...prev, { sender: 'bot', text: reply, time: timeStr }]);
      setIsBotThinking(false);
    }, 900);
  };

  // Chọn template gợi ý
  const handleSelectTemplate = (templateName: string) => {
    setActiveTemplate(templateName);
    setInstructions(promptTemplates[templateName]);
    if (showToast) showToast(`Đã áp dụng mẫu kịch bản "${templateName}"`);
  };

  // Chèn văn bản mẫu kiến thức
  const handleInsertSampleKnowledge = () => {
    setKnowledgeText(sampleKnowledge);
    if (showToast) showToast('Đã chèn nội dung bảng giá & chính sách mẫu vào kiến thức bot');
  };

  // Thêm quy tắc nâng cao
  const handleAddRule = () => {
    if (!newRuleInput.trim()) return;
    if (advancedRules.length >= 20) {
      if (showToast) showToast('Tối đa 20 quy tắc nâng cao');
      return;
    }
    setAdvancedRules([...advancedRules, newRuleInput.trim()]);
    setNewRuleInput('');
    if (showToast) showToast('Đã thêm 1 quy tắc hành vi mới');
  };

  const handleRemoveRule = (index: number) => {
    setAdvancedRules(advancedRules.filter((_, i) => i !== index));
  };

  // Sao chép mã nhúng
  const [botId] = useState(() => 'bot-' + (globalThis.crypto?.randomUUID?.() ?? Date.now()));
  const embedCodeSnippet = buildEmbedCode({ id: botId, themeColor: selectedColor, widgetPosition });

  const handleCopyCode = async () => {
    try { await navigator.clipboard.writeText(embedCodeSnippet); } catch { showToast?.('Không sao chép được mã nhúng.'); return; }
    setHasCopied(true);
    if (showToast) showToast('Đã sao chép mã nhúng script vào bộ nhớ tạm!');
    setTimeout(() => setHasCopied(false), 2500);
  };

  // Lưu chatbot
  const handleFinishPublish = () => {
    if (!botName.trim() || !instructions.trim()) {
      showToast?.('Vui lòng nhập tên và hướng dẫn cho chatbot.');
      setCurrentStep(1);
      return;
    }
    const newBotObj: ChatbotItem = {
      id: botId,
      name: botName.trim(),
      role: botDescription || 'Tư vấn bán hàng',
      domain: 'Chưa triển khai',
      enabled: true,
      model: 'GPT-4o',
      tokenCount: 0,
      messageCount: 0,
      welcomeMessage: welcomeMessage,
      themeColor: selectedColor,
      avatarUrl: botAvatar,
      instructions,
      advancedRules,
      knowledgeText,
      widgetPosition,
      chatTitle,
      chatSubtitle,
      knowledgeFiles: [],
      faqsCount: 0,
      updatedAt: 'Vừa xong',
    };

    onSaveSuccess(newBotObj);
  };

  return (
    <div className="space-y-6">
      {/* ==================================================================== */}
      {/* 1. HEADER TRANG: Breadcrumb + Tiêu đề + Nút hành động */}
      {/* ==================================================================== */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB] mb-1">
            <span className="cursor-pointer hover:underline" onClick={onBack}>
              AI Chatbots
            </span>
            <span className="text-slate-300">/</span>
            <span className="text-slate-500">Cấu hình Chatbot</span>
          </div>
          <h1 className="text-xl font-semibold text-[#0F172A]">Tạo Chatbot mới</h1>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">
            Thiết lập chatbot tư vấn khách hàng trên website qua 2 bước đơn giản.
          </p>
        </div>

        {/* Cụm nút tác vụ trên Header */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            className="px-3.5 py-2 rounded-lg text-xs font-medium text-slate-700 bg-white border border-[#E2E8F0] hover:bg-slate-50 transition-colors"
          >
            ← Danh sách
          </button>

          <button
            type="button"
            onClick={() => {
              if (showToast) showToast('Đã lưu cấu hình bản nháp thành công!');
            }}
            className="px-3.5 py-2 rounded-lg text-xs font-medium text-slate-700 bg-white border border-[#E2E8F0] hover:bg-slate-50 transition-colors"
          >
            Lưu nháp
          </button>

          {currentStep === 1 ? (
            <button
              type="button"
              onClick={() => setCurrentStep(2)}
              className="dex-cta px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5"
            >
              <span>Tiếp tục</span>
              <span>→</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinishPublish}
              className="dex-cta px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Lưu chatbot</span>
            </button>
          )}
        </div>
      </div>

      {/* ==================================================================== */}
      {/* STEPPER 2 BƯỚC: 2 THẺ CHIA ĐÔI */}
      {/* ==================================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Bước 1 */}
        <div
          onClick={() => setCurrentStep(1)}
          className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center gap-3.5 ${
            currentStep === 1
              ? 'bg-white border-[#2563EB] ring-1 ring-[#2563EB]/25 shadow-xs'
              : 'bg-white border-[#E2E8F0] hover:border-slate-300 opacity-85'
          }`}
        >
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center font-semibold text-xs shrink-0 ${
              currentStep === 1
                ? 'bg-[#2563EB] text-white'
                : 'bg-emerald-50 text-emerald-600 border border-emerald-200'
            }`}
          >
            {currentStep === 2 ? <Check className="w-4 h-4 stroke-[2.5]" /> : '1'}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[#0F172A]">Cấu hình & Kiến thức</div>
            <div className="text-xs text-slate-500 truncate">
              Nhận diện, hướng dẫn và kiến thức cho bot
            </div>
          </div>
        </div>

        {/* Bước 2 */}
        <div
          onClick={() => setCurrentStep(2)}
          className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center gap-3.5 ${
            currentStep === 2
              ? 'bg-white border-[#2563EB] ring-1 ring-[#2563EB]/25 shadow-xs'
              : 'bg-white border-[#E2E8F0] hover:border-slate-300 opacity-85'
          }`}
        >
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center font-semibold text-xs shrink-0 ${
              currentStep === 2
                ? 'bg-[#2563EB] text-white'
                : 'bg-slate-100 text-slate-600 border border-slate-200'
            }`}
          >
            2
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[#0F172A]">Triển khai & Mã nhúng</div>
            <div className="text-xs text-slate-500 truncate">
              Tùy biến giao diện và gắn vào website
            </div>
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* NỘI DUNG BƯỚC 1: CẤU HÌNH & KIẾN THỨC */}
      {/* ==================================================================== */}
      {currentStep === 1 && (
        <div className="space-y-6">
          {/* HÀNG TRÊN: 4 CỘT TRÁI (NHẬN DIỆN) : 8 CỘT PHẢI (HƯỚNG DẪN) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* CỘT TRÁI (4 CỘT) - Thẻ Nhận diện chatbot */}
            <div className="lg:col-span-4 bg-white border border-[#E2E8F0] rounded-xl p-5 dex-card space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-[#E2E8F0]">
                <Bot className="w-4 h-4 text-[#2563EB]" />
                <h2 className="text-sm font-semibold text-[#0F172A]">Nhận diện chatbot</h2>
              </div>

              {/* Upload ảnh đại diện */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-2">
                  Ảnh đại diện chatbot
                </label>
                <div className="flex items-center gap-3">
                  <div className="relative w-16 h-16 rounded-xl border border-[#E2E8F0] overflow-hidden bg-slate-50 shrink-0 dex-stripes flex items-center justify-center group">
                    {botAvatar ? (
                      <img src={botAvatar} alt="Bot Avatar" className="w-full h-full object-cover" />
                    ) : (
                      <Bot className="w-7 h-7 text-slate-400" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <label
                      htmlFor="bot-avatar-file"
                      className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 transition-colors"
                    >
                      <Upload className="w-3.5 h-3.5 text-slate-500" />
                      <span>Chọn từ máy</span>
                    </label>
                    <input
                      id="bot-avatar-file"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = () => setBotAvatar(reader.result as string);
                          reader.readAsDataURL(file);
                          if (showToast) showToast('Đã tải ảnh đại diện lên thành công');
                        }
                      }}
                    />
                    <p className="text-[11px] text-slate-400 mt-1 leading-tight">
                      Kéo thả ảnh vào đây, hoặc chọn từ máy (PNG, JPG dưới 2MB).
                    </p>
                  </div>
                </div>
              </div>

              {/* Tên chatbot */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Tên chatbot <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={botName}
                  onChange={(e) => setBotName(e.target.value)}
                  placeholder="VD: Trợ lý tư vấn DEXAI"
                  className="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-lg text-xs text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>

              {/* Mô tả ngắn */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">Mô tả ngắn</label>
                <input
                  type="text"
                  value={botDescription}
                  onChange={(e) => setBotDescription(e.target.value)}
                  placeholder="VD: Tư vấn bán hàng và giải đáp câu hỏi của khách"
                  className="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-lg text-xs text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>

              {/* Lời chào khởi đầu */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Lời chào khởi đầu
                </label>
                <textarea
                  rows={3}
                  value={welcomeMessage}
                  onChange={(e) => setWelcomeMessage(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-lg text-xs text-[#0F172A] leading-relaxed placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Tin nhắn tự động hiển thị ngay khi khách mở khung chat trên web.
                </p>
              </div>
            </div>

            {/* CỘT PHẢI (8 CỘT) - Thẻ Hướng dẫn cho chatbot */}
            <div className="lg:col-span-8 bg-white border border-[#E2E8F0] rounded-xl p-5 dex-card flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#2563EB]" />
                    <h2 className="text-sm font-semibold text-[#0F172A]">
                      Hướng dẫn cho chatbot (System Prompt)
                    </h2>
                  </div>
                  <span className="text-[11px] text-slate-500 tabular-nums">
                    {instructions.length} / 4.000 ký tự
                  </span>
                </div>

                {/* Thanh Mẫu gợi ý (Pill buttons) */}
                <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-medium text-slate-500 mr-1">Mẫu gợi ý:</span>
                  {Object.keys(promptTemplates).map((name) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => handleSelectTemplate(name)}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all ${
                        activeTemplate === name
                          ? 'dex-button-selected'
                          : 'bg-[#F8FAFC] border border-[#E2E8F0] text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]'
                      }`}
                    >
                      {name}
                    </button>
                  ))}
                </div>

                {/* Textarea Nội dung hướng dẫn */}
                <div className="mt-3 relative">
                  <textarea
                    rows={7}
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    maxLength={4000}
                    placeholder="Nhập vai trò, quy định xưng hô và nhiệm vụ chính của bot..."
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-xs leading-relaxed text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                  <div className="absolute right-3 bottom-3 text-[10px] text-slate-400 font-medium tabular-nums pointer-events-none">
                    {instructions.length} / 4.000 ký tự
                  </div>
                </div>
              </div>

              {/* Accordion Quy tắc hành vi nâng cao */}
              <div className="pt-2 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setIsAccordionOpen(!isAccordionOpen)}
                  className="w-full flex items-center justify-between text-xs font-medium text-slate-700 hover:text-[#2563EB] transition-colors py-1"
                >
                  <span className="flex items-center gap-1.5">
                    <span>Quy tắc hành vi nâng cao (Tùy chọn • Không bắt buộc)</span>
                    <span className="text-slate-400 font-normal">
                      — {advancedRules.length} / 20 quy tắc
                    </span>
                  </span>
                  {isAccordionOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  )}
                </button>

                {isAccordionOpen && (
                  <div className="mt-3 space-y-2.5 pl-1">
                    <div className="space-y-1.5">
                      {advancedRules.map((rule, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs"
                        >
                          <span className="text-slate-700">• {rule}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveRule(idx)}
                            className="text-slate-400 hover:text-rose-500 transition-colors p-1"
                            title="Xóa quy tắc này"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Input thêm quy tắc */}
                    <div className="flex items-center gap-2 pt-1">
                      <input
                        type="text"
                        value={newRuleInput}
                        onChange={(e) => setNewRuleInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddRule()}
                        placeholder="Thêm quy tắc mới (VD: Luôn xưng hô Dạ/Em...)"
                        className="flex-1 px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                      />
                      <button
                        type="button"
                        onClick={handleAddRule}
                        className="px-3 py-1.5 bg-white border border-[#E2E8F0] hover:bg-slate-50 text-slate-700 text-xs font-medium rounded-lg transition-colors flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Thêm</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* HÀNG DƯỚI (12 CỘT FULL): THẺ KIẾN THỨC CỦA CHATBOT */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 dex-card space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
              <div>
                <h2 className="text-sm font-semibold text-[#0F172A] flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#2563EB]" />
                  <span>Kiến thức của chatbot</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">
                  Dán thông tin sản phẩm, bảng giá, chính sách hoặc FAQ để bot học và trả lời khách hàng chuẩn xác.
                </p>
              </div>

              {/* Nút Chèn văn bản mẫu */}
              <button
                type="button"
                onClick={handleInsertSampleKnowledge}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-blue-200 bg-blue-50/70 hover:bg-blue-100/80 text-[#2563EB] text-xs font-semibold transition-colors shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Chèn văn bản mẫu</span>
              </button>
            </div>

            {/* Textarea nhập dữ liệu tri thức */}
            <textarea
              rows={9}
              value={knowledgeText}
              onChange={(e) => setKnowledgeText(e.target.value)}
              placeholder="Dán toàn bộ tài liệu giới thiệu dịch vụ, bảng giá chi tiết, danh sách FAQ, quy trình bảo hành/đổi trả..."
              className="w-full px-3.5 py-3 bg-white border border-[#E2E8F0] rounded-lg text-xs leading-relaxed text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />

            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>Được lưu tự động khi chuyển sang Bước 2 hoặc bấm Lưu nháp.</span>
              <span className="tabular-nums font-medium">
                {knowledgeText.length} ký tự kiến thức
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* NỘI DUNG BƯỚC 2: TRIỂN KHAI & MÃ NHÚNG */}
      {/* ==================================================================== */}
      {currentStep === 2 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* CỘT TRÁI (7 CỘT): TÙY BIẾN WIDGET & MÃ NHÚNG SCRIPT */}
          <div className="lg:col-span-7 space-y-6">
            {/* THẺ 1: TÙY BIẾN GIAO DIỆN WIDGET */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 dex-card space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-[#E2E8F0]">
                <Settings className="w-4 h-4 text-[#2563EB]" />
                <h2 className="text-sm font-semibold text-[#0F172A]">Tùy biến giao diện Widget</h2>
              </div>

              {/* Bảng chọn màu chủ đạo */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-2">
                  Màu chủ đạo bong bóng & thanh tiêu đề
                </label>
                <div className="flex flex-wrap items-center gap-2.5">
                  {themeColors.map((color) => (
                    <button
                      key={color.hex}
                      type="button"
                      onClick={() => setSelectedColor(color.hex)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
                        selectedColor === color.hex
                          ? 'border-[#0F172A] bg-slate-50 ring-1 ring-[#0F172A]'
                          : 'border-[#E2E8F0] bg-white hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span className="text-[#0F172A]">{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Vị trí hiển thị trên website */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-2">
                  Vị trí hiển thị trên màn hình
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setWidgetPosition('bottom-right')}
                    className={`p-3 rounded-lg border text-xs font-semibold text-center transition-all ${
                      widgetPosition === 'bottom-right'
                        ? 'border-[#2563EB] bg-blue-50/50 text-[#2563EB] ring-1 ring-[#2563EB]'
                        : 'border-[#E2E8F0] bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    Góc phải dưới (Khuyên dùng)
                  </button>

                  <button
                    type="button"
                    onClick={() => setWidgetPosition('bottom-left')}
                    className={`p-3 rounded-lg border text-xs font-semibold text-center transition-all ${
                      widgetPosition === 'bottom-left'
                        ? 'border-[#2563EB] bg-blue-50/50 text-[#2563EB] ring-1 ring-[#2563EB]'
                        : 'border-[#E2E8F0] bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    Góc trái dưới
                  </button>
                </div>
              </div>

              {/* Tên & Dòng trạng thái hiển thị trên khung chat */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Tên hiển thị trên khung chat
                  </label>
                  <input
                    type="text"
                    value={chatTitle}
                    onChange={(e) => setChatTitle(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-lg text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Dòng phụ trạng thái
                  </label>
                  <input
                    type="text"
                    value={chatSubtitle}
                    onChange={(e) => setChatSubtitle(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-lg text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
              </div>
            </div>

            {/* THẺ 2: MÃ NHÚNG WEBSITE (<SCRIPT>) */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 dex-card space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                <div>
                  <h2 className="text-sm font-semibold text-[#0F172A] flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#2563EB]" />
                    <span>Mã nhúng Website (&lt;script&gt;)</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5 font-medium">
                    Mã nhúng tham khảo. Chatbot lưu trên trình duyệt cần được đăng ký với dịch vụ widget trước khi triển khai trên website.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="dex-cta inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium shrink-0"
                >
                  {hasCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Đã sao chép</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Sao chép mã</span>
                    </>
                  )}
                </button>
              </div>

              {/* Code snippet block */}
              <div className="relative rounded-lg bg-[#0F172A] text-slate-200 p-3.5 font-mono text-[11px] leading-relaxed overflow-x-auto shadow-inner border border-slate-800">
                <pre>{embedCodeSnippet}</pre>
              </div>

              <div className="text-[11px] text-slate-500 flex items-center gap-1.5 pt-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>
                  Tương thích 100% với WordPress, Shopify, Haravan, Ladipage, Webflow hoặc Custom HTML.
                </span>
              </div>
            </div>
          </div>

          {/* CỘT PHẢI (5 CỘT): KHUNG LIVE PREVIEW MÔ PHỎNG WEBSITE THẬT & BONG BÓNG CHAT NỔI */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-md flex flex-col h-[650px] relative">
              {/* Giả lập trình duyệt (Browser Header Mockup) */}
              <div className="bg-slate-100 border-b border-[#E2E8F0] px-4 py-2 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="bg-white border border-slate-200 px-3 py-0.5 rounded-md text-[10px] text-slate-500 font-mono flex items-center gap-1">
                  <span>🔒 https://website-cua-ban.vn</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live Preview
                </span>
              </div>

              {/* KHUNG MÔ PHỎNG NỘI DUNG TRANG WEB THẬT CỦA KHÁCH HÀNG */}
              <div className="flex-1 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden flex flex-col justify-between p-4 select-none">
                {/* 1. Header Website mô phỏng */}
                <div className="w-full bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-xl px-3 py-2 flex items-center justify-between shadow-2xs">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-md bg-[#0F172A] text-white flex items-center justify-center font-bold text-[10px]">
                      B
                    </div>
                    <span className="text-xs font-bold text-[#0F172A]">BRAND CO.</span>
                  </div>
                  <div className="hidden sm:flex items-center gap-3 text-[10px] text-slate-500 font-medium">
                    <span>Trang chủ</span>
                    <span>Sản phẩm</span>
                    <span>Báo giá</span>
                    <span>Liên hệ</span>
                  </div>
                  <button type="button" className="px-2 py-1 rounded-md bg-slate-900 text-white text-[9px] font-semibold">
                    Đăng ký
                  </button>
                </div>

                {/* 2. Hero Section Website mô phỏng */}
                <div className="my-auto py-4 text-center max-w-xs mx-auto space-y-2">
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-blue-50 text-[#2563EB] border border-blue-200 inline-block">
                    ✨ Giải pháp chuyển đổi số 2026
                  </span>
                  <h3 className="text-sm font-bold text-[#0F172A] leading-snug">
                    Tăng trưởng doanh số bán hàng vượt bậc cùng Trợ lý AI
                  </h3>
                  <p className="text-[10px] text-slate-500 leading-relaxed">
                    Tư vấn khách hàng tự động 24/7, cá nhân hóa phản hồi và nâng cao tỷ lệ chốt đơn ngay trên website của bạn.
                  </p>
                  <div className="flex items-center justify-center gap-2 pt-1">
                    <button type="button" className="px-3 py-1.5 rounded-lg dex-cta text-[10px] font-semibold">
                      Khám phá ngay
                    </button>
                    <button type="button" className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 text-[10px] font-medium bg-white">
                      Xem bảng giá
                    </button>
                  </div>
                </div>

                {/* 3. Thẻ tính năng mô phỏng bên dưới */}
                <div className="grid grid-cols-2 gap-2 pb-1">
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
                    <div className="text-[10px] font-bold text-[#0F172A]">⚡ Phản hồi siêu tốc</div>
                    <div className="text-[9px] text-slate-400 mt-0.5">&lt; 1 giây giải đáp thắc mắc</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
                    <div className="text-[10px] font-bold text-[#0F172A]">🎯 Chốt đơn tự động</div>
                    <div className="text-[9px] text-slate-400 mt-0.5">Thu thập SĐT &amp; kịch bản thông minh</div>
                  </div>
                </div>

                {/* ========================================================== */}
                {/* BONG BÓNG CHAT NỔI DEXAI & CỬA SỔ CHAT TƯƠNG TÁC THỰC TẾ */}
                {/* ========================================================== */}
                <div
                  className={`absolute bottom-4 ${
                    widgetPosition === 'bottom-left' ? 'left-4' : 'right-4'
                  } z-30 flex flex-col ${
                    widgetPosition === 'bottom-left' ? 'items-start' : 'items-end'
                  }`}
                >
                  {/* CỬA SỔ CHAT KHI ĐƯỢC MỞ */}
                  {isChatOpen && (
                    <div className="w-[310px] sm:w-[330px] h-[450px] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col mb-3 animate-in fade-in zoom-in-95 duration-150">
                      {/* Header widget */}
                      <div
                        className="p-3 text-white flex items-center justify-between transition-colors"
                        style={{ backgroundColor: selectedColor }}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="w-8 h-8 rounded-full overflow-hidden bg-white/20 border border-white/30 shrink-0 flex items-center justify-center">
                            {botAvatar ? (
                              <img src={botAvatar} alt="Bot" className="w-full h-full object-cover" />
                            ) : (
                              <Bot className="w-4 h-4 text-white" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold leading-tight truncate">{chatTitle}</div>
                            <div className="text-[10px] text-white/80 leading-tight mt-0.5 flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              <span className="truncate">{chatSubtitle}</span>
                            </div>
                          </div>
                        </div>

                        {/* Nút thu nhỏ / đóng chat */}
                        <button
                          type="button"
                          onClick={() => setIsChatOpen(false)}
                          className="w-6 h-6 rounded-lg bg-black/20 hover:bg-black/40 text-white flex items-center justify-center transition-colors"
                          title="Thu gọn khung chat"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Lịch sử tin nhắn */}
                      <div className="flex-1 p-3 overflow-y-auto space-y-2.5 bg-[#FBFBFE] custom-scrollbar">
                        {previewMessages.map((msg, idx) => (
                          <div
                            key={idx}
                            className={`flex flex-col ${
                              msg.sender === 'user' ? 'items-end' : 'items-start'
                            }`}
                          >
                            <div
                              className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${
                                msg.sender === 'user'
                                  ? 'text-white'
                                  : 'bg-white text-[#0F172A] border border-slate-200/80 shadow-2xs'
                              }`}
                              style={
                                msg.sender === 'user'
                                  ? { backgroundColor: selectedColor }
                                  : undefined
                              }
                            >
                              {msg.text}
                            </div>
                            <span className="text-[9px] text-slate-400 mt-0.5 px-1 tabular-nums">
                              {msg.time}
                            </span>
                          </div>
                        ))}

                        {isBotThinking && (
                          <div className="flex items-center gap-1.5 bg-white border border-slate-200/80 rounded-2xl px-3 py-1.5 text-xs text-slate-400 w-fit">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-bounce" />
                            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-bounce [animation-delay:0.2s]" />
                            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-bounce [animation-delay:0.4s]" />
                          </div>
                        )}
                      </div>

                      {/* Ô nhập tin nhắn test */}
                      <form
                        onSubmit={handleSendPreviewMessage}
                        className="p-2 bg-white border-t border-slate-100 flex items-center gap-1.5"
                      >
                        <input
                          type="text"
                          value={previewInput}
                          onChange={(e) => setPreviewInput(e.target.value)}
                          placeholder="Gõ thử câu hỏi (VD: giá bao nhiêu?)..."
                          className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
                        />
                        <button
                          type="submit"
                          disabled={!previewInput.trim() || isBotThinking}
                          className="w-7 h-7 rounded-xl flex items-center justify-center text-white disabled:opacity-40 transition-opacity shrink-0"
                          style={{ backgroundColor: selectedColor }}
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </form>
                    </div>
                  )}

                  {/* BONG BÓNG CHAT LAUNCHER & TOOLTIP */}
                  <div
                    className={`flex items-center gap-2 ${
                      widgetPosition === 'bottom-left' ? 'flex-row' : 'flex-row-reverse'
                    }`}
                  >
                    {/* Bong bóng tròn chính */}
                    <button
                      type="button"
                      onClick={() => setIsChatOpen(!isChatOpen)}
                      className="relative w-12 h-12 rounded-full shadow-xl flex items-center justify-center text-white ring-4 ring-white hover:scale-105 active:scale-95 transition-all duration-150 cursor-pointer shrink-0"
                      style={{ backgroundColor: selectedColor }}
                      title={isChatOpen ? 'Thu gọn chat' : 'Mở bong bóng chat'}
                    >
                      {isChatOpen ? (
                        <X className="w-5 h-5 text-white" />
                      ) : botAvatar ? (
                        <img src={botAvatar} alt="Bot" className="w-full h-full rounded-full object-cover" />
                      ) : (
                        <MessageSquare className="w-5 h-5 text-white" />
                      )}

                      {/* Online dot */}
                      <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white" />
                    </button>

                    {/* Tooltip chào khách khi chat đang đóng */}
                    {!isChatOpen && (
                      <div
                        onClick={() => setIsChatOpen(true)}
                        className="bg-white border border-slate-200/90 rounded-2xl px-3 py-2 shadow-lg text-[11px] font-semibold text-[#0F172A] max-w-[200px] cursor-pointer hover:bg-slate-50 transition-colors animate-bounce [animation-duration:2.5s]"
                      >
                        <span className="line-clamp-2">
                          Dạ em chào Anh/Chị! Bấm để chat cùng em nhé ✨
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
