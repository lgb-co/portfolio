/**
 * Studio Content Data
 *
 * This file contains all content items for the Studio monitor tower.
 * Each item will be displayed on a monitor in the tower.
 *
 * Platforms: 'tiktok'(抖音), 'github', 'blog', 'youtube'
 */

export const PLATFORM_CONFIG = {
    youtube: {
        color: '#FF0000',
        accentColor: '#cc0000',
        icon: '▶',
        label: 'YouTube',
        shape: 'tv', // Wide CRT style
    },
    blog: {
        color: '#4A90D9',
        accentColor: '#2d6cb5',
        icon: '📝',
        label: 'Blog',
        shape: 'monitor', // Thin desktop monitor
    },
    tiktok: {
        color: '#00F2EA',
        accentColor: '#FF0050',
        icon: '🎵',
        label: '抖音',
        shape: 'phone', // Vertical phone
    },
    github: {
        color: '#24292F',
        accentColor: '#57606a',
        icon: '',
        label: 'GitHub',
        shape: 'monitor',
    },
};

// Content data — replace with your own works
const RAW_CONTENT_DATA = [
    {
        id: 'dy-001',
        platform: 'tiktok',
        title: '3D 简历网站',
        description: '用了半天时间，把自己的主页做成一个手绘风 3D 世界 —— 你现在逛的就是。基于 ITom 的开源 3D 作品集（React Three Fiber + WebGL）改造并部署到 GitHub Pages。',
        frontTexture: '/textures/studio/phonefront_lgb_douyin.webp',
        paintedFrontTexture: '/textures/studio/phonefront_lgb_douyin_painted.webp',
        url: 'https://www.douyin.com/',
        date: '2026-08-30',
        views: 'NEW',
        duration: '1:43',
    },
    {
        id: 'dy-002',
        platform: 'tiktok',
        title: 'AI 动画 PV · 日月同错',
        description: '把漫画《日月同错》做成 60 秒竖屏 AI 动画 PV：分镜提示词、图生视频工作流、声音设计。制作中，敬请期待。',
        frontTexture: '/textures/studio/phonefront_lgb_pv.webp',
        paintedFrontTexture: '/textures/studio/phonefront_lgb_pv_painted.webp',
        url: 'https://www.douyin.com/',
        date: '2026-08-25',
        views: 'SOON',
        duration: '1:00',
    },
    {
        id: 'gh-001',
        platform: 'github',
        title: 'aesthetic-director',
        description: '开源综合审美 Skill：前端反AI味规范、动效精确值表、照片转海报六风格、PV 分镜提示词工作流。综合自 taste-skill / impeccable / emilkowalski skills。',
        frontTexture: '/textures/studio/monitorfront_lgb_github.webp',
        paintedFrontTexture: '/textures/studio/monitorfront_lgb_github_painted.webp',
        url: 'https://github.com/lgb-co/aesthetic-director',
        date: '2026-08-30',
        views: 'v1',
        readTime: 'MIT',
    },
];

// Fallback textures per platform (used when an item has no explicit texture)
const fallbackTextures = {
    tiktok: ['/textures/studio/phonefront_lgb_douyin.webp'],
    github: ['/textures/studio/monitorfront_lgb_github.webp'],
    blog: ['/textures/studio/monitorfront_lgb_github.webp'],
    youtube: ['/textures/studio/monitorfront_lgb_github.webp'],
};
const fallbackPaintedTextures = {
    tiktok: ['/textures/studio/phonefront_lgb_douyin_painted.webp'],
    github: ['/textures/studio/monitorfront_lgb_github_painted.webp'],
    blog: ['/textures/studio/monitorfront_lgb_github_painted.webp'],
    youtube: ['/textures/studio/monitorfront_lgb_github_painted.webp'],
};

const idx = { tiktok: 0, github: 0, blog: 0, youtube: 0 };

export const CONTENT_DATA = RAW_CONTENT_DATA.map((item) => {
    return {
        ...item,
        frontTexture: item.frontTexture || fallbackTextures[item.platform][idx[item.platform]++ % fallbackTextures[item.platform].length],
        paintedFrontTexture: item.paintedFrontTexture || fallbackPaintedTextures[item.platform][idx[item.platform]++ % fallbackPaintedTextures[item.platform].length],
    };
});

// Helper to get content by platform
export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

// Get latest content (for "On Air" indicator)
export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
};
