export type AIToolCategory =
	| "chat"
	| "coding"
	| "image"
	| "audio"
	| "video"
	| "writing"
	| "search"
	| "other";

export type AIToolFrequency =
	| "daily"
	| "weekly"
	| "occasional"
	| "experimental";

export type LocaleString = Partial<
	Record<"en" | "zh_CN" | "zh_TW" | "ja", string>
>;

export function getLocaleString(value: LocaleString, lang: string): string {
	return value[lang as keyof LocaleString] ?? value["en"] ?? "";
}

export interface AITool {
	id: string;
	name: string;
	description: LocaleString;
	icon: string;
	category: AIToolCategory;
	frequency: AIToolFrequency;
	url?: string;
	usage?: LocaleString;
	tags?: string[];
	color?: string;
}

// Replace the examples below with your own AI tools
export const aiToolsData: AITool[] = [
	{
  id: "deepseek",
  name: "DeepSeek",
  description: {
    zh_CN: "回复速度快，方便使用",
    en: "Powerful AI model for coding."
  },
  icon: "simple-icons:deepseek",
  category: "chat",
  frequency: "daily",
  url: "https://chat.deepseek.com/",
  usage: {
    zh_CN: "查资料"
  },
  tags: ["LLM", "Coding"],
  color: "#4D6BFE"
	},

]