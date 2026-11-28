// Skill data configuration file
// Used to manage data for the skill display page

export interface Skill {
	id: string;
	name: string;
	description: string;
	icon: string; // Iconify icon name
	category: "frontend" | "backend" | "database" | "tools" | "other";
	level: "beginner" | "intermediate" | "advanced" | "expert";
	experience: {
		years: number;
		months: number;
	};
	projects?: string[]; // Related project IDs
	certifications?: string[];
	color?: string; // Skill card theme color
}

export const skillsData: Skill[] = [
	{
		id: "epl-e-language",
		name: "EPL-E Language",
		description:
			"一种使用中文字符编写代码的编程语言，擅长中文化程序开发与逻辑编程。",
		icon: "material-symbols:language",
		category: "other",
		level: "advanced",
		experience: { years: 4, months: 7 },
		color: "#d9680b",
	},
	{
		id: "python",
		name: "Python",
		description: "正在学习的通用编程语言，掌握基础语法与简单脚本开发。",
		icon: "logos:python",
		category: "backend",
		level: "beginner",
		experience: { years: 0, months: 3 },
		color: "#3776AB",
	},
];
