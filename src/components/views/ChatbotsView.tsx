import { buildEmbedCode } from '../../lib/chatbotPreview';
import { readLocalData, writeLocalData } from '../../lib/localData';
import React, { useState } from 'react';
import {
  Bot,
  Sparkles,
  Code2,
  ExternalLink,
  Copy,
  Check,
  Search,
  Plus,
  Zap,
  Settings2,
  Globe,
  ArrowUpRight,
} from 'lucide-react';
import { Modal } from '../common/Modal';
import { CreateChatbotView } from './CreateChatbotView';
import { ChatbotTrainingView } from './ChatbotTrainingView';
import type { ChatbotItem } from '../../types';

interface ChatbotsViewProps {
  showToast?: (msg: string) => void;
}

export const ChatbotsView: React.FC<ChatbotsViewProps> = ({ showToast }) => {
  // Màn hình tạo mới Chatbot 2 bước
  const [isCreateScreen, setIsCreateScreen] = useState<boolean>(false);

  // Trạng thái gạt xem thử: Có dữ liệu (true) hoặc Chưa có chatbot (false)
  const [hasData, setHasData] = useState<boolean>(true);

  // Bộ lọc & Tìm kiếm
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'paused'>('all');

  // Danh sách Chatbot mẫu thực tế
  const [chatbots, setChatbots] = useState(() => readLocalData<ChatbotItem[]>('dexai.chatbots', [
    {
      id: 'bot-01',
      name: 'Trợ lý tư vấn VinFast Grand Park',
      role: 'Tư vấn BĐS & Báo giá',
      domain: 'vinfast-grandpark.vn',
      enabled: true,
      model: 'GPT-4o',
      tokenCount: 8200,
      messageCount: 840,
      welcomeMessage: 'Dạ em chào anh/chị ạ! Em là trợ lý ảo VinFast Grand Park. Anh/chị cần hỗ trợ thông tin bảng giá xe điện hay trạm sạc hầm đại đô thị ạ? 🚗⚡',
      themeColor: '#2563EB',
      knowledgeFiles: [
        { name: 'bang-gia-xe-vf7-thang11.pdf', size: '2.4 MB', status: 'ready' },
        { name: 'chinh-sach-sac-pin-cu-dan.docx', size: '680 KB', status: 'ready' },
        { name: 'so-do-tram-sac-360kw.pdf', size: '1.2 MB', status: 'ready' },
      ],
      faqsCount: 42,
      updatedAt: '14:20 hôm nay',
    },
    {
      id: 'bot-02',
      name: 'CSKH HomiMart',
      role: 'Hỗ trợ đơn hàng & Đổi trả',
      domain: 'homimart.com.vn',
      enabled: true,
      model: 'Gemini 2.5 Pro',
      tokenCount: 3550,
      messageCount: 360,
      welcomeMessage: 'Xin chào quý khách! HomiMart có thể giúp gì cho đơn hàng hoặc chính sách giao hàng nhanh hôm nay của bạn? 🛒📦',
      themeColor: '#10B981',
      knowledgeFiles: [
        { name: 'chinh-sach-giao-hang-2h.pdf', size: '540 KB', status: 'ready' },
        { name: 'quy-trinh-doi-tra-hang-loi.pdf', size: '890 KB', status: 'ready' },
      ],
      faqsCount: 28,
      updatedAt: 'Hôm qua',
    },
    {
      id: 'bot-03',
      name: 'DEXAI Tech Support',
      role: 'Hướng dẫn tích hợp API & Trợ lý kỹ thuật',
      domain: 'docs.dexai.vn',
      enabled: false,
      model: 'Claude 3.5 Sonnet',
      tokenCount: 700,
      messageCount: 80,
      welcomeMessage: 'Chào nhà phát triển! Mình là bot kỹ thuật DEXAI. Bạn cần tra cứu tài liệu SDK, Webhook hay API nhúng widget nào?',
      themeColor: '#6366F1',
      knowledgeFiles: [
        { name: 'api-specification-v2.json', size: '320 KB', status: 'ready' },
        { name: 'webhook-events-guide.md', size: '140 KB', status: 'ready' },
      ],
      faqsCount: 15,
      updatedAt: '3 ngày trước',
    },
  ]));

  const saveChatbots = (next: ChatbotItem[]) => {
    if (!writeLocalData('dexai.chatbots', next)) {
      showToast?.('Không thể lưu chatbot trên trình duyệt này.');
      return false;
    }
    setChatbots(next);
    return true;
  };

  // Trạng thái các Modals
  const [isEmbedModalOpen, setIsEmbedModalOpen] = useState(false);
  const [isChartModalOpen, setIsChartModalOpen] = useState(false);
  const [trainingBotId, setTrainingBotId] = useState<string | null>(null);
  const [selectedBot, setSelectedBot] = useState<ChatbotItem | null>(null);

  // Trạng thái copy
  const [hasCopiedCode, setHasCopiedCode] = useState(false);

  // Bật/tắt trạng thái hoạt động của chatbot
  const handleToggleBot = (botId: string) => {
    const bot = chatbots.find(item => item.id === botId);
    if (!bot) return;
    if (saveChatbots(chatbots.map(item => item.id === botId ? { ...item, enabled: !bot.enabled } : item))) {
      showToast?.(bot.enabled ? 'Đã tạm ngưng chatbot.' : 'Đã bật chatbot trong DEXAI.');
    }
  };

  // Mở modal Lấy mã nhúng
  const handleOpenEmbedModal = (bot: ChatbotItem) => {
    setSelectedBot(bot);
    setHasCopiedCode(false);
    setIsEmbedModalOpen(true);
  };

  // Sao chép mã nhúng
  const handleCopyScript = async (bot: ChatbotItem) => {
    try { await navigator.clipboard.writeText(buildEmbedCode(bot)); } catch { showToast?.('Không sao chép được mã nhúng.'); return; }
    setHasCopiedCode(true);
    if (showToast) {
      showToast('Đã sao chép đoạn mã nhúng widget vào clipboard!');
    }
    setTimeout(() => setHasCopiedCode(false), 3000);
  };

  // Tính toán các chỉ số KPI
  const activeBotsCount = chatbots.filter((b) => b.enabled).length;
  const totalTokens = chatbots.reduce((acc, curr) => acc + curr.tokenCount, 0);
  const totalMessages = chatbots.reduce((acc, curr) => acc + curr.messageCount, 0);

  // Lọc danh sách bot
  const filteredChatbots = chatbots.filter((bot) => {
    const matchSearch =
      bot.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bot.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bot.domain.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus =
      filterStatus === 'all'
        ? true
        : filterStatus === 'active'
        ? bot.enabled
        : !bot.enabled;
    return matchSearch && matchStatus;
  });

  const trainingBot = chatbots.find((bot) => bot.id === trainingBotId);
  if (trainingBot) {
    return (
      <ChatbotTrainingView
        key={trainingBot.id}
        bot={trainingBot}
        onBack={() => setTrainingBotId(null)}
        onSave={(details) => {
          if (!saveChatbots(chatbots.map(bot => bot.id === trainingBot.id ? { ...bot, ...details, updatedAt: 'Vừa xong' } : bot))) return;
          showToast?.('Đã lưu thay đổi chatbot trên trình duyệt.');
        }}
      />
    );
  }

  if (isCreateScreen) {
    return (
      <CreateChatbotView
        onBack={() => setIsCreateScreen(false)}
        onSaveSuccess={(newBot) => {
          if (!saveChatbots([newBot, ...chatbots])) return;
          setHasData(true);
          setIsCreateScreen(false);
          if (showToast) {
            showToast(`Tạo thành công chatbot "${newBot.name}" trên trình duyệt!`);
          }
        }}
        showToast={showToast}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* ==================================================================== */}
      {/* 1. HEADER TRANG */}
      {/* ==================================================================== */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] mb-1">
            AI CHATBOTS
          </div>
          <h1 className="text-xl font-semibold text-[#0F172A]">
            Quản lý AI Chatbots
          </h1>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Tạo và quản lý chatbot tư vấn khách hàng trên website của bạn.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Nút gạt nhỏ xem thử 2 trạng thái ("Đã có dữ liệu" / "Chưa có chatbot") */}
          <div className="bg-slate-100 p-1 rounded-full border border-[#E2E8F0] flex items-center ">
            <button
              type="button"
              onClick={() => {
                setHasData(true);
                if (showToast) showToast('Đang xem trạng thái: Đã có dữ liệu (3 chatbot)');
              }}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                hasData
                  ? 'bg-white text-[#2563EB] '
                  : 'text-slate-500 hover:text-[#0F172A]'
              }`}
            >
              Đã có dữ liệu ({chatbots.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setHasData(false);
                if (showToast) showToast('Đang xem trạng thái: Chưa có chatbot (Empty State)');
              }}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                !hasData
                  ? 'bg-white text-[#2563EB] '
                  : 'text-slate-500 hover:text-[#0F172A]'
              }`}
            >
              Chưa có chatbot
            </button>
          </div>

          {/* Nút chính "+ Tạo Chatbot mới" (1 dấu cộng duy nhất) */}
          <button
            type="button"
            onClick={() => setIsCreateScreen(true)}
            className="dex-cta text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2 shrink-0"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Tạo Chatbot mới</span>
          </button>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 2. HÀNG 1 - 3 THẺ KPI CHỈ SỐ KÍNH MỜ (FROSTED GLASS ROUNDED-[20PX]) */}
      {/* ==================================================================== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* THẺ 1: TỔNG SỐ CHATBOT */}
        <div className="bg-white/85 backdrop-blur-xl border border-white/90 rounded-[20px] p-6 shadow-[0_8px_30px_rgba(37,99,235,0.06)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 block">
              Tổng số Chatbot
            </span>
            <div className="text-3xl font-bold text-[#0F172A] mt-1 tabular-nums">
              {hasData ? chatbots.length : 0}
            </div>
            <div className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-emerald-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Đang hoạt động: {hasData ? activeBotsCount : 0}</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50/80 border border-blue-100 flex items-center justify-center text-[#2563EB] shadow-2xs">
            <Bot className="w-6 h-6 stroke-[2]" />
          </div>
        </div>

        {/* THẺ 2: TOKEN TIÊU THỤ + NÚT BIỂU ĐỒ ↗ */}
        <div className="bg-white/85 backdrop-blur-xl border border-white/90 rounded-[20px] p-6 shadow-[0_8px_30px_rgba(37,99,235,0.06)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">
                Token tiêu thụ
              </span>
              <button
                type="button"
                onClick={() => setIsChartModalOpen(true)}
                className="px-2.5 py-0.5 rounded-full bg-blue-50 hover:bg-blue-100 text-[#2563EB] text-[10px] font-semibold flex items-center gap-1 transition-all cursor-pointer shadow-2xs"
              >
                <span>Biểu đồ</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
            <div className="text-3xl font-bold text-[#0F172A] mt-1 tabular-nums">
              {hasData ? `${totalTokens.toLocaleString('vi-VN')} tokens` : '0 tokens'}
            </div>
            <span className="text-xs text-slate-500 font-medium block mt-2 tabular-nums">
              {hasData ? `${totalMessages.toLocaleString('vi-VN')} tin nhắn đã trả lời` : '0 tin nhắn'}
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-purple-50/80 border border-purple-100 flex items-center justify-center text-purple-600 shadow-2xs">
            <Zap className="w-6 h-6 stroke-[2]" />
          </div>
        </div>

        {/* THẺ 3: WEBSITE EMBED WIDGETS */}
        <div className="bg-white/85 backdrop-blur-xl border border-white/90 rounded-[20px] p-6 shadow-[0_8px_30px_rgba(37,99,235,0.06)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 block">
              Website Embed Widgets
            </span>
            <div className="text-3xl font-bold text-[#0F172A] mt-1 tabular-nums">
              {hasData ? activeBotsCount : 0}
            </div>
            <div className="flex items-center gap-1 mt-2 text-xs font-semibold text-[#2563EB]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sẵn sàng nhúng website</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-sky-50/80 border border-sky-100 flex items-center justify-center text-[#0284C7] shadow-2xs">
            <Code2 className="w-6 h-6 stroke-[2]" />
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 3. HÀNG 2 - THANH TÌM KIẾM & BỘ LỌC */}
      {/* ==================================================================== */}
      <div className="border border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-3.5 rounded-xl dex-card">
        {/* Ô input tìm kiếm */}
        <div className="relative w-full sm:max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm kiếm chatbot theo tên hoặc vai trò..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-[#E2E8F0] rounded-full focus:outline-none focus:ring-2 focus:ring-[#2563EB]  font-medium text-[#0F172A] placeholder:text-slate-400"
          />
        </div>

        {/* Bộ lọc trạng thái */}
        <div className="flex items-center gap-1.5 w-full sm:w-auto justify-end">
          {(
            [
              { id: 'all', label: 'Tất cả' },
              { id: 'active', label: 'Đang hoạt động' },
              { id: 'paused', label: 'Tạm dừng' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterStatus(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filterStatus === tab.id
                  ? 'dex-button-selected'
                  : 'bg-white border border-[#E2E8F0] text-slate-600 hover:text-[#0F172A] hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 4. HÀNG 3 - DANH SÁCH CHATBOT & KHUNG TEST / MÃ NHÚNG */}
      {/* ==================================================================== */}
      {!hasData ? (
        /* TRẠNG THÁI "CHƯA CÓ CHATBOT" (EMPTY STATE) */
        <div className="border border-[#E2E8F0]  bg-white rounded-xl p-12 text-center flex flex-col items-center justify-center max-w-2xl mx-auto my-4 transition-all">
          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-[#2563EB] mb-4 ">
            <Bot className="w-8 h-8 stroke-[1.8]" />
          </div>
          <h3 className="text-base font-semibold text-[#0F172A]">
            Chưa có chatbot nào
          </h3>
          <p className="text-xs text-slate-500 font-medium max-w-md mt-1.5 leading-relaxed">
            Bắt đầu tạo chatbot đầu tiên để tư vấn trên website của bạn. Hệ thống tự động học tài liệu sản phẩm và trả lời khách hàng 24/7.
          </p>
          <button
            type="button"
            onClick={() => setIsCreateScreen(true)}
            className="dex-cta mt-5 text-xs font-semibold px-5 py-2.5 rounded-lg flex items-center gap-2"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Tạo chatbot</span>
          </button>
        </div>
      ) : (
        /* TRẠNG THÁI "ĐÃ CÓ DỮ LIỆU" */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {filteredChatbots.map((bot) => (
            <div
              key={bot.id}
              className="border border-[#E2E8F0] bg-white rounded-xl p-6  hover:bg-[#F8FAFC] transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                {/* Header card: Avatar + Tên + Nút gạt Toggle */}
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-semibold  shrink-0"
                      style={{ backgroundColor: bot.themeColor }}
                    >
                      <Bot className="w-6 h-6 stroke-[2]" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#0F172A] leading-snug line-clamp-1">
                        {bot.name}
                      </h4>
                      <span className="text-[11px] font-semibold text-slate-500 block mt-0.5">
                        Vai trò: <span className="text-[#0F172A] font-semibold">{bot.role}</span>
                      </span>
                    </div>
                  </div>

                  {/* Nút gạt bật/tắt trạng thái hoạt động */}
                  <button
                    type="button"
                    onClick={() => handleToggleBot(bot.id)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      bot.enabled ? 'bg-[#2563EB]' : 'bg-slate-300'
                    }`}
                    title={bot.enabled ? 'Nhấp để tạm dừng' : 'Nhấp để kích hoạt'}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white  ring-0 transition duration-200 ease-in-out ${
                        bot.enabled ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {/* Body card: Website + Model + Thống kê */}
                <div className="py-4 space-y-3">
                  {/* Website đích */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-slate-400" />
                      Website:
                    </span>
                    <a
                      href={`https://${bot.domain}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-[#2563EB] hover:underline flex items-center gap-1"
                    >
                      <span>{bot.domain}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  {/* Mô hình AI & Trạng thái */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-semibold">Mô hình AI:</span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#EEF4FF] text-[#2563EB]">
                      {bot.model}
                    </span>
                  </div>

                  {/* Thống kê Token & Tin nhắn */}
                  <div className="grid grid-cols-2 gap-2.5 pt-1 text-center">
                    <div className="p-3 rounded-xl dex-card bg-white border border-[#E2E8F0] ">
                      <span className="text-[10px] font-semibold text-slate-400 block uppercase">
                        Tin nhắn
                      </span>
                      <span className="text-sm font-semibold text-[#0F172A] tabular-nums">
                        {bot.messageCount.toLocaleString('vi-VN')}
                      </span>
                    </div>
                    <div className="p-3 rounded-xl dex-card bg-white border border-[#E2E8F0] ">
                      <span className="text-[10px] font-semibold text-slate-400 block uppercase">
                        Tokens dùng
                      </span>
                      <span className="text-sm font-semibold text-[#2563EB] tabular-nums">
                        {bot.tokenCount.toLocaleString('vi-VN')}
                      </span>
                    </div>
                  </div>

                  {/* Lời chào xem trước */}
                  <div className="p-3 bg-white border border-[#E2E8F0]  rounded-xl dex-card text-xs text-slate-600 line-clamp-2 italic leading-relaxed">
                    "{bot.welcomeMessage}"
                  </div>
                </div>
              </div>

              {/* Footer card: 2 nút hành động (Lấy mã nhúng & Cấu hình huấn luyện) */}
              <div className="pt-3 border-t border-[#E2E8F0] grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleOpenEmbedModal(bot)}
                  className="w-full bg-white hover:bg-slate-50 border border-[#E2E8F0] text-[#0F172A] py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5  transition-all"
                >
                  <Code2 className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Mã nhúng &lt;/&gt;</span>
                </button>

                <button
                  type="button"
                  onClick={() => setTrainingBotId(bot.id)}
                  className="dex-cta w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <Settings2 className="w-3.5 h-3.5" />
                  <span>Cấu hình AI</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}



      {/* ==================================================================== */}
      {/* 6. MODAL: LẤY MÃ NHÚNG WIDGET (EMBED CODE) */}
      {/* ==================================================================== */}
      <Modal
        isOpen={isEmbedModalOpen}
        onClose={() => setIsEmbedModalOpen(false)}
        title="Mã nhúng Chatbot vào Website"
        description="Mã nhúng tham khảo. Website cần kết nối với dịch vụ widget để chạy chatbot."
        maxWidth="lg"
      >
        {selectedBot && (
          <div className="space-y-4 text-xs">
            {/* Box code snippet */}
            <div className="relative bg-[#0F172A] text-slate-200 rounded-xl p-4 font-mono text-[11px] leading-relaxed border border-slate-800">
              <button
                type="button"
                onClick={() => handleCopyScript(selectedBot)}
                className="absolute top-3 right-3 bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all text-[11px] font-sans font-semibold"
              >
                {hasCopiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Đã sao chép!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Sao chép mã</span>
                  </>
                )}
              </button>

              <pre className="overflow-x-auto pt-2">
{buildEmbedCode(selectedBot)}
              </pre>
            </div>

            {/* Hướng dẫn cài đặt 2 bước */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl dex-card p-4 space-y-2.5">
              <div className="text-xs font-semibold text-[#0F172A]">
                Hướng dẫn cài đặt nhanh (2 bước):
              </div>
              <div className="space-y-1.5 text-slate-600 text-[11px]">
                <div className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-semibold text-[9px] shrink-0 mt-0.5">
                    1
                  </span>
                  <span>Sao chép đoạn mã script ở trên vào clipboard.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-semibold text-[9px] shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Dán vào mã nguồn website (WordPress, Shopify, Haravan, HTML thuần) ngay trước thẻ đóng {'</body>'}.
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setIsEmbedModalOpen(false)}
                className="dex-cta px-5 py-2 text-xs font-semibold rounded-lg"
              >
                Hoàn tất
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* ==================================================================== */}
      {/* 7. MODAL: BIỂU ĐỒ TIÊU THỤ TOKEN THEO NGÀY */}
      {/* ==================================================================== */}
      <Modal
        isOpen={isChartModalOpen}
        onClose={() => setIsChartModalOpen(false)}
        title="Biểu đồ tiêu thụ Token theo ngày"
        description="Thống kê lượng token tiêu thụ và số phiên phản hồi tự động trong 7 ngày gần nhất"
        maxWidth="lg"
      >
        <div className="space-y-4 text-xs">
          {/* Tổng quan chỉ số tuần */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 bg-slate-50 border border-[#E2E8F0] rounded-xl text-center">
              <span className="text-[10px] font-semibold text-slate-400 block uppercase">
                Tổng 7 ngày
              </span>
              <span className="text-base font-semibold text-[#2563EB] tabular-nums mt-0.5 block">
                12.450 tokens
              </span>
            </div>
            <div className="p-3 bg-slate-50 border border-[#E2E8F0] rounded-xl text-center">
              <span className="text-[10px] font-semibold text-slate-400 block uppercase">
                Tổng tin nhắn
              </span>
              <span className="text-base font-semibold text-[#0F172A] tabular-nums mt-0.5 block">
                1.280 tin nhắn
              </span>
            </div>
            <div className="p-3 bg-slate-50 border border-[#E2E8F0] rounded-xl text-center">
              <span className="text-[10px] font-semibold text-slate-400 block uppercase">
                Thời gian phản hồi TB
              </span>
              <span className="text-base font-semibold text-emerald-600 tabular-nums mt-0.5 block">
                0.8 giây
              </span>
            </div>
          </div>

          {/* Biểu đồ cột 7 ngày */}
          <div className="p-4 bg-white border border-[#E2E8F0] rounded-xl dex-card">
            <div className="text-[11px] font-semibold text-slate-500 mb-3 flex items-center justify-between">
              <span>Lượng Tokens tiêu thụ hàng ngày (Tuần 48)</span>
              <span className="text-[#2563EB] font-semibold">Đỉnh điểm: Thứ 7 (2.850 tokens)</span>
            </div>

            <div className="flex items-end justify-between gap-3 h-36 pt-4 px-2">
              {[
                { day: 'T2', tokens: 1200, height: '42%' },
                { day: 'T3', tokens: 1650, height: '58%' },
                { day: 'T4', tokens: 1400, height: '49%' },
                { day: 'T5', tokens: 1950, height: '68%' },
                { day: 'T6', tokens: 2100, height: '74%' },
                { day: 'T7', tokens: 2850, height: '100%', highlight: true },
                { day: 'CN', tokens: 1300, height: '45%' },
              ].map((item, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                  <span className="text-[9px] font-semibold text-slate-500 tabular-nums">
                    {item.tokens}
                  </span>
                  <div
                    style={{ height: item.height }}
                    className={`w-full max-w-[32px] rounded-t-lg transition-all ${
                      item.highlight
                        ? 'bg-[#2563EB] '
                        : 'bg-blue-300 hover:bg-[#2563EB]'
                    }`}
                  />
                  <span className="text-[10px] font-semibold text-slate-600">
                    {item.day}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={() => setIsChartModalOpen(false)}
              className="rounded-full bg-slate-100 px-5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200"
            >
              Đóng biểu đồ
            </button>
          </div>
        </div>
      </Modal>

    </div>
  );
};
