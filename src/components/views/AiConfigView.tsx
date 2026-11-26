import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { Modal } from '../common/Modal';
import { loadAiPresets, saveAiPresets, type AiConfigPreset } from '../../lib/aiPresets';

interface AiConfigViewProps {
  projectName: string;
  showToast?: (msg: string) => void;
}

export function AiConfigView({ projectName, showToast }: AiConfigViewProps) {
  const [aiPresets, setAiPresets] = useState(() => loadAiPresets(projectName));

  // Modal thêm cấu hình AI
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newAiName, setNewAiName] = useState('');
  const [newAiModel, setNewAiModel] = useState('GPT-4o');
  const [newAiTone, setNewAiTone] = useState('Chuyên nghiệp, Chuẩn mực B2B');
  const [newAiPrompt, setNewAiPrompt] = useState('');

  const openEditor = (preset?: AiConfigPreset) => {
    setEditingId(preset?.id ?? '');
    setNewAiName(preset?.name ?? '');
    setNewAiModel(preset?.model ?? 'GPT-4o');
    setNewAiTone(preset?.tone ?? '');
    setNewAiPrompt(preset?.prompt ?? '');
  };

  const persist = (presets: AiConfigPreset[]) => {
    if (!saveAiPresets(projectName, presets)) {
      showToast?.('Không thể lưu cấu hình trên trình duyệt này.');
      return false;
    }
    setAiPresets(presets);
    return true;
  };

  const handleSavePreset = () => {
    if (!newAiName.trim() || !newAiPrompt.trim()) {
      showToast?.('Vui lòng nhập tên cấu hình và hướng dẫn AI.');
      return;
    }

    const preset: AiConfigPreset = {
      id: editingId || (globalThis.crypto?.randomUUID?.() ?? 'ai-' + Date.now()),
      name: newAiName.trim(),
      model: newAiModel,
      tone: newAiTone.trim(),
      prompt: newAiPrompt.trim(),
      isDefault: aiPresets.find(item => item.id === editingId)?.isDefault ?? (aiPresets.length === 0),
    };
    const next = editingId ? aiPresets.map(item => item.id === editingId ? preset : item) : [...aiPresets, preset];
    if (!persist(next)) return;
    setEditingId(null);
    showToast?.('Đã lưu cấu hình AI.');
  };

  return (
    <div className="space-y-6">
      <header className="border-b border-slate-200 pb-4">
        <h1 className="text-xl font-semibold text-slate-900">Cấu hình AI</h1>
        <p className="mt-1 text-xs text-slate-600">Quản lý mô hình, giọng văn và hướng dẫn tạo nội dung cho {projectName}.</p>
      </header>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-[#0F172A]">
              Danh sách bộ cấu hình AI của dự án
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Mỗi bộ cấu hình định nghĩa phong cách xưng hô, giọng điệu và mô hình ngôn ngữ lớn (LLM) cho bài viết.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openEditor()}
            className="dex-cta text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Thêm cấu hình AI</span>
          </button>
        </div>

        {/* Lưới danh sách cấu hình AI */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {aiPresets.map((preset) => (
            <div
              key={preset.id}
              className="bg-white border border-[#E2E8F0] rounded-xl p-5 dex-card flex flex-col justify-between space-y-3 relative hover:border-[#2563EB] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-50 text-[#2563EB] border border-blue-200">
                    {preset.model}
                  </span>
                  {preset.isDefault && (
                    <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      Mặc định
                    </span>
                  )}
                </div>

                <h3 className="text-xs font-bold leading-snug text-slate-900">{preset.name}</h3>
                <p className="mt-1 text-[11px] font-medium text-slate-500"><span className="text-slate-400">Giọng văn:</span> {preset.tone}</p>
                <p className="mt-3 line-clamp-3 rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-[11px] italic leading-relaxed text-slate-600">
                  "{preset.prompt}"
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                <button type="button" onClick={() => openEditor(preset)} className="font-medium text-blue-700 hover:underline">Chỉnh sửa</button>
                <button type="button" onClick={() => {
                  if (!persist(aiPresets.map(item => ({ ...item, isDefault: item.id === preset.id })))) return;
                  showToast?.(`Đã đặt "${preset.name}" làm cấu hình mặc định!`);
                }} className="font-medium text-slate-400 hover:text-slate-700">Đặt mặc định</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={editingId !== null}
        onClose={() => setEditingId(null)}
        title={editingId ? "Chỉnh sửa cấu hình AI" : "Thêm cấu hình AI mới cho dự án"}
        description="Định nghĩa phong cách xưng hô và kịch bản gợi ý cho mô hình AI khi tạo nội dung bài viết."
        maxWidth="md"
      >
        <div className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-[#0F172A] mb-1.5">
              Tên cấu hình AI *
            </label>
            <input
              type="text"
              value={newAiName}
              onChange={(e) => setNewAiName(e.target.value)}
              placeholder="VD: Giọng văn Bán lẻ & Thúc đẩy chốt đơn"
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-[#0F172A] mb-1.5">Model AI</label>
              <select
                value={newAiModel}
                onChange={(e) => setNewAiModel(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl bg-white text-[#0F172A] font-medium"
              >
                <option value="GPT-4o">GPT-4o</option>
                <option value="Gemini 2.5 Pro">Gemini 2.5 Pro</option>
                <option value="Claude 3.5 Sonnet">Claude 3.5 Sonnet</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-[#0F172A] mb-1.5">Giọng văn chủ đạo</label>
              <input
                type="text"
                value={newAiTone}
                onChange={(e) => setNewAiTone(e.target.value)}
                placeholder="VD: Trẻ trung, Hài hước..."
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-[#0F172A]"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-[#0F172A] mb-1.5">
              Nội dung hướng dẫn cho AI (System Prompt) *
            </label>
            <textarea
              rows={4}
              value={newAiPrompt}
              onChange={(e) => setNewAiPrompt(e.target.value)}
              placeholder="Mô tả chi tiết cách AI xưng hô, các từ khóa cần nhấn mạnh và cấu trúc bài viết..."
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl leading-relaxed text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Hủy
            </button>
            <button
              type="button"
              onClick={handleSavePreset}
              className="dex-cta px-4 py-2 text-xs font-semibold rounded-lg flex items-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Lưu cấu hình</span>
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
