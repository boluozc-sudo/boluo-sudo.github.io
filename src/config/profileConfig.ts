import type { ProfileConfig } from "../types/config";

// 个人资料配置
export const profileConfig: ProfileConfig = {
	avatar: "assets/images/avatar.webp", // 相对于 /src 目录。如果以 '/' 开头，则相对于 /public 目录
	name: "Boluo",
	bio: "世界很大，你需要去看看",
	typewriter: {
		enable: true, // 启用个人简介打字机效果
		speed: 80, // 打字速度（毫秒）
	},
	links: [
		{
			name: "Bilibili",
			icon: "fa7-brands:bilibili",
			url: "https://space.bilibili.com/2098278529",
		},
		{
			name: "GitHub",
			icon: "fa7-brands:github",
			url: "https://github.com/boluozc-sudo",
		},
		{
			name: "QQ",
			icon: "simple-icons:tencentqq",
			url: "tencent://snsapp/?cmd=2&ver=1&uin=2075983985",
		},
	],
};
