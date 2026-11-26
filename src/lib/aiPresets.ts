import { readLocalData, writeLocalData } from './localData';

export interface AiConfigPreset {
  id: string;
  name: string;
  model: string;
  tone: string;
  prompt: string;
  isDefault: boolean;
}

const samples: AiConfigPreset[] = [
    {
      id: 'ai-1',
      name: 'Giọng văn Chuyên nghiệp & Bán hàng (VinFast)',
      model: 'GPT-4o',
      tone: 'Chuyên nghiệp, Lịch sự & Thuyết phục',
      prompt: 'Bạn là chuyên viên tư vấn chiến lược của VinFast. Giọng văn sang trọng, tinh tế, luôn xưng "Dạ em" và mời khách trải nghiệm thử xe.',
      isDefault: true,
    },
    {
      id: 'ai-2',
      name: 'Giọng văn Trẻ trung & Viral (TikTok/Reel)',
      model: 'Gemini 2.5 Pro',
      tone: 'Năng động, Bắt trend, Hài hước',
      prompt: 'Tập trung vào các thử thách ngắn, meme đời sống đô thị, câu mở đầu hook mạnh trong 3 giây đầu tiên.',
      isDefault: false,
    },
    {
      id: 'ai-3',
      name: 'Giọng văn Kỹ thuật & Chuyên gia EV',
      model: 'Claude 3.5 Sonnet',
      tone: 'Khách quan, Chuẩn xác, Am hiểu số liệu',
      prompt: 'Tập trung phân tích thông số kỹ thuật pin LFP, công suất sạc 360kW, tính năng an toàn ADAS cấp độ 2.',
      isDefault: false,
    },
  ];

function presetKey(projectName: string) {
  return 'dexai.ai-presets:' + projectName;
}

export function loadAiPresets(projectName: string) {
  const defaults = projectName === 'VinFast Grand Park' ? samples : [{
    id: 'ai-default', name: 'Nội dung thương hiệu', model: 'GPT-4o',
    tone: 'Rõ ràng, chuyên nghiệp', prompt: 'Viết tiếng Việt theo thông tin đã cung cấp. Giữ đúng giọng văn thương hiệu và tránh thêm chi tiết chưa xác thực.',
    isDefault: true,
  }];
  return readLocalData(presetKey(projectName), defaults);
}

export function saveAiPresets(projectName: string, presets: AiConfigPreset[]) {
  return writeLocalData(presetKey(projectName), presets);
}