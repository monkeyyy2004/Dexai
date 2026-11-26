import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, Bot, FileText, RefreshCw, Save, Send, UploadCloud } from 'lucide-react';
import type { ChatbotItem } from '../../types';
import { previewReply } from '../../lib/chatbotPreview';

type ChatMessage = { sender: 'user' | 'bot'; text: string };
type TrainingDetails = Pick<ChatbotItem, 'welcomeMessage' | 'knowledgeFiles' | 'knowledgeText' | 'instructions'>;

interface ChatbotTrainingViewProps {
  bot: ChatbotItem;
  onBack: () => void;
  onSave: (details: TrainingDetails) => void;
}

const secondaryAction = 'inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700';
const supportedFiles = /\.(pdf|docx|txt|json)$/i;
const fileSizeFormat = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 });

export function ChatbotTrainingView({ bot, onBack, onSave }: ChatbotTrainingViewProps) {
  const [welcomeMessage, setWelcomeMessage] = useState(bot.welcomeMessage);
  const [knowledgeFiles, setKnowledgeFiles] = useState(bot.knowledgeFiles);
  const [knowledgeText, setKnowledgeText] = useState(bot.knowledgeText ?? '');
  const [instructions, setInstructions] = useState(bot.instructions ?? '');
  const [fileError, setFileError] = useState('');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([{ sender: 'bot', text: bot.welcomeMessage }]);
  const [isTyping, setIsTyping] = useState(false);
  const pendingReply = useRef<number | undefined>(undefined);
  const messageList = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    return () => window.clearTimeout(pendingReply.current);
  }, []);

  useEffect(() => {
    if (messageList.current) messageList.current.scrollTop = messageList.current.scrollHeight;
  }, [messages, isTyping]);

  const addFiles = (files: FileList) => {
    const incoming = Array.from(files);
    const accepted = incoming.filter((file) => supportedFiles.test(file.name) && file.size <= 25 * 1024 * 1024);
    setFileError(accepted.length < incoming.length ? 'Một số tệp không hợp lệ. Chọn PDF, DOCX, TXT hoặc JSON tối đa 25 MB/tệp.' : '');
    setKnowledgeFiles((previous) => {
      const names = new Set(previous.map((file) => file.name));
      const next = [...previous];
      for (const file of accepted) {
        if (names.has(file.name)) continue;
        names.add(file.name);
        const size = file.size >= 1024 * 1024
          ? `${fileSizeFormat.format(file.size / (1024 * 1024))} MB`
          : `${fileSizeFormat.format(file.size / 1024)} KB`;
        next.push({ name: file.name, size, status: 'ready' });
      }
      return next;
    });
  };

  const resetChat = () => {
    window.clearTimeout(pendingReply.current);
    setIsTyping(false);
    setInput('');
    setMessages([{ sender: 'bot', text: welcomeMessage }]);
  };

  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = input.trim();
    if (!text || isTyping) return;
    setMessages((previous) => [...previous, { sender: 'user', text }]);
    setInput('');
    setIsTyping(true);
    pendingReply.current = window.setTimeout(() => {
      setMessages((previous) => [...previous, { sender: 'bot', text: previewReply(text, knowledgeText, welcomeMessage) }]);
      setIsTyping(false);
    }, 700);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200/80 pb-4">
        <div className="min-w-0">
          <p className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-950"><Bot className="h-4 w-4" aria-hidden="true" /> AI Chatbots</p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Cấu hình &amp; Huấn luyện Chatbot</h1>
          <p className="mt-1 break-words text-sm text-slate-700">{bot.name}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={onBack} className={secondaryAction}><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Quay lại</button>
          <button type="button" onClick={() => onSave({ welcomeMessage, knowledgeFiles, knowledgeText, instructions })} className="dex-cta inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"><Save className="h-4 w-4" aria-hidden="true" /> Lưu thay đổi</button>
        </div>
      </header>

      <div className="grid gap-5 lg:grid-cols-12">
        <section className="dex-glass-card space-y-5 rounded-[22px] p-5 sm:p-6 lg:col-span-7" aria-labelledby="training-materials">
          <div>
            <h2 id="training-materials" className="text-lg font-bold text-slate-900">Tài liệu &amp; lời chào</h2>
            <p className="mt-1 text-sm text-slate-600">Chat thử tra cứu văn bản tri thức. Tài liệu đính kèm hiện được lưu dưới dạng danh sách tên tệp.</p>
          </div>
          <label onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); addFiles(event.dataTransfer.files); }} className="dex-empty block cursor-pointer rounded-2xl border-2 border-dashed border-slate-300 p-5 text-center focus-within:ring-2 focus-within:ring-blue-600">
            <UploadCloud className="mx-auto mb-2 h-8 w-8 text-blue-700" aria-hidden="true" />
            <span className="block text-sm font-semibold text-slate-900">Kéo thả tài liệu hoặc chọn từ máy</span>
            <span className="mt-1 block text-xs text-slate-600">PDF, DOCX, TXT, JSON · tối đa 25 MB/tệp</span>
            <input type="file" multiple accept=".pdf,.docx,.txt,.json" className="sr-only" onChange={(event) => { if (event.target.files) addFiles(event.target.files); event.target.value = ''; }} />
          </label>
          {fileError && <p role="alert" className="text-xs font-medium text-rose-700">{fileError}</p>}

          <div>
            <h3 className="mb-2 text-sm font-semibold text-slate-900">Tài liệu đã thêm ({knowledgeFiles.length})</h3>
            <ul className="space-y-2">
              {knowledgeFiles.map((file) => (
                <li key={file.name} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3">
                  <FileText className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="break-all text-xs font-semibold text-slate-900">{file.name}</div>
                    <div className="mt-0.5 text-[11px] text-slate-600">{file.size}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <label className="block text-sm font-semibold text-slate-900">
            Hướng dẫn cho chatbot
            <textarea value={instructions} onChange={(event) => setInstructions(event.target.value)} maxLength={4000} rows={3} className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-normal" />
          </label>
          <label className="block text-sm font-semibold text-slate-900">
            Văn bản tri thức
            <textarea value={knowledgeText} onChange={(event) => setKnowledgeText(event.target.value)} rows={4} className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-normal" />
          </label>
          <label className="block text-sm font-semibold text-slate-900">
            Lời chào mở đầu trên website
            <textarea value={welcomeMessage} onChange={(event) => setWelcomeMessage(event.target.value)} rows={3} className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-blue-600" />
          </label>
        </section>

        <section className="dex-glass-card flex min-w-0 flex-col overflow-hidden rounded-[22px] lg:col-span-5" aria-labelledby="training-chat">
          <div className="flex items-center justify-between gap-3 p-4 text-white" style={{ backgroundColor: bot.themeColor }}>
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/20"><Bot className="h-4 w-4" aria-hidden="true" /></span>
              <div><h2 id="training-chat" className="text-sm font-semibold">Chat thử</h2><p className="text-xs text-white/90">Phản hồi mô phỏng</p></div>
            </div>
            <button type="button" onClick={resetChat} aria-label="Làm mới hội thoại" className="shrink-0 rounded-lg p-2 hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><RefreshCw className="h-4 w-4" aria-hidden="true" /></button>
          </div>
          <div ref={messageList} role="log" aria-label="Hội thoại thử" className="min-h-64 max-h-96 flex-1 space-y-2 overflow-y-auto bg-slate-50/70 p-4">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[88%] whitespace-pre-wrap break-words rounded-2xl px-3 py-2.5 text-sm ${message.sender === 'user' ? 'bg-blue-700 text-white' : 'border border-slate-200 bg-white text-slate-900'}`}>{message.text}</div>
              </div>
            ))}
            {isTyping && <p className="text-xs text-slate-600">Chatbot đang soạn câu trả lời…</p>}
          </div>
          <form onSubmit={sendMessage} className="flex items-center gap-2 border-t border-slate-200 bg-white p-3">
            <input aria-label="Tin nhắn thử" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Gõ tin nhắn thử…" className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" />
            <button type="submit" disabled={isTyping || !input.trim()} aria-label="Gửi tin nhắn thử" className="dex-cta grid h-9 w-9 shrink-0 place-items-center rounded-xl"><Send className="h-4 w-4" aria-hidden="true" /></button>
          </form>
        </section>
      </div>
    </div>
  );
}
