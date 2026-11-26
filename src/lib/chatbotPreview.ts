import type { ChatbotItem } from '../types';

export const sampleKnowledge = `DEXAI sử dụng Tokens nạp theo nhu cầu cho các tác vụ AI.
Để xem số dư và các mức nạp Token, mở mục Nạp thêm trên thanh đầu trang.
Bạn có thể tạo nội dung AI, lên lịch đăng đa kênh và cấu hình chatbot cho website.`;

export function buildEmbedCode(bot: Pick<ChatbotItem, 'id' | 'themeColor' | 'widgetPosition'>) {
  return `<!-- DEXAI AI Chatbot Widget -->
<script
  src="https://cdn.dexai.vn/widget/v1/chat.js"
  data-bot-id="${bot.id}"
  data-theme="${bot.themeColor}"
  data-position="${bot.widgetPosition ?? 'bottom-right'}"
  defer>
</script>`;
}

export function previewReply(input: string, knowledge: string, greeting: string) {
  if (/^(chào|xin chào|hello|hi)[!. ]*$/i.test(input)) return greeting;

  const terms = [...new Set(input.toLocaleLowerCase('vi').match(/[\p{L}\p{N}]{3,}/gu) ?? [])];
  const entries = knowledge.split(/\n+/).filter(line => line.trim());
  const match = entries.map(line => ({
    line,
    score: terms.filter(term => line.toLocaleLowerCase('vi').includes(term)).length,
  })).sort((a, b) => b.score - a.score)[0];
  return match?.score ? match.line.trim() : 'Phần thử nghiệm chưa tìm thấy nội dung phù hợp trong văn bản tri thức.';
}
