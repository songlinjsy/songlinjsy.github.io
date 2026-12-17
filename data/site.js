// 由 data/site.json 自动生成，请勿手改。修改后运行：python3 scripts/build_data.py
window.SITE_DATA = {
  "_说明": "本文件是站点唯一需要维护的清单：studio 为工作室信息，apps 为应用列表。页面 index.html 通过同目录的 site.js 读取（site.js 由本文件自动生成，请勿手改 site.js）。",
  "schemaVersion": 1,
  "defaultLocale": "zh-Hans",
  "supportedLocales": [
    "zh-Hans",
    "en"
  ],
  "_多语言说明": "首页支持简体中文和英文切换，默认 zh-Hans。右上角下拉框切换语言，选择记在浏览器本地。文案按语言代码存放；缺少某种语言时回退到 defaultLocale。",
  "studio": {
    "name": {
      "zh-Hans": "songlinjsy app team",
      "en": "songlinjsy app team"
    },
    "slogan": {
      "zh-Hans": "认真做好每一款应用",
      "en": "Made with care, every app"
    },
    "intro": {
      "zh-Hans": "我们做实用的应用，每一款都围绕用户切身需求来做。你可以在这里查看这些应用，以及它们的介绍和支持信息。",
      "en": "We make practical apps, and each one is built around what users actually need. Here you can browse these apps, along with their introductions and support information."
    },
    "contactEmail": "songlinjsy@126.com",
    "_联系邮箱说明": "这一个邮箱同时是开发者邮箱、App Store Connect 账号邮箱、页面联系人邮箱和 GitHub 账号邮箱。须经用户确认后再填写；留空时页面显示占位文字。也可写在本地凭据 config/asc.credentials.json 的 accountEmail，同步时复制到这里。",
    "appStoreDeveloperUrl": ""
  },
  "ui": {
    "zh-Hans": {
      "navApps": "应用",
      "navContact": "联系我们",
      "heroCtaExplore": "浏览应用",
      "heroCtaContact": "联系我们",
      "statApps": "款应用",
      "appsEyebrow": "我们的应用",
      "appsTitle": "应用一览",
      "cardCta": "查看详情",
      "exampleBadge": "示例",
      "beliefsEyebrow": "理念",
      "beliefsTitle": "我们在意的事",
      "contactEyebrow": "联系我们",
      "contactTitle": "有问题或建议？",
      "contactSubtitle": "欢迎通过邮件与我们联系。",
      "contactEmailPending": "联系邮箱待确认",
      "navBeliefs": "理念",
      "langLabel": "语言",
      "themeToggle": "切换深浅色"
    },
    "en": {
      "navApps": "Apps",
      "navBeliefs": "Beliefs",
      "navContact": "Contact",
      "heroCtaExplore": "Browse apps",
      "heroCtaContact": "Contact us",
      "statApps": "apps",
      "appsEyebrow": "Our apps",
      "appsTitle": "All apps",
      "cardCta": "View details",
      "exampleBadge": "Example",
      "beliefsEyebrow": "Beliefs",
      "beliefsTitle": "What we care about",
      "contactEyebrow": "Contact us",
      "contactTitle": "Questions or suggestions?",
      "contactSubtitle": "Feel free to email us.",
      "contactEmailPending": "Contact email pending",
      "langLabel": "Language",
      "themeToggle": "Toggle light and dark mode"
    }
  },
  "beliefs": [
    {
      "title": {
        "zh-Hans": "专注体验",
        "en": "Focus on experience"
      },
      "desc": {
        "zh-Hans": "把常用操作做顺手，打开就能完成要做的事。",
        "en": "Make everyday actions smooth, so you can finish what you came to do."
      }
    },
    {
      "title": {
        "zh-Hans": "简洁可靠",
        "en": "Simple and reliable"
      },
      "desc": {
        "zh-Hans": "界面保持清楚，功能按实际用途来做，不堆多余步骤。",
        "en": "Keep the interface clear, and build features around their actual purpose, without extra steps."
      }
    },
    {
      "title": {
        "zh-Hans": "持续改进",
        "en": "Keep improving"
      },
      "desc": {
        "zh-Hans": "根据使用中遇到的问题继续调整，让应用更好用。",
        "en": "Keep adjusting based on problems found in use, so the apps become easier to use."
      }
    }
  ],
  "sync": {
    "appStoreConnect": {
      "enabled": true,
      "status": "synced",
      "note": "由 scripts/sync_apps.py 执行：用本地凭据（config/asc.credentials.json，已 gitignore）调用 App Store Connect API 列出应用，再用公开 iTunes Lookup 补 mzstatic 图标链接和 App Store 页面链接，写回 apps。缺少凭据时不改动数据。",
      "credentialsFile": "config/asc.credentials.json",
      "lastSyncedAt": "2026-12-16T20:48:21-08:00"
    }
  },
  "apps": [
    {
      "id": "xiqbz",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#3b82f6",
        "to": "#6366f1"
      },
      "locales": {
        "zh-Hans": {
          "name": "戏曲锣鼓-戏曲伴奏·电子锣鼓打击垫·虚拟乐器·演奏模拟器",
          "tagline": "丰富乐器和音效，传统戏曲，京剧，越剧，豫剧，昆曲，京剧",
          "blurb": "",
          "highlights": []
        },
        "en": {
          "name": "戏曲锣鼓-戏曲伴奏·电子锣鼓打击垫·虚拟乐器·演奏模拟器",
          "tagline": "丰富乐器和音效，传统戏曲，京剧，越剧，豫剧，昆曲，京剧",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6836170197",
      "bundleId": "jsl.dian.xiqbz",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/92/35/34/923534d6-9199-57bc-4237-2373e7d891a1/AppIcon-0-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E6%88%8F%E6%9B%B2%E9%94%A3%E9%BC%93-%E6%88%8F%E6%9B%B2%E4%BC%B4%E5%A5%8F-%E7%94%B5%E5%AD%90%E9%94%A3%E9%BC%93%E6%89%93%E5%87%BB%E5%9E%AB-%E8%99%9A%E6%8B%9F%E4%B9%90%E5%99%A8-%E6%BC%94%E5%A5%8F%E6%A8%A1%E6%8B%9F%E5%99%A8/id6836170197?uo=4",
      "order": 1,
      "siteUrl": "xiqbz/"
    },
    {
      "id": "lktodo",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "en-US",
        "zh-Hans",
        "zh-Hant"
      ],
      "accent": {
        "from": "#f59e0b",
        "to": "#ef4444"
      },
      "locales": {
        "zh-Hans": {
          "name": "锁屏待办-实时查看待办清单",
          "tagline": "小组件与实时活动直接勾完",
          "blurb": "",
          "highlights": []
        },
        "en": {
          "name": "Lock Screen To-Do",
          "tagline": "Widgets and Live Activities",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6839146145",
      "bundleId": "jin.shuang.lktodo",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/4a/bd/be/4abdbe12-c127-b5df-836f-8f25a72a453a/AppIcon-0-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E9%94%81%E5%B1%8F%E5%BE%85%E5%8A%9E-%E5%AE%9E%E6%97%B6%E6%9F%A5%E7%9C%8B%E5%BE%85%E5%8A%9E%E6%B8%85%E5%8D%95/id6839146145?uo=4",
      "order": 2,
      "siteUrl": "lktodo/"
    },
    {
      "id": "mifeng",
      "isExample": false,
      "platforms": [
        "iPhone"
      ],
      "ascLocales": [
        "zh-Hans",
        "zh-Hant"
      ],
      "accent": {
        "from": "#10b981",
        "to": "#0ea5e9"
      },
      "locales": {
        "zh-Hans": {
          "name": "哇卡视频制作-卡点视频&图片编辑",
          "tagline": "",
          "blurb": "",
          "highlights": []
        },
        "en": {
          "name": "哇卡视频制作-卡点视频&图片编辑",
          "tagline": "",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "1575699017",
      "bundleId": "quick.vjian.mifeng",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/1c/68/b2/1c68b2b2-3e29-53dd-3b72-cf660b977d85/Icon-60@2x.png.png/512x512bb.png",
      "appStoreUrl": "https://apps.apple.com/cn/app/id1575699017",
      "order": 3,
      "siteUrl": "mifeng/"
    },
    {
      "id": "pass",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans",
        "zh-Hant"
      ],
      "accent": {
        "from": "#8b5cf6",
        "to": "#ec4899"
      },
      "locales": {
        "zh-Hans": {
          "name": "一键换机-手机克隆专家",
          "tagline": "数据迁移专家，一键换机神器",
          "blurb": "",
          "highlights": []
        },
        "en": {
          "name": "一键换机-手机克隆专家",
          "tagline": "数据迁移专家，一键换机神器",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "1560292405",
      "bundleId": "yinsu.quick.pass",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple125/v4/91/35/3a/91353aeb-35ee-5862-da29-884df79cff5e/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E4%B8%80%E9%94%AE%E6%8D%A2%E6%9C%BA-%E6%89%8B%E6%9C%BA%E5%85%8B%E9%9A%86%E4%B8%93%E5%AE%B6/id1560292405?uo=4",
      "order": 4,
      "siteUrl": "pass/"
    }
  ]
};
