// 设备数据配置文件

export interface Device {
	name: string;
	image: string;
	specs: string;
	description: string;
	link: string;
}

export type DeviceCategory = Record<string, Device[]> & {
	"手机": Device[];
};

export const devicesData: DeviceCategory = {
	"手机(1)": [
		{
			name: "iPhone 12",
			image: "/images/device/iphone12.jpg",
			specs: "128GB",
			description: "日常使用",
			link: "",
		},
	],
	"平板(1)": [
		{
			name: "iPad Pro  2022",
			image: "/images/device/ipadpro2022.png",
			specs: "256GB",
			description: "游戏",
			link: "https://support.apple.com/zh-cn/111842",
		}
	],
	"笔记本(1)": [
		{
			name: "华硕 天选6 锐龙版",
			image: "/images/device/rog-laptop.png",
			specs: "1TB",
			description: "",
			link: "https://www.asus.com.cn/laptops/for-gaming/tuf-gaming/asus-tuf-gaming-a16-2025/techspec/",
		}
	],
	"手表(1)": [
		{
			name: "Apple Watch SE 3",
			image: "/images/device/applewatchse3.png",
			specs: "GPS + 蜂窝网络",
			description: "",
			link: "https://support.apple.com/zh-cn/125094",
		}
	],
	"其它(2)": [
		{
			name: "Apple Pencil",
			image: "/images/device/applepencil2.png",
			specs: "第二代",
			description: "",
			link: "https://support.apple.com/zh-cn/111889",
		},
		{
			name: "Gan i4 Smart Cube",
			image: "/images/device/gani4.avif",
			specs: "Maglev_UV",
			description: "",
			link: "https://www.gancube.com/products/gan-i4-smart-cube",
		}
	]
};

