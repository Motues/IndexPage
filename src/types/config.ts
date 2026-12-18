export type SiteConfig = {
    title: string;
    subTitle: string;

    backgroundImage: {
        enabled: boolean;
        url: string;
    };

    mirrorSite?: {
        enabled: boolean;
        url: string;
        region?: string;
    }

    favicon: string;
}

export type ProfileConfig = {
    avatar: string;
    name: string;
    // 可选：用签名图片（SVG/PNG/JPG/WebP 等）替代昵称文字展示
    // 路径规则与 avatar 相同：相对 src 目录，或以 / 开头（public 目录），或 http(s) 链接
    signature?: string;
    description: string;
    introPage?: string;
    links: {
        name: string;
        url: string;
        icon: string;
        color?: string;
    }[];
}

export type LabConfig = {
    name: string;
    description: string;
    url: string;
    icon: string;
    color?: string;
}[]
