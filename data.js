/* 大马数码雷达 · 数据文件
   devices[].specs 只填来源明确写出的数值；未公布 = null（页面不显示）。
   features = 配置以外的软件 / 系统功能；ai_features = 官方点名的 AI 功能；health = 手表健康功能；variants = 各内存 / 尺寸版本的独立售价；image = 去背机型图；specs.dimming / cooling / speakers / certs = 调光、散热、扬声器、认证（手机与平板）。
   限时优惠：price_myr = 现在实付价，price_old = 原价，promo_until / promo_from = 优惠起止日（马来西亚日期）；过了 promo_until 页面会自动改回原价。 */
window.RADAR_DATA = {
 "updated": "2027-01-02T04:18:00+08:00",
 "schedule": "每天更新一次",
 "devices": [
  {
   "id": "airpods-5",
   "category": "earbuds",
   "brand": "Apple",
   "model": "AirPods 5",
   "launch_my": "2026-09-18",
   "price_myr": 599,
   "status": "在售",
   "price_note": "标准版 RM599；无线充电盒版 RM699（支持 Qi / Apple Watch 充电器，并可在耳机柄上滑动调节音量）",
   "variants": [
    {
     "label": "标准版",
     "label_en": "Standard",
     "price_myr": 599,
     "price_date": "2026-11-20"
    },
    {
     "label": "无线充电盒版",
     "label_en": "With Wireless Charging Case",
     "price_myr": 699,
     "price_date": "2026-11-20",
     "specs": {
      "battery_buds_h": 5,
      "battery_total_h": 22,
      "wireless_charging": true
     }
    }
   ],
   "specs": {
    "anc": true,
    "anc_db": null,
    "driver": "Apple 定制高振幅单元",
    "codecs": null,
    "spatial_audio": true,
    "bt_version": 5.3,
    "multipoint": null,
    "latency_ms": null,
    "battery_buds_h": 4,
    "battery_total_h": 20,
    "wireless_charging": false,
    "bud_weight_g": 4.3,
    "weight_total_g": null,
    "ip": "IP57"
   },
   "features": [
    "主动降噪（标准版即支持）",
    "通透模式",
    "个性化空间音频（头部追踪）",
    "自适应 EQ",
    "录音棚级录音",
    "相机遥控",
    "充电盒内置扬声器（查找）",
    "Live Listen 实时收听",
    "H2 芯片"
   ],
   "ai_features": [
    "自适应音频 (Adaptive Audio)",
    "对话感知 (Conversation Awareness)",
    "语音突显 (Voice Isolation)",
    "Siri 头部手势回应"
   ],
   "sources": [
    "https://www.apple.com/my/airpods-5/specs/",
    "https://soyacincau.com/2026/09/10/apple-airpods-5-malaysia-anc-available-as-standard-priced-from-rm599/",
    "https://www.lowyat.net/2026/403890/airpods-5-now-official-in-malaysia/"
   ]
  },
  {
   "id": "techlife-pad-plus-2",
   "category": "tablet",
   "brand": "TechLife",
   "model": "Pad Plus 2",
   "launch_my": "2026-06-19",
   "price_myr": 899,
   "status": "在售",
   "price_note": "realme 品牌店与 TechLife 官方 Shopee / Lazada / TikTok Shop 有售",
   "variants": [
    {
     "label": "6+128GB · LTE",
     "ram_gb": 6,
     "storage_gb": 128,
     "price_myr": 899,
     "price_date": "2026-11-20"
    }
   ],
   "specs": {
    "display_size_in": 12,
    "display_type": "IPS LCD",
    "resolution": "2000×1200",
    "refresh_hz": 90,
    "brightness_nits": 450,
    "chipset": "Helio G100",
    "ram_gb": 6,
    "storage_gb": 128,
    "rear_mp": 8,
    "front_mp": 5,
    "battery_mah": 9000,
    "wired_w": 18,
    "weight_g": null,
    "thickness_mm": null,
    "stylus": null,
    "cellular": true,
    "os": "Android 16",
    "dimming": null,
    "cooling": null,
    "speakers": "四扬声器",
    "certs": null
   },
   "features": [
    "12 吋 5:3 屏幕",
    "4G LTE",
    "microSD 扩展至 1TB",
    "5W 反向充电",
    "风暴灰 / 月光银两色"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lowyat.net/2026/396180/techlife-pad-plus-2-smart-watch-l2-wireless-earbuds-2/",
    "https://technave.com/gadget/TechLife-Pad-Plus-2-tablet-Smart-Watch-L2-and-Wireless-Earbuds-2-available-in-Malaysia-for-RM999-46907.html"
   ]
  },
  {
   "id": "techlife-smart-watch-l2",
   "category": "watch",
   "brand": "TechLife",
   "model": "Smart Watch L2",
   "launch_my": "2026-06-19",
   "price_myr": 229,
   "status": "在售",
   "price_note": "realme 品牌店与 TechLife 官方 Shopee / Lazada / TikTok Shop 有售",
   "specs": {
    "display_size_in": 2.02,
    "display_type": null,
    "brightness_nits": 600,
    "battery_mah": 300,
    "battery_days": 10,
    "water": "IP68"
   },
   "features": [
    "110+ 运动模式",
    "续航约 7–10 天",
    "约 80 分钟充满",
    "黑色 / 钛银两色"
   ],
   "health": [
    "心率",
    "血氧",
    "睡眠监测",
    "生理周期"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lowyat.net/2026/396180/techlife-pad-plus-2-smart-watch-l2-wireless-earbuds-2/",
    "https://technave.com/gadget/TechLife-Pad-Plus-2-tablet-Smart-Watch-L2-and-Wireless-Earbuds-2-available-in-Malaysia-for-RM999-46907.html"
   ]
  },
  {
   "id": "techlife-wireless-earbuds-plus-2",
   "category": "earbuds",
   "brand": "TechLife",
   "model": "Wireless Earbuds+ 2",
   "launch_my": "2026-06-19",
   "price_myr": 79,
   "status": "在售",
   "price_note": "realme 品牌店与 TechLife 官方 Shopee / Lazada / TikTok Shop 有售",
   "specs": {
    "anc": true,
    "driver": "13mm 动圈单元",
    "bt_version": 6.0,
    "battery_total_h": 30,
    "ip": "IPX4"
   },
   "features": [
    "主动降噪",
    "通透模式",
    "触控操作",
    "黑色 / 奶油色两色"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lowyat.net/2026/396180/techlife-pad-plus-2-smart-watch-l2-wireless-earbuds-2/",
    "https://technave.com/gadget/TechLife-Pad-Plus-2-tablet-Smart-Watch-L2-and-Wireless-Earbuds-2-available-in-Malaysia-for-RM999-46907.html"
   ]
  },
  {
   "id": "honor-play20a",
   "category": "phone",
   "brand": "Honor",
   "model": "Play20A",
   "launch_my": "2026-11",
   "price_myr": 549,
   "status": "即将上市",
   "image": "img/phone/honor-play20a.png",
   "price_note": "官网已上架、标价 RM549（4+64GB）/ RM649（4+128GB），目前显示「到货通知」，尚未开卖；未见官方发布消息",
   "variants": [
    {
     "label": "4+64GB",
     "price_myr": 549,
     "price_date": "2026-11-16",
     "ram_gb": 4,
     "storage_gb": 64
    },
    {
     "label": "4+128GB",
     "price_myr": 649,
     "price_date": "2026-11-16",
     "ram_gb": 4,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "display_type": null,
    "resolution": null,
    "refresh_hz": 90,
    "chipset": "Helio G81",
    "ram_gb": 4,
    "storage_gb": 128,
    "main_cam_mp": 13,
    "battery_mah": 6000,
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "背部智能副屏（来电提醒、音乐控制）",
    "副屏一键自拍",
    "侧边指纹解锁",
    "microSD 扩展至 1TB"
   ],
   "ai_features": [],
   "sources": [
    "https://www.honor.com/my/phones/honor-play20-a/",
    "https://www.honor.com/my/phones/honor-play20-a/buy/"
   ]
  },
  {
   "id": "realme-16-pro-5g-harry-potter-edition",
   "category": "phone",
   "brand": "realme",
   "model": "16 Pro 5G Harry Potter Edition",
   "launch_my": "2026-09-21",
   "price_myr": 2699,
   "status": "在售",
   "image": "img/phone/realme-16-pro-5g-harry-potter-edition.png",
   "price_note": "全球限量 5,000 台，RM2,699（发布价）；硬件与标准版 16 Pro 5G 相同",
   "specs": {
    "display_size_in": 6.78,
    "display_type": "AMOLED",
    "resolution": "2772×1272",
    "refresh_hz": 144,
    "brightness_nits": 6500,
    "chipset": "Dimensity 7300-Max",
    "antutu": 970000,
    "ram_gb": null,
    "storage_gb": null,
    "main_cam_mp": 200,
    "ultrawide_mp": 8,
    "front_mp": 50,
    "battery_mah": 7000,
    "wired_w": 80,
    "weight_g": 192,
    "thickness_mm": 7.75,
    "ip": "IP69",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "GT 性能加速 (GT Boost)",
    "3000Hz 瞬时触控响应",
    "轻玻璃设计",
    "Flux 引擎",
    "全焦段人像镜头组",
    "抓拍模式",
    "4K HDR 视频",
    "4K 动态照片",
    "DC 调光模式",
    "NFC",
    "四学院感光变色徽章",
    "海德薇灵感镜头装饰",
    "霍格沃茨行李箱礼盒",
    "哈利·波特主题界面与图标"
   ],
   "ai_features": [
    "AI 补光 (LightMe)",
    "AI 风格化 (StyleMe)",
    "AI 一键成片",
    "AI 修图精灵 (AI Edit Genie)",
    "AI 录音",
    "Google Gemini"
   ],
   "sources": [
    "https://www.realme.com/my/realme-16-pro-5g-harry-potter-edition",
    "https://technave.com/gadget/realme-16-Pro-Harry-Potter-Edition-Malaysia-release-200MP-LumaColor-Camera-Hogwarts-Crest-Glow-Wonder-and-Quadra-Light-Sensing-Tech-for-RM2-699-47496.html"
   ]
  },
  {
   "id": "sony-xperia-10-viii",
   "category": "phone",
   "brand": "Sony",
   "model": "Xperia 10 VIII",
   "launch_my": "2026-11-02",
   "price_myr": 2999,
   "status": "在售",
   "image": "img/phone/sony-xperia-10-viii.png",
   "price_note": "8+128GB 单一版本 RM2,999；早鸟赠品活动已于 11 月 30 日结束；Sony 官网另有 Sanrio Hello Kitty 版 RM3,399",
   "variants": [
    {
     "label": "8+128GB",
     "ram_gb": 8,
     "storage_gb": 128,
     "price_myr": 2999,
     "price_date": "2026-11-02"
    }
   ],
   "specs": {
    "display_size_in": 6.1,
    "display_type": "OLED",
    "resolution": "2340×1080",
    "refresh_hz": 120,
    "chipset": "Snapdragon 6 Gen 3",
    "ram_gb": 8,
    "storage_gb": 128,
    "main_cam_mp": 50,
    "ultrawide_mp": 13,
    "zoom_x": null,
    "front_mp": 8,
    "battery_mah": 5000,
    "weight_g": 168,
    "thickness_mm": 8.3,
    "ip": "IP65 / IP68",
    "os": "Android 16",
    "update_years": 4,
    "dimming": null,
    "cooling": null,
    "speakers": "前置立体声双扬声器",
    "certs": null
   },
   "features": [
    "3.5mm 耳机孔",
    "microSD 扩展（最高 2TB）",
    "Corning Gorilla Glass Victus 2",
    "360 Reality Audio",
    "DSEE Ultimate",
    "LDAC / aptX Adaptive",
    "Xperia 自适应充电",
    "STAMINA 省电模式",
    "4 次系统升级 · 6 年安全更新",
    "eSIM"
   ],
   "ai_features": [
    "AI 超分辨率变焦 (AI Super Resolution Zoom)"
   ],
   "sources": [
    "https://www.sony.co.th/en/smartphones/products/xperia-10m8/spec",
    "https://soyacincau.com/2026/11/02/sony-xperia-10-viii-malaysia-launch-price-specs/",
    "https://www.mymobileindia.com/sony-xperia-10-viii-malaysia-price-rises-by-rm800-despite-minimal-upgrades/",
    "https://store.sony.com.my/products/xperia10viii-sanrio"
   ]
  },
  {
   "id": "huawei-nova-16s-pro",
   "category": "phone",
   "brand": "Huawei",
   "model": "nova 16s Pro",
   "launch_my": "2026-11-19",
   "price_myr": 2899,
   "status": "在售",
   "image": "img/phone/huawei-nova-16s-pro.png",
   "price_note": "华为官网现价 RM2,899（12+512GB，原价 RM3,299，优惠至 1 月 31 日）",
   "variants": [
    {
     "label": "12+512GB",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_myr": 2899,
     "price_old": 3299,
     "price_date": "2026-11-20",
     "promo_until": "2027-01-31"
    }
   ],
   "specs": {
    "display_size_in": 6.84,
    "display_type": "LTPO OLED",
    "resolution": "2856×1320",
    "refresh_hz": 120,
    "chipset": "Kirin 9010S",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 200,
    "ultrawide_mp": 50,
    "tele_mp": 50,
    "zoom_x": 3.7,
    "front_mp": 50,
    "battery_mah": 7000,
    "wired_w": 100,
    "weight_g": 218,
    "thickness_mm": 7.1,
    "ip": null,
    "os": "EMUI 16",
    "dimming": "PWM 2160Hz",
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "1–120Hz LTPO 自适应刷新率",
    "300Hz 触控采样率",
    "前后真色彩摄像头",
    "200MP RYYB 1/1.28 吋主摄（OIS）",
    "50MP RYYB 潜望长焦（OIS）",
    "超级微距",
    "EMUI 16"
   ],
   "ai_features": [
    "AI 构图 (AI Composition)",
    "AI 动态 (AI Move)",
    "AI 消除 (AI Remove)",
    "AI 去反光 (AI De-glare)",
    "AI 最佳表情 (AI Best Expression)",
    "AI 图像防抖 (AIS)"
   ],
   "sources": [
    "https://consumer.huawei.com/my/phones/nova16s-pro/specs/",
    "https://www.lowyat.net/2026/409635/huawei-nova-16s-launch-malaysia/",
    "https://consumer.huawei.com/my/offer/phones/nova16s-buy/"
   ]
  },
  {
   "id": "huawei-nova-16s",
   "category": "phone",
   "brand": "Huawei",
   "model": "nova 16s",
   "launch_my": "2026-11-19",
   "price_myr": 1999,
   "status": "在售",
   "image": "img/phone/huawei-nova-16s.png",
   "price_note": "华为官网现价 RM1,999（12+256GB，原价 RM2,599，优惠至 1 月 31 日）",
   "variants": [
    {
     "label": "12+256GB",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_myr": 1999,
     "price_old": 2599,
     "price_date": "2026-11-20",
     "promo_until": "2027-01-31"
    }
   ],
   "specs": {
    "display_size_in": 6.68,
    "display_type": "OLED",
    "resolution": "2800×1280",
    "refresh_hz": 120,
    "chipset": "Kirin 8020",
    "ram_gb": 12,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "tele_mp": 50,
    "zoom_x": 3.3,
    "front_mp": 50,
    "battery_mah": 7000,
    "wired_w": 100,
    "weight_g": 199,
    "thickness_mm": 7.3,
    "ip": null,
    "os": "EMUI 16",
    "dimming": "PWM 2160Hz",
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "300Hz 触控采样率",
    "P3 广色域",
    "真色彩摄像头",
    "50MP RYYB 潜望长焦（OIS）",
    "Wi-Fi 7",
    "双频 GPS",
    "NFC",
    "Histen 音效"
   ],
   "ai_features": [
    "AI 构图 (AI Composition)",
    "AI 动态 (AI Move)",
    "AI 消除 (AI Remove)",
    "AI 去反光 (AI De-glare)",
    "AI 最佳表情 (AI Best Expression)",
    "AI 图像防抖 (AIS)"
   ],
   "sources": [
    "https://consumer.huawei.com/my/phones/nova16s/specs/",
    "https://www.lowyat.net/2026/409635/huawei-nova-16s-launch-malaysia/",
    "https://consumer.huawei.com/my/offer/phones/nova16s-buy/"
   ]
  },
  {
   "id": "poco-x8s",
   "category": "phone",
   "brand": "POCO",
   "model": "POCO X8s",
   "launch_my": "2026-11-10",
   "price_myr": 1599,
   "status": "在售",
   "price_note": "mi.com 官网现价 RM1,599（8+256GB，原价 RM1,699） / RM1,799（12+512GB，原价 RM1,899）",
   "variants": [
    {
     "label": "8+256GB",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_myr": 1599,
     "price_date": "2027-01-01",
     "price_old": 1699
    },
    {
     "label": "12+512GB",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_myr": 1799,
     "price_date": "2026-11-27",
     "price_old": 1899
    }
   ],
   "specs": {
    "display_size_in": 6.35,
    "display_type": "AMOLED",
    "resolution": "2656×1220",
    "refresh_hz": 120,
    "brightness_nits": 3500,
    "chipset": "Snapdragon 7 Gen 4",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "tele_mp": 50,
    "zoom_x": null,
    "front_mp": 20,
    "battery_mah": 6330,
    "wired_w": 100,
    "wireless_w": null,
    "weight_g": 187,
    "thickness_mm": 8.06,
    "ip": "IP68",
    "os": "Xiaomi HyperOS 3",
    "update_years": null,
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "游戏加速 (Game Turbo)",
    "增强触控（最高 480Hz 触控采样）",
    "视频提词器",
    "运动追踪对焦",
    "文档模式",
    "语音快门",
    "手掌快门"
   ],
   "ai_features": [
    "AI 人脸解锁"
   ],
   "sources": [
    "https://www.mi.com/my/product/poco-x8s/buy/",
    "https://www.po.co/global/product/poco-x8s/",
    "https://www.lowyat.net/2026/409362/poco-x8s-malaysia-snapdragon-7-gen-4/",
    "https://productnation.co/my/32282/poco-x8s-malaysia-price-pp5N/",
    "https://nanoreview.net/en/phone/xiaomi-poco-x8s"
   ],
   "image": "img/phone/poco-x8s.png"
  },
  {
   "id": "redmagic-12-pro",
   "category": "phone",
   "brand": "RedMagic",
   "model": "RedMagic 12 Pro",
   "launch_my": "2026-11-10",
   "price_myr": 4499,
   "status": "在售",
   "price_note": "REDMAGIC 大马官方商店首发优惠（减 RM500）已于 12 月 25 日结束，现恢复 RM4,499（12+256GB）/ RM4,999（16+512GB）/ RM5,899（16+1TB）",
   "variants": [
    {
     "label": "12+256GB",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_myr": 4499,
     "price_date": "2026-12-26"
    },
    {
     "label": "16+512GB",
     "ram_gb": 16,
     "storage_gb": 512,
     "price_myr": 4999,
     "price_date": "2026-12-26"
    },
    {
     "label": "16+1TB",
     "ram_gb": 16,
     "storage_gb": 1024,
     "price_myr": 5899,
     "price_date": "2026-12-26"
    }
   ],
   "specs": {
    "display_size_in": 6.85,
    "display_type": "BOE X11 OLED",
    "resolution": "2688×1216",
    "refresh_hz": 185,
    "brightness_nits": 5000,
    "chipset": "Snapdragon 8 Elite Extreme Gen 6",
    "ram_gb": 16,
    "storage_gb": 1024,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": null,
    "zoom_x": null,
    "front_mp": 16,
    "battery_mah": 8400,
    "wired_w": 120,
    "wireless_w": 80,
    "weight_g": 223,
    "thickness_mm": 8.55,
    "ip": "IP68 / IP69",
    "os": "REDMAGIC OS 12（Android 17）",
    "update_years": null,
    "dimming": "DC 调光",
    "cooling": "内置主动散热风扇",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "SGS 认证"
   },
   "features": [
    "旁路充电（边玩边充）"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lowyat.net/2026/409366/redmagic-12-pro-malaysia-10-november/",
    "https://nanoreview.net/en/phone/zte-nubia-red-magic-12-pro",
    "https://my.redmagic.gg/pages/redmagic-12-pro-specification",
    "https://global.redmagic.gg/pages/redmagic-12-pro-specs",
    "https://my.redmagic.gg/products/redmagic-12-pro"
   ],
   "image": "img/phone/redmagic-12-pro.png"
  },
  {
   "id": "honor-magic9-pro-max",
   "category": "phone",
   "brand": "Honor",
   "model": "Magic9 Pro Max",
   "launch_my": "2026-12-04",
   "price_myr": 5699,
   "status": "在售",
   "price_note": "官网标价 RM5,999（12+512GB，单一版本），结账用 RM300 优惠券后 RM5,699；1 月 1 日查仍可领取，官网未标明新截止日期",
   "specs": {
    "display_size_in": 6.8,
    "display_type": "OLED",
    "resolution": "2868×1320",
    "refresh_hz": 120,
    "brightness_nits": 10000,
    "chipset": "Snapdragon 8 Elite Extreme Gen 6",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 200,
    "ultrawide_mp": 50,
    "tele_mp": 200,
    "zoom_x": 3.5,
    "front_mp": 55,
    "battery_mah": 8000,
    "wired_w": 100,
    "wireless_w": 80,
    "weight_g": 233,
    "thickness_mm": 8.59,
    "ip": "IP68/IP69/IP69K",
    "os": "MagicOS 11 (Android 17)",
    "update_years": 7,
    "dimming": "PWM 4320Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": "TÜV 莱茵全周期护眼"
   },
   "features": [
    "硅碳电池",
    "ARRI CINEMA 电影影像（ARRI LogC3 录制、87 款 ARRI Looks）",
    "荣耀影像芯片 H1",
    "定向收音麦克风（四种录音模式）",
    "荣耀抗刮纳米晶盾",
    "C3 射频增强芯片",
    "与 iPhone 互传文件、连接 Apple Watch 与 AirPods",
    "Insta360 一键传输",
    "专业影像套件（增距镜 G200 / G500、SmallRig 视频套件，另购）"
   ],
   "ai_features": [
    "AI 键",
    "AI 记忆（双击保存视频精彩片段）",
    "AI 深度伪造检测",
    "AI 声音克隆检测"
   ],
   "sources": [
    "https://www.lowyat.net/2026/409208/honor-magic9-pro-max-malaysia/",
    "https://www.gsmarena.com/honor_magic9_pro_max-14940.php",
    "https://nanoreview.net/en/phone/honor-magic-9-pro-max",
    "https://www.fonearena.com/blog/493508/honor-magic-9-pro-max-price-specifications-magic-9-magic-9-super-edition.html",
    "https://www.honor.com/my/phones/rm300-online-early-bird-special/",
    "https://productnation.co/my/32333/honor-magic9-pro-max-malaysia-rm300-deposit-early-bird-oe2E/",
    "https://soyacincau.com/2026/11/24/honor-magic-9-pro-max-malaysia-launch-preorder-pricing-specs/",
    "https://www.honor.com/my/phones/honor-magic9-pro-max/spec/",
    "https://www.honor.com/my/phones/honor-magic9-pro-max/buy/",
    "https://technave.com/gadget/HONOR-Magic9-Pro-Max-Malaysia-launch-Dual-200MP-ARRI-cameras-and-an-8-000mAh-battery-starting-at-RM5-999-47853.html",
    "https://www.honor.com/my/phones/honor-magic9-pro-max/buy/"
   ],
   "image": "img/phone/honor-magic9-pro-max.png",
   "variants": [
    {
     "label": "12+512GB",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_myr": 5699,
     "price_old": 5999,
     "price_date": "2026-12-06"
    }
   ]
  },
  {
   "id": "iqoo-16",
   "category": "phone",
   "brand": "iQOO",
   "model": "iQOO 16",
   "launch_my": "2026-12-08",
   "price_myr": 5499,
   "status": "在售",
   "price_note": "vivo 官网现价 RM5,499（12+256GB，原价 RM5,799，优惠至 1 月 5 日） / RM5,899（12+512GB，原价 RM6,199，优惠至 1 月 5 日） / RM6,599（16+512GB）；优惠只限部分颜色，其余颜色为原价",
   "specs": {
    "display_size_in": 6.85,
    "display_type": "2K LTPO AMOLED",
    "resolution": "3168×1440",
    "refresh_hz": 165,
    "brightness_nits": 10000,
    "chipset": "Snapdragon 8 Elite Extreme Gen 6",
    "ram_gb": 16,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": 50,
    "zoom_x": 3,
    "front_mp": 32,
    "battery_mah": 8300,
    "wired_w": 100,
    "wireless_w": 40,
    "weight_g": 222.5,
    "thickness_mm": 8.3,
    "ip": "IP68 · IP69",
    "os": "OriginOS 7",
    "update_years": 5,
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null,
    "antutu": 4690000
   },
   "features": [
    "直驱供电（游戏时绕过电池）",
    "5000Hz 触控采样"
   ],
   "ai_features": [
    "AI 日程提醒 (AI Next Up)",
    "AI 录音转写与摘要 (AI Recorder)",
    "AI 智能接听与通话摘要",
    "AI 视觉特效",
    "AI 动态小组件"
   ],
   "sources": [
    "https://www.lowyat.net/2026/406099/iqoo-16-launch-malaysia/",
    "https://soyacincau.com/2026/09/30/iqoo-16-launched-with-snapdragon-8-elite-extreme-gen-6-chipset-165hz-refresh-rate-and-8400mah-battery/amp/",
    "https://www.fonearena.com/blog/493703/iqoo-16-price-specifications.html/amp",
    "https://nanoreview.net/en/phone/vivo-iqoo-16",
    "https://shop.vivo.com/my/product/2787",
    "https://www.lowyat.net/2026/411198/iqoo-16-series-launches-in-malaysia-retails-from-rm3099/",
    "https://www.iqoo.com/my/products/iqoo-16"
   ],
   "image": "img/phone/iqoo-16.png",
   "variants": [
    {
     "label": "12+256GB",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_myr": 5499,
     "price_date": "2026-12-18",
     "price_old": 5799,
     "promo_until": "2027-01-05"
    },
    {
     "label": "12+512GB",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_myr": 5899,
     "price_date": "2026-12-18",
     "price_old": 6199,
     "promo_until": "2027-01-05"
    },
    {
     "label": "16+512GB",
     "ram_gb": 16,
     "storage_gb": 512,
     "price_myr": 6599,
     "price_date": "2027-01-01"
    }
   ]
  },
  {
   "id": "iqoo-16s",
   "category": "phone",
   "brand": "iQOO",
   "model": "iQOO 16s",
   "launch_my": "2026-12-08",
   "price_myr": 2999,
   "status": "在售",
   "price_note": "vivo 官网现价 RM2,999（8+256GB，原价 RM3,199，优惠至 1 月 5 日） / RM3,399（12+256GB，原价 RM3,499，优惠至 1 月 5 日）；优惠只限部分颜色，其余颜色为原价",
   "variants": [
    {
     "label": "8+256GB",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_myr": 2999,
     "price_date": "2026-12-18",
     "price_old": 3199,
     "promo_until": "2027-01-05"
    },
    {
     "label": "12+256GB",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_myr": 3399,
     "price_date": "2026-12-18",
     "price_old": 3499,
     "promo_until": "2027-01-05"
    }
   ],
   "specs": {
    "display_size_in": 6.59,
    "display_type": "AMOLED",
    "resolution": "2750×1260",
    "refresh_hz": 144,
    "brightness_nits": 5000,
    "chipset": "Snapdragon 8s Gen 4",
    "antutu": 2370000,
    "ram_gb": 12,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "tele_mp": 50,
    "zoom_x": 3,
    "front_mp": 32,
    "battery_mah": 7650,
    "wired_w": 90,
    "wireless_w": null,
    "weight_g": 206,
    "thickness_mm": 7.99,
    "ip": "IP68 · IP69",
    "os": "OriginOS 7",
    "update_years": 5,
    "dimming": null,
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": "SGS 五星抗摔认证 · SGS 低蓝光认证"
   },
   "features": [
    "1.5K 144Hz 护眼屏",
    "3 倍潜望式长焦",
    "BlueVolt 蓝海电池",
    "90W 闪充"
   ],
   "ai_features": [
    "AI 日程提醒 (AI Next Up)",
    "AI 录音转写与摘要 (AI Recorder)",
    "AI 跨应用拖放",
    "AI 搜索",
    "AI 动态小组件",
    "AI 萌宠桌面伙伴 (AI Pet Pals)"
   ],
   "sources": [
    "https://shop.vivo.com/my/product/2788",
    "https://shop.vivo.com/my/product/2786",
    "https://www.lowyat.net/2026/410173/iqoo-16s-sirim-snapdragon-8s-gen-4-soc/",
    "https://www.lowyat.net/2026/411198/iqoo-16-series-launches-in-malaysia-retails-from-rm3099/",
    "https://nanoreview.net/en/phone/vivo-iqoo-16s",
    "https://www.iqoo.com/my/products/iqoo-16s"
   ],
   "image": "img/phone/iqoo-16s.png"
  },
  {
   "id": "vivo-x500-pro",
   "category": "phone",
   "brand": "vivo",
   "model": "X500 Pro",
   "launch_my": "2026-10-27",
   "price_myr": 5399,
   "status": "在售",
   "price_note": "vivo 官网优惠价 RM5,399 至 1 月 3 日，划线价 RM5,999（此前售 RM5,799）",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 5399,
     "price_date": "2026-12-27",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_old": 5999,
     "promo_until": "2027-01-03"
    }
   ],
   "specs": {
    "display_size_in": 6.36,
    "display_type": "ZEISS Master Color LTPO AMOLED",
    "resolution": "2660×1216",
    "refresh_hz": 144,
    "brightness_nits": 4500,
    "chipset": "Dimensity 9600 Pro",
    "ram_gb": 12,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": 64,
    "zoom_x": 3.5,
    "front_mp": 50,
    "battery_mah": 6510,
    "wired_w": 90,
    "wireless_w": 40,
    "weight_g": 192,
    "thickness_mm": 8.12,
    "ip": "IP68 · IP69",
    "os": "OriginOS 7",
    "update_years": null,
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "ZEISS 蔡司 APO 长焦人像",
    "8K 视频录制",
    "超声波指纹",
    "红外遥控",
    "IP68 · IP69 防尘防水"
   ],
   "ai_features": [
    "Gemini",
    "圈选即搜 (Circle to Search)",
    "AI 消除 (AI Erase)",
    "AI 照片增强",
    "AI 通话 / 录音转写"
   ],
   "sources": [
    "https://www.lowyat.net/2026/408514/vivo-x500-series-launch-malaysia/",
    "https://productnation.co/my/32210/vivo-x500-series-malaysia-sale-price-Py7N/",
    "https://propakistani.pk/2026/09/22/vivo-x500-pro-series-launches-with-mediateks-first-2nm-dimensity-chip-and-200mp-zoom-lens/",
    "https://www.vivo.com/my/products/x500-pro",
    "https://nanoreview.net/en/phone/vivo-x500-pro"
   ],
   "image": "img/phone/vivo-x500-pro.png"
  },
  {
   "id": "vivo-x500",
   "category": "phone",
   "brand": "vivo",
   "model": "X500",
   "launch_my": "2026-10-27",
   "price_myr": 4499,
   "status": "在售",
   "price_note": "vivo 官网优惠价至 1 月 3 日，之后恢复 RM4,699（12+256GB）/ RM5,299（12+512GB）",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 4499,
     "price_date": "2026-12-27",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_old": 4699,
     "promo_until": "2027-01-03"
    },
    {
     "label": "12+512GB",
     "price_myr": 5099,
     "price_date": "2026-12-27",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_old": 5299,
     "promo_until": "2027-01-03"
    }
   ],
   "specs": {
    "display_size_in": 6.59,
    "display_type": "ZEISS Master Color AMOLED",
    "resolution": "2750×1260",
    "refresh_hz": 144,
    "brightness_nits": null,
    "chipset": "Dimensity 9600M",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": 64,
    "zoom_x": 3,
    "front_mp": 50,
    "battery_mah": 7500,
    "wired_w": 90,
    "wireless_w": 40,
    "weight_g": 211,
    "thickness_mm": 8.15,
    "ip": "IP68 · IP69",
    "os": "OriginOS 7",
    "update_years": null,
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "对称立体声双扬声器",
    "certs": null
   },
   "features": [
    "8K 视频录制",
    "超声波指纹",
    "红外遥控",
    "USB 3.2",
    "IP68 · IP69 防尘防水"
   ],
   "ai_features": [
    "Gemini",
    "圈选即搜 (Circle to Search)",
    "AI 消除 (AI Erase)",
    "AI 照片增强"
   ],
   "sources": [
    "https://www.lowyat.net/2026/408514/vivo-x500-series-launch-malaysia/",
    "https://hitechcentury.com/?p=100246",
    "https://unbox.ph/?p=267736",
    "https://www.vivo.com/my/products/x500",
    "https://nanoreview.net/en/phone/vivo-x500"
   ],
   "image": "img/phone/vivo-x500.png"
  },
  {
   "id": "oppo-find-x10",
   "category": "phone",
   "brand": "OPPO",
   "model": "Find X10",
   "launch_my": "2026-10",
   "price_myr": 4799,
   "status": "在售",
   "price_note": "OPPO 官网限时优惠：12+256GB RM4,799（原价 RM4,999）、12+512GB RM5,299（原价 RM5,599），官网未标明截止日期",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 4799,
     "price_date": "2026-12-10",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_old": 4999
    },
    {
     "label": "12+512GB",
     "price_myr": 5299,
     "price_date": "2026-12-10",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_old": 5599
    }
   ],
   "specs": {
    "display_size_in": 6.59,
    "display_type": "AMOLED",
    "resolution": "2768×1272",
    "refresh_hz": 144,
    "brightness_nits": 2000,
    "chipset": "Dimensity 9600M",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 200,
    "ultrawide_mp": 50,
    "tele_mp": 200,
    "front_mp": 50,
    "zoom_x": 2.8,
    "battery_mah": 8000,
    "wired_w": 80,
    "weight_g": 216,
    "thickness_mm": 8.35,
    "ip": "IP69",
    "dimming": "PWM 3840Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": "SGS 五星认证"
   },
   "features": [
    "触控采样率最高 288Hz",
    "屏幕瞬时采样率 1000Hz",
    "新一代 X 轴线性马达",
    "LUMO 真像引擎",
    "OSee",
    "碰一碰分享",
    "慢动作",
    "长曝光",
    "贴纸",
    "XPAN 模式",
    "3D 极冷散热系统",
    "NFC"
   ],
   "ai_features": [
    "AI 网络加速 (LinkBoost)",
    "AI 智慧导航 (Mind Pilot)",
    "AI 照片助手",
    "AI 智慧建议 (Mind Suggest)",
    "AI 耳机实时同传",
    "AI 自适应护眼"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-find-x/find-x10/",
    "https://nanoreview.net/en/phone/oppo-find-x10",
    "https://www.oppo.com/my/articles/find-x10-series/best-premium-flagship-smartphones/"
   ],
   "image": "img/phone/oppo-find-x10.png"
  },
  {
   "id": "oppo-find-x10-pro-max",
   "category": "phone",
   "brand": "OPPO",
   "model": "Find X10 Pro Max",
   "launch_my": "2026-10",
   "price_myr": 6699,
   "status": "在售",
   "price_note": "OPPO 官网现价 RM6,699（16+512GB，划线价 RM6,999）；12.12 Mega Sale 原定 12 月 15 日结束，官网目前仍显示此价，未标明新截止日期",
   "variants": [
    {
     "label": "16+512GB",
     "price_myr": 6699,
     "price_date": "2026-12-10",
     "ram_gb": 16,
     "storage_gb": 512,
     "price_old": 6999
    }
   ],
   "specs": {
    "display_size_in": 6.78,
    "display_type": "AMOLED",
    "resolution": "2772×1272",
    "refresh_hz": 144,
    "brightness_nits": 2000,
    "chipset": "Dimensity 9600 Pro",
    "ram_gb": 16,
    "storage_gb": 512,
    "main_cam_mp": 200,
    "ultrawide_mp": 200,
    "tele_mp": 200,
    "front_mp": 50,
    "zoom_x": 3,
    "battery_mah": 8000,
    "wired_w": 80,
    "weight_g": 233,
    "thickness_mm": 8.4,
    "dimming": "PWM 3840Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "对称立体声双扬声器",
    "certs": "SGS 五星认证"
   },
   "features": [
    "触控采样率最高 288Hz",
    "屏幕瞬时采样率 1000Hz",
    "超级仿生振感马达",
    "LUMO 真彩引擎",
    "OSee",
    "碰一碰分享",
    "慢动作",
    "长曝光",
    "贴纸",
    "XPAN 模式",
    "3D 极冷散热系统",
    "NFC"
   ],
   "ai_features": [
    "AI 网络加速 (LinkBoost)",
    "AI 智慧导航 (Mind Pilot)",
    "AI 照片助手",
    "AI 智慧建议 (Mind Suggest)",
    "AI 耳机实时同传",
    "AI 自适应护眼"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-find-x/find-x10-pro-max/",
    "https://nanoreview.net/en/phone/oppo-find-x10-pro-max",
    "https://www.oppo.com/my/articles/find-x10-series/best-premium-flagship-smartphones/"
   ],
   "image": "img/phone/oppo-find-x10-pro-max.png"
  },
  {
   "id": "poco-c95-pro",
   "category": "phone",
   "brand": "POCO",
   "model": "C95 Pro",
   "launch_my": "2026-10",
   "price_myr": 799,
   "status": "在售",
   "image": "img/phone/poco-c95-pro.png",
   "price_note": "mi.com 官网现价 RM799（6+128GB，原价 RM999） / RM979（8+256GB，原价 RM1,199）",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 799,
     "price_old": 999,
     "price_date": "2027-01-02",
     "ram_gb": 6,
     "storage_gb": 128
    },
    {
     "label": "8+256GB",
     "price_myr": 979,
     "price_old": 1199,
     "price_date": "2027-01-02",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "resolution": "1600×720",
    "refresh_hz": 120,
    "brightness_nits": 825,
    "chipset": "Helio G91-Ultra",
    "ram_gb": 8,
    "storage_gb": 256,
    "ultrawide_mp": null,
    "front_mp": 8,
    "battery_mah": 7500,
    "wired_w": 45,
    "weight_g": 232,
    "thickness_mm": 8.8,
    "ip": "IP64",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好",
    "main_cam_mp": 50
   },
   "features": [
    "触控采样率最高 240Hz",
    "小米超级岛 (HyperIsland)",
    "胶片相机",
    "HDR 模式",
    "夜景模式",
    "人像模式",
    "DC 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 人脸解锁"
   ],
   "sources": [
    "https://www.mi.com/my/product/poco-c95-pro/specs/"
   ]
  },
  {
   "id": "redmi-17c-5g",
   "category": "phone",
   "brand": "Redmi",
   "model": "REDMI 17C 5G",
   "launch_my": "2026-10",
   "price_myr": 849,
   "status": "在售",
   "image": "img/phone/redmi-17c-5g.png",
   "price_note": "mi.com 现价 RM849，划线价 RM1,099",
   "variants": [
    {
     "label": "4+128GB",
     "price_myr": 849,
     "price_date": "2026-12-01",
     "ram_gb": 4,
     "storage_gb": 128,
     "price_old": 1099
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "resolution": "1600×720",
    "refresh_hz": 120,
    "brightness_nits": 810,
    "chipset": "Dimensity 6300",
    "antutu": 530000,
    "ram_gb": 4,
    "storage_gb": 128,
    "ultrawide_mp": null,
    "front_mp": 8,
    "battery_mah": 6000,
    "wired_w": 33,
    "weight_g": 211,
    "thickness_mm": 8.05,
    "ip": "IP64",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": null,
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好",
    "main_cam_mp": 50
   },
   "features": [
    "阅读模式",
    "触控采样率最高 240Hz",
    "现代设计",
    "智能充电引擎",
    "48 个月如新流畅体验",
    "湿手触控技术 2.0",
    "侧边指纹解锁",
    "HDR 模式",
    "夜景模式",
    "人像模式",
    "延时摄影",
    "DC 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 人脸解锁",
    "Google Gemini",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://www.mi.com/my/product/redmi-17c-5g/specs/"
   ]
  },
  {
   "id": "samsung-galaxy-a18",
   "category": "phone",
   "brand": "Samsung",
   "model": "Galaxy A18",
   "launch_my": "2026-10",
   "price_myr": 1069,
   "status": "在售",
   "image": "img/phone/samsung-galaxy-a18.png",
   "price_note": "三星官网 1 月 2 日起调高售价：6+128GB RM1,409（此前官网标价 RM1,199）、4+64GB RM1,069（此前官网标价 RM999）",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 1409,
     "price_date": "2027-01-02",
     "ram_gb": 6,
     "storage_gb": 128
    },
    {
     "label": "4+64GB",
     "ram_gb": 4,
     "storage_gb": 64,
     "price_myr": 1069,
     "price_date": "2027-01-02"
    }
   ],
   "specs": {
    "display_size_in": 6.7,
    "display_type": "Super AMOLED",
    "resolution": "2340×1080",
    "refresh_hz": 90,
    "chipset": "Exynos 1610",
    "ram_gb": 6,
    "storage_gb": 128,
    "ultrawide_mp": 5,
    "front_mp": 13,
    "battery_mah": 5000,
    "wired_w": 25,
    "weight_g": 196,
    "thickness_mm": 7.7,
    "ip": "IP64",
    "dimming": null,
    "cooling": null,
    "speakers": "单扬声器 · Dolby Atmos",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "6 次系统升级与安全更新",
    "快速分享 (Quick Share)",
    "NFC"
   ],
   "ai_features": [
    "圈选即搜 (Circle to Search)",
    "Google Gemini"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/samsung-galaxy-a18-4g",
    "https://www.samsung.com/my/smartphones/galaxy-a/galaxy-a18-black-128gb-sm-a185gzklxme/"
   ]
  },
  {
   "id": "vivo-x-fold6",
   "category": "phone",
   "brand": "vivo",
   "model": "X Fold6",
   "launch_my": "2026-10-28",
   "price_myr": 8299,
   "status": "在售",
   "image": "img/phone/vivo-x-fold6.png",
   "price_note": "vivo 官网现价 RM8,299（12+512GB，原价 RM8,699）",
   "variants": [
    {
     "label": "12+512GB",
     "price_myr": 8299,
     "price_date": "2026-12-29",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_old": 8699
    }
   ],
   "specs": {
    "display_size_in": 8.02,
    "display_type": "LTPO AMOLED",
    "resolution": "2504×2312",
    "refresh_hz": 120,
    "brightness_nits": 5000,
    "chipset": "Dimensity 9500 Super Edition",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 200,
    "ultrawide_mp": 50,
    "tele_mp": 50,
    "front_mp": 20,
    "zoom_x": 3,
    "battery_mah": 6900,
    "wired_w": 80,
    "wireless_w": 40,
    "weight_g": 228,
    "cover_size_in": 6.51,
    "cover_type": "LTPO AMOLED · 2528×1120",
    "thickness_folded_mm": 9.4,
    "thickness_unfolded_mm": 4.4,
    "thickness_mm": null,
    "thickness_note": "黑色 9.4 / 4.4 mm、228 g · 蓝色 9.9 / 4.8 mm、235 g",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "双屏指纹识别",
    "红外遥控",
    "风光与夜景",
    "快照",
    "超清文档",
    "全景",
    "DC 调光 · 1920Hz / 2160Hz PWM",
    "NFC"
   ],
   "ai_features": [
    "AI 创作 · 后置广角镜头",
    "AI 创作 · 后置潜望镜头",
    "AI 智能拖放",
    "原子桌面 AI 意图推荐",
    "AI 意图分屏",
    "V-Recorder AI 录音伙伴",
    "AI 发言人识别与摘要",
    "AI 实时字幕",
    "AI 文件管理",
    "AI 桌面模式",
    "蔡司 AI 影像算法",
    "AI 人像追焦",
    "AI 舞台模式",
    "AI 超长焦增强"
   ],
   "sources": [
    "https://www.lowyat.net/2026/408574/vivo-x-fold6-malaysia-launch/",
    "https://ecentral.my/vivo-x-fold6",
    "https://www.vivo.com/my/products/x-fold6",
    "https://nanoreview.net/en/phone/vivo-x-fold6",
    "https://soyacincau.com/2026/12/06/vivo-x-fold-6-malaysia-launch-price-specs/"
   ]
  },
  {
   "id": "vivo-x500-pro-max",
   "category": "phone",
   "brand": "vivo",
   "model": "X500 Pro Max",
   "launch_my": "2026-11-03",
   "price_myr": 5799,
   "status": "在售",
   "price_note": "vivo 官网优惠价 RM5,799（12+256GB）/ RM6,399（12+512GB）至 1 月 3 日，划线价 RM6,399 / RM6,999",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 5799,
     "price_date": "2026-12-27",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_old": 6399,
     "promo_until": "2027-01-03"
    },
    {
     "label": "12+512GB",
     "price_myr": 6399,
     "price_date": "2026-12-27",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_old": 6999,
     "promo_until": "2027-01-03"
    }
   ],
   "specs": {
    "display_size_in": 6.85,
    "display_type": "LTPO AMOLED",
    "resolution": "3168×1440",
    "refresh_hz": 144,
    "brightness_nits": 4500,
    "chipset": "Dimensity 9600 Pro",
    "ram_gb": 12,
    "storage_gb": 512,
    "ultrawide_mp": 50,
    "tele_mp": 200,
    "front_mp": 50,
    "battery_mah": 7800,
    "wired_w": 90,
    "wireless_w": 40,
    "weight_g": 225,
    "thickness_mm": 7.95,
    "ip": "IP69",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "后置主摄直播",
    "瞬间",
    "超清文档",
    "舞台",
    "VC 液冷散热 5500mm²",
    "NFC"
   ],
   "ai_features": [
    "AI 创作",
    "超级舞台追焦与自动取景",
    "AI 2 亿像素超清模式与多镜头插值",
    "AI 30–400 倍超级长焦抓拍",
    "电影工坊 AI 运镜",
    "一键智能剪辑与高光集锦",
    "蓝心大模型 AI 消除",
    "Jovi AI Pro 任务自动化",
    "AI 速记与文档扫描",
    "AI 录音与动态转写",
    "跨应用 AI 搜索",
    "AI 智能通话助手与通话摘要",
    "AI 互动萌宠主题",
    "AI 流体折射壁纸"
   ],
   "sources": [
    "https://www.lowyat.net/2026/408514/vivo-x500-series-launch-malaysia/",
    "https://productnation.co/my/32210/vivo-x500-series-malaysia-sale-price-Py7N/",
    "https://www.vivo.com/my/products/x500-pro-max",
    "https://nanoreview.net/en/phone/vivo-x500-pro-max"
   ],
   "image": "img/phone/vivo-x500-pro-max.png"
  },
  {
   "id": "iphone-18-pro-max",
   "category": "phone",
   "brand": "Apple",
   "model": "iPhone 18 Pro Max",
   "launch_my": "2026-09-18",
   "price_myr": 5999,
   "status": "在售",
   "price_note": "256GB RM5,999 · 512GB RM6,999 · 1TB RM8,999 · 2TB RM11,999",
   "variants": [
    {
     "label": "256GB",
     "price_myr": 5999,
     "storage_gb": 256
    },
    {
     "label": "512GB",
     "price_myr": 6999,
     "storage_gb": 512
    },
    {
     "label": "1TB",
     "price_myr": 8999,
     "storage_gb": 1024
    },
    {
     "label": "2TB",
     "price_myr": 11999,
     "storage_gb": 2048
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "display_type": "Super Retina XDR OLED",
    "resolution": "2868×1320",
    "refresh_hz": 120,
    "brightness_nits": 3000,
    "chipset": "A20 Pro",
    "ram_gb": null,
    "storage_gb": 2048,
    "main_cam_mp": 48,
    "ultrawide_mp": 48,
    "tele_mp": 48,
    "zoom_x": null,
    "front_mp": 18,
    "battery_mah": null,
    "wired_w": null,
    "wireless_w": 25,
    "weight_g": 249,
    "thickness_mm": 8.75,
    "ip": "IP68",
    "os": "iOS 27",
    "update_years": null,
    "dimming": null,
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "紧急 SOS",
    "车祸检测",
    "查找 (Find My)",
    "双 eSIM",
    "灵动岛同时显示 3 个实时活动",
    "Apple Pay",
    "双重捕获 (Dual Capture)",
    "音频混合 (Audio Mix)"
   ],
   "ai_features": [
    "Apple 智能 (Apple Intelligence)",
    "Siri AI",
    "视觉智能 (Visual Intelligence)",
    "空间重构 (Spatial Reframing)",
    "扩展 (Extend)",
    "清除 (Clean Up)",
    "图乐园 (Image Playground)",
    "智能照片编辑工具",
    "快捷指令 AFM 3 云端模型"
   ],
   "sources": [
    "https://www.apple.com/my/iphone-18-pro/specs/",
    "https://www.apple.com/my/iphone-18-pro/",
    "https://www.cinch.my/blogs/iph-18-my",
    "https://nanoreview.net/en/phone/apple-iphone-18-pro-max"
   ],
   "image": "img/phone/iphone-18-pro-max.png"
  },
  {
   "id": "iphone-18-pro",
   "category": "phone",
   "brand": "Apple",
   "model": "iPhone 18 Pro",
   "launch_my": "2026-09-18",
   "price_myr": 5499,
   "status": "在售",
   "price_note": "256GB 起 RM5,499",
   "specs": {
    "display_size_in": 6.3,
    "display_type": "Super Retina XDR OLED",
    "resolution": "2622×1206",
    "refresh_hz": 120,
    "brightness_nits": 3000,
    "chipset": "A20 Pro",
    "ram_gb": null,
    "storage_gb": 2048,
    "main_cam_mp": 48,
    "ultrawide_mp": 48,
    "tele_mp": 48,
    "zoom_x": null,
    "front_mp": 18,
    "battery_mah": null,
    "wired_w": null,
    "wireless_w": 25,
    "weight_g": 211,
    "thickness_mm": 8.75,
    "ip": "IP68",
    "os": "iOS 27",
    "update_years": null,
    "dimming": "PWM 60Hz",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "紧急 SOS",
    "车祸检测",
    "查找 (Find My)",
    "双 eSIM",
    "灵动岛同时显示 3 个实时活动",
    "Apple Pay",
    "双重捕获 (Dual Capture)",
    "音频混合 (Audio Mix)"
   ],
   "ai_features": [
    "Apple 智能 (Apple Intelligence)",
    "Siri AI",
    "视觉智能 (Visual Intelligence)",
    "空间重构 (Spatial Reframing)",
    "扩展 (Extend)",
    "清除 (Clean Up)",
    "图乐园 (Image Playground)",
    "智能照片编辑工具",
    "快捷指令 AFM 3 云端模型"
   ],
   "sources": [
    "https://www.apple.com/my/iphone-18-pro/specs/",
    "https://www.apple.com/my/iphone-18-pro/",
    "https://www.cinch.my/blogs/iph-18-my",
    "https://nanoreview.net/en/phone/apple-iphone-18-pro"
   ],
   "image": "img/phone/iphone-18-pro.png"
  },
  {
   "id": "honor-600s-5g",
   "category": "phone",
   "brand": "Honor",
   "model": "600S 5G",
   "launch_my": "2026-09",
   "price_myr": 1299,
   "status": "在售",
   "image": "img/phone/honor-600s-5g.png",
   "price_note": "",
   "variants": [
    {
     "label": "4+256GB",
     "price_myr": 1299,
     "price_old": 1398,
     "price_date": "2026-11-20",
     "ram_gb": 4,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.872,
    "display_type": "TFT LCD",
    "resolution": "1592×720",
    "refresh_hz": 120,
    "brightness_nits": 1020,
    "chipset": "Snapdragon 4 Gen4",
    "antutu": 610000,
    "ram_gb": 4,
    "storage_gb": 256,
    "ultrawide_mp": null,
    "front_mp": 5,
    "battery_mah": 8100,
    "wired_w": 45,
    "weight_g": 216.5,
    "thickness_mm": 8.3,
    "ip": "IP69K",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "双扬声器 · 400% 音量",
    "certs": "SGS 五星抗摔认证 · SGS 五星品质性能认证",
    "main_cam_mp": 50
   },
   "features": [
    "一键除尘排水",
    "湿手触控增强",
    "水下拍照模式",
    "低蓝光模式",
    "深色模式",
    "延时摄影",
    "慢动作",
    "Hi-Res",
    "专业模式",
    "动态调光 · DC 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 键"
   ],
   "sources": [
    "https://www.honor.com/my/phones/honor-600s-5g/"
   ]
  },
  {
   "id": "honor-x5d",
   "category": "phone",
   "brand": "Honor",
   "model": "X5d",
   "launch_my": "2026-09",
   "price_myr": 499,
   "status": "在售",
   "image": "img/phone/honor-x5d.png",
   "price_note": "官网目前显示「到货通知」（缺货）",
   "variants": [
    {
     "label": "4+64GB",
     "price_myr": 499,
     "price_date": "2026-09-14",
     "ram_gb": 4,
     "storage_gb": 64
    }
   ],
   "specs": {
    "display_size_in": 6.74,
    "display_type": "TFT",
    "resolution": "1600×720",
    "refresh_hz": 90,
    "chipset": "Helio G81",
    "ram_gb": 4,
    "storage_gb": 64,
    "ultrawide_mp": null,
    "front_mp": 5,
    "battery_mah": 5260,
    "wired_w": 15,
    "weight_g": 186,
    "thickness_mm": 7.89,
    "dimming": null,
    "cooling": null,
    "speakers": "单扬声器",
    "certs": null,
    "main_cam_mp": 13
   },
   "features": [
    "超级省电",
    "魔法胶囊",
    "指关节截屏",
    "动态调光"
   ],
   "ai_features": [
    "AI 物体识别",
    "AI 清晰度增强"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/honor-x5d"
   ]
  },
  {
   "id": "honor-x5d-plus",
   "category": "phone",
   "brand": "Honor",
   "model": "X5d Plus",
   "launch_my": "2026-09",
   "price_myr": 599,
   "status": "在售",
   "image": "img/phone/honor-x5d-plus.png",
   "price_note": "官网恢复原价 RM599，目前显示「到货通知」（缺货）",
   "variants": [
    {
     "label": "4+128GB",
     "price_myr": 599,
     "price_date": "2026-11-20",
     "ram_gb": 4,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 6.74,
    "display_type": "TFT",
    "resolution": "1600×720",
    "refresh_hz": 90,
    "chipset": "Helio G81",
    "ram_gb": 4,
    "storage_gb": 128,
    "ultrawide_mp": null,
    "front_mp": 5,
    "battery_mah": 5130,
    "wired_w": 15,
    "weight_g": 186,
    "thickness_mm": 7.89,
    "dimming": null,
    "cooling": null,
    "speakers": "单扬声器",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "超级省电",
    "魔法胶囊",
    "指关节截屏",
    "动态调光"
   ],
   "ai_features": [
    "AI 物体识别",
    "AI 清晰度增强"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/honor-x5d-plus"
   ]
  },
  {
   "id": "honor-x9e-pro-5g",
   "category": "phone",
   "brand": "Honor",
   "model": "X9e Pro 5G",
   "launch_my": "2026-09",
   "price_myr": 1899,
   "status": "在售",
   "image": "img/phone/honor-x9e-pro-5g.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1899,
     "price_old": 3125,
     "price_date": "2026-11-20",
     "ram_gb": 8,
     "storage_gb": 256
    },
    {
     "label": "8+512GB",
     "price_myr": 2399,
     "price_old": 3625,
     "price_date": "2026-11-20",
     "ram_gb": 8,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "display_type": "AMOLED",
    "resolution": "2788×1280",
    "refresh_hz": 120,
    "brightness_nits": 10000,
    "chipset": "Snapdragon 6 Gen 5",
    "antutu": 1000000,
    "ram_gb": 8,
    "storage_gb": 512,
    "main_cam_mp": 108,
    "ultrawide_mp": 5,
    "front_mp": 16,
    "battery_mah": 11000,
    "wired_w": 80,
    "weight_g": 203,
    "thickness_mm": 8.08,
    "ip": "IP69K",
    "dimming": "PWM 3840Hz · DC 调光",
    "cooling": null,
    "speakers": "双扬声器",
    "certs": "SGS 五星抗摔认证"
   },
   "features": [
    "超暗模式",
    "3 米抗摔新高度",
    "10 米潜水级防水",
    "荣耀 Rakyat Care+ 保障",
    "6 年流畅性能",
    "户外模式",
    "精准触控",
    "光学防抖 (OIS)",
    "HDR",
    "动态照片",
    "专业模式",
    "3840Hz PWM + 动态调光",
    "NFC"
   ],
   "ai_features": [
    "AI 离焦护眼显示",
    "AI 昼夜节律夜间模式",
    "AI 个性化显示",
    "AI 相机",
    "AI 自由握持",
    "AI 双向降噪",
    "AI 图生视频 2.0"
   ],
   "sources": [
    "https://www.honor.com/my/phones/honor-x9e-pro/",
    "https://nanoreview.net/en/phone/honor-x9e-pro"
   ]
  },
  {
   "id": "oppo-a6x-5g",
   "category": "phone",
   "brand": "OPPO",
   "model": "A6x 5G",
   "launch_my": "2026-09",
   "price_myr": 999,
   "status": "在售",
   "price_note": "OPPO 官网现价 RM999（4+128GB，划线价 RM1,099）；12.12 Mega Sale 原定 12 月 15 日结束，官网目前仍显示此价，未标明新截止日期",
   "variants": [
    {
     "label": "4+128GB",
     "price_myr": 999,
     "price_date": "2026-12-02",
     "ram_gb": 4,
     "storage_gb": 128,
     "price_old": 1099
    }
   ],
   "specs": {
    "display_size_in": 6.75,
    "display_type": "LCD",
    "resolution": "1570×720",
    "refresh_hz": 120,
    "brightness_nits": 1125,
    "chipset": "Dimensity 6300",
    "antutu": 410000,
    "ram_gb": 4,
    "storage_gb": 128,
    "ultrawide_mp": null,
    "front_mp": 5,
    "battery_mah": 6500,
    "wired_w": 15,
    "weight_g": 212,
    "thickness_mm": 8.61,
    "ip": "IP64",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "户外模式 2.0 + 手套触控",
    "Trinity 引擎",
    "光感渲染引擎",
    "48 个月流畅保障",
    "防盗保护",
    "NFC"
   ],
   "ai_features": [
    "AI 游戏加速 2.0",
    "AI 网络加速 3.0 (LinkBoost)",
    "AI 人像美化",
    "AI 完美抓拍",
    "AI 重新构图",
    "AI 消除 2.0"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-a/a6x-5g/",
    "https://www.oppo.com/my/product/oppo-a6x-5g.P.P1100520"
   ],
   "image": "img/phone/oppo-a6x-5g.png"
  },
  {
   "id": "oppo-a7-pro-5g",
   "category": "phone",
   "brand": "OPPO",
   "model": "A7 Pro 5G",
   "launch_my": "2026-09",
   "price_myr": 1699,
   "status": "在售",
   "image": "img/phone/oppo-a7-pro-5g.png",
   "price_note": "OPPO 官网现价 RM1,699（6+256GB） / RM1,899（8+256GB）",
   "variants": [
    {
     "label": "6+256GB",
     "price_myr": 1699,
     "price_date": "2027-01-01",
     "ram_gb": 6,
     "storage_gb": 256
    },
    {
     "label": "8+256GB",
     "price_myr": 1899,
     "price_date": "2027-01-01",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.57,
    "display_type": "AMOLED",
    "resolution": "2372×1080",
    "refresh_hz": 120,
    "brightness_nits": 1400,
    "chipset": "Dimensity 6360 MAX",
    "ram_gb": 8,
    "storage_gb": 256,
    "ultrawide_mp": null,
    "front_mp": 50,
    "battery_mah": 8000,
    "wired_w": 45,
    "weight_g": 205,
    "thickness_mm": 8.8,
    "ip": "IP69K",
    "antutu": 530000,
    "dimming": null,
    "cooling": "VC 均热板 4,300mm²",
    "speakers": null,
    "certs": "MIL-STD-810H 军规抗摔",
    "main_cam_mp": 50
   },
   "features": [
    "触控采样率最高 240Hz",
    "屏幕瞬时采样率 1000Hz",
    "自然灵感设计",
    "超薄时尚装饰",
    "1/2 英寸大底 CMOS",
    "O+ 互联",
    "S1 网络加速芯片",
    "WLAN 自动登录",
    "双通道网络加速",
    "1117mAh · 10 分钟快充",
    "慢动作",
    "双景录像",
    "延时摄影",
    "贴纸"
   ],
   "ai_features": [
    "AI 变焦自拍",
    "AI 人像美化",
    "AI 夜景模式",
    "AI 主体弹出",
    "AI 拼贴",
    "AI 人像柔光",
    "AI 网络加速 4.0 (LinkBoost)",
    "AI 游戏加速 3.0",
    "AI 文档扫描",
    "AI 录音贴纸",
    "AI 通话防护 + 一键安全守护"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-a/a7-pro-5g/"
   ]
  },
  {
   "id": "oppo-a7-pro-max-5g",
   "category": "phone",
   "brand": "OPPO",
   "model": "A7 Pro Max 5G",
   "launch_my": "2026-09",
   "price_myr": 2499,
   "status": "在售",
   "image": "img/phone/oppo-a7-pro-max-5g.png",
   "price_note": "OPPO 官网现价 RM2,499（8+256GB）",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 2499,
     "price_date": "2027-01-01",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.78,
    "display_type": "AMOLED",
    "resolution": "2772×1272",
    "refresh_hz": 120,
    "brightness_nits": 1800,
    "chipset": "Snapdragon 4 Gen 5",
    "ram_gb": 8,
    "storage_gb": 256,
    "ultrawide_mp": null,
    "front_mp": 50,
    "battery_mah": 10000,
    "wired_w": 80,
    "weight_g": 226,
    "thickness_mm": 8.57,
    "ip": "IP69K",
    "dimming": null,
    "cooling": "VC 均热板 5,000mm²",
    "speakers": "立体声双扬声器",
    "certs": "MIL-STD-810H 军规抗摔",
    "main_cam_mp": 50
   },
   "features": [
    "最高 330Hz 触控采样率",
    "自然灵感设计",
    "横向微笑装饰",
    "多彩呼吸灯",
    "1/2 英寸大底 CMOS",
    "强力闪光",
    "O+ 互联",
    "S1 网络加速芯片 + 触控响应芯片",
    "WLAN 自动登录",
    "双通道网络加速",
    "慢动作",
    "双景录像",
    "延时摄影",
    "贴纸"
   ],
   "ai_features": [
    "AI 变焦自拍",
    "AI 人像美化",
    "AI 主体弹出",
    "AI 人像柔光",
    "AI 网络加速 4.0 (LinkBoost)",
    "AI 游戏加速 3.0",
    "AI 写作",
    "AI 录音贴纸",
    "AI 通话防护 + 一键安全守护"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-a/a7-pro-max-5g/",
    "https://nanoreview.net/en/phone/oppo-a7-pro-max"
   ]
  },
  {
   "id": "poco-f9-pro",
   "category": "phone",
   "brand": "POCO",
   "model": "F9 Pro",
   "launch_my": "2026-09",
   "price_myr": 2899,
   "status": "在售",
   "image": "img/phone/poco-f9-pro.png",
   "price_note": "mi.com 官网现价 RM2,899（12+256GB，原价 RM3,299） / RM3,099（12+512GB，原价 RM3,499）",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 2899,
     "price_date": "2027-01-01",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_old": 3299
    },
    {
     "label": "12+512GB",
     "price_myr": 3099,
     "price_date": "2027-01-02",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_old": 3499
    }
   ],
   "specs": {
    "display_size_in": 6.59,
    "display_type": "AMOLED",
    "resolution": "2510×1156",
    "refresh_hz": 185,
    "brightness_nits": 10000,
    "chipset": "Snapdragon 8 Elite Gen 5 V Series",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 200,
    "ultrawide_mp": 8,
    "tele_mp": 50,
    "front_mp": 32,
    "battery_mah": 6330,
    "wired_w": 100,
    "wireless_w": 50,
    "weight_g": 206,
    "thickness_mm": 8.79,
    "ip": "IP68",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "对称立体声扬声器 · Sound by Bose · Dolby Atmos",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好 · TÜV 莱茵智能护眼"
   },
   "features": [
    "触控采样率最高 480Hz",
    "瞬时触控采样率最高 4800Hz",
    "湿手触控屏 2.0",
    "WildBoost 引擎",
    "精彩瞬间",
    "动作捕捉",
    "文档模式",
    "运动追焦",
    "DC 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 人脸解锁"
   ],
   "sources": [
    "https://www.mi.com/my/product/poco-f9-pro/specs/",
    "https://nanoreview.net/en/phone/xiaomi-poco-f9-pro"
   ]
  },
  {
   "id": "poco-f9-ultra",
   "category": "phone",
   "brand": "POCO",
   "model": "F9 Ultra",
   "launch_my": "2026-09",
   "price_myr": 3499,
   "status": "在售",
   "image": "img/phone/poco-f9-ultra.png",
   "price_note": "mi.com 官网现价 RM3,499（12+256GB，原价 RM3,799） / RM3,899（16+512GB，原价 RM4,299） / RM4,699（16+1TB，原价 RM5,099）",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 3499,
     "price_date": "2027-01-02",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_old": 3799
    },
    {
     "label": "16+512GB",
     "price_myr": 3899,
     "price_date": "2027-01-02",
     "ram_gb": 16,
     "storage_gb": 512,
     "price_old": 4299
    },
    {
     "label": "16+1TB",
     "price_myr": 4699,
     "price_date": "2027-01-02",
     "ram_gb": 16,
     "storage_gb": 1024,
     "price_old": 5099
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "display_type": "AMOLED",
    "resolution": "2608×1200",
    "refresh_hz": 185,
    "brightness_nits": 10000,
    "chipset": "Snapdragon 8 Elite Gen 5",
    "antutu": 4100000,
    "ram_gb": 16,
    "storage_gb": 1024,
    "main_cam_mp": 200,
    "ultrawide_mp": 50,
    "tele_mp": 50,
    "front_mp": 32,
    "battery_mah": 8050,
    "wired_w": 100,
    "wireless_w": 50,
    "weight_g": 235,
    "thickness_mm": 8.74,
    "ip": "IP68",
    "dimming": "PWM 120Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "对称立体声 + 独立低音单元 · Sound by Bose · Dolby Atmos",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好 · TÜV 莱茵智能护眼"
   },
   "features": [
    "触控采样率最高 480Hz",
    "瞬时触控采样率最高 4800Hz",
    "湿手触控屏 2.0",
    "WildBoost 引擎",
    "游戏色彩增强",
    "动态灯效",
    "小米离线通讯",
    "精彩瞬间",
    "动作捕捉",
    "文档模式",
    "运动追焦",
    "DC 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 人脸解锁"
   ],
   "sources": [
    "https://www.mi.com/my/product/poco-f9-ultra/specs/",
    "https://nanoreview.net/en/phone/xiaomi-poco-f9-ultra"
   ]
  },
  {
   "id": "poco-x8",
   "category": "phone",
   "brand": "POCO",
   "model": "X8",
   "launch_my": "2026-09",
   "price_myr": 1499,
   "status": "在售",
   "image": "img/phone/poco-x8.png",
   "price_note": "mi.com 官网现价 RM1,499（8+256GB，原价 RM1,599） / RM1,699（12+256GB，原价 RM1,799）",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1499,
     "price_old": 1599,
     "price_date": "2027-01-02",
     "ram_gb": 8,
     "storage_gb": 256
    },
    {
     "label": "12+256GB",
     "price_myr": 1699,
     "price_old": 1799,
     "price_date": "2027-01-02",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.83,
    "display_type": "AMOLED",
    "resolution": "2772×1280",
    "refresh_hz": 120,
    "brightness_nits": 3500,
    "chipset": "Snapdragon 6s Gen 4",
    "antutu": 940000,
    "ram_gb": 12,
    "storage_gb": 256,
    "ultrawide_mp": null,
    "front_mp": 16,
    "battery_mah": 8340,
    "wired_w": 67,
    "weight_g": 223,
    "thickness_mm": 8.6,
    "ip": "IP69K",
    "dimming": "PWM 3840Hz · DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "SGS 五星品质性能认证 · TÜV 南德五星电池认证 · TÜV 南德五星抗机械损伤 · TÜV 南德防水耐久认证 · TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好",
    "main_cam_mp": 50
   },
   "features": [
    "触控采样率 240Hz",
    "3200Hz 瞬时触控采样",
    "湿手触控技术 2.0",
    "经典圆角设计",
    "小米超级岛 (HyperIsland)",
    "红外遥控",
    "精彩瞬间",
    "HDR",
    "人像模式",
    "水下模式",
    "DC 调光 · 3840Hz PWM",
    "NFC"
   ],
   "ai_features": [
    "圈选即搜 (Circle to Search)",
    "Google Gemini",
    "AI 消除",
    "AI 去反光",
    "AI 扩图",
    "AI 天空",
    "AI 背景虚化",
    "AI 图像增强",
    "AI 美颜",
    "AI 人脸解锁",
    "AI 去眩光",
    "AI 消除 Pro"
   ],
   "sources": [
    "https://www.mi.com/my/product/poco-x8/specs/",
    "https://nanoreview.net/en/phone/xiaomi-poco-x8"
   ]
  },
  {
   "id": "redmi-note-17",
   "category": "phone",
   "brand": "Redmi",
   "model": "REDMI Note 17",
   "launch_my": "2026-09",
   "price_myr": 779,
   "status": "在售",
   "image": "img/phone/redmi-note-17.png",
   "price_note": "",
   "variants": [
    {
     "label": "4+128GB",
     "price_myr": 779,
     "price_old": 849,
     "price_date": "2026-11-19",
     "ram_gb": 4,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 6.99,
    "display_type": "AMOLED",
    "resolution": "2396×1080",
    "refresh_hz": 120,
    "brightness_nits": 1800,
    "chipset": "Snapdragon 6s 4G Gen 2",
    "ram_gb": 4,
    "storage_gb": 128,
    "ultrawide_mp": null,
    "front_mp": 16,
    "battery_mah": 7700,
    "wired_w": 45,
    "weight_g": 224,
    "thickness_mm": 8.45,
    "ip": "IP65",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": "TÜV 南德五星电池认证 · TÜV 莱茵低蓝光 · TÜV 莱茵昼夜节律友好",
    "main_cam_mp": 50
   },
   "features": [
    "触控采样率 240Hz",
    "阅读模式",
    "湿手触控技术 2.0",
    "小米超级岛 (HyperIsland)",
    "红外遥控",
    "双景录像",
    "NFC"
   ],
   "ai_features": [
    "AI 消除 Pro",
    "AI 天空",
    "AI 扩图",
    "圈选即搜 (Circle to Search)",
    "Google Gemini",
    "AI 人脸解锁"
   ],
   "sources": [
    "https://www.mi.com/my/product/redmi-note-17/specs/",
    "https://nanoreview.net/en/phone/xiaomi-redmi-note-17"
   ]
  },
  {
   "id": "redmi-note-17-5g",
   "category": "phone",
   "brand": "Redmi",
   "model": "REDMI Note 17 5G",
   "launch_my": "2026-09",
   "price_myr": 1099,
   "status": "在售",
   "image": "img/phone/redmi-note-17-5g.png",
   "price_note": "11.11 优惠已结束，mi.com 恢复原价",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 1099,
     "price_date": "2026-11-19",
     "ram_gb": 6,
     "storage_gb": 128
    },
    {
     "label": "8+256GB",
     "price_myr": 1299,
     "price_date": "2026-11-19",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.99,
    "display_type": "AMOLED",
    "resolution": "2396×1080",
    "refresh_hz": 120,
    "brightness_nits": 1800,
    "chipset": "Snapdragon 4 Gen 4",
    "ram_gb": 8,
    "storage_gb": 256,
    "ultrawide_mp": null,
    "front_mp": 16,
    "battery_mah": 7700,
    "wired_w": 45,
    "weight_g": 224,
    "thickness_mm": 8.45,
    "ip": "IP65",
    "antutu": 570000,
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": "TÜV 南德五星电池认证 · TÜV 莱茵低蓝光 · TÜV 莱茵昼夜节律友好",
    "main_cam_mp": 50
   },
   "features": [
    "触控采样率 240Hz",
    "阅读模式",
    "湿手触控技术 2.0",
    "小米超级岛 (HyperIsland)",
    "红外遥控",
    "双景录像",
    "NFC"
   ],
   "ai_features": [
    "AI 消除 Pro",
    "AI 天空",
    "AI 扩图",
    "圈选即搜 (Circle to Search)",
    "Google Gemini",
    "AI 人脸解锁"
   ],
   "sources": [
    "https://www.mi.com/my/product/redmi-note-17-5g/specs/",
    "https://nanoreview.net/en/phone/xiaomi-redmi-note-17"
   ]
  },
  {
   "id": "redmi-note-17-pro-5g",
   "category": "phone",
   "brand": "Redmi",
   "model": "REDMI Note 17 Pro 5G",
   "launch_my": "2026-09",
   "price_myr": 1299,
   "status": "在售",
   "image": "img/phone/redmi-note-17-pro-5g.png",
   "price_note": "8+256GB / 8+512GB 的 11.11 优惠已结束，恢复原价；6+128GB 仍为 RM1,299（原价 RM1,399）",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 1299,
     "price_old": 1399,
     "price_date": "2026-09-14",
     "ram_gb": 6,
     "storage_gb": 128
    },
    {
     "label": "8+256GB",
     "price_myr": 1599,
     "price_date": "2026-11-19",
     "ram_gb": 8,
     "storage_gb": 256
    },
    {
     "label": "8+512GB",
     "price_myr": 1899,
     "price_date": "2026-11-19",
     "ram_gb": 8,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.83,
    "display_type": "AMOLED",
    "resolution": "2772×1280",
    "refresh_hz": 120,
    "brightness_nits": 3500,
    "chipset": "Snapdragon 6s Gen 4",
    "ram_gb": 8,
    "storage_gb": 512,
    "ultrawide_mp": 8,
    "front_mp": 16,
    "battery_mah": 8340,
    "wired_w": 67,
    "weight_g": 223,
    "thickness_mm": 8.6,
    "ip": "IP69K",
    "dimming": "PWM 3840Hz · DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "SGS 五星品质性能认证 · TÜV 南德五星电池认证 · TÜV 南德五星抗机械损伤 · TÜV 南德防水耐久认证 · TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好",
    "main_cam_mp": 50
   },
   "features": [
    "触控采样率 240Hz",
    "3200Hz 瞬时触控采样",
    "湿手触控技术 2.0",
    "16000 级自动亮度调节",
    "小米超级岛 (HyperIsland)",
    "红外遥控",
    "精彩瞬间",
    "HDR",
    "人像模式",
    "水下模式",
    "DC 调光 · 3840Hz PWM",
    "NFC"
   ],
   "ai_features": [
    "AI 消除 Pro",
    "AI 去眩光",
    "AI 扩图",
    "AI 天空",
    "AI 背景虚化",
    "AI 图像增强",
    "AI 美颜",
    "圈选即搜 (Circle to Search)",
    "Google Gemini",
    "AI 人脸解锁",
    "AI 超清影像系统"
   ],
   "sources": [
    "https://www.mi.com/my/product/redmi-note-17-pro-5g/specs/",
    "https://nanoreview.net/en/phone/xiaomi-redmi-note-17-pro"
   ]
  },
  {
   "id": "redmi-note-17-pro-max-5g",
   "category": "phone",
   "brand": "Redmi",
   "model": "REDMI Note 17 Pro Max 5G",
   "launch_my": "2026-09",
   "price_myr": 1999,
   "status": "在售",
   "image": "img/phone/redmi-note-17-pro-max-5g.png",
   "price_note": "11.11 优惠已结束，mi.com 恢复原价 RM1,999 / RM2,299",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1999,
     "price_date": "2026-11-19",
     "ram_gb": 8,
     "storage_gb": 256
    },
    {
     "label": "8+512GB",
     "price_myr": 2299,
     "price_date": "2026-11-19",
     "ram_gb": 8,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.83,
    "display_type": "AMOLED",
    "resolution": "2772×1280",
    "refresh_hz": 120,
    "brightness_nits": 3500,
    "chipset": "Snapdragon 6 Gen 5",
    "ram_gb": 8,
    "storage_gb": 512,
    "ultrawide_mp": 8,
    "front_mp": 32,
    "battery_mah": 10000,
    "wired_w": 100,
    "weight_g": 229.5,
    "thickness_mm": 8.65,
    "ip": "IP69K",
    "dimming": "PWM 3840Hz · DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "SGS 五星品质性能认证 · TÜV 南德五星电池认证 · TÜV 南德五星抗机械损伤 · TÜV 南德防水耐久认证 · TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好",
    "main_cam_mp": 50
   },
   "features": [
    "触控采样率最高 240Hz",
    "3200Hz 瞬时触控采样",
    "湿手触控技术 2.0",
    "16000 级自动亮度调节",
    "小米超级岛 (HyperIsland)",
    "红外遥控",
    "精彩瞬间",
    "HDR",
    "人像模式",
    "水下模式",
    "DC 调光 · 3840Hz PWM",
    "NFC"
   ],
   "ai_features": [
    "AI 消除 Pro",
    "AI 去眩光",
    "AI 扩图",
    "AI 天空",
    "AI 背景虚化",
    "AI 抠图",
    "AI 图像增强",
    "AI 美颜",
    "AI 电影感",
    "圈选即搜 (Circle to Search)",
    "Google Gemini",
    "AI 人脸解锁",
    "AI 超清影像系统",
    "AI 写作"
   ],
   "sources": [
    "https://www.mi.com/my/product/redmi-note-17-pro-max-5g/specs/",
    "https://nanoreview.net/en/phone/xiaomi-redmi-note-17-pro-max"
   ]
  },
  {
   "id": "samsung-galaxy-a07s",
   "category": "phone",
   "brand": "Samsung",
   "model": "Galaxy A07s",
   "launch_my": "2026-09",
   "price_myr": 679,
   "status": "在售",
   "image": "img/phone/samsung-galaxy-a07s.png",
   "price_note": "三星官网 1 月 2 日起调高售价：4+64GB RM679（此前官网标价 RM599）",
   "variants": [
    {
     "label": "4+64GB",
     "price_myr": 679,
     "price_date": "2027-01-02",
     "ram_gb": 4,
     "storage_gb": 64
    }
   ],
   "specs": {
    "display_size_in": 6.7,
    "display_type": "LCD",
    "resolution": "1600×720",
    "refresh_hz": 90,
    "chipset": "Helio G99 Plus",
    "ram_gb": 4,
    "storage_gb": 64,
    "ultrawide_mp": null,
    "front_mp": 8,
    "battery_mah": 5000,
    "wired_w": 25,
    "weight_g": 188,
    "thickness_mm": 7.6,
    "ip": "IP54",
    "dimming": null,
    "cooling": null,
    "speakers": "单扬声器 · Dolby Atmos",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "6 次系统升级与安全更新"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/phone/samsung-galaxy-a07s-4g",
    "https://www.samsung.com/my/smartphones/galaxy-a/galaxy-a07s-black-64gb-sm-a077fzkdxme/"
   ]
  },
  {
   "id": "samsung-galaxy-a08",
   "category": "phone",
   "brand": "Samsung",
   "model": "Galaxy A08",
   "launch_my": "2026-09",
   "price_myr": 1099,
   "status": "在售",
   "image": "img/phone/samsung-galaxy-a08.png",
   "price_note": "三星官网 1 月 2 日起调高售价：6+128GB RM1,099（此前官网标价 RM899）",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 1099,
     "price_date": "2027-01-02",
     "ram_gb": 6,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 6.7,
    "display_type": "LCD",
    "resolution": "1600×720",
    "refresh_hz": 90,
    "brightness_nits": 800,
    "chipset": "Helio G99",
    "antutu": 410000,
    "ram_gb": 6,
    "storage_gb": 128,
    "ultrawide_mp": null,
    "front_mp": 8,
    "battery_mah": 6000,
    "wired_w": 25,
    "weight_g": 197,
    "thickness_mm": 8,
    "ip": "IP64",
    "dimming": null,
    "cooling": null,
    "speakers": "单扬声器 · Dolby Atmos",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "6 次系统升级与安全更新",
    "EAL5+ 认证 Knox Vault"
   ],
   "ai_features": [
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/samsung-galaxy-a08-4g",
    "https://www.samsung.com/my/smartphones/galaxy-a/galaxy-a08-green-128gb-sm-a085fzghxme/"
   ]
  },
  {
   "id": "samsung-galaxy-s26-fe",
   "category": "phone",
   "brand": "Samsung",
   "model": "Galaxy S26 FE",
   "launch_my": "2026-09",
   "price_myr": 2899,
   "status": "在售",
   "image": "img/phone/samsung-galaxy-s26-fe.png",
   "price_note": "三星官网现价 RM2,899（8+128GB） / RM2,999（8+256GB，原价 RM3,299） / RM3,799（8+512GB，原价 RM4,099）；未标明截止日期",
   "variants": [
    {
     "label": "8+128GB",
     "price_myr": 2899,
     "price_date": "2026-11-16",
     "ram_gb": 8,
     "storage_gb": 128
    },
    {
     "label": "8+256GB",
     "price_myr": 2999,
     "price_date": "2027-01-01",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_old": 3299
    },
    {
     "label": "8+512GB",
     "price_myr": 3799,
     "price_date": "2027-01-01",
     "ram_gb": 8,
     "storage_gb": 512,
     "price_old": 4099
    }
   ],
   "specs": {
    "display_size_in": 6.7,
    "display_type": "Dynamic AMOLED 2x",
    "resolution": "2340×1080",
    "refresh_hz": 120,
    "chipset": "Exynos 2500",
    "ram_gb": 8,
    "storage_gb": 512,
    "ultrawide_mp": 12,
    "tele_mp": 8,
    "front_mp": 12,
    "battery_mah": 4900,
    "wired_w": 45,
    "wireless_w": 15,
    "weight_g": 193,
    "thickness_mm": 7.4,
    "ip": "IP68",
    "dimming": null,
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "铝合金中框",
    "Knox 隐私保护",
    "高通 FastConnect 7800 连接系统",
    "快速分享 (Quick Share)",
    "轻松换机",
    "支持三星 DeX",
    "超级防抖视频",
    "NFC"
   ],
   "ai_features": [
    "音频消除",
    "照片助手",
    "文档扫描",
    "圈选即搜 (Circle to Search)",
    "Google Gemini"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/samsung-galaxy-s26-fe",
    "https://productnation.co/my/32260/samsung-galaxy-s26-rebate-november-malaysia/"
   ]
  },
  {
   "id": "vivo-v80-lite-5g",
   "category": "phone",
   "brand": "vivo",
   "model": "V80 Lite 5G",
   "launch_my": "2026-09",
   "price_myr": 1399,
   "status": "在售",
   "image": "img/phone/vivo-v80-lite-5g.png",
   "price_note": "vivo 官网现价 RM1,399（6+128GB，原价 RM1,499） / RM1,699（6+256GB，原价 RM1,799） / RM1,899（8+256GB，原价 RM1,999）",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 1399,
     "price_old": 1499,
     "price_date": "2026-10-27",
     "ram_gb": 6,
     "storage_gb": 128
    },
    {
     "label": "6+256GB",
     "price_myr": 1699,
     "price_old": 1799,
     "price_date": "2026-10-27",
     "ram_gb": 6,
     "storage_gb": 256
    },
    {
     "label": "8+256GB",
     "price_myr": 1899,
     "price_date": "2026-12-03",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_old": 1999
    }
   ],
   "specs": {
    "display_size_in": 6.83,
    "display_type": "AMOLED",
    "resolution": "2800×1260",
    "refresh_hz": 120,
    "brightness_nits": 2000,
    "chipset": "Dimensity 7300e",
    "antutu": 940000,
    "ram_gb": 8,
    "storage_gb": 256,
    "ultrawide_mp": null,
    "front_mp": 32,
    "battery_mah": 10000,
    "wired_w": 44,
    "weight_g": 224,
    "thickness_mm": 8.59,
    "ip": "IP69",
    "dimming": null,
    "cooling": "VC 均热板 3,800mm²",
    "speakers": null,
    "certs": "MIL-STD-810H 军规抗摔 · SGS 五星阳光屏认证 · SGS 低蓝光认证 · SGS 低频闪认证",
    "main_cam_mp": 50
   },
   "features": [
    "打卡水印",
    "原子岛 (Origin Island)",
    "拖拽即走 (Drag & Go)",
    "办公套件",
    "隐私空间",
    "人像模式",
    "高分辨率",
    "全景",
    "超清文档",
    "3.8K 超大 VC 散热",
    "NFC"
   ],
   "ai_features": [
    "AI 超级连接",
    "AI 消除",
    "Google Gemini",
    "AI 字幕",
    "AI 创作"
   ],
   "sources": [
    "https://www.vivo.com/my/products/v80-lite-5g"
   ]
  },
  {
   "id": "pixel-11-pro",
   "category": "phone",
   "brand": "Google",
   "model": "Pixel 11 Pro",
   "launch_my": "2026-08-20",
   "price_myr": 4699,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "256GB",
     "price_myr": 4699,
     "price_old": 4999,
     "price_date": "2026-10-12",
     "ram_gb": null,
     "storage_gb": 256
    },
    {
     "label": "512GB",
     "price_myr": 5299,
     "price_old": 5599,
     "price_date": "2026-10-12",
     "ram_gb": null,
     "storage_gb": 512
    },
    {
     "label": "1TB",
     "price_myr": 5599,
     "price_old": 6799,
     "price_date": "2026-10-12",
     "ram_gb": null,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 6.3,
    "display_type": "Super Actua LTPO OLED",
    "resolution": "2856×1280",
    "refresh_hz": 120,
    "brightness_nits": 3600,
    "chipset": "Tensor G6",
    "ram_gb": null,
    "storage_gb": 1024,
    "main_cam_mp": 50,
    "ultrawide_mp": 48,
    "tele_mp": 48,
    "zoom_x": 5,
    "front_mp": 42,
    "battery_mah": 4850,
    "wired_w": 30,
    "wireless_w": 25,
    "weight_g": 204,
    "thickness_mm": 8.4,
    "ip": "IP68",
    "os": "Android 17",
    "update_years": 7,
    "dimming": null,
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "HiLight 镜头灯效提示",
    "Qi2.2 无线充电",
    "7 年系统与安全更新",
    "Titan M3 安全芯片"
   ],
   "ai_features": [
    "Gemini Intelligence 主动助理",
    "Gemini Live",
    "Magic Cue",
    "Pro Res Zoom 最高 120×",
    "圈选即搜 (Circle to Search)",
    "魔术橡皮擦 (Magic Eraser)",
    "最佳合照 (Best Take)"
   ],
   "sources": [
    "https://soyacincau.com/2026/08/12/google-pixel-11-pro-pixel-11-pro-fold-watch-5-malaysia-price/",
    "https://fi.google.com/about/phones/pixel-11-pro-specs",
    "https://www.droid-life.com/2026/10/26/pixel-11-pro-pixel-11-pro-xl-specs/",
    "https://nanoreview.net/en/phone/google-pixel-11-pro"
   ],
   "image": "img/phone/pixel-11-pro.png"
  },
  {
   "id": "pixel-11",
   "category": "phone",
   "brand": "Google",
   "model": "Pixel 11",
   "launch_my": "2026-08-20",
   "price_myr": 3799,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "256GB",
     "price_myr": 3799,
     "price_old": 3999,
     "price_date": "2026-10-12",
     "ram_gb": null,
     "storage_gb": 256
    },
    {
     "label": "512GB",
     "price_myr": 4399,
     "price_old": 4599,
     "price_date": "2026-10-12",
     "ram_gb": null,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.3,
    "display_type": "Actua OLED",
    "resolution": "2424×1080",
    "refresh_hz": 120,
    "brightness_nits": 3000,
    "chipset": "Tensor G6",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 48,
    "ultrawide_mp": 13,
    "tele_mp": 10.8,
    "zoom_x": 5,
    "front_mp": 10.5,
    "battery_mah": 4985,
    "wired_w": 30,
    "wireless_w": 25,
    "weight_g": 197,
    "thickness_mm": 8.6,
    "ip": "IP68",
    "os": "Android 17",
    "update_years": 7,
    "dimming": null,
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "5× 光学长焦",
    "Super Res Zoom 30×",
    "Wi‑Fi 6E · 蓝牙 6",
    "7 年系统与安全更新",
    "Titan M3 安全芯片"
   ],
   "ai_features": [
    "Gemini Intelligence 主动助理",
    "Magic Capture 自动修片",
    "圈选即搜 (Circle to Search)",
    "魔术橡皮擦 (Magic Eraser)"
   ],
   "sources": [
    "https://www.lowyat.net/2026/401301/google-pixel-11-malaysia/",
    "https://soyacincau.com/2026/08/13/google-pixel-11-series-malaysia-price-specs/",
    "https://nanoreview.net/en/phone/google-pixel-11"
   ],
   "image": "img/phone/pixel-11.png"
  },
  {
   "id": "galaxy-z-fold8",
   "category": "phone",
   "brand": "Samsung",
   "model": "Galaxy Z Fold8",
   "launch_my": "2026-08-14",
   "price_myr": 6399,
   "status": "在售",
   "image": "img/phone/galaxy-z-fold8.png",
   "price_note": "三星官网现价 RM6,399（12+256GB，原价 RM7,299） / RM7,199（12+512GB，原价 RM8,099） / RM8,799（16+1TB，原价 RM9,699）；未标明截止日期",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 6399,
     "price_old": 7299,
     "price_date": "2027-01-01",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 7199,
     "price_old": 8099,
     "price_date": "2027-01-01",
     "ram_gb": 12,
     "storage_gb": 512
    },
    {
     "label": "16+1TB",
     "price_myr": 8799,
     "price_old": 9699,
     "price_date": "2027-01-01",
     "ram_gb": 16,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 7.6,
    "display_type": "Dynamic AMOLED 2X",
    "resolution": "2448×1848",
    "refresh_hz": 120,
    "brightness_nits": 3000,
    "chipset": "Snapdragon 8 Elite Gen 5 for Galaxy",
    "ram_gb": 16,
    "storage_gb": 1024,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": null,
    "zoom_x": 2,
    "front_mp": 10,
    "battery_mah": 4800,
    "wired_w": 45,
    "wireless_w": 20,
    "weight_g": 201,
    "thickness_mm": null,
    "ip": "IP48",
    "os": "Android 17 / One UI 9",
    "update_years": 7,
    "antutu": 3000000,
    "cover_size_in": 5.5,
    "cover_type": "Dynamic AMOLED 2X · 1972×1248",
    "thickness_folded_mm": 9.7,
    "thickness_unfolded_mm": 4.5,
    "dimming": null,
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "多窗口分屏（两向 / 三向）",
    "Samsung DeX 窗口吸附",
    "无缝横竖屏切换 (Seamless Screen)",
    "SmartThings",
    "无线反向充电 (Wireless PowerShare)",
    "Knox Vault 数据保护",
    "恶意网站防护",
    "ASHA 助听器音频串流"
   ],
   "ai_features": [
    "追星拍 (My FanCam)",
    "照片助手 (Photo Assist)",
    "Now Nudge 即时建议",
    "Now Brief 每日简报"
   ],
   "sources": [
    "https://www.samsung.com/my/smartphones/galaxy-z-fold8/",
    "https://www.lowyat.net/2026/399319/samsung-galaxy-z-fold8-launches-rm7299/",
    "https://my.priceshop.com/en/news/samsung-galaxy-z-fold-8-fold-8-ultra-and-flip-8-malaysia-price-and-pre-order-details/",
    "https://nanoreview.net/en/phone/samsung-galaxy-z-fold-8"
   ]
  },
  {
   "id": "galaxy-z-flip8",
   "category": "phone",
   "brand": "Samsung",
   "model": "Galaxy Z Flip8",
   "launch_my": "2026-08-14",
   "price_myr": 4899,
   "status": "在售",
   "image": "img/phone/galaxy-z-flip8.png",
   "price_note": "Black Friday（11 月 30 日）后三星官网仍维持优惠价，新的截止日期未公布",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 4899,
     "price_old": 5399,
     "price_date": "2026-12-01",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 5699,
     "price_old": 6199,
     "price_date": "2026-12-01",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "display_type": "Dynamic AMOLED 2X",
    "resolution": "2520×1080",
    "refresh_hz": 120,
    "brightness_nits": 3000,
    "chipset": "Exynos 2600",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 12,
    "tele_mp": null,
    "zoom_x": 2,
    "front_mp": 10,
    "battery_mah": 4300,
    "wired_w": 25,
    "wireless_w": 15,
    "weight_g": 180,
    "thickness_mm": null,
    "ip": "IP48",
    "os": "Android 17 / One UI 9",
    "update_years": 7,
    "cover_size_in": 4.1,
    "cover_type": "Super AMOLED · 1048×948",
    "thickness_folded_mm": 13.1,
    "thickness_unfolded_mm": 6.1,
    "dimming": null,
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "FlexWindow 外屏操作",
    "FlexMode 折叠模式",
    "FlexCam 免手持拍摄",
    "FlexMode 自动取景 (Auto Zoom)",
    "双预览 (Dual Preview)",
    "超级防抖水平锁定",
    "三星 DeX",
    "多窗口分屏"
   ],
   "ai_features": [
    "追星拍 (My FanCam)",
    "照片助手 (Photo Assist)",
    "Now Nudge 即时建议",
    "Now Brief 每日简报"
   ],
   "sources": [
    "https://www.samsung.com/my/smartphones/galaxy-z-flip8/",
    "https://productnation.co/my/31654/samsung-galaxy-z-flip8-price-specs-and-pre-order-in-malaysia-NvLo/",
    "https://nanoreview.net/en/phone/samsung-galaxy-z-flip-8"
   ]
  },
  {
   "id": "google-pixel-11-pro-fold",
   "category": "phone",
   "brand": "Google",
   "model": "Pixel 11 Pro Fold",
   "launch_my": "2026-08",
   "price_myr": 7499,
   "status": "在售",
   "image": "img/phone/google-pixel-11-pro-fold.png",
   "price_note": "",
   "variants": [
    {
     "label": "256GB",
     "price_myr": 7499,
     "price_old": 7999,
     "price_date": "2026-10-12",
     "ram_gb": null,
     "storage_gb": 256
    },
    {
     "label": "512GB",
     "price_myr": 8099,
     "price_old": 8599,
     "price_date": "2026-10-12",
     "ram_gb": null,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 8,
    "display_type": "Super Actua Flex OLED",
    "resolution": "2152×2076",
    "refresh_hz": 120,
    "brightness_nits": 3600,
    "chipset": "Tensor G6",
    "storage_gb": 512,
    "main_cam_mp": 48,
    "ultrawide_mp": 10.5,
    "tele_mp": 10.8,
    "front_mp": 10,
    "battery_mah": 4806,
    "wired_w": 30,
    "wireless_w": 25,
    "weight_g": 239,
    "thickness_mm": null,
    "ip": "IP68",
    "ram_gb": null,
    "cover_size_in": 6.5,
    "cover_type": "Super Actua OLED · 2342×1080",
    "thickness_folded_mm": 10.1,
    "thickness_unfolded_mm": 5,
    "dimming": null,
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "紧急 SOS",
    "危机警报",
    "安全检查",
    "紧急联系人与医疗信息",
    "安卓地震预警系统",
    "防盗保护",
    "引导取景",
    "放大镜",
    "实时字幕",
    "实时转写与声音通知",
    "Magic Capture 自动修片",
    "相机风格",
    "专业控制",
    "相机教练 (Camera Coach)"
   ],
   "ai_features": [
    "自动取景",
    "天空风格",
    "调整与移动主体",
    "人像虚化",
    "魔术橡皮擦 (Magic Eraser)",
    "最佳合照 (Best Take)",
    "照片去模糊",
    "变焦增强 (Zoom Enhance)",
    "人像光效",
    "Gemini 智能",
    "Gemini Nano",
    "Gemini Live",
    "Gemini 应用",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/google-pixel-11-pro-fold"
   ]
  },
  {
   "id": "google-pixel-11-pro-xl",
   "category": "phone",
   "brand": "Google",
   "model": "Pixel 11 Pro XL",
   "launch_my": "2026-08",
   "price_myr": 5599,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "256GB",
     "price_myr": 5599,
     "price_old": 5999,
     "price_date": "2026-10-12",
     "ram_gb": null,
     "storage_gb": 256
    },
    {
     "label": "512GB",
     "price_myr": 6199,
     "price_old": 6599,
     "price_date": "2026-10-12",
     "ram_gb": null,
     "storage_gb": 512
    },
    {
     "label": "1TB",
     "price_myr": 6599,
     "price_old": 7799,
     "price_date": "2026-10-12",
     "ram_gb": null,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "display_type": "LTPO OLED",
    "resolution": "2992×1344",
    "refresh_hz": 120,
    "brightness_nits": 3600,
    "chipset": "Tensor G6",
    "storage_gb": 1024,
    "ultrawide_mp": 48,
    "tele_mp": 48,
    "front_mp": 42,
    "battery_mah": 5115,
    "wired_w": 45,
    "wireless_w": 25,
    "weight_g": 226,
    "thickness_mm": 8.5,
    "ip": "IP68",
    "ram_gb": null,
    "dimming": null,
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "紧急 SOS",
    "危机警报",
    "安全检查",
    "紧急联系人与医疗信息",
    "安卓地震预警系统",
    "防盗保护",
    "引导取景",
    "放大镜",
    "实时字幕",
    "实时转写与声音通知",
    "Magic Capture 自动修片",
    "相机风格",
    "专业控制",
    "高像素模式（最高 5000 万）"
   ],
   "ai_features": [
    "自动取景",
    "天空风格",
    "调整与移动主体",
    "人像虚化",
    "魔术橡皮擦 (Magic Eraser)",
    "最佳合照 (Best Take)",
    "照片去模糊",
    "变焦增强 (Zoom Enhance)",
    "人像光效",
    "Gemini 智能",
    "Gemini Nano",
    "Gemini Live",
    "Gemini 应用",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/google-pixel-11-pro-xl"
   ],
   "image": "img/phone/google-pixel-11-pro-xl.png"
  },
  {
   "id": "nubia-neo-5-max",
   "category": "phone",
   "brand": "nubia",
   "model": "nubia neo 5 Max",
   "launch_my": "2026-08",
   "price_myr": 1399,
   "status": "在售",
   "image": "img/phone/nubia-neo-5-max.png",
   "price_note": "nubia 大马官网商店现价：RM1,399（8+256GB）/ RM1,599（8+512GB），无划线价",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1399,
     "price_date": "2026-12-07",
     "ram_gb": 8,
     "storage_gb": 256
    },
    {
     "label": "8+512GB",
     "price_myr": 1599,
     "price_date": "2026-12-07",
     "ram_gb": 8,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 7.5,
    "refresh_hz": 120,
    "chipset": "Dimensity 7100",
    "ram_gb": 8,
    "storage_gb": 512,
    "ultrawide_mp": null,
    "front_mp": 16,
    "battery_mah": 7100,
    "wired_w": 45,
    "weight_g": 245,
    "thickness_mm": 8,
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": "SGS 硬件级护眼认证",
    "main_cam_mp": 50
   },
   "features": [
    "RGB 灯效",
    "Z 轴马达",
    "990Hz Neo 肩键 5.0",
    "墨水屏模式",
    "风光模式",
    "悬浮窗模式",
    "分屏模式",
    "手柄模式",
    "串流模式",
    "5% 极限续航模式",
    "双层 VC · 30000mm²+ 散热面积",
    "NFC"
   ],
   "ai_features": [
    "AI 游戏空间"
   ],
   "sources": [
    "https://www.devicespecifications.com/en/model/2c9867e1",
    "https://mys.nubia.com/products/nubia-neo-5-max"
   ]
  },
  {
   "id": "realme-c100x",
   "category": "phone",
   "brand": "realme",
   "model": "C100x",
   "launch_my": "2026-08",
   "price_myr": 999,
   "status": "在售",
   "image": "img/phone/realme-c100x.png",
   "price_note": "",
   "variants": [
    {
     "label": "6+256GB",
     "price_myr": 999,
     "price_date": "2026-10-28",
     "ram_gb": 6,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "display_type": "LCD",
    "resolution": "1570×720",
    "refresh_hz": 120,
    "brightness_nits": 900,
    "chipset": "Unisoc T7250",
    "antutu": 380000,
    "ram_gb": 6,
    "storage_gb": 256,
    "ultrawide_mp": null,
    "front_mp": 5,
    "battery_mah": 8000,
    "wired_w": 45,
    "weight_g": 219,
    "thickness_mm": 8.78,
    "ip": "IP64",
    "dimming": null,
    "cooling": null,
    "speakers": "单扬声器",
    "certs": "MIL-STD-810H 军规抗摔",
    "main_cam_mp": 50
   },
   "features": [
    "触控采样率最高 240Hz",
    "默认 120Hz",
    "护眼模式",
    "扬声器清洁",
    "雨水触控模式",
    "脉冲灯效",
    "专业模式",
    "全景",
    "慢动作",
    "双景录像"
   ],
   "ai_features": [
    "AI 网络导航 (Netpilot)",
    "AI 消除",
    "AI 清晰人脸",
    "AI 智能抠图",
    "Google Gemini",
    "圈选即搜 (Circle to Search)",
    "AI 户外模式"
   ],
   "sources": [
    "https://www.realme.com/my/realme-c100x",
    "https://nanoreview.net/en/phone/realme-c100x"
   ]
  },
  {
   "id": "redmi-17-4g",
   "category": "phone",
   "brand": "Redmi",
   "model": "REDMI 17 4G",
   "launch_my": "2026-08",
   "price_myr": 749,
   "status": "在售",
   "image": "img/phone/redmi-17-4g.png",
   "price_note": "",
   "variants": [
    {
     "label": "4+128GB",
     "price_myr": 749,
     "price_date": "2026-10-12",
     "ram_gb": 4,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "resolution": "1600×720",
    "refresh_hz": 120,
    "brightness_nits": 825,
    "chipset": "Helio G91-Ultra",
    "ram_gb": 4,
    "storage_gb": 128,
    "ultrawide_mp": null,
    "front_mp": 8,
    "battery_mah": 7500,
    "wired_w": 45,
    "weight_g": 232,
    "thickness_mm": 8.8,
    "ip": "IP64",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好",
    "main_cam_mp": 50
   },
   "features": [
    "阅读模式",
    "触控采样率最高 240Hz",
    "动态 RGB 灯效",
    "小米超级岛 (HyperIsland)",
    "胶片相机",
    "HDR 模式",
    "夜景模式",
    "人像模式",
    "DC 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 人脸解锁"
   ],
   "sources": [
    "https://www.mi.com/my/product/redmi-17/specs/"
   ]
  },
  {
   "id": "redmi-17-5g",
   "category": "phone",
   "brand": "Redmi",
   "model": "REDMI 17 5G",
   "launch_my": "2026-08",
   "price_myr": 849,
   "status": "在售",
   "image": "img/phone/redmi-17-5g.png",
   "price_note": "",
   "variants": [
    {
     "label": "4+128GB",
     "price_myr": 849,
     "price_date": "2026-10-12",
     "ram_gb": 4,
     "storage_gb": 128
    },
    {
     "label": "4+256GB",
     "price_myr": 999,
     "price_date": "2026-10-12",
     "ram_gb": 4,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "resolution": "1600×720",
    "refresh_hz": 120,
    "brightness_nits": 825,
    "chipset": "Snapdragon 4 Gen 5",
    "ram_gb": 4,
    "storage_gb": 256,
    "ultrawide_mp": null,
    "front_mp": 8,
    "battery_mah": 7500,
    "wired_w": 45,
    "weight_g": 232,
    "thickness_mm": 8.8,
    "ip": "IP64",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好",
    "main_cam_mp": 50
   },
   "features": [
    "阅读模式",
    "触控采样率最高 240Hz",
    "动态 RGB 灯效",
    "48 个月如新流畅体验",
    "小米超级岛 (HyperIsland)",
    "胶片相机",
    "HDR 模式",
    "夜景模式",
    "自动夜间模式",
    "DC 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 人脸解锁"
   ],
   "sources": [
    "https://www.mi.com/my/product/redmi-17-5g/specs/",
    "https://nanoreview.net/en/phone/xiaomi-redmi-17-5g"
   ]
  },
  {
   "id": "redmi-a7",
   "category": "phone",
   "brand": "Redmi",
   "model": "Redmi A7",
   "launch_my": "2026-08",
   "price_myr": 499,
   "status": "在售",
   "image": "img/phone/redmi-a7.png",
   "price_note": "",
   "variants": [
    {
     "label": "3+64GB",
     "price_myr": 499,
     "price_date": "2026-10-27",
     "ram_gb": 3,
     "storage_gb": 64
    }
   ],
   "specs": {
    "display_size_in": 6.88,
    "display_type": "LCD",
    "resolution": "1640×720",
    "refresh_hz": 120,
    "brightness_nits": 450,
    "chipset": "Unisoc T7250",
    "antutu": 360000,
    "ram_gb": 3,
    "storage_gb": 64,
    "ultrawide_mp": null,
    "front_mp": 8,
    "battery_mah": 5200,
    "wired_w": 15,
    "weight_g": 193,
    "thickness_mm": 8.26,
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": null,
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好",
    "main_cam_mp": 13
   },
   "features": [
    "湿手触控技术",
    "36 个月如新流畅体验",
    "侧边指纹解锁",
    "HDR 模式",
    "延时摄影",
    "人像模式",
    "夜景模式",
    "DC 调光"
   ],
   "ai_features": [
    "AI 人脸解锁"
   ],
   "sources": [
    "https://www.mi.com/my/product/redmi-a7/specs/"
   ]
  },
  {
   "id": "tecno-pova-8-5g",
   "category": "phone",
   "brand": "Tecno",
   "model": "POVA 8 5G",
   "launch_my": "2026-08",
   "price_myr": 1427,
   "status": "在售",
   "image": "img/phone/tecno-pova-8-5g.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1427,
     "price_date": "2026-10-12",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.76,
    "resolution": "2344×1080",
    "refresh_hz": 144,
    "brightness_nits": 950,
    "chipset": "Dimensity 7100",
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "front_mp": 13,
    "battery_mah": 8000,
    "wired_w": 45,
    "weight_g": 225,
    "thickness_mm": 8.8,
    "ip": "IP64",
    "dimming": null,
    "cooling": null,
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵低蓝光"
   },
   "features": [
    "游戏网络引擎 3.0",
    "双芯片信号增强系统",
    "超级天线矩阵 · 12 天线",
    "畅联 FreeLink 2.0（1500 米内）",
    "精准导航 2.0",
    "免费 3 年 256GB 云盘",
    "Alive Matrix 显示屏",
    "湿手油手触控识别 2.0",
    "全面防护抗冲击系统",
    "侧边指纹识别",
    "实况照片",
    "闪拍 (FlashSnap)",
    "3D 散热系统 15000mm²",
    "DC 调光"
   ],
   "ai_features": [
    "Ella 助手",
    "AI 健康助手",
    "AI 光影大师 2.0",
    "AI 去眩光",
    "全场景降噪",
    "AI 通话翻译",
    "AI 智慧中枢 (Mind Hub)",
    "YouTube 智能摘要"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/tecno-pova-8-5g",
    "https://www.devicespecifications.com/en/model/c355678f"
   ]
  },
  {
   "id": "honor-x6e",
   "category": "phone",
   "brand": "Honor",
   "model": "X6e",
   "launch_my": "2026-07",
   "price_myr": 699,
   "status": "在售",
   "image": "img/phone/honor-x6e.png",
   "price_note": "",
   "variants": [
    {
     "label": "4+128GB",
     "price_myr": 699,
     "price_date": "2026-10-05",
     "ram_gb": 4,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 6.61,
    "display_type": "TFT LCD",
    "resolution": "1604×720",
    "refresh_hz": 120,
    "brightness_nits": 1010,
    "chipset": "Helio G81-Ultra",
    "ram_gb": 4,
    "storage_gb": 128,
    "ultrawide_mp": null,
    "front_mp": 5,
    "battery_mah": 7500,
    "wired_w": 45,
    "weight_g": 207,
    "thickness_mm": 8.29,
    "ip": "IP64",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": "SGS 五星品质性能认证",
    "main_cam_mp": 50
   },
   "features": [
    "电子书模式",
    "动态调光 · 护眼"
   ],
   "ai_features": [
    "AI 消除",
    "AI 睡眠显示"
   ],
   "sources": [
    "https://www.honor.com/my/phones/honor-x6e/"
   ]
  },
  {
   "id": "huawei-pura-90s-pro",
   "category": "phone",
   "brand": "Huawei",
   "model": "Pura 90s Pro",
   "launch_my": "2026-07",
   "price_myr": 2999,
   "status": "在售",
   "price_note": "华为官网限时价 12+256GB RM2,999、12+512GB RM3,299（原价 RM3,699 / RM3,999），至 1 月 31 日",
   "variants": [
    {
     "label": "12+256GB",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_myr": 2999,
     "price_date": "2026-12-25",
     "price_old": 3699,
     "promo_until": "2027-01-31"
    },
    {
     "label": "12+512GB",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_myr": 3299,
     "price_date": "2026-12-25",
     "price_old": 3999,
     "promo_until": "2027-01-31"
    }
   ],
   "specs": {
    "display_size_in": 6.6,
    "display_type": "LTPO OLED",
    "resolution": "2760×1256",
    "refresh_hz": 120,
    "chipset": "Kirin 9030S",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 12.5,
    "tele_mp": 50,
    "front_mp": 13,
    "zoom_x": 4,
    "battery_mah": 6000,
    "wired_w": 66,
    "wireless_w": 50,
    "weight_g": 213.5,
    "thickness_mm": 8.2,
    "ip": "IP69",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "触控采样率最高 300Hz",
    "星闪 E2.0",
    "原色相机 2.0",
    "极速抓拍",
    "超级微距",
    "可调物理光圈",
    "NFC"
   ],
   "ai_features": [
    "AI 构图",
    "AI 动态图片",
    "大师 AI",
    "AI 去眩光",
    "AI 移动对象"
   ],
   "sources": [
    "https://consumer.huawei.com/my/phones/pura90s-pro/",
    "https://nanoreview.net/en/phone/huawei-pura-90s-pro"
   ],
   "image": "img/phone/huawei-pura-90s-pro.png"
  },
  {
   "id": "huawei-pura-90s-pro-max",
   "category": "phone",
   "brand": "Huawei",
   "model": "Pura 90s Pro Max",
   "launch_my": "2026-07",
   "price_myr": 4499,
   "status": "在售",
   "image": "img/phone/huawei-pura-90s-pro-max.png",
   "price_note": "华为官网限时价 12+512GB RM4,499（原价 RM4,899），至 1 月 31 日",
   "variants": [
    {
     "label": "12+512GB",
     "price_myr": 4499,
     "price_date": "2026-12-25",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_old": 4899,
     "promo_until": "2027-01-31"
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "display_type": "LTPO OLED",
    "resolution": "2880×1308",
    "refresh_hz": 120,
    "chipset": "Kirin 9030S",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 40,
    "tele_mp": 200,
    "front_mp": 13,
    "zoom_x": 4,
    "battery_mah": 6000,
    "wired_w": 100,
    "wireless_w": 80,
    "weight_g": 230.5,
    "thickness_mm": 8.1,
    "ip": "IP69",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "触控采样率最高 300Hz",
    "星闪 E2.0",
    "原色相机 2.0",
    "极速抓拍",
    "超级微距",
    "可调物理光圈",
    "NFC"
   ],
   "ai_features": [
    "AI 构图",
    "AI 动态图片",
    "大师 AI",
    "AI 去眩光",
    "AI 移动对象"
   ],
   "sources": [
    "https://consumer.huawei.com/my/phones/pura90s-pro-max/",
    "https://nanoreview.net/en/phone/huawei-pura-90s-pro-max"
   ]
  },
  {
   "id": "nothing-phone-4b",
   "category": "phone",
   "brand": "Nothing",
   "model": "Phone (4b)",
   "launch_my": "2026-07",
   "price_myr": 1449,
   "status": "在售",
   "image": "img/phone/nothing-phone-4b.png",
   "price_note": "Nothing 官网年终优惠延长至 2027 年 1 月 10 日；原价 RM1,599",
   "variants": [
    {
     "label": "8+128GB",
     "price_myr": 1449,
     "price_old": 1599,
     "price_date": "2026-12-06",
     "ram_gb": 8,
     "storage_gb": 128,
     "promo_until": "2027-01-10"
    }
   ],
   "specs": {
    "display_size_in": 6.77,
    "display_type": "Super AMOLED",
    "resolution": "2344×1080",
    "refresh_hz": 120,
    "brightness_nits": 2000,
    "chipset": "Qualcomm Kryo",
    "ram_gb": 8,
    "storage_gb": 128,
    "ultrawide_mp": 8,
    "front_mp": 16,
    "battery_mah": 6000,
    "wired_w": 33,
    "weight_g": 210,
    "thickness_mm": 8.6,
    "ip": "IP64",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "Ultra XDR 显示",
    "AI 語義分割 (12 層)",
    "人像優化",
    "夜間模式",
    "480Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/phone/nothing-phone-4b",
    "https://my.nothing.tech/collections/sale",
    "https://newswav.com/article/nothing-and-cmf-extend-malaysia-new-year-deals-until-10-january-2027-A2612_GqXE9U"
   ]
  },
  {
   "id": "oppo-reno16-5g",
   "category": "phone",
   "brand": "OPPO",
   "model": "Reno16 5G",
   "launch_my": "2026-07",
   "price_myr": 2399,
   "status": "在售",
   "image": "img/phone/oppo-reno16-5g.png",
   "price_note": "OPPO 官网现价 RM2,399（8+256GB，原价 RM2,499） / RM2,599（12+256GB） / RM3,199（12+512GB，原价 RM3,499）",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 2399,
     "price_date": "2027-01-01",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_old": 2499
    },
    {
     "label": "12+256GB",
     "price_myr": 2599,
     "price_date": "2027-01-01",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 3199,
     "price_date": "2026-12-02",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_old": 3499
    }
   ],
   "specs": {
    "display_size_in": 6.32,
    "display_type": "OLED",
    "resolution": "2640×1216",
    "refresh_hz": 120,
    "brightness_nits": 1800,
    "chipset": "Snapdragon 7 Gen 4",
    "ram_gb": 12,
    "storage_gb": 512,
    "ultrawide_mp": 50,
    "tele_mp": 50,
    "front_mp": 50,
    "zoom_x": 3.5,
    "battery_mah": 6700,
    "wired_w": 80,
    "weight_g": 193,
    "thickness_mm": 8.36,
    "ip": "IP69K",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 200
   },
   "features": [
    "触控采样率最高 240Hz",
    "HoloVerse 3D 技术",
    "湿手触控",
    "O+ 互联",
    "实况空间",
    "OPPO 锁定",
    "私有云计算",
    "UGC 游戏引擎优化",
    "游戏录屏 2.0",
    "准星辅助",
    "水下",
    "贴纸",
    "Hi-Res",
    "Google 智能镜头"
   ],
   "ai_features": [
    "AI 拼贴",
    "AI 快拍键",
    "AI 灵感空间 (Mind Space)",
    "AI 账单管家",
    "AI 智慧导航 (Mind Pilot)",
    "AI 菜单翻译",
    "AI 实时翻译",
    "AI 扫描与 AI 提取",
    "AI 性能加速 3.0 (HyperBoost)",
    "AI 网络加速 4.0 (LinkBoost)"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-reno/reno16/",
    "https://nanoreview.net/en/phone/oppo-reno-16"
   ]
  },
  {
   "id": "oppo-reno16-f-5g",
   "category": "phone",
   "brand": "OPPO",
   "model": "Reno16 F 5G",
   "launch_my": "2026-07",
   "price_myr": 1799,
   "status": "在售",
   "price_note": "OPPO 官网现价 RM1,999（8+256GB） / RM1,799（8+128GB，原价 RM1,899）",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1999,
     "price_date": "2027-01-01",
     "ram_gb": 8,
     "storage_gb": 256
    },
    {
     "label": "8+128GB",
     "ram_gb": 8,
     "storage_gb": 128,
     "price_myr": 1799,
     "price_date": "2027-01-01",
     "price_old": 1899
    }
   ],
   "specs": {
    "display_size_in": 6.57,
    "display_type": "OLED",
    "resolution": "2372×1080",
    "refresh_hz": 120,
    "brightness_nits": 1400,
    "chipset": "Dimensity 7300-Energy",
    "antutu": 790000,
    "ram_gb": 8,
    "storage_gb": 256,
    "ultrawide_mp": 8,
    "tele_mp": 50,
    "front_mp": 50,
    "zoom_x": 3.5,
    "battery_mah": 7000,
    "wired_w": 80,
    "weight_g": 197,
    "thickness_mm": 8.58,
    "ip": "IP69K",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "触控采样率最高 240Hz",
    "HoloVerse 3D 技术",
    "湿手触控",
    "O+ 互联",
    "实况空间",
    "OPPO 锁定",
    "私有云计算",
    "UGC 游戏引擎优化",
    "准星辅助",
    "音效",
    "Google 智能镜头",
    "水下",
    "文档扫描"
   ],
   "ai_features": [
    "AI 拼贴",
    "AI 快拍键",
    "AI 灵感空间 (Mind Space)",
    "AI 账单管家",
    "AI 智慧导航 (Mind Pilot)",
    "AI 菜单翻译",
    "AI 实时翻译",
    "AI 扫描与 AI 提取",
    "AI 性能加速 3.0 (HyperBoost)",
    "AI 网络加速 4.0 (LinkBoost)"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-reno/reno16-f/",
    "https://nanoreview.net/en/phone/oppo-reno-16-f-5g",
    "https://www.oppo.com/my/product/oppo-reno16-f-5g.P.P1100968"
   ],
   "image": "img/phone/oppo-reno16-f-5g.png"
  },
  {
   "id": "oppo-reno16-f-5g-eco-edition",
   "category": "phone",
   "brand": "OPPO",
   "model": "Reno16 F 5G Eco Edition",
   "launch_my": "2026-07",
   "price_myr": 1699,
   "status": "在售",
   "image": "img/phone/oppo-reno16-f-5g-eco-edition.png",
   "price_note": "OPPO 官网现价 RM1,699（8+128GB，原价 RM1,799）",
   "variants": [
    {
     "label": "8+128GB",
     "price_myr": 1699,
     "price_date": "2027-01-01",
     "ram_gb": 8,
     "storage_gb": 128,
     "price_old": 1799
    }
   ],
   "specs": {
    "display_size_in": 6.57,
    "display_type": "AMOLED",
    "resolution": "2372×1080",
    "refresh_hz": 120,
    "brightness_nits": 1400,
    "chipset": "Dimensity 7300-Energy",
    "ram_gb": 8,
    "storage_gb": 128,
    "ultrawide_mp": 8,
    "tele_mp": 50,
    "front_mp": 50,
    "zoom_x": 3.5,
    "battery_mah": 7000,
    "wired_w": 80,
    "weight_g": 197,
    "thickness_mm": 8.58,
    "ip": "IP69K",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "触控采样率最高 240Hz",
    "HoloVerse 3D 技术",
    "湿手触控",
    "O+ 互联",
    "实况空间",
    "OPPO 锁定",
    "私有云计算",
    "UGC 游戏引擎优化",
    "准星辅助",
    "音效",
    "慢动作",
    "贴纸",
    "Hi-Res",
    "Google 智能镜头"
   ],
   "ai_features": [
    "AI 拼贴",
    "AI 快拍键",
    "AI 灵感空间 (Mind Space)",
    "AI 账单管家",
    "AI 智慧导航 (Mind Pilot)",
    "AI 菜单翻译",
    "AI 实时翻译",
    "AI 扫描与 AI 提取",
    "AI 性能加速 3.0 (HyperBoost)",
    "AI 网络加速 4.0 (LinkBoost)"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-reno/reno16-f-eco-edition/",
    "https://nanoreview.net/en/phone/oppo-reno-16-f-5g",
    "https://www.oppo.com/my/product/oppo-reno16-f-5g-eco-edition.P.P1100969"
   ]
  },
  {
   "id": "oppo-reno16-pro-5g",
   "category": "phone",
   "brand": "OPPO",
   "model": "Reno16 Pro 5G",
   "launch_my": "2026-07",
   "price_myr": 3699,
   "status": "在售",
   "image": "img/phone/oppo-reno16-pro-5g.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 3699,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.32,
    "display_type": "OLED",
    "resolution": "2640×1216",
    "refresh_hz": 144,
    "brightness_nits": 1800,
    "chipset": "Dimensity 8550 SUPER",
    "ram_gb": 12,
    "storage_gb": 256,
    "main_cam_mp": 200,
    "ultrawide_mp": 50,
    "tele_mp": 50,
    "front_mp": 50,
    "zoom_x": 3.5,
    "battery_mah": 6700,
    "wired_w": 80,
    "weight_g": 191,
    "thickness_mm": 8.36,
    "ip": "IP69K",
    "dimming": "PWM 90Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "触控采样率最高 240Hz",
    "HoloVerse 3D 技术",
    "湿手触控",
    "O+ 互联",
    "实况空间",
    "OPPO 锁定",
    "私有云计算",
    "UGC 游戏引擎优化",
    "游戏录屏 2.0",
    "超高帧率与超级 HDR",
    "慢动作",
    "贴纸",
    "Hi-Res",
    "Google 智能镜头"
   ],
   "ai_features": [
    "AI 拼贴",
    "AI 快拍键",
    "AI 灵感空间 (Mind Space)",
    "AI 账单管家",
    "AI 智慧导航 (Mind Pilot)",
    "AI 菜单翻译",
    "AI 实时翻译",
    "AI 扫描与 AI 提取",
    "AI 性能加速 3.0 (HyperBoost)",
    "AI 网络加速 4.0 (LinkBoost)"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-reno/reno16-pro/",
    "https://nanoreview.net/en/phone/oppo-reno-16-pro-5g-global"
   ]
  },
  {
   "id": "samsung-galaxy-a27-5g",
   "category": "phone",
   "brand": "Samsung",
   "model": "Galaxy A27 5G",
   "launch_my": "2026-07",
   "price_myr": 1299,
   "status": "在售",
   "image": "img/phone/samsung-galaxy-a27-5g.png",
   "price_note": "三星官网新增 8+256GB 版 RM1,699；8+128GB 版目前缺货、未显示价格",
   "variants": [
    {
     "label": "8+128GB",
     "price_myr": 1299,
     "price_old": 1399,
     "price_date": "2026-09-14",
     "ram_gb": 8,
     "storage_gb": 128
    },
    {
     "label": "8+256GB",
     "price_myr": 1699,
     "price_date": "2026-11-27",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.7,
    "display_type": "Super AMOLED",
    "resolution": "2340×1080",
    "refresh_hz": 120,
    "chipset": "Snapdragon 6 Gen 3",
    "ram_gb": 8,
    "storage_gb": 128,
    "ultrawide_mp": 5,
    "front_mp": 12,
    "battery_mah": 5000,
    "weight_g": 200,
    "thickness_mm": 7.8,
    "ip": "IP64",
    "dimming": null,
    "cooling": null,
    "speakers": "单扬声器 · Dolby Atmos",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "视觉增强 (Vision Booster)",
    "6 次系统与安全升级",
    "三星 Knox",
    "快速分享 (Quick Share)",
    "NFC"
   ],
   "ai_features": [
    "圈选即搜 (Circle to Search)",
    "Google Gemini",
    "AI 消除",
    "语音转写"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/samsung-galaxy-a27-5g"
   ]
  },
  {
   "id": "samsung-galaxy-z-fold8-ultra",
   "category": "phone",
   "brand": "Samsung",
   "model": "Galaxy Z Fold8 Ultra",
   "launch_my": "2026-07",
   "price_myr": 7199,
   "status": "在售",
   "image": "img/phone/samsung-galaxy-z-fold8-ultra.png",
   "price_note": "三星官网现价 RM7,199（12+256GB，原价 RM8,099） / RM7,999（12+512GB，原价 RM8,899） / RM9,999（16+1TB，原价 RM10,499）；未标明截止日期；16+1TB 今天未显示价格，为此前价格",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 7199,
     "price_old": 8099,
     "price_date": "2027-01-01",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 7999,
     "price_old": 8899,
     "price_date": "2027-01-01",
     "ram_gb": 12,
     "storage_gb": 512
    },
    {
     "label": "16+1TB",
     "price_myr": 9999,
     "price_old": 10499,
     "price_date": "2026-12-01",
     "ram_gb": 16,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_type": "Dynamic AMOLED 2X",
    "resolution": "2504×2256",
    "brightness_nits": 3600,
    "chipset": "Snapdragon 8 Elite Gen 5",
    "ram_gb": 16,
    "storage_gb": 1024,
    "main_cam_mp": 200,
    "ultrawide_mp": 50,
    "tele_mp": 10,
    "front_mp": 10,
    "zoom_x": 2,
    "battery_mah": 5000,
    "wired_w": 45,
    "wireless_w": 20,
    "weight_g": 215,
    "thickness_mm": null,
    "ip": "IP48",
    "display_size_in": 8,
    "cover_size_in": 6.5,
    "cover_type": "Dynamic AMOLED 2X · 2520×1080",
    "thickness_folded_mm": 8.9,
    "thickness_unfolded_mm": 4.1,
    "dimming": "PWM 240Hz",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "电影级 LUT 配置",
    "8K 母带级音质",
    "换机体验",
    "快速分享 (Quick Share)",
    "Try Galaxy 体验",
    "Knox 隐私保护",
    "高级石墨阵列",
    "NFC"
   ],
   "ai_features": [
    "AI 追星拍 (My Fan Cam)",
    "照片助手（生成式填充）",
    "AI 专业视觉引擎",
    "Now Nudge（相机情境智能操作）"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/samsung-galaxy-z-fold-8-ultra"
   ]
  },
  {
   "id": "honor-600-pro-molly-limited-edition",
   "category": "phone",
   "brand": "Honor",
   "model": "600 Pro MOLLY Limited Edition",
   "launch_my": "2026-06",
   "price_myr": 3999,
   "status": "在售",
   "image": "img/phone/honor-600-pro-molly-limited-edition.png",
   "price_note": "HONOR 官网现价 RM3,999（12+512GB，MOLLY 限量版只有这一个版本）",
   "variants": [
    {
     "label": "12+512GB",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_myr": 3999,
     "price_date": "2026-12-20"
    }
   ],
   "specs": {
    "display_size_in": 6.57,
    "display_type": "AMOLED",
    "resolution": "2728×1264",
    "ram_gb": 12,
    "storage_gb": 512,
    "front_mp": 50,
    "battery_mah": 7000,
    "wired_w": 80,
    "wireless_w": 50,
    "weight_g": 200,
    "thickness_mm": 7.8,
    "ip": "IP69K",
    "dimming": "PWM 3840Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": "SGS 五星品质性能认证",
    "main_cam_mp": 200,
    "ultrawide_mp": 12
   },
   "features": [
    "舞台模式",
    "经典",
    "胶片",
    "模拟"
   ],
   "ai_features": [
    "AI 增强人像",
    "AI 增强变焦",
    "AI 相机"
   ],
   "sources": [
    "https://www.honor.com/my/phones/honor-600-pro/",
    "https://nanoreview.net/en/phone/honor-600-pro",
    "https://www.honor.com/my/phones/honor-600-pro-molly/",
    "https://www.honor.com/my/phones/honor-600-pro-molly/buy/"
   ]
  },
  {
   "id": "honor-magic-v6",
   "category": "phone",
   "brand": "Honor",
   "model": "Magic V6",
   "launch_my": "2026-06",
   "price_myr": 6999,
   "status": "在售",
   "image": "img/phone/honor-magic-v6.png",
   "price_note": "荣耀官网现价 RM6,999（16+512GB，原价 RM7,699，优惠至 1 月 31 日） / RM8,199（16+1TB，原价 RM8,899，优惠至 1 月 31 日）",
   "variants": [
    {
     "label": "16+512GB",
     "price_myr": 6999,
     "price_date": "2026-12-02",
     "ram_gb": 16,
     "storage_gb": 512,
     "price_old": 7699,
     "promo_until": "2027-01-31"
    },
    {
     "label": "16+1TB",
     "price_myr": 8199,
     "price_date": "2026-12-02",
     "ram_gb": 16,
     "storage_gb": 1024,
     "price_old": 8899,
     "promo_until": "2027-01-31"
    }
   ],
   "specs": {
    "display_size_in": 7.95,
    "display_type": "LTPO OLED",
    "resolution": "2352×2172",
    "refresh_hz": 120,
    "brightness_nits": 6000,
    "chipset": "Snapdragon 8 Elite Gen 5",
    "ram_gb": 16,
    "storage_gb": 1024,
    "ultrawide_mp": 50,
    "tele_mp": 64,
    "front_mp": 20,
    "zoom_x": 3,
    "battery_mah": 6660,
    "wired_w": 80,
    "wireless_w": 66,
    "weight_g": 219,
    "thickness_mm": null,
    "ip": "IP69",
    "cover_size_in": 6.52,
    "cover_type": "LTPO OLED · 2420×1080",
    "thickness_folded_mm": 8.75,
    "thickness_unfolded_mm": 4,
    "thickness_note": "白色版 8.75 / 4.0 mm · 其他颜色 9.0 / 4.1 mm",
    "dimming": "PWM 4320Hz · DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": "SGS 折叠耐久认证",
    "main_cam_mp": 50
   },
   "features": [
    "荣耀文档",
    "快速折叠 (Fast-Flex)",
    "荣耀笔记",
    "智能多窗口",
    "应用扩展",
    "一滑分屏",
    "横向分屏",
    "应用分身",
    "屏幕共享",
    "荣耀 C1+ 射频增强芯片",
    "实况视频",
    "舞台模式",
    "高清超级连拍",
    "智能对焦"
   ],
   "ai_features": [
    "AI 离焦护眼显示",
    "AI 会议助手",
    "AI 屏幕建议",
    "AI 隐私通话",
    "Gemini 助手",
    "Gemini Live",
    "AI 写作工具",
    "AI 通话翻译",
    "AI 深度伪造检测",
    "AI 消除路人",
    "去反光",
    "AI 放大",
    "AI 抠图",
    "AI 扩图"
   ],
   "sources": [
    "https://www.honor.com/my/phones/honor-magic-v6/",
    "https://nanoreview.net/en/phone/honor-magic-v6"
   ]
  },
  {
   "id": "honor-x7b-5g",
   "category": "phone",
   "brand": "Honor",
   "model": "X7b 5G",
   "launch_my": "2026-06",
   "price_myr": 899,
   "status": "在售",
   "image": "img/phone/honor-x7b-5g.png",
   "price_note": "HONOR 官网标价 RM899，目前缺货（到货通知）",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 899,
     "price_date": "2026-11-26",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "display_type": "TFT",
    "resolution": "2412×1080",
    "refresh_hz": 90,
    "brightness_nits": 850,
    "chipset": "Dimensity 6020",
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 108,
    "front_mp": 8,
    "battery_mah": 6000,
    "wired_w": 35,
    "weight_g": 199,
    "thickness_mm": 8.24,
    "dimming": null,
    "cooling": null,
    "speakers": "立体声双扬声器 · 200% 音量",
    "certs": null
   },
   "features": [
    "暗光护眼",
    "多路录像"
   ],
   "ai_features": [],
   "sources": [
    "https://www.honor.com/my/phones/honor-x7b-5g/"
   ]
  },
  {
   "id": "honor-x7e",
   "category": "phone",
   "brand": "Honor",
   "model": "X7e",
   "launch_my": "2026-06",
   "price_myr": 899,
   "status": "在售",
   "image": "img/phone/honor-x7e.png",
   "price_note": "",
   "variants": [
    {
     "label": "6+256GB",
     "price_myr": 899,
     "price_old": 1199,
     "price_date": "2026-11-02",
     "ram_gb": 6,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.61,
    "display_type": "TFT LCD",
    "resolution": "1604×720",
    "refresh_hz": 120,
    "brightness_nits": 1010,
    "chipset": "Helio G81-Ultra",
    "ram_gb": 6,
    "storage_gb": 256,
    "ultrawide_mp": null,
    "front_mp": 5,
    "battery_mah": 7500,
    "wired_w": 45,
    "weight_g": 207,
    "thickness_mm": 8.29,
    "ip": "IP64",
    "dimming": null,
    "cooling": null,
    "speakers": "单扬声器",
    "certs": "SGS 五星品质性能认证",
    "main_cam_mp": 50
   },
   "features": [
    "电子书模式",
    "人像",
    "延时摄影",
    "夜景",
    "慢动作",
    "动态调光 · 护眼"
   ],
   "ai_features": [
    "AI 键",
    "AI 回忆",
    "AI 识别",
    "AI 摘要",
    "AI 设置助手",
    "Google Gemini",
    "AI 写作",
    "AI 消除",
    "AI 放大",
    "AI 去反光",
    "AI 扩图",
    "AI 防闭眼",
    "AI 睡眠显示"
   ],
   "sources": [
    "https://www.honor.com/my/phones/honor-x7e/",
    "https://nanoreview.net/en/phone/honor-x7e"
   ]
  },
  {
   "id": "huawei-nova-15-max",
   "category": "phone",
   "brand": "Huawei",
   "model": "Nova 15 Max",
   "launch_my": "2026-06",
   "price_myr": 1699,
   "status": "在售",
   "image": "img/phone/huawei-nova-15-max.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1699,
     "price_date": "2026-10-05",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.84,
    "display_type": "OLED",
    "resolution": "2756×1272",
    "refresh_hz": 120,
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "front_mp": 8,
    "battery_mah": 8500,
    "wired_w": 40,
    "weight_g": 232,
    "thickness_mm": 7.98,
    "dimming": "PWM 2160Hz · DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "300Hz 触控采样率",
    "能量增强电池",
    "智能遥控",
    "即时小组件",
    "快捷通话",
    "安全中心",
    "隐私中心",
    "大光圈",
    "贴纸",
    "Hi-Res",
    "动态图片",
    "2160Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 图像防抖 (AIS)",
    "AI 最佳表情"
   ],
   "sources": [
    "https://consumer.huawei.com/my/phones/nova15-max/",
    "https://nanoreview.net/en/phone/huawei-nova-15-max"
   ]
  },
  {
   "id": "realme-16-5g",
   "category": "phone",
   "brand": "realme",
   "model": "16 5G",
   "launch_my": "2026-06",
   "price_myr": 1499,
   "status": "在售",
   "image": "img/phone/realme-16-5g.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1499,
     "price_old": 1699,
     "price_date": "2026-10-15",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.57,
    "display_type": "AMOLED",
    "resolution": "2372×1080",
    "refresh_hz": 120,
    "brightness_nits": 4200,
    "chipset": "Dimensity 6400 Turbo",
    "antutu": 680000,
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "front_mp": 50,
    "battery_mah": 7000,
    "wired_w": 60,
    "weight_g": 183,
    "thickness_mm": 8.1,
    "ip": "IP69",
    "dimming": "PWM 2160Hz · DC 调光",
    "cooling": "VC 均热板 6,050mm²",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "触控采样率最高 240Hz",
    "默认 120Hz",
    "相机栏",
    "自拍镜像",
    "LumaColor 影像",
    "3000Hz 瞬时采样率",
    "Flux 引擎",
    "72 个月流畅保障",
    "轻玻璃设计",
    "冰块图标",
    "双景录像",
    "Hi-Res",
    "移轴",
    "电影模式"
   ],
   "ai_features": [
    "AI 风景",
    "AI 修图精灵 (AI Edit Genie)",
    "AI 一键成片",
    "AI 主体弹出",
    "AI 人像柔光",
    "AI 影像工具箱",
    "AI 消除",
    "AI 去模糊",
    "AI 超清晰",
    "AI 智能充电",
    "AI 智能省电"
   ],
   "sources": [
    "https://www.realme.com/my/realme-16-5g",
    "https://nanoreview.net/en/phone/realme-16"
   ]
  },
  {
   "id": "realme-16t-5g",
   "category": "phone",
   "brand": "realme",
   "model": "16T 5G",
   "launch_my": "2026-06",
   "price_myr": 1299,
   "status": "在售",
   "image": "img/phone/realme-16t-5g.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1299,
     "price_old": 1499,
     "price_date": "2026-10-15",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "display_type": "LCD",
    "resolution": "1570×720",
    "refresh_hz": 144,
    "brightness_nits": 1200,
    "chipset": "Dimensity 6300",
    "antutu": 650000,
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "front_mp": 16,
    "battery_mah": 8000,
    "wired_w": 45,
    "weight_g": 224,
    "thickness_mm": 8.88,
    "ip": "IP69",
    "dimming": "DC 调光",
    "cooling": "VC 均热板 5,300mm²",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "触控采样率最高 180Hz",
    "默认 120Hz",
    "LumaColor 影像",
    "6 年流畅性能",
    "Flux 引擎",
    "GT 性能加速 (GT Boost)",
    "电影模式",
    "慢动作",
    "双景录像",
    "延时摄影",
    "5300mm² AirFlow VC 散热",
    "NFC"
   ],
   "ai_features": [
    "AI 风景",
    "AI 人像柔光",
    "AI 主体弹出",
    "AI 侧颜人像",
    "AI 足球明星",
    "AI 风格化 (StyleMe)",
    "AI 补光 (LightMe)",
    "AI 消除",
    "AI 完美抓拍",
    "AI 一键成片",
    "AI 加速"
   ],
   "sources": [
    "https://www.realme.com/my/realme-16t-5g",
    "https://nanoreview.net/en/phone/realme-16t"
   ]
  },
  {
   "id": "realme-p4-lite",
   "category": "phone",
   "brand": "realme",
   "model": "P4 Lite",
   "launch_my": "2026-06",
   "price_myr": 523,
   "status": "在售",
   "image": "img/phone/realme-p4-lite.png",
   "price_note": "",
   "variants": [
    {
     "label": "4+64GB",
     "price_myr": 523,
     "price_old": 569,
     "price_date": "2026-09-14",
     "ram_gb": 4,
     "storage_gb": 64
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "display_type": "LCD",
    "resolution": "1570×720",
    "refresh_hz": 120,
    "brightness_nits": 900,
    "chipset": "Unisoc T7250",
    "antutu": 390000,
    "ram_gb": 4,
    "storage_gb": 64,
    "main_cam_mp": 8,
    "front_mp": 5,
    "battery_mah": 7000,
    "wired_w": 15,
    "weight_g": 208,
    "thickness_mm": 8.38,
    "ip": "IP64",
    "dimming": "DC 调光",
    "cooling": "石墨散热 10,000mm²",
    "speakers": null,
    "certs": null
   },
   "features": [
    "触控采样率最高 240Hz（默认 120Hz）",
    "热门游戏最高 60FPS",
    "迷你胶囊",
    "湿手触控",
    "扬声器清洁",
    "320+ 项严苛测试",
    "HyperSignal 天线系统",
    "双景录像",
    "延时摄影",
    "贴纸",
    "超级文本 (Hypertext)",
    "10000mm² 超大石墨散热"
   ],
   "ai_features": [
    "游戏助手侧边栏",
    "AI 学习与创作",
    "AI 后置相机",
    "AI 消除",
    "AI 清晰人脸",
    "AI 智能抠图"
   ],
   "sources": [
    "https://www.realme.com/my/realme-p4-lite"
   ]
  },
  {
   "id": "realme-p4-power-5g",
   "category": "phone",
   "brand": "realme",
   "model": "P4 Power 5G",
   "launch_my": "2026-06",
   "price_myr": 1799,
   "status": "在售",
   "image": "img/phone/realme-p4-power-5g.png",
   "price_note": "realme Lazada 官方店标价 RM1,999，减店家券 RM200 后的价格（12 月 24 日查，不含平台优惠）",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 1799,
     "price_old": 1999,
     "price_date": "2026-12-24",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "display_type": "AMOLED",
    "resolution": "2800×1280",
    "refresh_hz": 144,
    "brightness_nits": 6500,
    "chipset": "Dimensity 7400-Ultra",
    "ram_gb": 12,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "front_mp": 16,
    "battery_mah": 10001,
    "wired_w": 80,
    "weight_g": 219,
    "thickness_mm": 9.08,
    "ip": "IP69",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": null,
    "certs": "TÜV 莱茵五星电池认证"
   },
   "features": [
    "触控采样率最高 240Hz",
    "默认 120Hz",
    "湿手触控技术",
    "轻玻璃设计",
    "Flux 引擎",
    "长曝光",
    "全景",
    "慢动作",
    "双景录像",
    "NFC"
   ],
   "ai_features": [
    "AI 风景",
    "AI 超清晰",
    "AI 超级运动抓拍",
    "AI 常开 HDR",
    "AI 一键成片",
    "AI 修图精灵 (AI Edit Genie)",
    "AI 补光 (LightMe)",
    "AI 风格化 (StyleMe)",
    "AI 智能回复"
   ],
   "sources": [
    "https://www.realme.com/my/realme-p4-power-5g",
    "https://nanoreview.net/en/phone/realme-p4-power",
    "https://www.lazada.com.my/products/pdp-i14916154422.html"
   ]
  },
  {
   "id": "realme-p4x",
   "category": "phone",
   "brand": "realme",
   "model": "P4x",
   "launch_my": "2026-06",
   "price_myr": 799,
   "status": "在售",
   "image": "img/phone/realme-p4x.png",
   "price_note": "",
   "variants": [
    {
     "label": "4+256GB",
     "price_myr": 799,
     "price_old": 869,
     "price_date": "2026-09-14",
     "ram_gb": 4,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "resolution": "1570×720",
    "refresh_hz": 120,
    "brightness_nits": 900,
    "chipset": "Unisoc T7250",
    "antutu": 390000,
    "ram_gb": 4,
    "storage_gb": 256,
    "ultrawide_mp": null,
    "front_mp": 5,
    "battery_mah": 8000,
    "wired_w": 45,
    "weight_g": 219,
    "thickness_mm": 8.78,
    "ip": "IP64",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": "MIL-STD-810H 军规抗摔",
    "main_cam_mp": 50
   },
   "features": [
    "触控采样率最高 240Hz",
    "默认 120Hz",
    "极限加速 (Ultra Boost)",
    "游戏空间",
    "慢动作",
    "双景录像",
    "延时摄影",
    "贴纸",
    "11124mm² 散热系统"
   ],
   "ai_features": [
    "AI 省电模式",
    "AI 长寿命充电算法",
    "AI 夜间充电模式",
    "AI 清凉模式",
    "AI 游戏伙伴",
    "AI 脉冲灯效",
    "Google Gemini"
   ],
   "sources": [
    "https://www.realme.com/my/realme-p4x",
    "https://nanoreview.net/en/phone/realme-p4x-5g"
   ]
  },
  {
   "id": "redmagic-11s-pro",
   "category": "phone",
   "brand": "RedMagic",
   "model": "REDMAGIC 11S Pro",
   "launch_my": "2026-06",
   "price_myr": 3799,
   "status": "在售",
   "image": "img/phone/redmagic-11s-pro.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 3799,
     "price_date": "2026-07-13",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "16+512GB",
     "price_myr": 4499,
     "price_date": "2026-07-13",
     "ram_gb": 16,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.85,
    "display_type": "AMOLED",
    "resolution": "2688×1216",
    "refresh_hz": 144,
    "brightness_nits": 1800,
    "chipset": "Snapdragon 8 Elite Gen 5",
    "ram_gb": 16,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "front_mp": 16,
    "battery_mah": 7500,
    "wireless_w": 80,
    "weight_g": 230,
    "thickness_mm": 8.9,
    "dimming": "DC 调光",
    "cooling": "内置主动散热风扇",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "金属中框 + 康宁玻璃后盖",
    "触控采样率最高 3000Hz",
    "多指 360Hz 触控",
    "520Hz 触控采样肩键",
    "魔法键",
    "RGB 灯效",
    "能量魔方 3.0 · 骁龙畅玩",
    "魔法触控 4.0",
    "侦察模式",
    "构图辅助线",
    "2592Hz PWM + DC 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 肩键",
    "Google Gemini",
    "照片搜索",
    "图像编辑",
    "圈选即搜 (Circle to Search)",
    "实时翻译",
    "通话字幕"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/zte-nubia-red-magic-11s-pro"
   ]
  },
  {
   "id": "vivo-y31s-5g",
   "category": "phone",
   "brand": "vivo",
   "model": "Y31s 5G",
   "launch_my": "2026-06",
   "price_myr": 1099,
   "status": "在售",
   "price_note": "vivo 官网现价 RM1,099（6+128GB，原价 RM1,299） / RM1,499（6+256GB） / RM1,499（8+256GB，原价 RM1,699）",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 1099,
     "price_old": 1299,
     "launch_my": "2026-08",
     "price_date": "2026-12-20",
     "ram_gb": 6,
     "storage_gb": 128
    },
    {
     "label": "6+256GB",
     "price_myr": 1499,
     "price_date": "2027-01-01",
     "ram_gb": 6,
     "storage_gb": 256
    },
    {
     "label": "8+256GB",
     "price_myr": 1499,
     "price_date": "2026-11-15",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_old": 1699
    }
   ],
   "specs": {
    "display_size_in": 6.74,
    "display_type": "LCD",
    "resolution": "2408×1080",
    "refresh_hz": 120,
    "brightness_nits": 1050,
    "chipset": "Snapdragon 4 Gen 2",
    "antutu": 450000,
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "front_mp": 32,
    "battery_mah": 6500,
    "wired_w": 44,
    "weight_g": 209,
    "thickness_mm": 8.39,
    "ip": "IP69",
    "dimming": null,
    "cooling": null,
    "speakers": "立体声双扬声器 · 400% 音量",
    "certs": "SGS 五星抗摔认证 · TÜV 莱茵低蓝光"
   },
   "features": [
    "旗舰四曲面设计",
    "动态灯效",
    "29 维安全防护",
    "湿手触控技术",
    "一键排水",
    "三层防水结构",
    "实况照片",
    "慢动作",
    "专业模式",
    "文档",
    "NFC"
   ],
   "ai_features": [
    "圈选即搜 (Circle to Search)",
    "AI 屏幕翻译",
    "AI 超级连接",
    "AI 消除",
    "AI 照片增强"
   ],
   "sources": [
    "https://www.vivo.com/my/products/y31s-5g"
   ],
   "image": "img/phone/vivo-y31s-5g.png"
  },
  {
   "id": "xiaomi-17t",
   "category": "phone",
   "brand": "Xiaomi",
   "model": "Xiaomi 17T",
   "launch_my": "2026-06",
   "price_myr": 2099,
   "status": "在售",
   "image": "img/phone/xiaomi-17t.png",
   "price_note": "mi.com 官网现价 RM2,099（12+256GB，原价 RM2,399） / RM2,499（12+512GB）",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 2099,
     "price_old": 2399,
     "price_date": "2027-01-02",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 2499,
     "price_date": "2026-07-06",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.59,
    "display_type": "AMOLED",
    "resolution": "2756×1268",
    "refresh_hz": 120,
    "brightness_nits": 3500,
    "chipset": "Dimensity 8500-Ultra",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 12,
    "tele_mp": 50,
    "front_mp": 32,
    "zoom_x": 5,
    "battery_mah": 6500,
    "wired_w": 67,
    "weight_g": 200,
    "thickness_mm": 8.17,
    "ip": "IP68",
    "dimming": "PWM 3840Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好 · TÜV 莱茵智能护眼"
   },
   "features": [
    "触控采样率 480Hz",
    "3200Hz 瞬时触控采样率",
    "湿手触控技术 2.0",
    "无缝共享",
    "光学校准",
    "蓝光暴露",
    "智能感应",
    "全场景护眼体验",
    "小米澎湃 T1+/T1S 信号芯片 · 高性能天线阵列",
    "两种徕卡影调",
    "徕卡滤镜",
    "徕卡经典快门声",
    "徕卡水印"
   ],
   "ai_features": [
    "AI 超级变焦",
    "AI 写作",
    "AI 语音识别",
    "AI 同声传译",
    "AI 搜索",
    "AI 动态壁纸",
    "AI 创意助手",
    "圈选即搜 (Circle to Search)",
    "Google Gemini",
    "AI 人脸解锁",
    "AI 混音",
    "AI 抠图",
    "AI 美颜",
    "AI 图像增强"
   ],
   "sources": [
    "https://www.mi.com/my/product/xiaomi-17t/specs/",
    "https://nanoreview.net/en/phone/xiaomi-17t"
   ]
  },
  {
   "id": "xiaomi-17t-pro",
   "category": "phone",
   "brand": "Xiaomi",
   "model": "Xiaomi 17T Pro",
   "launch_my": "2026-05-28",
   "price_myr": 2899,
   "status": "在售",
   "image": "img/phone/xiaomi-17t-pro.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 2899,
     "price_date": "2026-06-08",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 3199,
     "price_date": "2026-06-08",
     "ram_gb": 12,
     "storage_gb": 512
    },
    {
     "label": "12+1TB",
     "price_myr": 3499,
     "price_date": "2026-06-08",
     "ram_gb": 12,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 6.83,
    "display_type": "AMOLED",
    "resolution": "1.5K",
    "refresh_hz": 144,
    "brightness_nits": 3500,
    "chipset": "Dimensity 9500",
    "ram_gb": 12,
    "storage_gb": 1024,
    "main_cam_mp": 50,
    "ultrawide_mp": 12,
    "tele_mp": 50,
    "zoom_x": 5,
    "front_mp": 32,
    "battery_mah": 7000,
    "wired_w": 100,
    "wireless_w": 50,
    "weight_g": 219,
    "thickness_mm": 8.25,
    "ip": "IP68",
    "os": "Xiaomi HyperOS 3",
    "update_years": null,
    "antutu": 3500000,
    "dimming": "PWM 120Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好 · TÜV 莱茵智能护眼"
   },
   "features": [
    "Leica Live Moment 动态瞬间",
    "Live 电影运镜变焦模式",
    "4K 60fps 电影级录像"
   ],
   "ai_features": [
    "AI 超级变焦 (AI Ultra Zoom)"
   ],
   "sources": [
    "https://www.lowyat.net/2026/394119/xiaomi-17t-series-officially-launches-pre-orders-now-available-in-malaysia/",
    "https://bgr.com/2198979/xiaomi-17t-pro-review/",
    "https://www.mi.com/my/product/xiaomi-17t-pro/specs/",
    "https://nanoreview.net/en/phone/xiaomi-17t-pro"
   ]
  },
  {
   "id": "infinix-gt-50-pro",
   "category": "phone",
   "brand": "Infinix",
   "model": "GT 50 Pro",
   "launch_my": "2026-05-05",
   "price_myr": 1899,
   "status": "在售",
   "image": "img/phone/infinix-gt-50-pro.png",
   "price_note": "Infinix 佳节优惠价 RM1,899（12+256GB），2026 年 12 月 12 日至 2027 年 1 月 9 日，Infinix 品牌店与 Shopee / TikTok Shop 官方店",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 1899,
     "price_old": 2229,
     "price_date": "2026-12-23",
     "ram_gb": 12,
     "storage_gb": 256,
     "promo_until": "2027-01-09"
    },
    {
     "label": "12+512GB",
     "price_myr": 2559,
     "price_old": null,
     "price_date": "2026-12-24",
     "ram_gb": 12,
     "storage_gb": 512,
     "specs": {
      "antutu": 2200000
     }
    }
   ],
   "specs": {
    "display_size_in": 6.78,
    "display_type": "AMOLED",
    "resolution": "2644×1208",
    "refresh_hz": 144,
    "brightness_nits": 4500,
    "chipset": "Dimensity 8400 Ultimate",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "tele_mp": null,
    "zoom_x": null,
    "front_mp": 13,
    "battery_mah": 6500,
    "wired_w": 45,
    "wireless_w": 30,
    "weight_g": 198,
    "thickness_mm": 8.2,
    "ip": "IP64",
    "os": null,
    "update_years": null,
    "antutu": 1600000,
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "MagCharge Cooler 2.0 磁吸散热背夹（选配）",
    "无线旁路充电（配合背夹）",
    "主摄 OIS 光学防抖"
   ],
   "ai_features": [
    "AI 相机",
    "AI 魔法变声",
    "AI 语音提示",
    "AI RAW 影像",
    "AI 消除",
    "AI 扩图",
    "AI 去眩光",
    "AI 去阴影",
    "AI 去反光",
    "AI 闪记 (FlashMemo)",
    "AI 扫描转文档",
    "AI 主题生成"
   ],
   "sources": [
    "https://www.lowyat.net/2026/391714/infinix-gt-50-pro-malaysia/",
    "https://soyacincau.com/2026/05/05/infinix-gt-50-pro-malaysia-price-specs-promo-launch",
    "https://productnation.co/my/31363/infinix-gt-50-pro-launch-malaysia/",
    "https://nanoreview.net/en/phone/infinix-gt-50-pro",
    "https://productnation.co/my/32476/infinix-christmas-gift-deals-malaysia-373M/",
    "https://www.lazada.com.my/products/pdp-i14907466200.html"
   ]
  },
  {
   "id": "iqoo-z11-5g",
   "category": "phone",
   "brand": "iQOO",
   "model": "iQOO Z11 5G",
   "launch_my": "2026-05",
   "price_myr": 1899,
   "status": "在售",
   "image": "img/phone/iqoo-z11-5g.png",
   "price_note": "vivo 官网现价 RM1,899（8+256GB，原价 RM1,999，优惠至 1 月 31 日） / RM2,199（12+256GB）",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1899,
     "price_date": "2026-12-29",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_old": 1999,
     "promo_until": "2027-01-31"
    },
    {
     "label": "12+256GB",
     "price_myr": 2199,
     "price_date": "2026-09-28",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.83,
    "display_type": "AMOLED",
    "resolution": "2800×1260",
    "refresh_hz": 144,
    "brightness_nits": 5000,
    "chipset": "Snapdragon 7s Gen 4",
    "antutu": 1200000,
    "ram_gb": 12,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "ultrawide_mp": null,
    "front_mp": 32,
    "battery_mah": 9020,
    "wired_w": 90,
    "weight_g": 213,
    "thickness_mm": 8.25,
    "ip": "IP69",
    "dimming": "PWM 2160Hz · DC 调光",
    "cooling": "VC 均热板 7,000mm²",
    "speakers": "立体声双扬声器",
    "certs": "SGS 低蓝光认证 · SGS 低频闪认证"
   },
   "features": [
    "60 个月流畅体验",
    "硬件级稳帧游戏",
    "90fps 高帧 MOBA 游戏",
    "4D 游戏振感",
    "游戏内计时器",
    "悬浮通知",
    "游戏加载优化算法",
    "睡眠舒适模式",
    "防晕车模式",
    "原子岛 (Origin Island)",
    "4K 视频录制",
    "7000mm² 冰核散热",
    "2160Hz PWM + 类 DC 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 消除",
    "AI 超高清",
    "圈选即搜 (Circle to Search)",
    "Google Gemini",
    "拖拽即走 (Drag & Go)",
    "AI 转录助手",
    "AI 创作",
    "AI 字幕"
   ],
   "sources": [
    "https://www.iqoo.com/my/products/z11",
    "https://nanoreview.net/en/phone/vivo-iqoo-z11"
   ]
  },
  {
   "id": "iqoo-z11x-5g",
   "category": "phone",
   "brand": "iQOO",
   "model": "iQOO Z11x 5G",
   "launch_my": "2026-05",
   "price_myr": 1199,
   "status": "在售",
   "image": "img/phone/iqoo-z11x-5g.png",
   "price_note": "vivo 官网现价 RM1,199（8+128GB，原价 RM1,499，优惠至 1 月 31 日） / RM1,599（8+256GB）",
   "variants": [
    {
     "label": "8+128GB",
     "price_myr": 1199,
     "price_date": "2026-12-20",
     "ram_gb": 8,
     "storage_gb": 128,
     "price_old": 1499,
     "promo_until": "2027-01-31"
    },
    {
     "label": "8+256GB",
     "price_myr": 1599,
     "price_date": "2026-12-19",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.76,
    "display_type": "LCD",
    "resolution": "2344×1080",
    "refresh_hz": 120,
    "brightness_nits": 1200,
    "chipset": "Dimensity 7400-Turbo",
    "antutu": 1000000,
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "ultrawide_mp": null,
    "front_mp": 32,
    "battery_mah": 7200,
    "wired_w": 44,
    "weight_g": 219,
    "thickness_mm": 8.39,
    "ip": "IP69",
    "dimming": null,
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": "TÜV 莱茵低蓝光"
   },
   "features": [
    "极致游戏模式",
    "游戏稳定帧率",
    "双 10 倍超级触控",
    "游戏 HyperSense 音效",
    "护眼模式",
    "湿手触控",
    "油污手触控",
    "一键除尘排水",
    "Origin 流畅引擎",
    "抓拍引擎",
    "双景录像",
    "视频电子防抖 (EIS)"
   ],
   "ai_features": [
    "AI 超级连接",
    "圈选即搜 (Circle to Search)",
    "AI 字幕",
    "AI 创作",
    "AI 转录助手",
    "AI 消除",
    "AI 超高清",
    "AI 超清文档"
   ],
   "sources": [
    "https://www.iqoo.com/my/products/z11x",
    "https://nanoreview.net/en/phone/vivo-iqoo-z11x"
   ]
  },
  {
   "id": "oppo-a6c",
   "category": "phone",
   "brand": "OPPO",
   "model": "A6c",
   "launch_my": "2026-05",
   "price_myr": 629,
   "status": "在售",
   "image": "img/phone/oppo-a6c.png",
   "price_note": "",
   "variants": [
    {
     "label": "4+64GB",
     "price_myr": 629,
     "price_date": "2026-09-14",
     "ram_gb": 4,
     "storage_gb": 64
    },
    {
     "label": "4+128GB",
     "price_myr": 699,
     "price_date": "2026-10-14",
     "ram_gb": 4,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 6.75,
    "display_type": "LCD",
    "resolution": "1570×720",
    "refresh_hz": 120,
    "brightness_nits": 900,
    "chipset": "Unisoc T7250",
    "ram_gb": 4,
    "storage_gb": 128,
    "ultrawide_mp": null,
    "front_mp": 5,
    "battery_mah": 7000,
    "wired_w": 15,
    "weight_g": 215,
    "thickness_mm": 8.95,
    "ip": "IP64",
    "antutu": 350000,
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null,
    "main_cam_mp": 13
   },
   "features": [
    "圆润舒适 R 角",
    "湿手触控",
    "MOBA 游戏 60FPS 流畅 3 小时",
    "48 个月流畅保障",
    "人像模式",
    "夜景模式",
    "修图"
   ],
   "ai_features": [
    "AI 消除",
    "AI 智能抠图 2.0"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-a/a6c/"
   ]
  },
  {
   "id": "poco-c81-pro",
   "category": "phone",
   "brand": "POCO",
   "model": "C81 Pro",
   "launch_my": "2026-05",
   "price_myr": 449,
   "status": "在售",
   "image": "img/phone/poco-c81-pro.png",
   "price_note": "mi.com 官网现价 RM449（4+64GB，原价 RM459） / RM649（4+128GB，原价 RM699） / RM759（4+256GB，原价 RM799）",
   "variants": [
    {
     "label": "4+64GB",
     "price_myr": 449,
     "price_old": 459,
     "price_date": "2026-12-05",
     "ram_gb": 4,
     "storage_gb": 64
    },
    {
     "label": "4+128GB",
     "price_myr": 649,
     "price_date": "2027-01-02",
     "ram_gb": 4,
     "storage_gb": 128,
     "price_old": 699
    },
    {
     "label": "4+256GB",
     "price_myr": 759,
     "price_date": "2027-01-02",
     "ram_gb": 4,
     "storage_gb": 256,
     "price_old": 799
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "resolution": "1600×720",
    "refresh_hz": 120,
    "brightness_nits": 800,
    "chipset": "Unisoc T7250",
    "antutu": 430000,
    "ram_gb": 4,
    "storage_gb": 256,
    "main_cam_mp": 13,
    "front_mp": 8,
    "battery_mah": 6000,
    "wired_w": 15,
    "weight_g": 208,
    "thickness_mm": 8.15,
    "ip": "IP52",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "单扬声器",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "湿手触控技术 2.0",
    "小米超级岛 (HyperIsland)",
    "小米互联",
    "夜景模式",
    "DC 调光"
   ],
   "ai_features": [
    "Google Gemini",
    "圈选即搜 (Circle to Search)",
    "AI 天空",
    "AI 人脸解锁"
   ],
   "sources": [
    "https://www.mi.com/my/product/poco-c81-pro/specs/",
    "https://nanoreview.net/en/phone/xiaomi-poco-c81-pro"
   ]
  },
  {
   "id": "poco-m8s-5g",
   "category": "phone",
   "brand": "POCO",
   "model": "M8s 5G",
   "launch_my": "2026-05",
   "price_myr": 1099,
   "status": "在售",
   "image": "img/phone/poco-m8s-5g.png",
   "price_note": "",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 1099,
     "price_date": "2026-11-26",
     "ram_gb": 6,
     "storage_gb": 128
    },
    {
     "label": "8+256GB",
     "price_myr": 1299,
     "price_date": "2026-11-26",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "resolution": "2340×1080",
    "refresh_hz": 144,
    "brightness_nits": 850,
    "chipset": "Snapdragon 6s Gen 3",
    "antutu": 620000,
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "front_mp": 8,
    "battery_mah": 7000,
    "wired_w": 33,
    "weight_g": 217,
    "thickness_mm": 8.4,
    "ip": "IP64",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "触控采样率最高 288Hz",
    "阅读模式",
    "1% 电量续航",
    "湿手触控技术 2.0",
    "小米互联",
    "极严苛品质测试",
    "自动夜间模式",
    "NFC"
   ],
   "ai_features": [
    "AI 人脸解锁",
    "Google Gemini",
    "圈选即搜 (Circle to Search)",
    "AI 消除",
    "AI 天空"
   ],
   "sources": [
    "https://www.mi.com/my/product/poco-m8s-5g/specs/",
    "https://nanoreview.net/en/phone/xiaomi-poco-m8s-5g"
   ]
  },
  {
   "id": "vivo-x300-fe",
   "category": "phone",
   "brand": "vivo",
   "model": "X300 FE",
   "launch_my": "2026-05",
   "price_myr": 3299,
   "status": "在售",
   "image": "img/phone/vivo-x300-fe.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 3299,
     "price_date": "2026-09-07",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 3899,
     "price_date": "2026-09-07",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.31,
    "display_type": "AMOLED",
    "resolution": "2640×1216",
    "refresh_hz": 120,
    "brightness_nits": 5000,
    "chipset": "Snapdragon 8 Gen 5",
    "antutu": 3100000,
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "tele_mp": 50,
    "front_mp": 50,
    "battery_mah": 6500,
    "wired_w": 90,
    "wireless_w": 40,
    "weight_g": 191,
    "thickness_mm": 7.99,
    "ip": "IP69",
    "dimming": "PWM 2160Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "SGS 五星抗摔认证"
   },
   "features": [
    "vivo 办公套件",
    "摇一摇分享",
    "Origin 设计",
    "实时系统状态",
    "拖拽即走 (Drag & Go)",
    "Origin 流畅引擎",
    "隐私空间",
    "5 年系统升级 + 7 年安全维护",
    "舞台模式",
    "闪拍人像",
    "双景舞台视频",
    "舞台模式视频",
    "2160Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 图像处理",
    "AI 视觉",
    "AI 搜索",
    "AI 创作",
    "AI 字幕",
    "Gemini Live"
   ],
   "sources": [
    "https://www.vivo.com/my/products/x300-fe",
    "https://nanoreview.net/en/phone/vivo-x300-fe"
   ]
  },
  {
   "id": "vivo-x300-ultra",
   "category": "phone",
   "brand": "vivo",
   "model": "X300 Ultra",
   "launch_my": "2026-05",
   "price_myr": 6799,
   "status": "在售",
   "image": "img/phone/vivo-x300-ultra.png",
   "price_note": "vivo 官网优惠结束，恢复 RM6,799（16+512GB）/ RM7,799（16+1TB）",
   "variants": [
    {
     "label": "16+512GB",
     "price_myr": 6799,
     "price_date": "2026-12-01",
     "ram_gb": 16,
     "storage_gb": 512
    },
    {
     "label": "16+1TB",
     "price_myr": 7799,
     "price_date": "2026-12-01",
     "ram_gb": 16,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 6.82,
    "display_type": "AMOLED",
    "resolution": "3168×1440",
    "refresh_hz": 144,
    "brightness_nits": 4500,
    "chipset": "Snapdragon 8 Elite Gen 5",
    "ram_gb": 16,
    "storage_gb": 1024,
    "main_cam_mp": 200,
    "battery_mah": 6600,
    "wired_w": 100,
    "wireless_w": 40,
    "weight_g": 232,
    "thickness_mm": 8.19,
    "ip": "IP69",
    "dimming": "PWM 110Hz · DC 调光",
    "cooling": "VC 均热板 5,800mm²",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵无频闪",
    "ultrawide_mp": 50,
    "tele_mp": 200,
    "front_mp": 50
   },
   "features": [
    "专业影像芯片 VS1+",
    "vivo 影像手柄套装",
    "X300 Ultra 影像套装",
    "圆偏振光护眼 2.0",
    "实时连接引擎",
    "与 iPhone 共享文件",
    "兼容 Apple 设备",
    "5 年系统升级 + 7 年安全维护",
    "全新专业视频模式",
    "多焦段 4K 120fps 10-bit Log 视频",
    "多焦段 4K 120fps 杜比视界视频",
    "多焦段 4K 120fps 慢动作视频",
    "液冷 VC 均热板 5800mm²",
    "NFC"
   ],
   "ai_features": [],
   "sources": [
    "https://www.vivo.com/my/products/x300-ultra",
    "https://nanoreview.net/en/phone/vivo-x300-ultra"
   ]
  },
  {
   "id": "realme-16-pro-plus",
   "category": "phone",
   "brand": "realme",
   "model": "16 Pro+",
   "launch_my": "2026-04-06",
   "price_myr": 2299,
   "status": "在售",
   "image": "img/phone/realme-16-pro-plus.png",
   "price_note": "realme Lazada 官方店 8+256GB 标价 RM2,499，减店家券 RM200 后的价格（12 月 24 日查，不含平台优惠）",
   "variants": [
    {
     "label": "12+512GB",
     "price_myr": 2499,
     "price_old": 2699,
     "price_date": "2026-10-28",
     "ram_gb": 12,
     "storage_gb": 512
    },
    {
     "label": "8+256GB",
     "price_myr": 2299,
     "launch_my": "2026-10",
     "price_date": "2026-12-24",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_old": null
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "display_type": "曲面 AMOLED",
    "resolution": "2800×1280",
    "refresh_hz": 144,
    "brightness_nits": 6500,
    "chipset": "Snapdragon 7 Gen 4",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 200,
    "ultrawide_mp": 8,
    "tele_mp": 50,
    "zoom_x": 3.5,
    "front_mp": 50,
    "battery_mah": 7000,
    "wired_w": 80,
    "wireless_w": null,
    "weight_g": 198,
    "thickness_mm": 8.49,
    "ip": "IP68 · IP69",
    "os": "realme UI 7.0",
    "update_years": 4,
    "antutu": 1400000,
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "LumaColor 200MP 影像",
    "3.5× 潜望长焦（OIS）",
    "4K 60fps 视频",
    "3 次安卓大版本 + 4 年安全更新"
   ],
   "ai_features": [
    "Gemini",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://www.lowyat.net/2026/388531/realme-16-pro-series-official-malaysia-from-rm1599/",
    "https://my.priceshop.com/en/news/realme-16-pro-snapdragon-7-gen-4-midranger-with-200mp-lumacolor-camera-for-rm2299",
    "https://www.realme.com/my/realme-16-pro-plus-5g",
    "https://nanoreview.net/en/phone/realme-16-pro-plus",
    "https://www.lazada.com.my/products/pdp-i14878749909.html"
   ]
  },
  {
   "id": "nothing-phone-4a-pro",
   "category": "phone",
   "brand": "Nothing",
   "model": "Phone (4a) Pro",
   "launch_my": "2026-04-04",
   "price_myr": 2499,
   "status": "在售",
   "image": "img/phone/nothing-phone-4a-pro.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 2499,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.83,
    "display_type": "AMOLED",
    "resolution": "2800×1260",
    "refresh_hz": 144,
    "brightness_nits": 5000,
    "chipset": "Snapdragon 7 Gen 4",
    "ram_gb": 12,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "tele_mp": 50,
    "zoom_x": null,
    "front_mp": 32,
    "battery_mah": 5080,
    "wired_w": 50,
    "wireless_w": null,
    "weight_g": 210,
    "thickness_mm": 7.95,
    "ip": "IP65",
    "os": "Nothing OS",
    "update_years": null,
    "dimming": "PWM 90Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "Glyph Matrix 点阵屏",
    "金属一体机身",
    "潜望长焦",
    "Essential Key 实体键"
   ],
   "ai_features": [
    "Essential Space AI 收集整理"
   ],
   "sources": [
    "https://www.lowyat.net/2026/388060/nothing-phone-4a-series-malaysia/",
    "https://my.priceshop.com/en/news/nothing-phone-4a-pro-premium-midranger-with-glyph-matrix-priced-at-rm2299",
    "https://nanoreview.net/en/phone/nothing-phone-4a-pro"
   ]
  },
  {
   "id": "nothing-phone-4a",
   "category": "phone",
   "brand": "Nothing",
   "model": "Phone (4a)",
   "launch_my": "2026-04-04",
   "price_myr": 1999,
   "status": "在售",
   "image": "img/phone/nothing-phone-4a.png",
   "price_note": "Nothing 官网年终优惠延长至 2027 年 1 月 10 日；原价 RM2,199",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 1999,
     "price_date": "2026-12-06",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_old": 2199,
     "promo_until": "2027-01-10"
    }
   ],
   "specs": {
    "display_size_in": 6.78,
    "display_type": "AMOLED",
    "resolution": "2720×1224",
    "refresh_hz": 120,
    "brightness_nits": 4500,
    "chipset": "Snapdragon 7s Gen 4",
    "ram_gb": 12,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "ultrawide_mp": null,
    "tele_mp": 50,
    "zoom_x": null,
    "front_mp": 32,
    "battery_mah": 5080,
    "wired_w": 50,
    "wireless_w": null,
    "weight_g": 205,
    "thickness_mm": 8.5,
    "ip": "IP64",
    "os": "Nothing OS",
    "update_years": null,
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "Glyph Bar 灯条",
    "Essential Key 实体键"
   ],
   "ai_features": [
    "Essential Space AI 收集整理"
   ],
   "sources": [
    "https://www.lowyat.net/2026/388060/nothing-phone-4a-series-malaysia/",
    "https://my.priceshop.com/en/news/nothing-phone-4a-snapdragon-7s-gen-4-midranger-with-glyph-bar-priced-at-rm1999",
    "https://nanoreview.net/en/phone/nothing-phone-4a",
    "https://my.nothing.tech/collections/sale",
    "https://newswav.com/article/nothing-and-cmf-extend-malaysia-new-year-deals-until-10-january-2027-A2612_GqXE9U"
   ]
  },
  {
   "id": "honor-500-smart-5g",
   "category": "phone",
   "brand": "Honor",
   "model": "500 Smart 5G",
   "launch_my": "2026-04",
   "price_myr": 999,
   "status": "在售",
   "image": "img/phone/honor-500-smart-5g.png",
   "price_note": "荣耀官网现价 RM999（8+256GB，原价 RM1,299，优惠至 1 月 31 日）",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 999,
     "price_date": "2026-12-02",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_old": 1299,
     "promo_until": "2027-01-31"
    }
   ],
   "specs": {
    "display_size_in": 6.75,
    "display_type": "TFT",
    "resolution": "1600×720",
    "refresh_hz": 90,
    "brightness_nits": 450,
    "chipset": "Dimensity 6300",
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "front_mp": 5,
    "battery_mah": 5260,
    "wired_w": 15,
    "weight_g": 186,
    "thickness_mm": 7.89,
    "ip": "IP54",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "魔法胶囊",
    "指关节截屏",
    "侧边指纹电源键 + 人脸解锁",
    "动态调光"
   ],
   "ai_features": [
    "AI 相机",
    "AI 物体识别",
    "AI 清晰度增强"
   ],
   "sources": []
  },
  {
   "id": "honor-600",
   "category": "phone",
   "brand": "Honor",
   "model": "600",
   "launch_my": "2026-04",
   "price_myr": 2599,
   "status": "在售",
   "image": "img/phone/honor-600.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+512GB",
     "price_myr": 2599,
     "price_old": 3725,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.57,
    "display_type": "AMOLED",
    "resolution": "2728×1264",
    "refresh_hz": 120,
    "brightness_nits": 8000,
    "chipset": "Snapdragon 7 Gen 4",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 200,
    "ultrawide_mp": 12,
    "front_mp": 50,
    "battery_mah": 7000,
    "wired_w": 80,
    "weight_g": 190,
    "thickness_mm": 7.8,
    "ip": "IP69K",
    "dimming": "PWM 3840Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": "SGS 五星品质性能认证"
   },
   "features": [
    "防晕车",
    "3840Hz PWM + 超暗模式",
    "NFC"
   ],
   "ai_features": [
    "AI 增强变焦",
    "AI 相机",
    "AI 增强夜景",
    "AI 超级变焦 2.0",
    "魔法色彩",
    "AI 图生视频 2.0",
    "AI 键",
    "动态照片消除",
    "动态照片破框拼贴",
    "AI HDR 显示 2.0",
    "AI 鲜艳显示 2.0",
    "AI 离焦护眼显示",
    "AI 照片助手",
    "AI 连接"
   ],
   "sources": [
    "https://www.honor.com/my/phones/honor-600/",
    "https://nanoreview.net/en/phone/honor-600"
   ]
  },
  {
   "id": "honor-600-pro",
   "category": "phone",
   "brand": "Honor",
   "model": "600 Pro",
   "launch_my": "2026-04",
   "price_myr": 3099,
   "status": "在售",
   "image": "img/phone/honor-600-pro.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 3099,
     "price_old": 4225,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 3299,
     "price_old": 4425,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.57,
    "display_type": "AMOLED",
    "resolution": "2728×1264",
    "refresh_hz": 120,
    "brightness_nits": 8000,
    "chipset": "Snapdragon 8 Elite (Gen 4)",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 200,
    "ultrawide_mp": 12,
    "tele_mp": 50,
    "front_mp": 50,
    "battery_mah": 7000,
    "wired_w": 80,
    "wireless_w": 50,
    "weight_g": 200,
    "thickness_mm": 7.8,
    "ip": "IP69K",
    "dimming": "PWM 3840Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": "SGS 五星品质性能认证"
   },
   "features": [
    "电影级特效",
    "防晕车",
    "自然色调显示",
    "3840Hz PWM + 超暗模式",
    "NFC"
   ],
   "ai_features": [
    "AI 增强人像",
    "AI 增强变焦",
    "AI 相机",
    "AI 增强夜景",
    "AI 超级变焦 2.0",
    "魔法色彩",
    "AI 图生视频 2.0",
    "AI 键",
    "动态照片消除",
    "动态照片破框拼贴",
    "AI HDR 显示 2.0",
    "AI 鲜艳显示 2.0",
    "AI 离焦护眼显示",
    "AI 个性化显示"
   ],
   "sources": [
    "https://www.honor.com/my/phones/honor-600-pro/",
    "https://nanoreview.net/en/phone/honor-600-pro"
   ]
  },
  {
   "id": "nubia-neo-5-gt",
   "category": "phone",
   "brand": "nubia",
   "model": "Neo 5 GT",
   "launch_my": "2026-04",
   "price_myr": 1799,
   "status": "在售",
   "image": "img/phone/nubia-neo-5-gt.png",
   "price_note": "nubia 官网商店现价：RM1,799（12+256GB）/ RM1,999（12+512GB），目前缺货",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 1799,
     "price_date": "2026-12-14",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 1999,
     "price_date": "2026-12-14",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "display_type": "AMOLED",
    "resolution": "2720×1224",
    "refresh_hz": 144,
    "brightness_nits": 4500,
    "chipset": "Dimensity 7400",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": null,
    "tele_mp": null,
    "zoom_x": null,
    "front_mp": 16,
    "battery_mah": 6210,
    "wired_w": 80,
    "wireless_w": null,
    "weight_g": null,
    "thickness_mm": 8.4,
    "ip": "IP64",
    "os": "MyOS 16",
    "update_years": null,
    "antutu": 1000000,
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "内置散热风扇",
    "游戏肩键",
    "RGB 灯效",
    "4K 30fps 视频"
   ],
   "ai_features": [
    "AI 游戏教练 (AI Gaming Coach)"
   ],
   "sources": [
    "https://www.lowyat.net/2026/390219/nubia-neo-5-series-pre-order-malaysia/",
    "https://www.lowyat.net/2026/391487/nubia-neo-5-gt-review/",
    "https://propakistani.pk/2026/03/04/nubias-new-470-gaming-phone-packs-a-cooling-fan-and-an-ai-gaming-coach-waifu/"
   ]
  },
  {
   "id": "oneplus-15r",
   "category": "phone",
   "brand": "OnePlus",
   "model": "OnePlus 15R",
   "launch_my": "2026-04",
   "price_myr": 2799,
   "status": "在售",
   "image": "img/phone/oneplus-15r.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 2799,
     "price_date": "2026-11-02",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.83,
    "display_type": "AMOLED",
    "resolution": "2800×1272",
    "refresh_hz": 165,
    "brightness_nits": 1800,
    "chipset": "Snapdragon 8 Gen 5",
    "ram_gb": 12,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "tele_mp": null,
    "zoom_x": null,
    "front_mp": 32,
    "battery_mah": 7400,
    "wired_w": 80,
    "wireless_w": null,
    "weight_g": 214,
    "thickness_mm": 8.3,
    "ip": "IP66 · IP68 · IP69 · IP69K",
    "os": "OxygenOS 16",
    "update_years": null,
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": "TÜV 莱茵智能护眼"
   },
   "features": [
    "硅碳负极电池",
    "IP66 / IP68 / IP69 / IP69K 四重防护"
   ],
   "ai_features": [
    "Plus Mind",
    "Gemini",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://www.lowyat.net/2026/388785/oneplus-15r-announced-in-malaysia-for-rm2799/",
    "https://www.gadgetpilipinas.net/?p=197494",
    "https://propakistani.pk/2025/12/18/oneplus-15r-launched-globally-with-flagship-grade-specs-but-without-the-flagship-price-tag/",
    "https://www.oneplus.com/my/15r",
    "https://nanoreview.net/en/phone/oneplus-15r"
   ]
  },
  {
   "id": "oppo-find-x9-ultra",
   "category": "phone",
   "brand": "OPPO",
   "model": "Find X9 Ultra",
   "launch_my": "2026-04",
   "price_myr": 6799,
   "status": "在售",
   "price_note": "OPPO 官网目前只列出 16+1TB 版本（RM7,799），12+512GB 未见上架",
   "variants": [
    {
     "label": "12+512GB",
     "price_myr": 6799,
     "price_date": "2026-09-21",
     "ram_gb": 12,
     "storage_gb": 512
    },
    {
     "label": "16+1TB",
     "price_myr": 7799,
     "price_date": "2026-09-21",
     "ram_gb": 16,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 6.82,
    "display_type": "AMOLED",
    "resolution": "3168×1440",
    "refresh_hz": 144,
    "brightness_nits": 3600,
    "chipset": "Snapdragon 8 Elite Gen 5",
    "ram_gb": 12,
    "storage_gb": 1024,
    "main_cam_mp": 200,
    "ultrawide_mp": 50,
    "tele_mp": 200,
    "front_mp": 50,
    "zoom_x": 10,
    "battery_mah": 7050,
    "wired_w": 100,
    "weight_g": 235,
    "thickness_mm": 8.65,
    "ip": "IP69",
    "dimming": "PWM 90Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": "SGS 五星认证"
   },
   "features": [
    "触控采样率最高 300Hz",
    "OPPO 哈苏 300mm 探索增距镜",
    "口袋里的 8 支专业镜头",
    "4K HDR 动态照片",
    "哈苏自然色彩解决方案",
    "哈苏自然色调",
    "新一代哈苏大师模式",
    "哈苏 XPAN 模式",
    "哈苏人像模式",
    "8K 超清视频录制",
    "3D 极冷散热系统",
    "护眼调光",
    "NFC"
   ],
   "ai_features": [
    "AI 自适应护眼",
    "OPPO AI",
    "AI 灵感空间 (Mind Space)",
    "AI 账单管家",
    "AI 菜单翻译",
    "AI 录音",
    "AI 写作"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-find-x/find-x9-ultra/",
    "https://nanoreview.net/en/phone/oppo-find-x9-ultra"
   ],
   "image": "img/phone/oppo-find-x9-ultra.png"
  },
  {
   "id": "oppo-find-x9s",
   "category": "phone",
   "brand": "OPPO",
   "model": "Find X9s",
   "launch_my": "2026-04",
   "price_myr": 3899,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "12+512GB",
     "price_myr": 3899,
     "price_date": "2026-07-20",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.59,
    "display_type": "AMOLED",
    "resolution": "2760×1256",
    "refresh_hz": 120,
    "brightness_nits": 3600,
    "chipset": "Dimensity 9500s",
    "ram_gb": 12,
    "storage_gb": 512,
    "ultrawide_mp": 50,
    "tele_mp": 50,
    "front_mp": 32,
    "battery_mah": 7025,
    "wired_w": 80,
    "weight_g": 202,
    "thickness_mm": 7.99,
    "ip": "IP69",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": "SGS 五星抗摔认证",
    "main_cam_mp": 50
   },
   "features": [
    "3D 超声波指纹",
    "可自定义快拍键",
    "湿手触控",
    "航空级铝合金中框",
    "4K 60fps 杜比视界录制",
    "大师剪辑",
    "哈苏人像模式",
    "哈苏大师模式",
    "哈苏 XPAN 模式",
    "闪电抓拍",
    "VC 均热板散热 · 仿生振感马达",
    "NFC"
   ],
   "ai_features": [
    "AI 主体弹出",
    "动态照片拼贴",
    "AI 人像柔光",
    "AI 重新构图",
    "AI 消除",
    "AI 完美抓拍",
    "OPPO AI",
    "AI 灵感空间 (Mind Space)",
    "AI 账单管家",
    "AI 菜单翻译",
    "AI 录音",
    "AI 写作",
    "AI 网络加速 (LinkBoost)"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-find-x/find-x9s/",
    "https://nanoreview.net/en/phone/oppo-find-x9s"
   ],
   "image": "img/phone/oppo-find-x9s.png"
  },
  {
   "id": "realme-c100-5g",
   "category": "phone",
   "brand": "realme",
   "model": "C100 5G",
   "launch_my": "2026-04",
   "price_myr": 899,
   "status": "在售",
   "image": "img/phone/realme-c100-5g.png",
   "price_note": "realme Lazada 官方店 4+256GB 标价 RM1,099，减店家券 RM100 后的价格（12 月 24 日查，不含平台优惠）",
   "variants": [
    {
     "label": "4+128GB",
     "price_myr": 899,
     "price_date": "2026-10-28",
     "ram_gb": 4,
     "storage_gb": 128
    },
    {
     "label": "4+256GB",
     "price_myr": 999,
     "price_date": "2026-12-24",
     "ram_gb": 4,
     "storage_gb": 256,
     "price_old": 1099
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "resolution": "1570×720",
    "refresh_hz": 144,
    "brightness_nits": 900,
    "chipset": "Dimensity 6300",
    "antutu": 590000,
    "ram_gb": 4,
    "storage_gb": 256,
    "ultrawide_mp": null,
    "front_mp": 5,
    "battery_mah": 7000,
    "wired_w": 45,
    "weight_g": 224,
    "thickness_mm": 8.88,
    "ip": "IP64",
    "dimming": "DC 调光",
    "cooling": "VC 均热板 5,300mm²",
    "speakers": null,
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "触控采样率最高 180Hz",
    "湿手触控技术",
    "手套触控技术",
    "扬声器清洁",
    "护眼模式",
    "睡眠模式",
    "Flux 引擎",
    "磨砂玻璃效果",
    "全新图标",
    "迷你胶囊 4.0",
    "超大 VC 散热 5300mm²",
    "无频闪 DC 调光"
   ],
   "ai_features": [
    "AI 省电",
    "AI 动态照片",
    "AI 主摄",
    "AI 户外模式",
    "AI 网络导航 (Netpilot)",
    "AI 抠图",
    "AI 智能循环",
    "Google Gemini"
   ],
   "sources": [
    "https://www.realme.com/my/realme-c100-5g",
    "https://www.lazada.com.my/products/pdp-i14929712390.html"
   ]
  },
  {
   "id": "realme-c100i",
   "category": "phone",
   "brand": "realme",
   "model": "C100i",
   "launch_my": "2026-04",
   "price_myr": 569,
   "status": "在售",
   "image": "img/phone/realme-c100i.png",
   "price_note": "realme Lazada 官方店 4+128GB 标价 RM999，减店家券 RM430 后的价格（12 月 24 日查，不含平台优惠）",
   "variants": [
    {
     "label": "4+128GB",
     "price_myr": 569,
     "price_date": "2026-12-24",
     "ram_gb": 4,
     "storage_gb": 128,
     "price_old": 649
    },
    {
     "label": "4+256GB",
     "price_myr": 749,
     "price_old": 799,
     "launch_my": "2026-10",
     "price_date": "2026-10-28",
     "ram_gb": 4,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "resolution": "1570×720",
    "refresh_hz": 120,
    "brightness_nits": 900,
    "chipset": "Unisoc T7250",
    "antutu": 310000,
    "ram_gb": 4,
    "storage_gb": 256,
    "main_cam_mp": 8,
    "front_mp": 5,
    "battery_mah": 7000,
    "wired_w": 15,
    "weight_g": 208,
    "thickness_mm": 8.38,
    "ip": "IP64",
    "dimming": null,
    "cooling": null,
    "speakers": "单扬声器",
    "certs": null
   },
   "features": [
    "湿手触控",
    "扬声器清洁"
   ],
   "ai_features": [
    "AI 网络导航 (Netpilot)",
    "AI 户外模式",
    "AI 消除",
    "AI 清晰人脸",
    "AI 智能抠图",
    "AI 效率",
    "Google Gemini",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://www.realme.com/my/realme-c100i",
    "https://nanoreview.net/en/phone/realme-c100i",
    "https://www.lazada.com.my/products/pdp-i14905923786.html"
   ]
  },
  {
   "id": "redmi-a7-pro",
   "category": "phone",
   "brand": "Redmi",
   "model": "REDMI A7 Pro",
   "launch_my": "2026-04",
   "price_myr": 549,
   "status": "在售",
   "image": "img/phone/redmi-a7-pro.png",
   "price_note": "",
   "variants": [
    {
     "label": "4+64GB",
     "price_myr": 549,
     "price_date": "2026-10-27",
     "ram_gb": 4,
     "storage_gb": 64
    },
    {
     "label": "4+128GB",
     "price_myr": 649,
     "price_date": "2026-10-27",
     "ram_gb": 4,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "display_type": "LCD",
    "resolution": "1600×720",
    "refresh_hz": 120,
    "brightness_nits": 800,
    "chipset": "Unisoc T7250",
    "antutu": 390000,
    "ram_gb": 4,
    "storage_gb": 128,
    "main_cam_mp": 13,
    "front_mp": 8,
    "battery_mah": 6000,
    "wired_w": 15,
    "weight_g": 208,
    "thickness_mm": 8.15,
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "单扬声器",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "湿手触控技术 2.0",
    "小米超级岛 (HyperIsland)",
    "小米互联",
    "48 个月如新流畅体验",
    "侧边指纹识别",
    "DC 调光"
   ],
   "ai_features": [
    "Google Gemini",
    "圈选即搜 (Circle to Search)",
    "AI 天空",
    "AI 人脸解锁"
   ],
   "sources": [
    "https://www.mi.com/my/product/redmi-a7-pro/specs/",
    "https://nanoreview.net/en/phone/xiaomi-redmi-a7-pro"
   ]
  },
  {
   "id": "samsung-galaxy-a37-5g",
   "category": "phone",
   "brand": "Samsung",
   "model": "Galaxy A37 5G",
   "launch_my": "2026-04",
   "price_myr": 2199,
   "status": "在售",
   "price_note": "三星官网现价：8+256GB RM2,199、12+256GB RM2,399",
   "variants": [
    {
     "label": "8+256GB",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_myr": 2199,
     "price_date": "2026-11-23"
    },
    {
     "label": "12+256GB",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_myr": 2399,
     "price_date": "2026-11-23"
    }
   ],
   "specs": {
    "display_size_in": 6.7,
    "display_type": "Super AMOLED",
    "resolution": "2340×1080",
    "refresh_hz": 120,
    "ram_gb": 12,
    "storage_gb": 256,
    "ultrawide_mp": 8,
    "front_mp": 12,
    "battery_mah": 5000,
    "weight_g": 196,
    "thickness_mm": 7.4,
    "ip": "IP68",
    "dimming": "PWM 240Hz",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "6 次系统升级 + 6 年安全更新",
    "超级 HDR 视频",
    "视觉增强 (Vision Booster)",
    "三星 Knox",
    "NFC"
   ],
   "ai_features": [
    "物体消除",
    "编辑建议",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/samsung-galaxy-a37-5g",
    "https://www.samsung.com/my/smartphones/galaxy-a37/buy/"
   ],
   "image": "img/phone/samsung-galaxy-a37-5g.png"
  },
  {
   "id": "samsung-galaxy-a57-5g",
   "category": "phone",
   "brand": "Samsung",
   "model": "Galaxy A57 5G",
   "launch_my": "2026-04",
   "price_myr": 2299,
   "status": "在售",
   "image": "img/phone/samsung-galaxy-a57-5g.png",
   "price_note": "三星官网 1 月 2 日起调高售价：12+512GB RM3,519（此前官网标价 RM3,199）；8+256GB RM2,299 与 12+256GB RM2,799 今天未显示价格，为此前价格",
   "variants": [
    {
     "label": "8+256GB",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_myr": 2299,
     "price_date": "2026-11-23"
    },
    {
     "label": "12+256GB",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_myr": 2799,
     "price_date": "2026-11-23"
    },
    {
     "label": "12+512GB",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_myr": 3519,
     "price_date": "2027-01-02"
    }
   ],
   "specs": {
    "display_size_in": 6.7,
    "display_type": "Super AMOLED",
    "resolution": "2340×1080",
    "refresh_hz": 120,
    "brightness_nits": 1900,
    "chipset": "Exynos 1680",
    "antutu": 1300000,
    "ram_gb": 12,
    "storage_gb": 512,
    "ultrawide_mp": 12,
    "front_mp": 12,
    "battery_mah": 5000,
    "wired_w": 45,
    "weight_g": 179,
    "thickness_mm": 6.9,
    "ip": "IP68",
    "dimming": "PWM 240Hz",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "6 次系统升级 + 6 年安全更新",
    "视觉增强 (Vision Booster)",
    "三星 Knox",
    "NFC"
   ],
   "ai_features": [
    "圈选即搜 (Circle to Search)",
    "物体消除",
    "最佳表情",
    "编辑建议"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/samsung-galaxy-a57-5g",
    "https://www.samsung.com/my/smartphones/galaxy-a57/buy/",
    "https://www.samsung.com/my/smartphones/galaxy-a/galaxy-a57-5g-awesome-navy-512gb-sm-a576bdbuxme/"
   ]
  },
  {
   "id": "vivo-v70-fe-5g",
   "category": "phone",
   "brand": "vivo",
   "model": "V70 FE 5G",
   "launch_my": "2026-04",
   "price_myr": 1799,
   "status": "在售",
   "image": "img/phone/vivo-v70-fe-5g.png",
   "price_note": "vivo 官网现价 RM1,799（8+256GB） / RM1,999（8+512GB） / RM1,999（12+256GB）",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1799,
     "price_date": "2026-09-21",
     "ram_gb": 8,
     "storage_gb": 256
    },
    {
     "label": "8+512GB",
     "price_myr": 1999,
     "price_date": "2027-01-01",
     "ram_gb": 8,
     "storage_gb": 512
    },
    {
     "label": "12+256GB",
     "price_myr": 1999,
     "price_date": "2026-09-28",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.83,
    "display_type": "AMOLED",
    "resolution": "2800×1260",
    "refresh_hz": 120,
    "brightness_nits": 1900,
    "chipset": "Dimensity 7360-Turbo (4 × 2.5 GHz + 4 × 2.0 GHz)",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 200,
    "ultrawide_mp": 8,
    "front_mp": 32,
    "battery_mah": 7000,
    "wired_w": 90,
    "weight_g": 200,
    "thickness_mm": 7.59,
    "ip": "IP69",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "对称立体声双扬声器",
    "certs": null
   },
   "features": [
    "翻转卡片",
    "OIS + EIS 防抖 · 4K 稳定视频",
    "胶片相机模式 3.0",
    "全新撕拉胶片风格",
    "泡泡玛特 ZSIGA 专属相框",
    "水下摄影",
    "原子岛 (Origin Island)",
    "隐私空间",
    "Origin 流畅引擎",
    "一键互传",
    "超大 VC 智能散热",
    "NFC"
   ],
   "ai_features": [
    "AI 光环灯效",
    "AI 魔法天气",
    "AI 魔法风景",
    "AI 四季人像",
    "AI 影像工作室",
    "AI 消除",
    "AI 超高清",
    "AI 色彩调节",
    "AI 超级连接",
    "AI 搜索",
    "AI 创作",
    "AI 字幕"
   ],
   "sources": [
    "https://www.vivo.com/my/products/v70-fe",
    "https://nanoreview.net/en/phone/vivo-v70-fe"
   ]
  },
  {
   "id": "tecno-camon-50-ultra",
   "category": "phone",
   "brand": "Tecno",
   "model": "Camon 50 Ultra",
   "launch_my": "2026-03-13",
   "price_myr": 1469,
   "status": "在售",
   "image": "img/phone/tecno-camon-50-ultra.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1469,
     "price_date": "2026-10-12",
     "ram_gb": 8,
     "storage_gb": 256
    },
    {
     "label": "8+512GB",
     "price_myr": 1975,
     "price_date": "2026-10-12",
     "ram_gb": 8,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.78,
    "display_type": "曲面 AMOLED",
    "resolution": "2644×1208",
    "refresh_hz": 144,
    "brightness_nits": null,
    "chipset": "Dimensity 7400 Ultimate",
    "ram_gb": 8,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "tele_mp": 50,
    "zoom_x": 3,
    "front_mp": 50,
    "battery_mah": 6500,
    "wired_w": 45,
    "wireless_w": null,
    "weight_g": null,
    "thickness_mm": 7.75,
    "ip": "IP66 · IP68 · IP69 · IP69K",
    "os": null,
    "update_years": null,
    "antutu": 790000,
    "dimming": null,
    "cooling": null,
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "TÜV 南德电池耐久认证"
   },
   "features": [
    "Sony LYT-700C 主摄",
    "康宁大猩猩 Victus 2 玻璃",
    "IP66 / IP68 / IP69 / IP69K 防护"
   ],
   "ai_features": [
    "AI 60 倍超级变焦",
    "AI 自动变焦",
    "TECNO AI",
    "AI 艺术画廊",
    "AI 光影大师 2.0",
    "AI 去眩光",
    "AI 去反光",
    "AI 去阴影",
    "AI 图生视频",
    "一键闪记 (FlashMemo)",
    "AI 智慧中枢 (MindHub)",
    "AI 健康助手",
    "全场景降噪 2.0",
    "全新升级 Ella 助手"
   ],
   "sources": [
    "https://soyacincau.com/2026/03/13/tecno-camon-50-ultra-5g-malaysia-price-specs-feature-launch/",
    "https://my.priceshop.com/en/news/tecno-camon-50-ultra-open-for-pre-order-dimensity-7400-ultimate-smartphone-from-rm1499",
    "https://nanoreview.net/en/phone/tecno-camon-50-ultra",
    "https://techmurah.com/product/tecno-camon-50-ultra-5g/"
   ]
  },
  {
   "id": "huawei-mate-80-pro",
   "category": "phone",
   "brand": "Huawei",
   "model": "Mate 80 Pro",
   "launch_my": "2026-03-12",
   "price_myr": 2999,
   "status": "在售",
   "image": "img/phone/huawei-mate-80-pro.png",
   "price_note": "",
   "variants": [
    {
     "label": "16+512GB",
     "price_myr": 2999,
     "price_old": 3999,
     "price_date": "2026-09-07",
     "ram_gb": 16,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.75,
    "display_type": "LTPO OLED",
    "resolution": "2832×1280",
    "refresh_hz": 120,
    "brightness_nits": 3000,
    "chipset": "Kirin 9030",
    "ram_gb": 16,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 40,
    "tele_mp": 48,
    "zoom_x": 4,
    "front_mp": 13,
    "battery_mah": 5750,
    "wired_w": 100,
    "wireless_w": 80,
    "weight_g": 219,
    "thickness_mm": 7.95,
    "ip": "IP68 / IP69",
    "os": "EMUI 15",
    "update_years": null,
    "dimming": "PWM 1440Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "HOTA 在线系统更新",
    "3D ToF 人脸解锁",
    "全焦摄影",
    "超速抓拍",
    "慢动作自拍",
    "镜面自拍",
    "Histen 音效"
   ],
   "ai_features": [
    "AI 构图 (AI Composition)",
    "AI 动态照片 (AI Moving Picture)",
    "大师 AI (Master AI)",
    "AI 消除 (AI Remove)",
    "AI 最佳表情 (AI Best Expression)",
    "双向 AI 通话降噪"
   ],
   "sources": [
    "https://consumer.huawei.com/my/phones/mate80-pro/specs/",
    "https://consumer.huawei.com/my/phones/mate80-pro/",
    "https://www.lowyat.net/2026/386178/huawei-mate-80-pro-launches-in-malaysia-with-rm3999-price-tag/",
    "https://nanoreview.net/en/phone/huawei-mate-80-pro"
   ]
  },
  {
   "id": "google-pixel-10a-5g",
   "category": "phone",
   "brand": "Google",
   "model": "Pixel 10a 5G",
   "launch_my": "2026-03",
   "price_myr": 2199,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "8+128GB",
     "price_myr": 2199,
     "price_old": 2599,
     "price_date": "2026-10-12",
     "ram_gb": 8,
     "storage_gb": 128
    },
    {
     "label": "8+256GB",
     "price_myr": 2699,
     "price_old": 3099,
     "price_date": "2026-10-12",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_type": "OLED",
    "resolution": "2424×1080",
    "refresh_hz": 120,
    "brightness_nits": 3000,
    "chipset": "Google Tensor G4",
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 48,
    "ultrawide_mp": 13,
    "front_mp": 13,
    "battery_mah": 5100,
    "wired_w": 45,
    "weight_g": 183,
    "thickness_mm": 9,
    "ip": "IP68",
    "dimming": "PWM 240Hz",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "防恶意软件与防钓鱼保护",
    "Google 电话与信息防骚扰",
    "相机教练 (Camera Coach)",
    "合影添加 (Add Me)",
    "天文摄影",
    "人脸去模糊",
    "自动最佳合照 (Best Take)",
    "常见人物",
    "最佳瞬间 (Top Shot)",
    "电影感摇摄",
    "NFC"
   ],
   "ai_features": [
    "重新构想 (Reimagine)",
    "自动取景",
    "天空风格",
    "调整与移动主体",
    "人像虚化",
    "魔术橡皮擦 (Magic Eraser)",
    "最佳合照 (Best Take)",
    "照片去模糊",
    "人像光效",
    "音频魔术橡皮擦",
    "Gemini Nano",
    "Gemini",
    "内置 AI 助手",
    "Gemini Live"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/google-pixel-10a"
   ],
   "image": "img/phone/google-pixel-10a-5g.png"
  },
  {
   "id": "honor-600-lite-5g",
   "category": "phone",
   "brand": "Honor",
   "model": "600 Lite 5G",
   "launch_my": "2026-03",
   "price_myr": 1599,
   "status": "在售",
   "image": "img/phone/honor-600-lite-5g.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1599,
     "price_old": 1698,
     "price_date": "2026-11-02",
     "ram_gb": 8,
     "storage_gb": 256
    },
    {
     "label": "12+256GB",
     "price_myr": 1799,
     "price_old": 1898,
     "price_date": "2026-11-02",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.6,
    "display_type": "AMOLED",
    "resolution": "2600×1200",
    "refresh_hz": 120,
    "brightness_nits": 6500,
    "chipset": "Dimensity 7100 Elite",
    "ram_gb": 12,
    "storage_gb": 256,
    "main_cam_mp": 108,
    "ultrawide_mp": 5,
    "front_mp": 16,
    "battery_mah": 6520,
    "wired_w": 45,
    "weight_g": 180,
    "thickness_mm": 7.34,
    "ip": "IP66",
    "dimming": "PWM 3840Hz · DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": "SGS 五星品质性能认证"
   },
   "features": [
    "1.23mm 超窄边框",
    "3840Hz PWM + 动态调光",
    "NFC"
   ],
   "ai_features": [
    "AI 相机键",
    "AI 图像",
    "AI 屏幕建议"
   ],
   "sources": [
    "https://www.honor.com/my/phones/honor-600-lite/",
    "https://nanoreview.net/en/phone/honor-600-lite-5g"
   ]
  },
  {
   "id": "infinix-note-60-ultra",
   "category": "phone",
   "brand": "Infinix",
   "model": "NOTE 60 Ultra",
   "launch_my": "2026-03",
   "price_myr": 2999,
   "status": "在售",
   "image": "img/phone/infinix-note-60-ultra.png",
   "price_note": "Infinix 佳节优惠价 RM2,999（12+512GB），2026 年 12 月 12 日至 2027 年 1 月 9 日，Infinix 品牌店与 Shopee / TikTok Shop 官方店",
   "variants": [
    {
     "label": "12+512GB",
     "price_myr": 2999,
     "price_old": 3299,
     "price_date": "2026-12-23",
     "ram_gb": 12,
     "storage_gb": 512,
     "promo_until": "2027-01-09"
    }
   ],
   "specs": {
    "display_size_in": 6.78,
    "display_type": "AMOLED",
    "resolution": "2644×1208",
    "refresh_hz": 144,
    "brightness_nits": 4500,
    "chipset": "Dimensity 8400 Ultimate",
    "antutu": 1900000,
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 200,
    "ultrawide_mp": 8,
    "tele_mp": 50,
    "front_mp": 32,
    "battery_mah": 7000,
    "wired_w": 100,
    "wireless_w": 50,
    "weight_g": 220,
    "thickness_mm": 7.9,
    "ip": "IP64",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "瞬时触控采样率最高 2800Hz",
    "铝合金一体机身",
    "轮廓边缘",
    "全新 Active Matrix 显示",
    "一键按钮",
    "高级健康监测",
    "Infinix 首款 Ultra HDR 拍摄",
    "全新实况照片模式",
    "高像素模式",
    "360° 游戏天线",
    "2304Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [
    "Infinix AI",
    "Infinix AI 工作室",
    "AI 建议",
    "自适应降噪",
    "AI 速记 (SnapMemo)",
    "AI 智慧中枢 (MindHub)",
    "AI 主题生成"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/infinix-note-60-ultra",
    "https://productnation.co/my/32476/infinix-christmas-gift-deals-malaysia-373M/",
    "https://www.lazada.com.my/products/pdp-i14848613283.html"
   ]
  },
  {
   "id": "infinix-note-60-pro",
   "category": "phone",
   "brand": "Infinix",
   "model": "Note 60 Pro",
   "launch_my": "2026-03",
   "price_myr": 1499,
   "status": "在售",
   "image": "img/phone/infinix-note-60-pro.png",
   "price_note": "Infinix 佳节优惠价 RM1,499（8+256GB），2026 年 12 月 12 日至 2027 年 1 月 9 日，Infinix 品牌店与 Shopee / TikTok Shop 官方店",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1499,
     "price_old": 1599,
     "price_date": "2026-12-23",
     "ram_gb": 8,
     "storage_gb": 256,
     "promo_until": "2027-01-09"
    },
    {
     "label": "12+256GB",
     "price_myr": 1799,
     "price_old": null,
     "price_date": "2026-12-24",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.78,
    "display_type": "AMOLED",
    "resolution": "2644×1208",
    "refresh_hz": 144,
    "brightness_nits": 4500,
    "chipset": "Snapdragon 7s Gen 4",
    "antutu": 880000,
    "ram_gb": 12,
    "storage_gb": 256,
    "ultrawide_mp": 8,
    "front_mp": 13,
    "battery_mah": 6500,
    "wired_w": 90,
    "wireless_w": 30,
    "weight_g": 201.7,
    "thickness_mm": 7.4,
    "ip": "IP64",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "360° 游戏天线",
    "一键按钮",
    "与 iPhone 互传",
    "3D 冰核 VC 4758mm²",
    "2304Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [
    "Infinix AI",
    "一站式解决问题",
    "AI 建议",
    "自适应降噪",
    "AI 速记 (SnapMemo)",
    "AI 智慧中枢 (MindHub)",
    "AI 主题生成"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/infinix-note-60-pro",
    "https://productnation.co/my/32476/infinix-christmas-gift-deals-malaysia-373M/",
    "https://www.lazada.com.my/products/pdp-i14839695155.html"
   ]
  },
  {
   "id": "iqoo-15r",
   "category": "phone",
   "brand": "iQOO",
   "model": "iQOO 15R",
   "launch_my": "2026-03",
   "price_myr": 3199,
   "status": "在售",
   "image": "img/phone/iqoo-15r.png",
   "price_note": "vivo 官网 E-Store 现价 RM3,199（12+256GB）/ RM3,499（12+512GB，暂时缺货），无划线价",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 3199,
     "price_date": "2026-12-07",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 3499,
     "price_date": "2026-12-07",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.59,
    "display_type": "AMOLED",
    "resolution": "2750×1260",
    "refresh_hz": 144,
    "brightness_nits": 5000,
    "chipset": "Snapdragon 8 Gen 5",
    "antutu": 3500000,
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "front_mp": 32,
    "battery_mah": 7600,
    "wired_w": 100,
    "weight_g": 202,
    "thickness_mm": 7.9,
    "ip": "IP69",
    "dimming": "PWM 4320Hz · DC 调光",
    "cooling": "VC 均热板 6,500mm²",
    "speakers": "立体声双扬声器",
    "certs": "SGS 低蓝光认证"
   },
   "features": [
    "3D 超声波单指纹",
    "瞬时触控采样率最高 3200Hz",
    "睡眠模式",
    "游戏动态检测减轻眼疲劳",
    "硬件级游戏护眼",
    "游戏直播",
    "HyperSense 音效",
    "4D 游戏振感",
    "游戏高光集锦",
    "网络增强芯片",
    "NFC"
   ],
   "ai_features": [
    "AI 修图",
    "AI 魔法移动",
    "AI 去反光",
    "AI 消除",
    "AI 超高清",
    "AI 四季变换",
    "AI 创作",
    "AI 字幕"
   ],
   "sources": [
    "https://www.iqoo.com/my/products/iqoo-15r",
    "https://nanoreview.net/en/phone/vivo-iqoo-15r",
    "https://shop.vivo.com/my/product/2603"
   ]
  },
  {
   "id": "oppo-a6-5g",
   "category": "phone",
   "brand": "OPPO",
   "model": "A6 5G",
   "launch_my": "2026-03",
   "price_myr": 1799,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "8+512GB",
     "price_myr": 1799,
     "price_date": "2026-10-05",
     "ram_gb": 8,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.75,
    "display_type": "LCD",
    "resolution": "1570×720",
    "refresh_hz": 120,
    "brightness_nits": 1125,
    "chipset": "Dimensity 6300",
    "ram_gb": 8,
    "storage_gb": 512,
    "ultrawide_mp": null,
    "front_mp": 8,
    "battery_mah": 7000,
    "wired_w": 45,
    "weight_g": 216,
    "thickness_mm": 8.61,
    "ip": "IP69",
    "dimming": "DC 调光",
    "cooling": "VC 均热板 3,900mm²",
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "喷水排水功能",
    "户外模式 2.0 + 手套触控",
    "水下摄影",
    "Trinity 引擎",
    "光感渲染引擎",
    "60 个月流畅保障",
    "防盗保护",
    "SuperCool VC 散热 3900mm²",
    "NFC"
   ],
   "ai_features": [
    "AI 游戏加速 2.0",
    "AI 网络加速 3.0 (LinkBoost)",
    "AI 夜景模式",
    "AI 人像美化",
    "AI 完美抓拍",
    "AI 重新构图",
    "AI 消除 2.0"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-a/a6-5g/",
    "https://nanoreview.net/en/phone/oppo-a6-5g"
   ],
   "image": "img/phone/oppo-a6-5g.png"
  },
  {
   "id": "oppo-find-n6",
   "category": "phone",
   "brand": "OPPO",
   "model": "Find N6",
   "launch_my": "2026-03",
   "price_myr": 8699,
   "status": "在售",
   "image": "img/phone/oppo-find-n6.png",
   "price_note": "",
   "variants": [
    {
     "label": "16+512GB",
     "price_myr": 8699,
     "price_date": "2026-03-24",
     "ram_gb": 16,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 8.12,
    "display_type": "LTPO AMOLED",
    "resolution": "2480×2248",
    "refresh_hz": 120,
    "brightness_nits": 3600,
    "chipset": "Snapdragon 8 Elite Gen 5",
    "ram_gb": 16,
    "storage_gb": 512,
    "main_cam_mp": 200,
    "ultrawide_mp": 50,
    "tele_mp": 50,
    "front_mp": 20,
    "battery_mah": 6000,
    "wired_w": 80,
    "weight_g": 225,
    "thickness_mm": null,
    "ip": "IP59",
    "cover_size_in": 6.62,
    "cover_type": "AMOLED · 2616×1140",
    "thickness_folded_mm": 8.93,
    "thickness_unfolded_mm": 4.21,
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": "TÜV 莱茵折痕最小化认证"
   },
   "features": [
    "第二代钛合金铰链",
    "护眼色调",
    "护眼提醒",
    "快拍键",
    "自由流窗口",
    "工具面板",
    "手机互联",
    "PC 互联",
    "哈苏高像素模式",
    "4K 超清动态照片",
    "2160Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 护眼",
    "OPPO AI 手写笔",
    "AI 绘画",
    "AI 录音",
    "AI 灵感空间 (Mind Space)",
    "AI 人像柔光",
    "AI 网络加速 (LinkBoost)"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-find-n/find-n6/",
    "https://en.wikipedia.org/wiki/Oppo_Find_N6"
   ]
  },
  {
   "id": "poco-x8-pro",
   "category": "phone",
   "brand": "POCO",
   "model": "X8 Pro",
   "launch_my": "2026-03",
   "price_myr": 1849,
   "status": "在售",
   "image": "img/phone/poco-x8-pro.png",
   "price_note": "mi.com 官网现价 RM1,849（8+256GB，原价 RM1,999） / RM2,099（8+512GB，原价 RM2,299） / RM2,299（12+512GB，原价 RM2,499）",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1849,
     "price_old": 1999,
     "price_date": "2027-01-02",
     "ram_gb": 8,
     "storage_gb": 256
    },
    {
     "label": "8+512GB",
     "price_myr": 2099,
     "price_old": 2299,
     "price_date": "2027-01-02",
     "ram_gb": 8,
     "storage_gb": 512
    },
    {
     "label": "12+512GB",
     "price_myr": 2299,
     "price_old": 2499,
     "price_date": "2027-01-01",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.59,
    "display_type": "AMOLED",
    "resolution": "2756×1268",
    "refresh_hz": 120,
    "brightness_nits": 3500,
    "chipset": "Dimensity 8500-Ultra",
    "antutu": 2200000,
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "front_mp": 20,
    "battery_mah": 6500,
    "wired_w": 100,
    "weight_g": 201.47,
    "thickness_mm": 8.38,
    "ip": "IP69K",
    "dimming": "PWM 3840Hz · DC 调光",
    "cooling": "IceLoop 环路冷泵 5,300mm²",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "瞬时触控采样率 2560Hz",
    "湿手触控屏 2.0",
    "WildBoost 优化",
    "游戏 HDR",
    "24 倍超分触控",
    "新一代 M10 屏幕",
    "超级快拍 (UltraSnap)",
    "胶片滤镜",
    "小米离线通讯",
    "动态 RGB 灯效",
    "POCO 3D 双层冰环散热 5300mm²",
    "3840Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [
    "Google Gemini",
    "圈选即搜 (Circle to Search)",
    "AI 写作",
    "AI 语音识别",
    "AI 同声传译",
    "AI 搜索",
    "AI 动态壁纸",
    "AI 人脸解锁",
    "AI 去反光",
    "AI 美颜",
    "AI 抠图"
   ],
   "sources": [
    "https://www.mi.com/my/product/poco-x8-pro/specs/",
    "https://nanoreview.net/en/phone/xiaomi-poco-x8-pro"
   ]
  },
  {
   "id": "poco-x8-pro-max",
   "category": "phone",
   "brand": "POCO",
   "model": "X8 Pro Max",
   "launch_my": "2026-03",
   "price_myr": 2399,
   "status": "在售",
   "image": "img/phone/poco-x8-pro-max.png",
   "price_note": "mi.com 官网现价 RM2,399（12+256GB，原价 RM2,699） / RM2,599（12+512GB，原价 RM2,999）",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 2399,
     "price_old": 2699,
     "price_date": "2027-01-02",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 2599,
     "price_old": 2999,
     "price_date": "2027-01-02",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.83,
    "display_type": "AMOLED",
    "resolution": "2772×1280",
    "refresh_hz": 120,
    "brightness_nits": 3500,
    "chipset": "Dimensity 9500s",
    "antutu": 3000000,
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "front_mp": 20,
    "zoom_x": 2,
    "battery_mah": 8500,
    "wired_w": 100,
    "weight_g": 218,
    "thickness_mm": 8.2,
    "ip": "IP69K",
    "dimming": "PWM 3840Hz · DC 调光",
    "cooling": "IceLoop 环路冷泵 5,800mm² + 石墨 11,000mm²",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "SGS 五星品质性能认证 · TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "瞬时触控采样率 2560Hz",
    "湿手触控屏 2.0",
    "智能帧率最高 120FPS",
    "游戏 HDR",
    "24 倍超分触控",
    "1% 低帧率优化",
    "新一代 M10 屏幕",
    "4K 日落人像视频",
    "超级快拍 (UltraSnap)",
    "胶片滤镜",
    "3840Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [
    "Google Gemini",
    "圈选即搜 (Circle to Search)",
    "AI 写作",
    "AI 语音识别",
    "AI 同声传译",
    "AI 创意助手",
    "AI 搜索",
    "AI 动态壁纸",
    "AI 人脸解锁",
    "AI 超分辨率",
    "AI 美颜",
    "AI 抠图",
    "AI 去反光"
   ],
   "sources": [
    "https://www.mi.com/my/product/poco-x8-pro-max/specs/",
    "https://nanoreview.net/en/phone/xiaomi-poco-x8-pro-max"
   ]
  },
  {
   "id": "realme-16-pro-5g",
   "category": "phone",
   "brand": "realme",
   "model": "16 Pro 5G",
   "launch_my": "2026-03",
   "price_myr": 1799,
   "status": "在售",
   "image": "img/phone/realme-16-pro-5g.png",
   "price_note": "realme Lazada 官方店 12+512GB 标价 RM2,399，减店家券 RM350 后的价格（12 月 24 日查，不含平台优惠）",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 1799,
     "price_date": "2026-07-17",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 2049,
     "price_date": "2026-12-24",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_old": null
    }
   ],
   "specs": {
    "display_size_in": 6.78,
    "display_type": "AMOLED",
    "resolution": "2772×1272",
    "refresh_hz": 144,
    "brightness_nits": 6500,
    "chipset": "Dimensity 7300-Max",
    "antutu": 970000,
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 200,
    "ultrawide_mp": 8,
    "front_mp": 50,
    "battery_mah": 7000,
    "wired_w": 80,
    "weight_g": 192,
    "thickness_mm": 7.75,
    "ip": "IP69",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "GT 性能加速 (GT Boost)",
    "3000Hz 瞬时触控响应",
    "轻玻璃设计",
    "Flux 引擎",
    "全焦段人像镜头组",
    "抓拍模式",
    "4K HDR 视频",
    "4K 动态照片",
    "DC 调光模式",
    "NFC"
   ],
   "ai_features": [
    "AI 补光 (LightMe)",
    "AI 风格化 (StyleMe)",
    "AI 一键成片",
    "AI 修图精灵 (AI Edit Genie)",
    "AI 录音",
    "Google Gemini"
   ],
   "sources": [
    "https://www.realme.com/my/realme-16-pro-5g",
    "https://nanoreview.net/en/phone/realme-16-pro",
    "https://www.lazada.com.my/products/pdp-i14878566695.html"
   ]
  },
  {
   "id": "realme-note-80",
   "category": "phone",
   "brand": "realme",
   "model": "Note 80",
   "launch_my": "2026-03",
   "price_myr": 549,
   "status": "在售",
   "image": "img/phone/realme-note-80.png",
   "price_note": "realme Lazada 官方店标价 RM999，减店家券 RM450 后的价格（12 月 24 日查，不含平台优惠）",
   "variants": [
    {
     "label": "4+64GB",
     "price_myr": 549,
     "price_date": "2026-12-24",
     "ram_gb": 4,
     "storage_gb": 64,
     "price_old": 599
    }
   ],
   "specs": {
    "display_size_in": 6.74,
    "display_type": "LCD",
    "resolution": "1600×720",
    "refresh_hz": 90,
    "brightness_nits": 563,
    "chipset": "Unisoc T7250",
    "antutu": 390000,
    "ram_gb": 4,
    "storage_gb": 64,
    "main_cam_mp": 8,
    "front_mp": 5,
    "battery_mah": 6300,
    "wired_w": 15,
    "weight_g": 197,
    "thickness_mm": 7.94,
    "ip": "IP54",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "ArmorShell 防护",
    "湿手触控",
    "扬声器清洁",
    "DC 调光"
   ],
   "ai_features": [
    "AI 消除",
    "AI 清晰人脸",
    "AI 抠图"
   ],
   "sources": [
    "https://www.lazada.com.my/products/pdp-i14838207375.html"
   ]
  },
  {
   "id": "redmagic-11-pro-golden-saga-limited-edition",
   "category": "phone",
   "brand": "RedMagic",
   "model": "REDMAGIC 11 Pro Golden Saga Limited Edition",
   "launch_my": "2026-03",
   "price_myr": 6999,
   "status": "在售",
   "image": "img/phone/redmagic-11-pro-golden-saga-limited-edition.png",
   "price_note": "",
   "variants": [
    {
     "label": "24+1TB",
     "price_myr": 6999,
     "price_date": "2026-03-18",
     "ram_gb": 24,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 6.85,
    "display_type": "AMOLED",
    "resolution": "2688×1216",
    "refresh_hz": 144,
    "brightness_nits": 1800,
    "chipset": "Snapdragon 8 Elite Gen 5",
    "ram_gb": 24,
    "storage_gb": 1024,
    "front_mp": 16,
    "battery_mah": 7500,
    "wired_w": 80,
    "wireless_w": 80,
    "weight_g": 230,
    "thickness_mm": 8.9,
    "dimming": "DC 调光",
    "cooling": "内置主动散热风扇",
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 50,
    "ultrawide_mp": 50
   },
   "features": [
    "金属中框 + 康宁玻璃后盖",
    "触控采样率最高 3000Hz",
    "多指 360Hz 触控",
    "HDMI 需转接器",
    "支持 4K 高清视频",
    "肩键",
    "0815 X 轴线性马达",
    "魔法键",
    "RGB 灯效",
    "NFC"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/phone/zte-nubia-red-magic-11-pro"
   ]
  },
  {
   "id": "galaxy-s26-ultra",
   "category": "phone",
   "brand": "Samsung",
   "model": "Galaxy S26 Ultra",
   "launch_my": "2026-03",
   "price_myr": 4999,
   "status": "在售",
   "image": "img/phone/galaxy-s26-ultra.png",
   "price_note": "三星官网现价 RM4,999（12+256GB，原价 RM5,999） / RM5,799（12+512GB，原价 RM6,799） / RM7,699（16+1TB，原价 RM8,399）；未标明截止日期；16+1TB 今天未显示价格，为此前价格",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 4999,
     "price_old": 5999,
     "price_date": "2027-01-01",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 5799,
     "price_old": 6799,
     "price_date": "2027-01-01",
     "ram_gb": 12,
     "storage_gb": 512
    },
    {
     "label": "16+1TB",
     "price_myr": 7699,
     "price_old": 8399,
     "price_date": "2026-11-16",
     "ram_gb": 16,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "display_type": "Dynamic AMOLED 2X",
    "resolution": "QHD+",
    "refresh_hz": 120,
    "brightness_nits": 2600,
    "chipset": "Snapdragon 8 Elite Gen 5 for Galaxy",
    "ram_gb": 16,
    "storage_gb": 1024,
    "main_cam_mp": 200,
    "ultrawide_mp": 50,
    "tele_mp": 50,
    "zoom_x": 5,
    "front_mp": 12,
    "battery_mah": 5000,
    "wired_w": 60,
    "wireless_w": 25,
    "weight_g": 214,
    "thickness_mm": 7.9,
    "ip": "IP68",
    "os": "Android 16 / One UI 8.5",
    "update_years": 7,
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "隐私显示 (Privacy Display)",
    "安全文件夹 (Secure Folder)",
    "Smart Switch 换机",
    "夜景视频 (Nightography Video)"
   ],
   "ai_features": [
    "即圈即搜 (Circle to Search)",
    "Now Brief 每日简报",
    "Now Nudge 即时建议",
    "照片助手 (Photo Assist)",
    "创意工作室 (Creative Studio)",
    "音频橡皮擦 (Audio Eraser)",
    "AI 来电筛选 (Call Screening)",
    "智能体 AI (Agentic AI)",
    "文档扫描 (Document Scan)"
   ],
   "sources": [
    "https://www.samsung.com/my/smartphones/galaxy-s26-ultra/",
    "https://my.priceshop.com/en/news/samsung-galaxy-s26-series-now-in-malaysia-with-256gb-models",
    "https://newswav.com/article/samsung-galaxy-s26-s26-minor-spec-tweaks-new-ai-call-screening-agentic-ai-f-A2602_ApbGv6",
    "https://nanoreview.net/en/phone/samsung-galaxy-s26-ultra",
    "https://productnation.co/my/32260/samsung-galaxy-s26-rebate-november-malaysia/"
   ]
  },
  {
   "id": "galaxy-s26",
   "category": "phone",
   "brand": "Samsung",
   "model": "Galaxy S26",
   "launch_my": "2026-03",
   "price_myr": 4399,
   "status": "在售",
   "image": "img/phone/galaxy-s26.png",
   "price_note": "官网仍为回扣价：页面写优惠至 11 月 15 日，但 11 月 16 日仍以回扣价销售，结束日期未公布",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 4399,
     "price_old": 4699,
     "price_date": "2026-11-16",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 4899,
     "price_old": 5499,
     "price_date": "2026-11-16",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.3,
    "display_type": "LTPO AMOLED",
    "resolution": "2340×1080",
    "refresh_hz": 120,
    "brightness_nits": 2600,
    "chipset": "Exynos 2600",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 12,
    "tele_mp": 10,
    "zoom_x": 3,
    "front_mp": 12,
    "battery_mah": 4300,
    "wired_w": 25,
    "wireless_w": 15,
    "weight_g": 167,
    "thickness_mm": 7.2,
    "ip": "IP68",
    "os": "One UI 8.5",
    "update_years": 7,
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "安全文件夹 (Secure Folder)",
    "Smart Switch 换机",
    "超级防抖水平锁定",
    "夜景视频 (Nightography Video)"
   ],
   "ai_features": [
    "即圈即搜 (Circle to Search)",
    "Now Nudge 即时建议",
    "照片助手 (Photo Assist)",
    "创意工作室 (Creative Studio)",
    "音频橡皮擦 (Audio Eraser)",
    "AI 来电筛选 (Call Screening)",
    "智能体 AI (Agentic AI)"
   ],
   "sources": [
    "https://www.samsung.com/my/smartphones/galaxy-s26/",
    "https://my.priceshop.com/en/news/samsung-galaxy-s26-series-now-in-malaysia-with-256gb-models",
    "https://newswav.com/article/samsung-galaxy-s26-s26-minor-spec-tweaks-new-ai-call-screening-agentic-ai-f-A2602_ApbGv6",
    "https://productnation.co/my/32260/samsung-galaxy-s26-rebate-november-malaysia/"
   ]
  },
  {
   "id": "samsung-galaxy-s26plus",
   "category": "phone",
   "brand": "Samsung",
   "model": "Galaxy S26+",
   "launch_my": "2026-03",
   "price_myr": 5399,
   "status": "在售",
   "image": "img/phone/samsung-galaxy-s26plus.png",
   "price_note": "三星官网 12+256GB 恢复原价 RM5,399（此前优惠价 RM5,099）；12+512GB 今天未显示价格，为此前价格",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 5399,
     "price_date": "2027-01-01",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 5599,
     "price_old": 6199,
     "price_date": "2026-11-16",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.7,
    "display_type": "Dynamic AMOLED 2x",
    "resolution": "3120×1440",
    "refresh_hz": 120,
    "brightness_nits": 2600,
    "chipset": "Exynos 2600",
    "ram_gb": 12,
    "storage_gb": 512,
    "ultrawide_mp": null,
    "tele_mp": 10,
    "front_mp": 12,
    "battery_mah": 4900,
    "weight_g": 190,
    "thickness_mm": 7.3,
    "ip": "IP68",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "三星 Smart Switch（PC 版）",
    "支持三星 DeX",
    "支持 SmartThings",
    "支持蓝牙助听器",
    "Armor 铝合金中框",
    "NFC"
   ],
   "ai_features": [
    "Galaxy AI"
   ],
   "sources": [
    "https://productnation.co/my/32260/samsung-galaxy-s26-rebate-november-malaysia/"
   ]
  },
  {
   "id": "vivo-v70",
   "category": "phone",
   "brand": "vivo",
   "model": "V70",
   "launch_my": "2026-03",
   "price_myr": 2199,
   "status": "在售",
   "image": "img/phone/vivo-v70.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 2199,
     "price_date": "2026-09-14",
     "ram_gb": 8,
     "storage_gb": 256
    },
    {
     "label": "12+256GB",
     "price_myr": 2499,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 2999,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.59,
    "display_type": "AMOLED",
    "resolution": "2750×1260",
    "refresh_hz": 120,
    "brightness_nits": 5000,
    "chipset": "Snapdragon 7 Gen 4",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "tele_mp": 50,
    "front_mp": 50,
    "zoom_x": 3,
    "battery_mah": 6500,
    "wired_w": 90,
    "weight_g": 187,
    "thickness_mm": 7.4,
    "ip": "IP69",
    "dimming": "DC 调光",
    "cooling": "VC 均热板 4,200mm²",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "航空级铝合金中框",
    "3D 超声波指纹",
    "1.25mm 窄边框设计",
    "翻转卡片",
    "蔡司自然人像",
    "胶片相机模式",
    "游戏帧率稳定",
    "游戏 HyperSense 音效",
    "双桥信号并发",
    "10 面防摔",
    "超大 VC 智能散热 4200mm²",
    "NFC"
   ],
   "ai_features": [
    "AI 舞台模式",
    "AI 音频降噪消除",
    "AI 魔法天气",
    "AI 魔法风景",
    "AI 修图",
    "AI 扩图",
    "AI 魔法移动",
    "AI 超高清",
    "AI 消除",
    "AI 搜索",
    "AI 创作",
    "AI 字幕",
    "Gemini Live"
   ],
   "sources": [
    "https://www.vivo.com/my/products/v70",
    "https://nanoreview.net/en/phone/vivo-v70"
   ]
  },
  {
   "id": "vivo-y21-5g",
   "category": "phone",
   "brand": "vivo",
   "model": "Y21 5G",
   "launch_my": "2026-03",
   "price_myr": 799,
   "status": "在售",
   "image": "img/phone/vivo-y21-5g.png",
   "price_note": "vivo 官网现价 RM799（6+128GB，原价 RM899） / RM999（4+128GB） / RM1,599（8+256GB） / RM1,199（4+256GB） / RM1,199（6+256GB）",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 799,
     "price_old": 899,
     "price_date": "2026-10-19",
     "ram_gb": 6,
     "storage_gb": 128
    },
    {
     "label": "4+128GB",
     "price_myr": 999,
     "price_date": "2026-12-01",
     "ram_gb": 4,
     "storage_gb": 128
    },
    {
     "label": "8+256GB",
     "price_myr": 1599,
     "launch_my": "2026-04",
     "price_date": "2026-12-23",
     "ram_gb": 8,
     "storage_gb": 256
    },
    {
     "label": "4+256GB",
     "price_myr": 1199,
     "price_date": "2026-12-01",
     "ram_gb": 4,
     "storage_gb": 256
    },
    {
     "label": "6+256GB",
     "price_myr": 1199,
     "price_date": "2026-09-14",
     "ram_gb": 6,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.74,
    "display_type": "LCD",
    "resolution": "1600×720",
    "refresh_hz": 120,
    "brightness_nits": 1200,
    "chipset": "Dimensity 6300",
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "front_mp": 5,
    "battery_mah": 6500,
    "wired_w": 44,
    "weight_g": 209,
    "thickness_mm": 8.39,
    "ip": "IP65",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": "SGS 五星抗摔认证 · TÜV 莱茵低蓝光"
   },
   "features": [
    "活力动态灯效",
    "金属磨砂中框",
    "湿手触控",
    "油污手触控",
    "高亮手电筒",
    "NFC"
   ],
   "ai_features": [
    "AI 创作",
    "AI 照片增强",
    "AI 文档",
    "AI 屏幕翻译",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://www.vivo.com/my/products/y21-5g"
   ]
  },
  {
   "id": "xiaomi-leica-leitzphone-powered-by-xiaomi",
   "category": "phone",
   "brand": "Xiaomi",
   "model": "Leica Leitzphone powered by Xiaomi",
   "launch_my": "2026-03",
   "price_myr": 7499,
   "status": "在售",
   "image": "img/phone/xiaomi-leica-leitzphone-powered-by-xiaomi.png",
   "price_note": "",
   "variants": [
    {
     "label": "16+1TB",
     "price_myr": 7499,
     "price_date": "2026-11-26",
     "ram_gb": 16,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "display_type": "OLED",
    "resolution": "2608×1200",
    "refresh_hz": 120,
    "brightness_nits": 3500,
    "chipset": "Snapdragon 8 Elite Gen 5",
    "ram_gb": 16,
    "storage_gb": 1024,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": 200,
    "front_mp": 50,
    "battery_mah": 6000,
    "wired_w": 90,
    "wireless_w": 50,
    "weight_g": 223.4,
    "thickness_mm": 8.32,
    "ip": "IP68",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "徕卡相机环",
    "徕卡经典模式",
    "徕卡风格滤镜",
    "徕卡镜头模拟",
    "C2PA 内容凭证",
    "湿手触控技术",
    "两种徕卡影调",
    "徕卡滤镜",
    "徕卡经典快门声",
    "徕卡水印",
    "小米 3D 双通道冰环散热",
    "护眼 DC 调光",
    "NFC"
   ],
   "ai_features": [
    "高通 AI 引擎",
    "AI 写作",
    "AI 语音识别",
    "AI 同声传译",
    "AI 搜索",
    "AI 动态壁纸",
    "AI 创意助手",
    "圈选即搜 (Circle to Search)",
    "Google Gemini",
    "AI 人脸解锁"
   ],
   "sources": []
  },
  {
   "id": "xiaomi-17",
   "category": "phone",
   "brand": "Xiaomi",
   "model": "Xiaomi 17",
   "launch_my": "2026-03",
   "price_myr": 3499,
   "status": "在售",
   "image": "img/phone/xiaomi-17.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 3499,
     "price_date": "2026-10-05",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 3799,
     "price_date": "2026-10-05",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.3,
    "display_type": "OLED",
    "resolution": "2656×1220",
    "refresh_hz": 120,
    "brightness_nits": 3500,
    "chipset": "Snapdragon 8 Elite Gen 5",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": 50,
    "front_mp": 50,
    "battery_mah": 6330,
    "wired_w": 100,
    "wireless_w": 50,
    "weight_g": 191,
    "thickness_mm": 8.06,
    "ip": "IP68",
    "dimming": "PWM 120Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "湿手触控技术",
    "两种徕卡影调",
    "徕卡滤镜",
    "徕卡经典快门声",
    "徕卡水印",
    "小米 ProFocus 对焦",
    "闪电连拍",
    "微曲铝合金中框",
    "金色弧线设计",
    "1G+6P 混合镜头",
    "护眼 DC 调光",
    "NFC"
   ],
   "ai_features": [
    "高通 AI 引擎",
    "AI 写作",
    "AI 语音识别",
    "AI 同声传译",
    "AI 搜索",
    "AI 动态壁纸",
    "AI 创意助手",
    "圈选即搜 (Circle to Search)",
    "Google Gemini",
    "AI 人脸解锁"
   ],
   "sources": [
    "https://www.mi.com/my/product/xiaomi-17/specs/",
    "https://nanoreview.net/en/phone/xiaomi-17"
   ]
  },
  {
   "id": "xiaomi-17-ultra",
   "category": "phone",
   "brand": "Xiaomi",
   "model": "Xiaomi 17 Ultra",
   "launch_my": "2026-03",
   "price_myr": 5499,
   "status": "在售",
   "image": "img/phone/xiaomi-17-ultra.png",
   "price_note": "",
   "variants": [
    {
     "label": "16+512GB",
     "price_myr": 5499,
     "price_date": "2026-10-05",
     "ram_gb": 16,
     "storage_gb": 512
    },
    {
     "label": "16+1TB",
     "price_myr": 5999,
     "price_date": "2026-10-05",
     "ram_gb": 16,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "display_type": "OLED",
    "resolution": "2608×1200",
    "refresh_hz": 120,
    "brightness_nits": 3500,
    "chipset": "Snapdragon 8 Elite Gen 5",
    "ram_gb": 16,
    "storage_gb": 1024,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": 200,
    "front_mp": 50,
    "battery_mah": 6000,
    "wired_w": 90,
    "wireless_w": 50,
    "weight_g": 218.4,
    "thickness_mm": 8.29,
    "ip": "IP68",
    "dimming": "PWM 121Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "湿手触控技术",
    "两种徕卡影调",
    "徕卡滤镜",
    "徕卡经典快门声",
    "徕卡水印",
    "小米 ProFocus 对焦",
    "闪电连拍",
    "小米 ProCut 构图",
    "金色弧线设计",
    "铝合金中框",
    "护眼 DC 调光",
    "NFC"
   ],
   "ai_features": [
    "高通 AI 引擎",
    "AI 写作",
    "AI 语音识别",
    "AI 同声传译",
    "AI 搜索",
    "AI 动态壁纸",
    "AI 创意助手",
    "圈选即搜 (Circle to Search)",
    "Google Gemini",
    "AI 人脸解锁",
    "AI 混音"
   ],
   "sources": [
    "https://www.mi.com/my/product/xiaomi-17-ultra/specs/",
    "https://nanoreview.net/en/phone/xiaomi-17-ultra"
   ]
  },
  {
   "id": "infinix-note-edge",
   "category": "phone",
   "brand": "Infinix",
   "model": "NOTE Edge",
   "launch_my": "2026-02",
   "price_myr": 1099,
   "status": "在售",
   "image": "img/phone/infinix-note-edge.png",
   "price_note": "Infinix 佳节优惠价 RM1,099（8+256GB），2026 年 12 月 12 日至 2027 年 1 月 9 日，Infinix 品牌店与 Shopee / TikTok Shop 官方店",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1099,
     "price_old": 1299,
     "price_date": "2026-12-23",
     "ram_gb": 8,
     "storage_gb": 256,
     "promo_until": "2027-01-09"
    }
   ],
   "specs": {
    "display_size_in": 6.78,
    "display_type": "AMOLED",
    "resolution": "2644×1208",
    "refresh_hz": 120,
    "brightness_nits": 4500,
    "chipset": "Dimensity 7100",
    "antutu": 810000,
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "front_mp": 13,
    "battery_mah": 6500,
    "wired_w": 45,
    "weight_g": 185,
    "thickness_mm": 7.2,
    "ip": "IP65",
    "dimming": null,
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "瞬时触控采样率最高 2800Hz",
    "一键按钮",
    "1.87mm 无边框设计",
    "与 iPhone 互传",
    "光效空间",
    "5 年安全补丁",
    "景深壁纸",
    "实况照片模式",
    "红外遥控",
    "2160Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 相机",
    "UPS 3.0 AI 超级信号技术",
    "AI 主题生成",
    "Infinix AI",
    "AI 建议",
    "自适应降噪",
    "AI 速记 (SnapMemo)",
    "AI 智慧中枢 (MindHub)",
    "Infinix AI 工作室"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/infinix-note-edge",
    "https://productnation.co/my/32476/infinix-christmas-gift-deals-malaysia-373M/",
    "https://www.lazada.com.my/products/pdp-i4842597385.html"
   ]
  },
  {
   "id": "redmagic-11-air",
   "category": "phone",
   "brand": "RedMagic",
   "model": "REDMAGIC 11 Air",
   "launch_my": "2026-02",
   "price_myr": 2499,
   "status": "在售",
   "image": "img/phone/redmagic-11-air.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 2499,
     "price_date": "2026-03-03",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "16+512GB",
     "price_myr": 2999,
     "price_date": "2026-03-03",
     "ram_gb": 16,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "display_type": "OLED",
    "resolution": "2688×1216",
    "refresh_hz": 144,
    "brightness_nits": 1800,
    "chipset": "Snapdragon 8 Elite (Gen 4)",
    "ram_gb": 16,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "front_mp": 16,
    "battery_mah": 7000,
    "wired_w": 80,
    "weight_g": 207,
    "thickness_mm": 7.85,
    "ip": "IP54",
    "dimming": "DC 调光",
    "cooling": "内置主动散热风扇",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "GG5 玻璃后盖",
    "铝合金中框",
    "触控采样率最高 2500Hz（平均 960Hz）",
    "魔法键",
    "RGB 灯效",
    "RedCore R4 游戏芯片",
    "4D 振感 + RGB 灯效",
    "520Hz 双触控肩键",
    "游戏空间",
    "猎人模式",
    "2592Hz PWM + DC 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 算法",
    "智慧魔方 AI 管理",
    "AI 肩键",
    "Google Gemini"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/zte-nubia-red-magic-11-air"
   ]
  },
  {
   "id": "vivo-y05",
   "category": "phone",
   "brand": "vivo",
   "model": "Y05",
   "launch_my": "2026-02",
   "price_myr": 559,
   "status": "在售",
   "image": "img/phone/vivo-y05.png",
   "price_note": "",
   "variants": [
    {
     "label": "4+64GB",
     "price_myr": 559,
     "price_date": "2026-09-21",
     "ram_gb": 4,
     "storage_gb": 64
    },
    {
     "label": "4+128GB",
     "price_myr": 699,
     "launch_my": "2026-08",
     "price_date": "2026-10-14",
     "ram_gb": 4,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 6.74,
    "display_type": "LCD",
    "resolution": "1600×720",
    "refresh_hz": 120,
    "brightness_nits": 1200,
    "chipset": "Unisoc T7225",
    "ram_gb": 4,
    "storage_gb": 128,
    "main_cam_mp": 8,
    "front_mp": 5,
    "battery_mah": 6500,
    "wired_w": 15,
    "weight_g": 209,
    "thickness_mm": 8.39,
    "ip": "IP65",
    "antutu": 250000,
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": "SGS 五星抗摔认证 · TÜV 莱茵低蓝光"
   },
   "features": [
    "5 年电池健康",
    "活力动态灯效",
    "金属磨砂中框",
    "湿手触控",
    "油污手触控",
    "高亮手电筒"
   ],
   "ai_features": [
    "AI 创作",
    "AI 照片增强",
    "AI 文档"
   ],
   "sources": [
    "https://www.vivo.com/my/products/y05"
   ]
  },
  {
   "id": "vivo-y11d",
   "category": "phone",
   "brand": "vivo",
   "model": "Y11d",
   "launch_my": "2026-02",
   "price_myr": 799,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 899,
     "price_date": "2026-11-27",
     "ram_gb": 6,
     "storage_gb": 128
    },
    {
     "label": "4+128GB",
     "price_myr": 799,
     "price_date": "2026-10-14",
     "ram_gb": 4,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 6.74,
    "display_type": "LCD",
    "resolution": "1600×720",
    "refresh_hz": 120,
    "brightness_nits": 1200,
    "chipset": "Unisoc T7225",
    "antutu": 250000,
    "ram_gb": 6,
    "storage_gb": 128,
    "main_cam_mp": 50,
    "front_mp": 5,
    "battery_mah": 6500,
    "wired_w": 44,
    "weight_g": 209,
    "thickness_mm": 8.39,
    "ip": "IP65",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": "SGS 五星抗摔认证 · TÜV 莱茵低蓝光"
   },
   "features": [
    "5 年电池健康",
    "活力动态灯效",
    "经典电影画幅",
    "金属磨砂中框",
    "全面缓冲结构",
    "湿手触控",
    "油污手触控",
    "高亮手电筒"
   ],
   "ai_features": [
    "AI 创作",
    "AI 照片增强",
    "AI 文档"
   ],
   "sources": [
    "https://www.vivo.com/my/products/y11d"
   ],
   "image": "img/phone/vivo-y11d.png"
  },
  {
   "id": "redmi-note-15-pro-plus",
   "category": "phone",
   "brand": "Redmi",
   "model": "Note 15 Pro+ 5G",
   "launch_my": "2026-01-15",
   "price_myr": 1699,
   "status": "在售",
   "image": "img/phone/redmi-note-15-pro-plus.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 1699,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 1899,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.83,
    "display_type": "AMOLED",
    "resolution": "2772×1280",
    "refresh_hz": 120,
    "brightness_nits": 3200,
    "chipset": "Snapdragon 7s Gen 4",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 200,
    "ultrawide_mp": 8,
    "tele_mp": null,
    "zoom_x": null,
    "front_mp": 32,
    "battery_mah": 6500,
    "wired_w": 100,
    "wireless_w": null,
    "weight_g": 207.1,
    "thickness_mm": 8.19,
    "ip": "IP69K",
    "os": null,
    "update_years": null,
    "dimming": "PWM 3840Hz · DC 调光",
    "cooling": "IceLoop 环路冷泵",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "SGS 五星品质性能认证 · TÜV 南德防水耐久认证 · TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "200MP 主摄",
    "100W 快充",
    "IP69K 防水防尘"
   ],
   "ai_features": [
    "Gemini",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://soyacincau.com/2026/01/15/redmi-note-15-pro-5g-series-launch-price-specs-malaysia/",
    "https://newswav.com/article/redmi-note-15-pro-5g-malaysia-snapdragon-7s-gen-4-and-200mp-camera-from-rm1-A2601_sFySmG",
    "https://www.mi.com/my/product/redmi-note-15-pro-plus-5g/specs/",
    "https://nanoreview.net/en/phone/xiaomi-redmi-note-15-pro-plus-5g"
   ]
  },
  {
   "id": "redmi-note-15-pro",
   "category": "phone",
   "brand": "Redmi",
   "model": "Note 15 Pro 5G",
   "launch_my": "2026-01-15",
   "price_myr": 1399,
   "status": "在售",
   "image": "img/phone/redmi-note-15-pro.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1399,
     "price_date": "2026-09-14",
     "ram_gb": 8,
     "storage_gb": 256
    },
    {
     "label": "8+512GB",
     "price_myr": 1599,
     "price_date": "2026-09-14",
     "ram_gb": 8,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.83,
    "display_type": "AMOLED",
    "resolution": "2772×1280",
    "refresh_hz": 120,
    "brightness_nits": 3200,
    "chipset": "Dimensity 7400 Ultra",
    "ram_gb": 8,
    "storage_gb": 512,
    "main_cam_mp": 200,
    "ultrawide_mp": 8,
    "tele_mp": null,
    "zoom_x": null,
    "front_mp": 20,
    "battery_mah": 6580,
    "wired_w": 45,
    "wireless_w": null,
    "weight_g": 210,
    "thickness_mm": 7.96,
    "ip": "IP69K",
    "os": null,
    "update_years": null,
    "dimming": "PWM 3840Hz",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": "SGS 五星品质性能认证 · TÜV 南德防水耐久认证 · TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "200MP 主摄",
    "IP69K 防水防尘"
   ],
   "ai_features": [
    "Gemini",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://technave.com/gadget/Redmi-Note-15-Pro-and-Pro-Malaysia-release-Dimensity-7400-Ultra-SoC-200Mp-primary-camera-6580mAh-battery-and-more-from-RM1399-45449.html",
    "https://my.priceshop.com/en/news/redmi-note-15-pro-5g-malaysia-dimensity-7400-ultra-and-200mp-camera-from-rm1399",
    "https://www.mi.com/my/product/redmi-note-15-pro-5g/specs/"
   ]
  },
  {
   "id": "huawei-mate-x7",
   "category": "phone",
   "brand": "Huawei",
   "model": "Mate X7",
   "launch_my": "2026-01",
   "price_myr": 6688,
   "status": "在售",
   "image": "img/phone/huawei-mate-x7.png",
   "price_note": "华为官网限时价 16+512GB RM6,688（原价 RM8,688），至 1 月 31 日",
   "variants": [
    {
     "label": "16+512GB",
     "price_myr": 6688,
     "price_date": "2026-12-25",
     "ram_gb": 16,
     "storage_gb": 512,
     "price_old": 8688,
     "promo_until": "2027-01-31"
    }
   ],
   "specs": {
    "display_size_in": 8,
    "display_type": "LTPO OLED",
    "resolution": "2416×2210",
    "refresh_hz": 120,
    "ram_gb": 16,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 40,
    "tele_mp": 50,
    "front_mp": 8,
    "zoom_x": 3.5,
    "battery_mah": 5600,
    "wired_w": 66,
    "wireless_w": 50,
    "weight_g": 236,
    "thickness_mm": null,
    "ip": "IP59",
    "cover_size_in": 6.49,
    "cover_type": "LTPO OLED · 2444×1080",
    "thickness_folded_mm": 9.5,
    "thickness_unfolded_mm": 4.5,
    "dimming": "PWM 1440Hz",
    "cooling": "VC 均热板 3,550mm²",
    "speakers": null,
    "certs": null
   },
   "features": [
    "1440Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 消除",
    "AI 最佳表情",
    "双向 AI 降噪",
    "面对面翻译"
   ],
   "sources": [
    "https://consumer.huawei.com/my/phones/mate-x7/"
   ]
  },
  {
   "id": "oppo-a6x",
   "category": "phone",
   "brand": "OPPO",
   "model": "A6x",
   "launch_my": "2026-01",
   "price_myr": 849,
   "status": "在售",
   "price_note": "OPPO 官网商店显示已下架（12 月 14 日查），官网产品介绍页仍在",
   "variants": [
    {
     "label": "6+256GB",
     "price_myr": 849,
     "price_date": "2026-10-14",
     "ram_gb": 6,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.75,
    "display_type": "LCD",
    "resolution": "1570×720",
    "refresh_hz": 120,
    "brightness_nits": 1125,
    "chipset": "Snapdragon 685",
    "antutu": 410000,
    "ram_gb": 6,
    "storage_gb": 256,
    "ultrawide_mp": null,
    "front_mp": 5,
    "battery_mah": 6500,
    "wired_w": 15,
    "weight_g": 210,
    "thickness_mm": 8.61,
    "ip": "IP64",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null,
    "main_cam_mp": 13
   },
   "features": [
    "有线反向充电",
    "户外模式 2.0 + 手套触控",
    "Trinity 引擎",
    "光感渲染引擎",
    "48 个月流畅保障",
    "防盗保护"
   ],
   "ai_features": [
    "AI 游戏加速 2.0",
    "AI 网络加速 3.0 (LinkBoost)",
    "AI 人像美化",
    "AI 完美抓拍",
    "AI 重新构图",
    "AI 消除 2.0"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-a/a6x/"
   ],
   "image": "img/phone/oppo-a6x.png"
  },
  {
   "id": "poco-m8-5g",
   "category": "phone",
   "brand": "POCO",
   "model": "M8 5G",
   "launch_my": "2026-01",
   "price_myr": 1099,
   "status": "在售",
   "image": "img/phone/poco-m8-5g.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1099,
     "price_old": 1199,
     "price_date": "2026-11-26",
     "ram_gb": 8,
     "storage_gb": 256
    },
    {
     "label": "8+512GB",
     "price_myr": 1259,
     "price_old": 1299,
     "price_date": "2026-11-26",
     "ram_gb": 8,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.77,
    "display_type": "AMOLED",
    "resolution": "2392×1080",
    "refresh_hz": 120,
    "brightness_nits": 3200,
    "chipset": "Snapdragon 6 Gen 3",
    "ram_gb": 8,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "front_mp": 20,
    "battery_mah": 5520,
    "wired_w": 45,
    "weight_g": 178,
    "thickness_mm": 7.35,
    "ip": "IP66",
    "dimming": "PWM 3840Hz · DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵低蓝光 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "瞬时触控采样率 2560Hz",
    "16 倍超分触控",
    "阅读模式",
    "50+ 项严苛品质测试",
    "湿手触控技术 2.0",
    "复古胶片相机",
    "动态抓拍 2.0",
    "4K 鲜艳视频录制",
    "NFC"
   ],
   "ai_features": [
    "Google Gemini",
    "圈选即搜 (Circle to Search)",
    "AI 消除",
    "AI 去反光",
    "AI 天空",
    "AI 背景虚化",
    "AI 美颜",
    "AI 人脸解锁",
    "AI 人像清晰度增强",
    "AI 图像编辑",
    "AI 去反光"
   ],
   "sources": [
    "https://www.mi.com/my/product/poco-m8-5g/specs/",
    "https://nanoreview.net/en/phone/xiaomi-poco-m8-5g"
   ]
  },
  {
   "id": "poco-m8-pro-5g",
   "category": "phone",
   "brand": "POCO",
   "model": "M8 Pro 5G",
   "launch_my": "2026-01",
   "price_myr": 1159,
   "status": "在售",
   "image": "img/phone/poco-m8-pro-5g.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1159,
     "price_old": 1199,
     "price_date": "2026-09-02",
     "ram_gb": 8,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 1399,
     "price_old": 1499,
     "price_date": "2026-09-02",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.83,
    "display_type": "AMOLED",
    "resolution": "2772×1280",
    "refresh_hz": 120,
    "brightness_nits": 3200,
    "chipset": "Snapdragon 7s Gen 4",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "front_mp": 32,
    "battery_mah": 6500,
    "wired_w": 100,
    "weight_g": 205.9,
    "thickness_mm": 8.31,
    "ip": "IP69K",
    "dimming": "PWM 3840Hz · DC 调光",
    "cooling": "IceLoop 环路冷泵 5,200mm²",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "SGS 五星品质性能认证 · TÜV 南德防水耐久认证 · TÜV 莱茵无频闪 · TÜV 莱茵低蓝光 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "瞬时触控采样率 2560Hz",
    "16 倍超分触控",
    "动态抓拍 2.0",
    "DXG HDR 技术",
    "4K 鲜艳视频录制",
    "NFC"
   ],
   "ai_features": [
    "Google Gemini",
    "圈选即搜 (Circle to Search)",
    "AI 消除",
    "AI 去反光",
    "AI 天空",
    "AI 背景虚化",
    "AI 美颜",
    "AI 人脸解锁",
    "AI 创意助手",
    "AI 扩图",
    "AI 去反光",
    "AI 消除 Pro"
   ],
   "sources": [
    "https://www.mi.com/my/product/poco-m8-pro-5g/specs/",
    "https://nanoreview.net/en/phone/xiaomi-poco-m8-pro-5g"
   ]
  },
  {
   "id": "redmi-note-15",
   "category": "phone",
   "brand": "Redmi",
   "model": "Note 15",
   "launch_my": "2026-01",
   "price_myr": 799,
   "status": "在售",
   "image": "img/phone/redmi-note-15.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 799,
     "price_date": "2026-08-03",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.77,
    "display_type": "AMOLED",
    "resolution": "2392×1080",
    "refresh_hz": 120,
    "brightness_nits": 3200,
    "chipset": "Helio G100-Ultra",
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 108,
    "front_mp": 20,
    "zoom_x": 3,
    "battery_mah": 6000,
    "wired_w": 33,
    "weight_g": 183.7,
    "thickness_mm": 7.94,
    "ip": "IP64",
    "dimming": "PWM 3840Hz",
    "cooling": null,
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "阅读模式",
    "耐用结构",
    "严苛品质测试",
    "湿手触控技术 2.0",
    "动态抓拍",
    "2560Hz 超高触控采样率",
    "6 年安全更新",
    "NFC"
   ],
   "ai_features": [
    "AI 人脸解锁",
    "AI 美颜",
    "AI 去反光",
    "AI 消除",
    "Google Gemini"
   ],
   "sources": [
    "https://www.mi.com/my/product/redmi-note-15/specs/",
    "https://nanoreview.net/en/phone/xiaomi-redmi-note-15-4g"
   ]
  },
  {
   "id": "redmi-note-15-5g",
   "category": "phone",
   "brand": "Redmi",
   "model": "Note 15 5G",
   "launch_my": "2026-01",
   "price_myr": 899,
   "status": "在售",
   "image": "img/phone/redmi-note-15-5g.png",
   "price_note": "",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 899,
     "price_date": "2026-09-14",
     "ram_gb": 6,
     "storage_gb": 128
    },
    {
     "label": "8+256GB",
     "price_myr": 999,
     "price_date": "2026-09-14",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.77,
    "display_type": "AMOLED",
    "resolution": "2392×1080",
    "refresh_hz": 120,
    "brightness_nits": 3200,
    "chipset": "Snapdragon 6 Gen 3",
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 108,
    "ultrawide_mp": 8,
    "front_mp": 20,
    "zoom_x": 3,
    "battery_mah": 5520,
    "wired_w": 45,
    "weight_g": 178,
    "thickness_mm": 7.35,
    "ip": "IP66",
    "dimming": "PWM 3840Hz",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "阅读模式",
    "湿手触控技术 2.0",
    "动态抓拍",
    "2560Hz 超高触控采样率",
    "6 年安全更新",
    "一键扬声器除尘排水",
    "NFC"
   ],
   "ai_features": [
    "AI 人脸解锁",
    "AI 去反光",
    "AI 消除",
    "AI 美颜",
    "Google Gemini"
   ],
   "sources": [
    "https://www.mi.com/my/product/redmi-note-15-5g/specs/"
   ]
  },
  {
   "id": "samsung-galaxy-a07-5g",
   "category": "phone",
   "brand": "Samsung",
   "model": "Galaxy A07 5G",
   "launch_my": "2026-01",
   "price_myr": 1699,
   "status": "在售",
   "price_note": "三星官网 1 月 2 日起调高售价：8+256GB RM1,699（此前官网标价 RM1,399）",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1699,
     "price_date": "2027-01-02",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.7,
    "display_type": "LCD",
    "resolution": "1600×720",
    "refresh_hz": 120,
    "brightness_nits": 800,
    "chipset": "Dimensity 6300",
    "ram_gb": 8,
    "storage_gb": 256,
    "ultrawide_mp": null,
    "front_mp": 8,
    "battery_mah": 6000,
    "weight_g": 199,
    "thickness_mm": 8.2,
    "ip": "IP54",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "6 次系统升级与安全更新",
    "快速分享 (Quick Share)",
    "轻松从 iOS 换机"
   ],
   "ai_features": [],
   "sources": [
    "https://www.samsung.com/my/smartphones/galaxy-a/galaxy-a07-5g-black-256gb-sm-a076bzkdxme/"
   ],
   "image": "img/phone/samsung-galaxy-a07-5g.png"
  },
  {
   "id": "iqoo-15",
   "category": "phone",
   "brand": "iQOO",
   "model": "iQOO 15",
   "launch_my": "2025-12-09",
   "price_myr": 3999,
   "status": "在售",
   "image": "img/phone/iqoo-15.png",
   "price_note": "vivo 官网优惠已于 12 月 31 日结束，恢复 RM3,999（12+256GB）；16+1TB 目前未在官网商店列出",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 3999,
     "price_date": "2027-01-01",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "16+1TB",
     "price_myr": 4699,
     "price_date": "2026-11-16",
     "ram_gb": 16,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 6.85,
    "display_type": "LTPO AMOLED",
    "resolution": "3168×1440",
    "refresh_hz": 144,
    "brightness_nits": 2600,
    "chipset": "Snapdragon 8 Elite Gen 5",
    "ram_gb": 16,
    "storage_gb": 1024,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": 50,
    "zoom_x": 3,
    "front_mp": 32,
    "battery_mah": 7000,
    "wired_w": 100,
    "wireless_w": 40,
    "weight_g": 221,
    "thickness_mm": 8.28,
    "ip": "IP69",
    "os": "OriginOS 6",
    "update_years": null,
    "antutu": 4100000,
    "dimming": "PWM 561Hz · DC 调光",
    "cooling": "VC 均热板 + 石墨散热 14,000mm²",
    "speakers": "对称立体声双扬声器",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵全周期护眼 · TÜV 莱茵圆偏振光护眼"
   },
   "features": [
    "旁路充电",
    "50MP 潜望长焦"
   ],
   "ai_features": [
    "Gemini",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://www.lowyat.net/2025/375673/iqoo-15-official-malaysia-from-rm3699/",
    "https://soyacincau.com/2025/12/09/iqoo-15-malaysia-malaysia-price-specs-launch/",
    "https://www.iqoo.com/my/products/iqoo-15",
    "https://nanoreview.net/en/phone/vivo-iqoo-15",
    "https://shop.vivo.com/my/"
   ]
  },
  {
   "id": "honor-magic8-pro",
   "category": "phone",
   "brand": "Honor",
   "model": "Magic8 Pro",
   "launch_my": "2025-11-27",
   "price_myr": 4599,
   "status": "在售",
   "image": "img/phone/honor-magic8-pro.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+512GB",
     "price_myr": 4599,
     "price_old": 6489,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 512
    },
    {
     "label": "16+1TB",
     "price_myr": 5199,
     "price_old": 7089,
     "price_date": "2026-09-14",
     "ram_gb": 16,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 6.71,
    "display_type": "LTPO OLED",
    "resolution": "2808×1256",
    "refresh_hz": 120,
    "brightness_nits": 6000,
    "chipset": "Snapdragon 8 Elite Gen 5",
    "ram_gb": 16,
    "storage_gb": 1024,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": 200,
    "zoom_x": 3.7,
    "front_mp": 50,
    "battery_mah": 7100,
    "wired_w": 100,
    "wireless_w": 80,
    "weight_g": 219,
    "thickness_mm": 8.32,
    "ip": "IP68 · IP69K",
    "os": "MagicOS 10",
    "update_years": null,
    "dimming": "PWM 4320Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "双扬声器",
    "certs": "SGS 五星抗摔认证"
   },
   "features": [
    "3D 深感人脸识别",
    "200MP 3.7× 潜望长焦",
    "IP68 / IP69K 防护"
   ],
   "ai_features": [
    "Gemini",
    "圈选即搜 (Circle to Search)",
    "AI 消除 (AI Eraser)"
   ],
   "sources": [
    "https://soyacincau.com/2025/11/27/honor-magic-8-pro-malaysia-launch-price-features/",
    "https://m.gsmarena.com/honor_magic8_pro_makes_its_global_debut_in_malaysia-news-70468.php",
    "https://newswav.com/article/honor-magic-8-pro-malaysia-snapdragon-8-elite-gen-5-200mp-telephoto-cam-pri-A2511_XnNub8",
    "https://www.honor.com/my/phones/honor-magic8-pro/",
    "https://nanoreview.net/en/phone/honor-magic-8-pro"
   ]
  },
  {
   "id": "realme-gt-8-pro",
   "category": "phone",
   "brand": "realme",
   "model": "GT 8 Pro",
   "launch_my": "2025-11-25",
   "price_myr": 4299,
   "status": "在售",
   "image": "img/phone/realme-gt-8-pro.png",
   "price_note": "",
   "variants": [
    {
     "label": "16+512GB",
     "price_myr": 4299,
     "price_date": "2026-05-08",
     "ram_gb": 16,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.79,
    "display_type": "2K AMOLED",
    "resolution": "3136×1440",
    "refresh_hz": 144,
    "brightness_nits": 7000,
    "chipset": "Snapdragon 8 Elite Gen 5",
    "ram_gb": 16,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": 200,
    "zoom_x": null,
    "front_mp": 32,
    "battery_mah": 7000,
    "wired_w": 120,
    "wireless_w": 50,
    "weight_g": 214,
    "thickness_mm": 8.2,
    "ip": "IP69",
    "os": "realme UI 7.0",
    "update_years": null,
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": "TÜV 莱茵低蓝光"
   },
   "features": [
    "200MP 长焦",
    "120W 有线 + 50W 无线快充"
   ],
   "ai_features": [
    "Gemini",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://soyacincau.com/2025/11/25/realme-gt-8-pro-malaysia-price-specs/",
    "https://technave.com/gadget/realme-GT-8-Pro-and-GT-8-Pro-Dream-Edition-Malaysia-pre-order-SD-8-Elite-Gen-5-chipset-and-7000mAh-battery-starting-price-at-RM4299-44953.html",
    "https://www.realme.com/my/realme-gt-8-pro",
    "https://nanoreview.net/en/phone/realme-gt-8-pro-china"
   ]
  },
  {
   "id": "oneplus-15",
   "category": "phone",
   "brand": "OnePlus",
   "model": "OnePlus 15",
   "launch_my": "2025-11-13",
   "price_myr": 4399,
   "status": "在售",
   "price_note": "16GB+512GB RM4,399；OPPO 马来西亚官网商店显示已下架（12 月 14 日查），OnePlus 官网产品页仍在",
   "specs": {
    "display_size_in": 6.78,
    "display_type": "LTPO AMOLED",
    "resolution": "2772×1272",
    "refresh_hz": 165,
    "brightness_nits": null,
    "chipset": "Snapdragon 8 Elite Gen 5",
    "ram_gb": 16,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": 50,
    "zoom_x": null,
    "front_mp": 32,
    "battery_mah": 7300,
    "wired_w": 120,
    "wireless_w": 50,
    "weight_g": 211,
    "thickness_mm": 8.1,
    "ip": "IP66 · IP68 · IP69 · IP69K",
    "os": "OxygenOS 16",
    "update_years": null,
    "dimming": "PWM 120Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": "TÜV 莱茵智能护眼"
   },
   "features": [
    "Plus 键 (Plus Key)",
    "165Hz 电竞屏",
    "SUPERVOOC 120W / AIRVOOC 50W",
    "IP66 / IP68 / IP69 / IP69K 四重防护"
   ],
   "ai_features": [
    "Plus Mind",
    "灵感空间 (Mind Space)",
    "Gemini",
    "圈选即搜 (Circle to Search)",
    "AI 消除 (AI Eraser)",
    "AI 录音摘要"
   ],
   "sources": [
    "https://www.lowyat.net/2025/373294/oneplus-15-lands-in-malaysia/",
    "https://soyacincau.com/2025/11/13/oneplus-15-malaysia-launch-price-specs/",
    "https://my.priceshop.com/en/news/oneplus-15-launches-globally-malaysia",
    "https://www.oneplus.com/my/15",
    "https://nanoreview.net/en/phone/oneplus-15"
   ],
   "image": "img/phone/oneplus-15.png"
  },
  {
   "id": "poco-f8-pro",
   "category": "phone",
   "brand": "POCO",
   "model": "F8 Pro",
   "launch_my": "2025-11",
   "price_myr": 2399,
   "status": "在售",
   "image": "img/phone/poco-f8-pro.png",
   "price_note": "mi.com 官网现价 RM2,399（12+256GB，原价 RM2,899） / RM2,599（12+512GB，原价 RM3,099）",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 2399,
     "price_old": 2899,
     "price_date": "2027-01-02",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 2599,
     "price_old": 3099,
     "price_date": "2027-01-02",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.59,
    "display_type": "AMOLED",
    "resolution": "2510×1156",
    "refresh_hz": 120,
    "brightness_nits": 3500,
    "chipset": "Snapdragon 8 Elite (Gen 4)",
    "antutu": 3200000,
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "tele_mp": 50,
    "front_mp": 20,
    "battery_mah": 6210,
    "wired_w": 100,
    "weight_g": 199,
    "thickness_mm": 8,
    "ip": "IP68",
    "dimming": "PWM 120Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "对称立体声扬声器 · Sound by Bose · Dolby Atmos",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "高通 AI 引擎",
    "瞬时触控采样率最高 2560Hz",
    "湿手触控屏 2.0",
    "动态抓拍",
    "超级微距",
    "连拍模式 2.0",
    "超级月亮",
    "WildBoost 优化",
    "全球首发 M10 屏幕",
    "圆偏振光护眼技术 2.0",
    "3D 三层冰环散热",
    "DC 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 人脸解锁",
    "AI 创意助手",
    "AI 美颜",
    "AI 抠图"
   ],
   "sources": [
    "https://www.mi.com/my/product/poco-f8-pro/specs/",
    "https://nanoreview.net/en/phone/xiaomi-poco-f8-pro"
   ]
  },
  {
   "id": "poco-f8-ultra",
   "category": "phone",
   "brand": "POCO",
   "model": "F8 Ultra",
   "launch_my": "2025-11",
   "price_myr": 3199,
   "status": "在售",
   "image": "img/phone/poco-f8-ultra.png",
   "price_note": "mi.com 官网现价 RM3,199（12+256GB，原价 RM3,299） / RM3,399（16+512GB，原价 RM3,599）",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 3199,
     "price_date": "2027-01-01",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_old": 3299
    },
    {
     "label": "16+512GB",
     "price_myr": 3399,
     "price_date": "2027-01-02",
     "ram_gb": 16,
     "storage_gb": 512,
     "price_old": 3599
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "display_type": "AMOLED",
    "resolution": "2608×1200",
    "refresh_hz": 120,
    "brightness_nits": 3500,
    "chipset": "Snapdragon 8 Elite Gen 5",
    "antutu": 3900000,
    "ram_gb": 16,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": 50,
    "front_mp": 32,
    "zoom_x": 5,
    "battery_mah": 6500,
    "wired_w": 100,
    "wireless_w": 50,
    "weight_g": 218,
    "thickness_mm": 7.9,
    "ip": "IP68",
    "dimming": "PWM 120Hz · DC 调光",
    "cooling": "IceLoop 环路冷泵 6,700mm²",
    "speakers": "对称立体声 + 独立低音单元 · Sound by Bose · Dolby Atmos",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "瞬时触控采样率最高 2560Hz",
    "原色 Pro",
    "湿手触控屏 2.0",
    "POCO 盾甲玻璃",
    "动态抓拍",
    "连拍模式 2.0",
    "自适应长焦",
    "超级月亮",
    "VisionBoost D8 芯片",
    "游戏 HDR",
    "液冷散热 6700mm² 3D 双通道",
    "DC 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 人脸解锁",
    "AI 超分辨率",
    "AI 创意助手",
    "AI 美颜",
    "AI 抠图",
    "AI 写作",
    "AI 语音识别",
    "AI 同声传译",
    "AI 搜索",
    "AI 动态壁纸",
    "Google Gemini",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://www.mi.com/my/product/poco-f8-ultra/specs/",
    "https://nanoreview.net/en/phone/xiaomi-poco-f8-ultra"
   ]
  },
  {
   "id": "oppo-find-x9-pro",
   "category": "phone",
   "brand": "OPPO",
   "model": "Find X9 Pro",
   "launch_my": "2025-10-29",
   "price_myr": 5099,
   "status": "在售",
   "price_note": "16GB+512GB RM5,099；OPPO 官网商店显示已下架（12 月 14 日查），官网产品介绍页仍在",
   "specs": {
    "display_size_in": 6.78,
    "display_type": "AMOLED",
    "resolution": "2772×1272",
    "refresh_hz": 120,
    "brightness_nits": 3600,
    "chipset": "Dimensity 9500",
    "ram_gb": 16,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": 200,
    "zoom_x": 3,
    "front_mp": 50,
    "battery_mah": 7500,
    "wired_w": 80,
    "wireless_w": 50,
    "weight_g": 224,
    "thickness_mm": 8.25,
    "ip": "IP66 / IP68 / IP69",
    "os": "ColorOS 16",
    "update_years": null,
    "dimming": "PWM 354Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "SGS 五星抗摔认证"
   },
   "features": [
    "触碰传输（支持 iPhone，需 O+ Connect）",
    "PC Connect 投屏到 Mac",
    "Snap Key 自定义快捷键",
    "OPPO Lock 丢失锁定",
    "ColorOS 16 流畅动画"
   ],
   "ai_features": [
    "AI 心灵空间 (AI Mind Space)",
    "AI 录音 (AI Recording)",
    "AI 写作 (AI Writer)",
    "AI 人像光效 (AI Portrait Glow)",
    "AI 链路加速 (AI LinkBoost)",
    "Gemini Live",
    "120× AI 超级变焦"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-find-x/find-x9-pro/specs/",
    "https://www.oppo.com/my/smartphones/series-find-x/find-x9-pro/",
    "https://nasilemaktech.com/oppo-find-x9-series-malaysia-price/",
    "https://nanoreview.net/en/phone/oppo-find-x9-pro"
   ],
   "image": "img/phone/oppo-find-x9-pro.png"
  },
  {
   "id": "iphone-17",
   "category": "phone",
   "brand": "Apple",
   "model": "iPhone 17",
   "launch_my": "2025-09-19",
   "price_myr": 4299,
   "status": "在售",
   "price_note": "256GB RM4,299（2026 年 9 月调价后，首发 RM3,999）",
   "specs": {
    "display_size_in": 6.3,
    "display_type": "Super Retina XDR OLED",
    "resolution": "2622×1206",
    "refresh_hz": 120,
    "brightness_nits": 3000,
    "chipset": "A19",
    "ram_gb": null,
    "storage_gb": 512,
    "main_cam_mp": 48,
    "ultrawide_mp": 48,
    "tele_mp": null,
    "zoom_x": null,
    "front_mp": 18,
    "battery_mah": null,
    "wired_w": null,
    "wireless_w": 25,
    "weight_g": 177,
    "thickness_mm": 7.95,
    "ip": "IP68",
    "os": "iOS 27",
    "update_years": null,
    "dimming": "PWM 241Hz",
    "cooling": null,
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "紧急 SOS",
    "车祸检测",
    "查找 (Find My)",
    "卫星查找",
    "前置 Center Stage 自动取景",
    "双重捕获 (Dual Capture)",
    "音频混合 (Audio Mix)",
    "Apple Pay"
   ],
   "ai_features": [
    "Apple 智能 (Apple Intelligence)",
    "Siri AI",
    "实时翻译 (Live Translation)",
    "视觉智能 (Visual Intelligence)",
    "清除 (Clean Up)",
    "图乐园 (Image Playground)"
   ],
   "sources": [
    "https://www.apple.com/my/iphone-17/specs/",
    "https://www.apple.com/my/iphone-17/",
    "https://www.malaymail.com/news/tech-gadgets/2026/09/13/apple-quietly-hikes-iphone-air-17-17e-prices-in-malaysia-after-18-pro-launch/235058",
    "https://nanoreview.net/en/phone/apple-iphone-17"
   ],
   "image": "img/phone/iphone-17.png"
  },
  {
   "id": "nothing-phone-3",
   "category": "phone",
   "brand": "Nothing",
   "model": "Phone (3)",
   "launch_my": "2025-07",
   "price_myr": 2399,
   "status": "在售",
   "price_note": "Nothing 官网年终优惠延长至 2027 年 1 月 10 日：12+256GB RM2,399 / 16+512GB RM2,799（原价 RM2,599 / RM2,999）",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 2399,
     "price_old": 2599,
     "ram_gb": 12,
     "storage_gb": 256,
     "price_date": "2026-12-06",
     "promo_until": "2027-01-10"
    },
    {
     "label": "16+512GB",
     "price_myr": 2799,
     "price_old": 2999,
     "ram_gb": 16,
     "storage_gb": 512,
     "price_date": "2026-12-06",
     "promo_until": "2027-01-10"
    }
   ],
   "specs": {
    "display_size_in": 6.67,
    "display_type": "Flexible AMOLED",
    "resolution": "2800×1260",
    "refresh_hz": 120,
    "brightness_nits": 4500,
    "chipset": "Snapdragon 8s Gen 4",
    "ram_gb": 16,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": 50,
    "zoom_x": 3,
    "front_mp": 50,
    "battery_mah": 5150,
    "wired_w": 65,
    "wireless_w": 15,
    "weight_g": 218,
    "thickness_mm": 8.99,
    "ip": "IP68",
    "os": "Nothing OS",
    "update_years": 7,
    "dimming": "PWM 90Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "Glyph Matrix 背面点阵屏",
    "Glyph 玩具 (Glyph Toys)",
    "Essential Key 实体键",
    "5 年系统 + 7 年安全更新"
   ],
   "ai_features": [
    "Essential Space AI 收集整理",
    "Gemini",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://soyacincau.com/2026/09/25/nothing-phone-3-malaysia-price-cut/",
    "https://productnation.co/my/31968/nothing-phone-3-new-price-malaysia-HTw9/",
    "https://nanoreview.net/en/phone/nothing-phone-3",
    "https://my.nothing.tech/collections/sale",
    "https://newswav.com/article/nothing-and-cmf-extend-malaysia-new-year-deals-until-10-january-2027-A2612_GqXE9U"
   ],
   "image": "img/phone/nothing-phone-3.png"
  },
  {
   "id": "google-pixel-10",
   "category": "phone",
   "brand": "Google",
   "model": "Pixel 10",
   "launch_my": null,
   "price_myr": 3099,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "12+128GB",
     "price_myr": 3099,
     "price_old": 3999,
     "price_date": "2026-10-12",
     "ram_gb": 12,
     "storage_gb": 128
    },
    {
     "label": "12+256GB",
     "price_myr": 3599,
     "price_old": 4499,
     "price_date": "2026-10-12",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.3,
    "display_type": "OLED",
    "resolution": "2424×1080",
    "refresh_hz": 120,
    "brightness_nits": 3000,
    "chipset": "Google Tensor G5",
    "ram_gb": 12,
    "storage_gb": 256,
    "ultrawide_mp": 13,
    "tele_mp": 10.8,
    "front_mp": 10.5,
    "zoom_x": 5,
    "battery_mah": 4970,
    "wired_w": 30,
    "wireless_w": 15,
    "weight_g": 204,
    "thickness_mm": 8.6,
    "ip": "IP68",
    "dimming": null,
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 48
   },
   "features": [
    "防恶意软件与防钓鱼保护",
    "Google 电话与信息防诈骗",
    "相机教练 (Camera Coach)",
    "合影添加 (Add Me)",
    "微距对焦视频",
    "人脸去模糊",
    "动感摇摄",
    "真实肤色 (Real Tone)",
    "自动最佳合照 (Best Take)",
    "常见人物",
    "NFC"
   ],
   "ai_features": [
    "Pixel Studio",
    "自动取景",
    "重新构想 (Reimagine)",
    "天空风格",
    "调整与移动主体",
    "人像虚化",
    "魔术橡皮擦 (Magic Eraser)",
    "最佳合照 (Best Take)",
    "照片去模糊",
    "变焦增强 (Zoom Enhance)",
    "人像光效",
    "音频魔术橡皮擦",
    "Gemini Nano",
    "Gemini"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/google-pixel-10"
   ],
   "image": "img/phone/google-pixel-10.png"
  },
  {
   "id": "google-pixel-10-pro",
   "category": "phone",
   "brand": "Google",
   "model": "Pixel 10 Pro",
   "launch_my": null,
   "price_myr": 3699,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "16+128GB",
     "price_myr": 3699,
     "price_old": 4999,
     "price_date": "2026-10-12",
     "ram_gb": 16,
     "storage_gb": 128
    },
    {
     "label": "16+256GB",
     "price_myr": 4199,
     "price_old": 5499,
     "price_date": "2026-10-12",
     "ram_gb": 16,
     "storage_gb": 256
    },
    {
     "label": "16+512GB",
     "price_myr": 4799,
     "price_old": 6099,
     "price_date": "2026-10-12",
     "ram_gb": 16,
     "storage_gb": 512
    },
    {
     "label": "16+1TB",
     "price_myr": 5999,
     "price_old": 7299,
     "price_date": "2026-10-12",
     "ram_gb": 16,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 6.3,
    "display_type": "LTPO OLED",
    "resolution": "2856×1280",
    "refresh_hz": 120,
    "brightness_nits": 3300,
    "chipset": "Google Tensor G5",
    "ram_gb": 16,
    "storage_gb": 1024,
    "ultrawide_mp": 48,
    "tele_mp": 48,
    "front_mp": 42,
    "zoom_x": 5,
    "battery_mah": 4870,
    "wired_w": 30,
    "wireless_w": 15,
    "weight_g": 207,
    "thickness_mm": 8.6,
    "ip": "IP68",
    "dimming": "PWM 240Hz",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "Titan M2 安全芯片",
    "防恶意软件与防钓鱼保护",
    "骚扰与诈骗防护",
    "高像素模式（最高 5000 万）",
    "相机教练 (Camera Coach)",
    "合影添加 (Add Me)",
    "天文摄影",
    "高像素人像模式（5000 万）",
    "人脸去模糊",
    "动感摇摄",
    "NFC"
   ],
   "ai_features": [
    "Pixel Studio",
    "自动取景",
    "重新构想 (Reimagine)",
    "天空风格",
    "调整与移动主体",
    "人像虚化",
    "魔术橡皮擦 (Magic Eraser)",
    "最佳合照 (Best Take)",
    "照片去模糊",
    "变焦增强 (Zoom Enhance)",
    "人像光效",
    "Gemini Nano",
    "Gemini",
    "内置 AI 助手"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/google-pixel-10-pro"
   ],
   "image": "img/phone/google-pixel-10-pro.png"
  },
  {
   "id": "google-pixel-10-pro-fold",
   "category": "phone",
   "brand": "Google",
   "model": "Pixel 10 Pro Fold",
   "launch_my": null,
   "price_myr": 5899,
   "status": "在售",
   "image": "img/phone/google-pixel-10-pro-fold.png",
   "price_note": "",
   "variants": [
    {
     "label": "16+256GB",
     "price_myr": 5899,
     "price_old": 7999,
     "price_date": "2026-10-12",
     "ram_gb": 16,
     "storage_gb": 256
    },
    {
     "label": "16+512GB",
     "price_myr": 6499,
     "price_old": 8599,
     "price_date": "2026-10-12",
     "ram_gb": 16,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 8,
    "display_type": "Super Actua Flex OLED",
    "resolution": "2152×2076",
    "refresh_hz": 120,
    "brightness_nits": 3000,
    "chipset": "Google Tensor G5",
    "ram_gb": 16,
    "storage_gb": 512,
    "ultrawide_mp": 10.5,
    "tele_mp": 10.8,
    "front_mp": 10,
    "zoom_x": 5,
    "battery_mah": 5015,
    "wired_w": 30,
    "wireless_w": 15,
    "weight_g": 258,
    "thickness_mm": null,
    "ip": "IP68",
    "cover_size_in": 6.4,
    "cover_type": "Actua OLED · 2364×1080",
    "thickness_folded_mm": 10.8,
    "thickness_unfolded_mm": 5.2,
    "dimming": null,
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 48
   },
   "features": [
    "防恶意软件与防钓鱼保护",
    "Google 电话与信息防诈骗",
    "专业控制",
    "相机教练 (Camera Coach)",
    "合影添加 (Add Me)",
    "微距对焦视频",
    "免手持天文摄影",
    "人脸去模糊",
    "自动最佳合照 (Best Take)",
    "常见人物",
    "NFC"
   ],
   "ai_features": [
    "Pixel Studio",
    "自动取景",
    "重新构想 (Reimagine)",
    "天空风格",
    "调整与移动主体",
    "人像虚化",
    "魔术橡皮擦 (Magic Eraser)",
    "最佳合照 (Best Take)",
    "照片去模糊",
    "变焦增强 (Zoom Enhance)",
    "人像光效",
    "音频魔术橡皮擦",
    "Gemini Nano",
    "Gemini"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/google-pixel-10-pro-fold"
   ]
  },
  {
   "id": "google-pixel-10-pro-xl",
   "category": "phone",
   "brand": "Google",
   "model": "Pixel 10 Pro XL",
   "launch_my": null,
   "price_myr": 4399,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "16+256GB",
     "price_myr": 4399,
     "price_old": 5999,
     "price_date": "2026-10-12",
     "ram_gb": 16,
     "storage_gb": 256
    },
    {
     "label": "16+512GB",
     "price_myr": 4999,
     "price_old": 6599,
     "price_date": "2026-10-12",
     "ram_gb": 16,
     "storage_gb": 512
    },
    {
     "label": "16+1TB",
     "price_myr": 6199,
     "price_old": 7799,
     "price_date": "2026-10-12",
     "ram_gb": 16,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "display_type": "LTPO OLED",
    "resolution": "2992×1344",
    "refresh_hz": 120,
    "brightness_nits": 3300,
    "chipset": "Google Tensor G5",
    "ram_gb": 16,
    "storage_gb": 1024,
    "ultrawide_mp": 48,
    "tele_mp": 48,
    "front_mp": 42,
    "zoom_x": 5,
    "battery_mah": 5200,
    "wired_w": 45,
    "wireless_w": 25,
    "weight_g": 232,
    "thickness_mm": 8.5,
    "ip": "IP68",
    "dimming": "PWM 240Hz",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "Titan M2 安全芯片",
    "防恶意软件与防钓鱼保护",
    "骚扰与诈骗防护",
    "高像素模式（最高 5000 万）",
    "相机教练 (Camera Coach)",
    "合影添加 (Add Me)",
    "天文摄影",
    "高像素人像模式（5000 万）",
    "人脸去模糊",
    "动感摇摄",
    "NFC"
   ],
   "ai_features": [
    "Pixel Studio",
    "自动取景",
    "重新构想 (Reimagine)",
    "天空风格",
    "调整与移动主体",
    "人像虚化",
    "魔术橡皮擦 (Magic Eraser)",
    "最佳合照 (Best Take)",
    "照片去模糊",
    "变焦增强 (Zoom Enhance)",
    "人像光效",
    "Gemini Nano",
    "Gemini",
    "内置 AI 助手"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/google-pixel-10-pro-xl"
   ],
   "image": "img/phone/google-pixel-10-pro-xl.png"
  },
  {
   "id": "honor-magic-v5",
   "category": "phone",
   "brand": "Honor",
   "model": "Magic V5",
   "launch_my": null,
   "price_myr": 6999,
   "status": "在售",
   "image": "img/phone/honor-magic-v5.png",
   "price_note": "限时价已于 11 月 30 日结束，官网恢复 RM6,999",
   "variants": [
    {
     "label": "16+512GB",
     "price_myr": 6999,
     "price_date": "2026-12-01",
     "ram_gb": 16,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 7.95,
    "display_type": "LTPO OLED",
    "resolution": "2352×2172",
    "refresh_hz": 120,
    "brightness_nits": 5000,
    "chipset": "Snapdragon 8 Elite (Gen 4)",
    "ram_gb": 16,
    "storage_gb": 512,
    "ultrawide_mp": 50,
    "tele_mp": 64,
    "front_mp": 20,
    "zoom_x": 3,
    "battery_mah": 5820,
    "wired_w": 66,
    "wireless_w": 50,
    "weight_g": 217,
    "thickness_mm": null,
    "ip": "IP59",
    "cover_size_in": 6.43,
    "cover_type": "LTPO OLED · 2376×1060",
    "thickness_folded_mm": 8.8,
    "thickness_unfolded_mm": 4.1,
    "thickness_note": "白色版 8.8 / 4.1 mm · 其他颜色 9.0 / 4.2 mm",
    "dimming": "PWM 4320Hz · DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "昼夜节律护眼显示",
    "自然色调显示",
    "碳纤维加固内屏",
    "荣耀榫卯阻尼铰链",
    "航天级特种纤维",
    "荣耀分享",
    "荣耀魔法笔 4096 级压感",
    "NFC"
   ],
   "ai_features": [
    "AI 离焦护眼显示",
    "AI 体感抓拍",
    "AI 摄影",
    "AI 异物检测",
    "Google Gemini",
    "AI 通话翻译",
    "AI 深度伪造检测",
    "AI 防晕车",
    "AI 超级变焦"
   ],
   "sources": [
    "https://www.honor.com/my/phones/honor-magic-v5/",
    "https://nanoreview.net/en/phone/honor-magic-v5"
   ]
  },
  {
   "id": "honor-x9d-5g",
   "category": "phone",
   "brand": "Honor",
   "model": "X9d 5G",
   "launch_my": null,
   "price_myr": 1699,
   "status": "在售",
   "image": "img/phone/honor-x9d-5g.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 1699,
     "price_old": 2645,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 1999,
     "price_old": 2945,
     "price_date": "2026-11-02",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.79,
    "display_type": "OLED",
    "resolution": "2640×1200",
    "refresh_hz": 120,
    "brightness_nits": 6000,
    "chipset": "Snapdragon 6 Gen-4",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 108,
    "ultrawide_mp": 5,
    "front_mp": 16,
    "battery_mah": 8300,
    "wired_w": 66,
    "weight_g": 193,
    "thickness_mm": 7.76,
    "ip": "IP69K",
    "dimming": "PWM 3840Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "双扬声器",
    "certs": "SGS 三防品质认证"
   },
   "features": [
    "戴手套可触控",
    "防雨触控",
    "一键除尘排水",
    "-30°C 至 55°C 巅峰性能",
    "4K 高清动态照片",
    "水下拍照模式",
    "魔法传送门 (Magic Portal)",
    "动态调光 · 3840Hz PWM",
    "NFC"
   ],
   "ai_features": [
    "AI 摄影",
    "AI 昼夜节律夜间显示",
    "AI 离焦护眼显示",
    "AI 消除",
    "AI 防闭眼",
    "AI 去反光",
    "AI 抠图",
    "AI 放大",
    "Google Gemini",
    "AI 写作工具"
   ],
   "sources": [
    "https://www.honor.com/my/phones/honor-x9d/",
    "https://nanoreview.net/en/phone/honor-x9d"
   ]
  },
  {
   "id": "huawei-nova-14",
   "category": "phone",
   "brand": "Huawei",
   "model": "Nova 14",
   "launch_my": null,
   "price_myr": 1099,
   "status": "在售",
   "image": "img/phone/huawei-nova-14.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 1099,
     "price_old": 1799,
     "price_date": "2026-10-12",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.7,
    "display_type": "OLED",
    "resolution": "2412×1084",
    "refresh_hz": 120,
    "brightness_nits": 1100,
    "chipset": "Kirin 8000",
    "ram_gb": 12,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "tele_mp": 12,
    "front_mp": 50,
    "zoom_x": 3,
    "battery_mah": 5500,
    "wired_w": 100,
    "weight_g": 192,
    "thickness_mm": 7.18,
    "dimming": "PWM 2160Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "短视频",
    "跟焦",
    "故事创作",
    "动态图片",
    "音频控制",
    "后置多焦段人像",
    "高清自拍",
    "XD 人像引擎",
    "2160Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 防抖",
    "AI 相机",
    "AI 修图",
    "AI HDR",
    "AI 识物",
    "AI 触控"
   ],
   "sources": [
    "https://consumer.huawei.com/my/phones/nova14/",
    "https://nanoreview.net/en/phone/huawei-nova-14"
   ]
  },
  {
   "id": "infinix-hot-70",
   "category": "phone",
   "brand": "Infinix",
   "model": "HOT 70",
   "launch_my": null,
   "price_myr": 919,
   "status": "在售",
   "image": "img/phone/infinix-hot-70.png",
   "price_note": "Infinix Lazada 官方店售价（12 月 24 日查，不含平台优惠）",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 919,
     "price_old": null,
     "price_date": "2026-12-24",
     "ram_gb": 6,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 6.78,
    "display_type": "LCD",
    "resolution": "1576×720",
    "refresh_hz": 120,
    "brightness_nits": 700,
    "chipset": "Helio G100-Ultimate",
    "antutu": 420000,
    "ram_gb": 6,
    "storage_gb": 128,
    "ultrawide_mp": null,
    "front_mp": 8,
    "battery_mah": 6000,
    "wired_w": 45,
    "weight_g": 195,
    "thickness_mm": 7.49,
    "ip": "IP65",
    "dimming": null,
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "息屏显示 (AOD)",
    "触控采样率最高 240Hz",
    "水晶心情岛",
    "景深壁纸",
    "5 年软件更新",
    "3 次系统升级",
    "Folax 扬声器排水清洁",
    "超级夜景",
    "慢动作",
    "延时摄影",
    "双景录像",
    "NFC"
   ],
   "ai_features": [
    "AI 相机",
    "一键 Infinix AI",
    "AI 课程表"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/infinix-hot-70",
    "https://www.lazada.com.my/products/pdp-i14925062474.html"
   ]
  },
  {
   "id": "infinix-note-50-proplus-5g",
   "category": "phone",
   "brand": "Infinix",
   "model": "NOTE 50 Pro+ 5G",
   "launch_my": null,
   "price_myr": 1799,
   "status": "在售",
   "image": "img/phone/infinix-note-50-proplus-5g.png",
   "price_note": "Infinix Lazada 官方店售价（12 月 24 日查，不含平台优惠）",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 1799,
     "price_old": null,
     "price_date": "2026-12-24",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.78,
    "display_type": "AMOLED",
    "resolution": "2436×1080",
    "refresh_hz": 144,
    "brightness_nits": 1300,
    "chipset": "Dimensity 8350-Ultimate",
    "ram_gb": 12,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "zoom_x": 100,
    "battery_mah": 5200,
    "wired_w": 100,
    "wireless_w": 50,
    "weight_g": 209,
    "thickness_mm": 7.99,
    "ip": "IP64",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "超强韧 ArmorAlloy 合金",
    "一键 Infinix AI",
    "Bio-Active 光环 AI 灯效",
    "2 年安卓系统更新",
    "5.5G 开放式网络结构",
    "4K 60fps 视频",
    "轻松隐私模糊",
    "自动接听来电",
    "超清通话音质",
    "充电安全保护",
    "不锈钢 VC 散热",
    "2304Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 相机",
    "Infinix AI∞ RAW",
    "Infinix AI",
    "专业绘画",
    "AIGC 玩趣艺术",
    "流畅书写",
    "完美照片",
    "实时通话翻译"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/infinix-note-50-pro-plus-5g",
    "https://www.lazada.com.my/products/pdp-i4564537700.html"
   ]
  },
  {
   "id": "infinix-smart-20",
   "category": "phone",
   "brand": "Infinix",
   "model": "Smart 20",
   "launch_my": null,
   "price_myr": 579,
   "status": "在售",
   "image": "img/phone/infinix-smart-20.png",
   "price_note": "Infinix Lazada 官方店售价（12 月 24 日查，不含平台优惠）",
   "variants": [
    {
     "label": "4+64GB",
     "price_myr": 579,
     "price_old": null,
     "price_date": "2026-12-24",
     "ram_gb": 4,
     "storage_gb": 64
    },
    {
     "label": "4+128GB",
     "price_myr": 639,
     "price_old": null,
     "price_date": "2026-12-24",
     "ram_gb": 4,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 6.78,
    "display_type": "IPS LCD",
    "resolution": "1576×720",
    "refresh_hz": 120,
    "brightness_nits": 700,
    "chipset": "Helio G81-Ultimate",
    "ram_gb": 4,
    "storage_gb": 64,
    "main_cam_mp": 8,
    "front_mp": 8,
    "battery_mah": 5200,
    "wired_w": 15,
    "thickness_mm": 7.7,
    "ip": "IP64",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "UltraLink 离线免费通讯",
    "动态栏",
    "轻触分享",
    "轻触支付",
    "3D 立体视觉设计",
    "扬声器排水清洁",
    "即时笔记",
    "超级夜景",
    "文档",
    "双景录像",
    "人像",
    "NFC"
   ],
   "ai_features": [
    "AI 相机",
    "Infinix AI",
    "AI 速记 (SnapMemo)"
   ],
   "sources": [
    "https://www.lazada.com.my/products/pdp-i14890106177.html"
   ]
  },
  {
   "id": "nothing-cmf-phone-1",
   "category": "phone",
   "brand": "Nothing",
   "model": "CMF Phone 1",
   "launch_my": null,
   "price_myr": 799,
   "status": "在售",
   "image": "img/phone/nothing-cmf-phone-1.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 799,
     "price_old": 1099,
     "price_date": "2026-01-15",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.67,
    "display_type": "Super AMOLED",
    "resolution": "2400×1080",
    "brightness_nits": 2000,
    "chipset": "Dimensity 7300",
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "front_mp": 16,
    "battery_mah": 5000,
    "wired_w": 33,
    "ip": "IP52",
    "dimming": "PWM 120Hz · DC 调光",
    "cooling": null,
    "speakers": "单扬声器",
    "certs": null
   },
   "features": [
    "960Hz PWM 调光"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/phone/nothing-cmf-phone-1"
   ]
  },
  {
   "id": "nothing-cmf-phone-2-pro",
   "category": "phone",
   "brand": "Nothing",
   "model": "CMF Phone 2 Pro",
   "launch_my": null,
   "price_myr": 999,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 999,
     "price_old": 1199,
     "price_date": "2025-12-24",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.77,
    "display_type": "AMOLED",
    "resolution": "2392×1084",
    "refresh_hz": 120,
    "brightness_nits": 3000,
    "chipset": "Dimensity 7300-Pro",
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "tele_mp": 50,
    "front_mp": 16,
    "battery_mah": 5000,
    "wired_w": 33,
    "weight_g": 185,
    "thickness_mm": 7.8,
    "ip": "IP54",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "单扬声器",
    "certs": null
   },
   "features": [
    "Ultra XDR 显示",
    "自动调色",
    "人像优化",
    "Essential Space",
    "Essential 键",
    "TrueLens 引擎 3",
    "2160Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/phone/nothing-cmf-phone-2-pro"
   ],
   "image": "img/phone/nothing-cmf-phone-2-pro.png"
  },
  {
   "id": "nothing-phone-2a",
   "category": "phone",
   "brand": "Nothing",
   "model": "Phone (2a)",
   "launch_my": null,
   "price_myr": 1199,
   "status": "在售",
   "image": "img/phone/nothing-phone-2a.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 1199,
     "price_old": 1699,
     "price_date": "2026-01-15",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.7,
    "display_type": "AMOLED",
    "resolution": "2412×1084",
    "refresh_hz": 120,
    "brightness_nits": 1300,
    "chipset": "Dimensity 7200-Pro",
    "ram_gb": 12,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "front_mp": 32,
    "battery_mah": 5000,
    "wired_w": 45,
    "weight_g": 190,
    "thickness_mm": 8.55,
    "ip": "IP54",
    "dimming": "PWM 90Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "2160Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/phone/nothing-phone-2a"
   ]
  },
  {
   "id": "nothing-phone-2a-plus",
   "category": "phone",
   "brand": "Nothing",
   "model": "Phone (2a) Plus",
   "launch_my": null,
   "price_myr": 1299,
   "status": "在售",
   "image": "img/phone/nothing-phone-2a-plus.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 1299,
     "price_old": 1999,
     "price_date": "2026-01-15",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.7,
    "display_type": "AMOLED",
    "resolution": "2412×1084",
    "refresh_hz": 120,
    "brightness_nits": 1300,
    "chipset": "Dimensity 7350-Pro",
    "ram_gb": 12,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "front_mp": 50,
    "weight_g": 190,
    "thickness_mm": 8.55,
    "ip": "IP54",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "2160Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/phone/nothing-phone-2a-plus"
   ]
  },
  {
   "id": "nothing-phone-3a",
   "category": "phone",
   "brand": "Nothing",
   "model": "Phone (3a)",
   "launch_my": null,
   "price_myr": 1399,
   "status": "在售",
   "image": "img/phone/nothing-phone-3a.png",
   "price_note": "Nothing 官网年终优惠延长至 2027 年 1 月 10 日；原价 RM1,499",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 1399,
     "price_old": 1499,
     "price_date": "2026-12-06",
     "ram_gb": 12,
     "storage_gb": 256,
     "promo_until": "2027-01-10"
    }
   ],
   "specs": {
    "display_size_in": 6.77,
    "display_type": "AMOLED",
    "resolution": "2392×1084",
    "refresh_hz": 120,
    "brightness_nits": 3000,
    "chipset": "Snapdragon 7s Gen 3",
    "ram_gb": 12,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "tele_mp": 50,
    "front_mp": 32,
    "battery_mah": 5000,
    "wired_w": 50,
    "weight_g": 208,
    "thickness_mm": 8.35,
    "ip": "IP64",
    "dimming": "PWM 90Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "Essential 键",
    "Essential Space",
    "Glyph 灯效界面",
    "2160Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/phone/nothing-phone-3a",
    "https://my.nothing.tech/collections/sale",
    "https://newswav.com/article/nothing-and-cmf-extend-malaysia-new-year-deals-until-10-january-2027-A2612_GqXE9U"
   ]
  },
  {
   "id": "nothing-phone-3a-lite",
   "category": "phone",
   "brand": "Nothing",
   "model": "Phone (3a) Lite",
   "launch_my": null,
   "price_myr": 1109,
   "status": "在售",
   "image": "img/phone/nothing-phone-3a-lite.png",
   "price_note": "Nothing 官网年终优惠延长至 2027 年 1 月 10 日；原价 RM1,199",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1109,
     "price_date": "2026-12-06",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_old": 1199,
     "promo_until": "2027-01-10"
    }
   ],
   "specs": {
    "display_size_in": 6.77,
    "display_type": "AMOLED",
    "resolution": "2392×1084",
    "refresh_hz": 120,
    "brightness_nits": 3000,
    "chipset": "Dimensity 7300-Pro",
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "front_mp": 16,
    "battery_mah": 5000,
    "wired_w": 33,
    "weight_g": 199,
    "thickness_mm": 8.3,
    "ip": "IP54",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "单扬声器",
    "certs": null
   },
   "features": [
    "共享小组件",
    "智能抽屉",
    "Nothing 小组件",
    "Dot 引擎",
    "TrueLens 引擎 4",
    "Essential 键",
    "Essential Space",
    "Essential 搜索",
    "Ultra XDR 显示",
    "人像优化",
    "2160Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/phone/nothing-phone-3a-lite",
    "https://my.nothing.tech/collections/sale",
    "https://newswav.com/article/nothing-and-cmf-extend-malaysia-new-year-deals-until-10-january-2027-A2612_GqXE9U"
   ]
  },
  {
   "id": "nothing-phone-3a-pro",
   "category": "phone",
   "brand": "Nothing",
   "model": "Phone (3a) Pro",
   "launch_my": null,
   "price_myr": 1799,
   "status": "在售",
   "image": "img/phone/nothing-phone-3a-pro.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 1799,
     "price_old": 1999,
     "price_date": "2026-04-20",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.77,
    "display_type": "AMOLED",
    "resolution": "2392×1084",
    "refresh_hz": 120,
    "brightness_nits": 3000,
    "chipset": "Snapdragon 7s Gen 3",
    "ram_gb": 12,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "tele_mp": 50,
    "front_mp": 50,
    "battery_mah": 5000,
    "wired_w": 50,
    "weight_g": 211,
    "thickness_mm": 8.35,
    "ip": "IP64",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "Essential 键",
    "Essential Space",
    "智能抽屉",
    "Dot 引擎",
    "共享小组件",
    "2160Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/phone/nothing-phone-3a-pro"
   ]
  },
  {
   "id": "nubia-a57",
   "category": "phone",
   "brand": "nubia",
   "model": "nubia A57",
   "launch_my": "2026-11-09",
   "price_myr": 549,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "4+128GB",
     "price_myr": 549,
     "price_date": "2026-12-11",
     "ram_gb": 4,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 6.75,
    "display_type": null,
    "resolution": "1570×720",
    "refresh_hz": 120,
    "brightness_nits": 740,
    "chipset": "Unisoc T7250 Plus",
    "ram_gb": 4,
    "storage_gb": 128,
    "main_cam_mp": 13,
    "ultrawide_mp": null,
    "front_mp": 8,
    "battery_mah": 5000,
    "wired_w": 22.5,
    "weight_g": null,
    "thickness_mm": 7.95,
    "ip": "IP64",
    "os": "Android 16",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": "SGS 50 个月持续流畅认证"
   },
   "features": [
    "nubia LinkFree 离网通话与短信（经蓝牙，无需网络）",
    "湿手 / 油手触控",
    "旁路充电",
    "microSD 扩展最高 2TB",
    "侧边指纹 + 人脸解锁",
    "4GB 内存 + 8GB 虚拟内存"
   ],
   "ai_features": [
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://www.lowyat.net/2026/409472/nubia-a57-official-malaysia/",
    "https://pokde.net/gadget/smartphone/nubia-a57-malaysia-launch"
   ]
  },
  {
   "id": "nubia-a77-5g",
   "category": "phone",
   "brand": "nubia",
   "model": "nubia A77 5G",
   "launch_my": "2026-08",
   "price_myr": 1099,
   "status": "在售",
   "price_note": "在 Unifi 门店与 unifi.com.my 发售（Maxis 随后开卖）",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 1099,
     "price_date": "2026-12-11",
     "ram_gb": 6,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 6.75,
    "display_type": null,
    "resolution": null,
    "refresh_hz": 120,
    "brightness_nits": null,
    "chipset": "Unisoc T8300 Ultimate",
    "ram_gb": 6,
    "storage_gb": 128,
    "main_cam_mp": 50,
    "ultrawide_mp": null,
    "front_mp": 8,
    "battery_mah": 5000,
    "wired_w": 22.5,
    "weight_g": null,
    "thickness_mm": null,
    "ip": "IP64",
    "os": "Android 16",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": "SGS 50 个月持续流畅认证"
   },
   "features": [
    "nubia LinkFree 离网通讯",
    "3.5mm 耳机孔",
    "旁路充电",
    "NFC",
    "microSD 扩展最高 2TB",
    "多摄同录",
    "侧边指纹"
   ],
   "ai_features": [
    "AI 翻译",
    "AI 记忆（三指捏合）",
    "AI 社交文案助手",
    "AI 智能回复",
    "AI 文字生成壁纸",
    "AI 降噪",
    "AI 清晰通话",
    "实时诈骗来电提醒",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://www.lowyat.net/2026/401393/nubia-a77-5g-malaysia/",
    "https://pokde.net/gadget/smartphone/nubia-a77-5g-launch"
   ]
  },
  {
   "id": "nubia-a76-5g",
   "category": "phone",
   "brand": "nubia",
   "model": "nubia A76 5G",
   "launch_my": null,
   "price_myr": 899,
   "status": "在售",
   "image": "img/phone/nubia-a76-5g.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+128GB",
     "price_myr": 899,
     "price_old": 999,
     "price_date": "2026-11-02",
     "ram_gb": 8,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 6.75,
    "resolution": "1600×720",
    "refresh_hz": 90,
    "chipset": "Unisoc T8300",
    "ram_gb": 8,
    "storage_gb": 128,
    "ultrawide_mp": null,
    "front_mp": 8,
    "battery_mah": 5000,
    "thickness_mm": 8.2,
    "ip": "IP54",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "Vlog 模式",
    "超高速数据传输",
    "NFC"
   ],
   "ai_features": [
    "Google Gemini",
    "AI 魔术橡皮擦",
    "AI 极速抓拍"
   ],
   "sources": []
  },
  {
   "id": "nubia-air",
   "category": "phone",
   "brand": "nubia",
   "model": "nubia Air",
   "launch_my": null,
   "price_myr": 1599,
   "status": "在售",
   "image": "img/phone/nubia-air.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+512GB",
     "price_myr": 1599,
     "price_old": 1829,
     "price_date": "2026-11-02",
     "ram_gb": 8,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.78,
    "display_type": "AMOLED",
    "resolution": "2720×1224",
    "refresh_hz": 120,
    "brightness_nits": 4500,
    "ram_gb": 8,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "front_mp": 20,
    "battery_mah": 5000,
    "wired_w": 33,
    "weight_g": 172,
    "thickness_mm": 5.9,
    "ip": "IP69K",
    "dimming": null,
    "cooling": null,
    "speakers": "单扬声器",
    "certs": null
   },
   "features": [
    "高强度铝合金中框 · 四角内部加固",
    "动态图像",
    "视频防抖",
    "相机家族"
   ],
   "ai_features": [
    "AI 性能引擎",
    "AI 运动抓拍",
    "AI 魔法照片",
    "AI 翻译",
    "AI 对话翻译",
    "双麦 AI 降噪",
    "AI 回声消除 3.0",
    "AI 省电",
    "Google Gemini",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/zte-nubia-air"
   ]
  },
  {
   "id": "nubia-flip-5g",
   "category": "phone",
   "brand": "nubia",
   "model": "nubia Flip 5G",
   "launch_my": null,
   "price_myr": 1499,
   "status": "在售",
   "image": "img/phone/nubia-flip-5g.png",
   "price_note": "",
   "specs": {
    "display_size_in": 6.9,
    "display_type": "OLED",
    "resolution": "2790×1188",
    "refresh_hz": 120,
    "chipset": "Qualcomm Snapdragon7 Gen1",
    "ultrawide_mp": null,
    "front_mp": 16,
    "battery_mah": 4310,
    "wired_w": 33,
    "weight_g": 209,
    "thickness_mm": null,
    "ram_gb": null,
    "storage_gb": null,
    "cover_size_in": 1.43,
    "cover_type": "OLED（圆形） · 466×466",
    "thickness_folded_mm": null,
    "thickness_unfolded_mm": 7,
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [],
   "ai_features": [
    "AI 双摄"
   ],
   "sources": []
  },
  {
   "id": "nubia-neo-3-5g",
   "category": "phone",
   "brand": "nubia",
   "model": "nubia Neo 3 5G",
   "launch_my": null,
   "price_myr": 899,
   "status": "在售",
   "image": "img/phone/nubia-neo-3-5g.png",
   "price_note": "nubia 官网商店现价 RM899（划线价 RM999），目前缺货",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 899,
     "price_old": 999,
     "price_date": "2026-12-14",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "refresh_hz": 120,
    "brightness_nits": 1000,
    "chipset": "Unisoc T8300",
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 2,
    "ultrawide_mp": 50,
    "front_mp": 16,
    "battery_mah": 6000,
    "wired_w": 33,
    "thickness_mm": 8.48,
    "ip": "IP54",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "RGB 灯效",
    "未来机甲设计",
    "双游戏肩键",
    "NeoTurbo 性能引擎",
    "Z 轴线性马达",
    "实况岛 2.0",
    "Z-SmartCast 投屏",
    "Z-Pop",
    "三指快捷操作",
    "高效散热系统",
    "NFC"
   ],
   "ai_features": [
    "AI 游戏空间 3.0",
    "AI 游戏伙伴",
    "AI 肩键",
    "AI 行为学习",
    "AI 翻译",
    "AI 实时翻译",
    "AI 对话翻译",
    "Neovision AI 摄影系统",
    "AI 超级夜景",
    "AI 运动抓拍",
    "AI HDR",
    "AI 魔法编辑"
   ],
   "sources": []
  },
  {
   "id": "nubia-neo-3-gt",
   "category": "phone",
   "brand": "nubia",
   "model": "nubia Neo 3 GT",
   "launch_my": null,
   "price_myr": 1099,
   "status": "在售",
   "image": "img/phone/nubia-neo-3-gt.png",
   "price_note": "nubia 官网商店现价 RM1,099 起（划线价 RM1,199；部分颜色 RM1,199，划线价 RM1,399），目前缺货",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 1099,
     "price_date": "2026-12-14",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_old": 1199
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "display_type": "OLED",
    "resolution": "2392×1080",
    "refresh_hz": 120,
    "brightness_nits": 1300,
    "chipset": "UNISOC T9100",
    "ram_gb": 12,
    "storage_gb": 256,
    "battery_mah": 6000,
    "wired_w": 80,
    "dimming": null,
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "肩键增强游戏",
    "NeoTurbo 性能引擎",
    "Mini LED 与 RGB 灯效",
    "屏下指纹",
    "1200Hz 瞬时触控采样率",
    "4083mm² VC 散热"
   ],
   "ai_features": [
    "nubia AI",
    "AI 翻译",
    "AI 游戏空间 3.0",
    "Neovision AI 摄影",
    "AI 游戏伙伴",
    "AI 实时翻译"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/zte-nubia-neo-3-gt-5g"
   ]
  },
  {
   "id": "nubia-neo-5-5g",
   "category": "phone",
   "brand": "nubia",
   "model": "nubia Neo 5 5G",
   "launch_my": null,
   "price_myr": 1199,
   "status": "在售",
   "image": "img/phone/nubia-neo-5-5g.png",
   "price_note": "nubia 官网商店现价 RM1,199（划线价 RM1,299），目前缺货",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1199,
     "price_old": 1299,
     "price_date": "2026-12-14",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "display_type": "IPS",
    "refresh_hz": 120,
    "chipset": "Unisoc T9300",
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "front_mp": 16,
    "battery_mah": 6050,
    "wired_w": 45,
    "thickness_mm": 8.48,
    "ip": "IP64",
    "dimming": null,
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "实况岛",
    "550Hz Neo 肩键 5.0",
    "550Hz 触控采样率",
    "魔法触控 3.0",
    "真实触感振动",
    "鹰眼 RGB",
    "20000mm² 多层散热结构",
    "NFC"
   ],
   "ai_features": [
    "AI 防误触算法",
    "AI 助理 Demi 2.0",
    "AI 相机",
    "AI 滤镜",
    "AI 记忆",
    "AI 防诈骗提醒",
    "AI 图像生成",
    "AI 文本生成",
    "AI 翻译"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/zte-nubia-neo-5-5g"
   ]
  },
  {
   "id": "nubia-v80-max",
   "category": "phone",
   "brand": "nubia",
   "model": "nubia V80 Max",
   "launch_my": null,
   "price_myr": 749,
   "status": "在售",
   "image": "img/phone/nubia-v80-max.png",
   "price_note": "nubia 官网商店现价：RM749（8+128GB）/ RM999（8+256GB），目前缺货",
   "variants": [
    {
     "label": "8+128GB",
     "price_myr": 749,
     "price_date": "2026-12-14",
     "ram_gb": 8,
     "storage_gb": 128
    },
    {
     "label": "8+256GB",
     "price_myr": 999,
     "price_date": "2026-12-14",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "refresh_hz": 120,
    "brightness_nits": 780,
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "front_mp": 16,
    "battery_mah": 6000,
    "ip": "IP64",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "360° 全方位防护",
    "坚固耐用设计",
    "nubia 自由互联 (Linkfree)"
   ],
   "ai_features": [
    "nubia AI",
    "一滑 AI 记忆"
   ],
   "sources": []
  },
  {
   "id": "nubia-z70s-ultra-photographer-edition",
   "category": "phone",
   "brand": "nubia",
   "model": "nubia Z70S Ultra Photographer Edition",
   "launch_my": null,
   "price_myr": 3299,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "16+512GB",
     "price_myr": 3299,
     "price_old": 4699,
     "price_date": "2026-07-20",
     "ram_gb": 16,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.85,
    "display_type": "AMOLED",
    "resolution": "2688×1216",
    "refresh_hz": 144,
    "brightness_nits": 2000,
    "chipset": "Snapdragon 8 Elite (Gen 4)",
    "ram_gb": 16,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": 64,
    "front_mp": 16,
    "battery_mah": 6600,
    "wired_w": 80,
    "weight_g": 228,
    "thickness_mm": 8.6,
    "ip": "IP69",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": "SGS 低蓝光认证"
   },
   "features": [
    "高级压纹皮革质感玻璃",
    "第五代原生 35mm 定制光学",
    "光影猎人 990 传感器",
    "一键速拍",
    "NFC"
   ],
   "ai_features": [
    "Nebula AIOS 1.5",
    "AI 日落",
    "AI 动作捕捉",
    "AI 银河夜景"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/zte-nubia-z70s-ultra",
    "https://mys.nubia.com/products/nubia-z70s-ultra-photographer-edition"
   ],
   "image": "img/phone/nubia-z70s-ultra-photographer-edition.png"
  },
  {
   "id": "nubia-z80-ultra",
   "category": "phone",
   "brand": "nubia",
   "model": "nubia Z80 Ultra",
   "launch_my": null,
   "price_myr": 3499,
   "status": "在售",
   "image": "img/phone/nubia-z80-ultra.png",
   "price_note": "",
   "variants": [
    {
     "label": "16+512GB",
     "price_myr": 3499,
     "price_old": 3699,
     "price_date": "2026-07-20",
     "ram_gb": 16,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.85,
    "display_type": "AMOLED",
    "resolution": "2688×1216",
    "refresh_hz": 144,
    "brightness_nits": 2000,
    "chipset": "Snapdragon 8 Elite Gen 5",
    "ram_gb": 16,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": 64,
    "front_mp": 16,
    "battery_mah": 7200,
    "wired_w": 80,
    "wireless_w": 80,
    "weight_g": 227,
    "thickness_mm": 8.6,
    "ip": "IP69",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": "SGS 低蓝光认证"
   },
   "features": [
    "红魔同源游戏引擎",
    "MyOS",
    "NFC"
   ],
   "ai_features": [
    "圈选即搜 (Circle to Search)",
    "Gemini AI 语音助手",
    "Gmail AI 写作助手",
    "Google 相册 AI 修图"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/zte-nubia-z80-ultra",
    "https://mys.nubia.com/pages/z80-ultra"
   ]
  },
  {
   "id": "oppo-a6t-5g",
   "category": "phone",
   "brand": "OPPO",
   "model": "A6t 5G",
   "launch_my": null,
   "price_myr": 1299,
   "status": "在售",
   "image": "img/phone/oppo-a6t-5g.png",
   "price_note": "",
   "variants": [
    {
     "label": "4+256GB",
     "price_myr": 1299,
     "price_date": "2026-10-13",
     "ram_gb": 4,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.75,
    "display_type": "LCD",
    "resolution": "1570×720",
    "refresh_hz": 120,
    "brightness_nits": 1125,
    "chipset": "Dimensity 6300",
    "antutu": 530000,
    "ram_gb": 4,
    "storage_gb": 256,
    "ultrawide_mp": null,
    "front_mp": 5,
    "battery_mah": 6500,
    "weight_g": 212,
    "thickness_mm": 8.61,
    "ip": "IP64",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "户外模式 2.0 + 手套触控",
    "Trinity 引擎",
    "光感渲染引擎",
    "防盗保护",
    "NFC"
   ],
   "ai_features": [
    "AI 游戏加速 2.0",
    "AI 网络加速 3.0 (LinkBoost)",
    "AI 人像美化",
    "AI 完美抓拍",
    "AI 重新构图",
    "AI 消除 2.0"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-a/a6t-5g/"
   ]
  },
  {
   "id": "oppo-reno14-pro-5g",
   "category": "phone",
   "brand": "OPPO",
   "model": "Reno14 Pro 5G",
   "launch_my": null,
   "price_myr": 1999,
   "status": "在售",
   "image": "img/phone/oppo-reno14-pro-5g.png",
   "price_note": "OPPO 官网商店显示已下架（12 月 14 日查），官网产品介绍页仍在",
   "variants": [
    {
     "label": "12+512GB",
     "price_myr": 1999,
     "price_old": 2999,
     "price_date": "2026-10-19",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.83,
    "display_type": "AMOLED",
    "resolution": "2800×1272",
    "refresh_hz": 120,
    "brightness_nits": 1200,
    "chipset": "Dimensity 8450",
    "ram_gb": 12,
    "storage_gb": 512,
    "ultrawide_mp": 50,
    "tele_mp": 50,
    "front_mp": 50,
    "zoom_x": 3.5,
    "battery_mah": 6200,
    "wired_w": 80,
    "weight_g": 201,
    "thickness_mm": 7.48,
    "dimming": "DC 调光",
    "cooling": "VC 均热板 5,300mm² + 石墨 18,755mm²",
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "游戏录屏",
    "脚步声增强",
    "静默启动",
    "北斗卫星消息 2.0 (BeaconLink)",
    "O+ 互联",
    "NFC"
   ],
   "ai_features": [
    "AI 闪光摄影",
    "AI 闪拍实况照片",
    "AI 实况照片导出",
    "AI 增强 4K HDR 视频",
    "AI 重新构图",
    "AI 完美抓拍",
    "AI 风格迁移",
    "AI 性能加速 2.0 (HyperBoost)",
    "AI 纳米双驱散热",
    "AI 网络加速 3.0 (LinkBoost)",
    "AI 团战网络加速",
    "AI 蜂窝网络切换",
    "AI 超级 Wi-Fi 加速",
    "AI 游戏高光集锦"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-reno/reno14-pro/",
    "https://nanoreview.net/en/phone/oppo-reno-14-pro"
   ]
  },
  {
   "id": "oppo-reno15-5g",
   "category": "phone",
   "brand": "OPPO",
   "model": "Reno15 5G",
   "launch_my": null,
   "price_myr": 2599,
   "status": "在售",
   "price_note": "OPPO 官网商店显示已下架（12 月 14 日查），官网产品介绍页仍在",
   "variants": [
    {
     "label": "12+512GB",
     "price_myr": 2599,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.59,
    "display_type": "AMOLED",
    "resolution": "2760×1256",
    "refresh_hz": 120,
    "brightness_nits": 1200,
    "chipset": "Snapdragon 7 Gen 4",
    "ram_gb": 12,
    "storage_gb": 512,
    "ultrawide_mp": 8,
    "tele_mp": 50,
    "front_mp": 50,
    "zoom_x": 3.5,
    "battery_mah": 6500,
    "wired_w": 80,
    "weight_g": 197,
    "thickness_mm": 7.77,
    "ip": "IP69",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "舞动极光设计",
    "动态星环设计",
    "航空级铝合金中框",
    "湿手触控与手套触控",
    "Reno 人像引擎",
    "主体弹出",
    "4K HDR 超级防抖视频",
    "全新 Trinity 引擎",
    "O+ 互联",
    "OPPO 锁定",
    "NFC"
   ],
   "ai_features": [
    "AI 闪光摄影 2.0",
    "AI 人像柔光",
    "AI 动态照片慢动作",
    "AI 动态照片消除",
    "AI 灵感空间 (Mind Space)",
    "AI 翻译",
    "AI 通话翻译",
    "AI 性能加速 2.0 (HyperBoost)",
    "AI 网络加速 3.0 (LinkBoost)",
    "AI 游戏天线加速",
    "AI 超级 Wi-Fi 加速",
    "AI 团战网络加速"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-reno/reno15/",
    "https://nanoreview.net/en/phone/oppo-reno-15"
   ],
   "image": "img/phone/oppo-reno15-5g.png"
  },
  {
   "id": "oppo-reno15-f-5g",
   "category": "phone",
   "brand": "OPPO",
   "model": "Reno15 F 5G",
   "launch_my": null,
   "price_myr": 1799,
   "status": "在售",
   "price_note": "OPPO 官网商店显示已下架（12 月 14 日查），官网产品介绍页仍在",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 1799,
     "price_date": "2026-11-02",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.57,
    "display_type": "AMOLED",
    "resolution": "2372×1080",
    "refresh_hz": 120,
    "brightness_nits": 1400,
    "chipset": "Snapdragon 6 Gen 1",
    "ram_gb": 12,
    "storage_gb": 256,
    "ultrawide_mp": 8,
    "front_mp": 50,
    "battery_mah": 7000,
    "wired_w": 80,
    "weight_g": 195,
    "thickness_mm": 8.14,
    "ip": "IP69",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "舞动极光设计",
    "动态星环设计",
    "业界首创光环灯效",
    "湿手触控与手套触控",
    "主体弹出",
    "全新 Trinity 引擎",
    "O+ 互联",
    "OPPO 锁定",
    "私有云计算",
    "NFC"
   ],
   "ai_features": [
    "AI 闪光摄影 2.0",
    "AI 人像柔光",
    "AI 动态照片慢动作",
    "AI 动态照片消除",
    "AI 翻译",
    "AI 通话翻译",
    "AI 性能加速 2.0 (HyperBoost)",
    "AI 网络加速 3.0 (LinkBoost)",
    "AI 游戏天线加速",
    "AI 超级 Wi-Fi 加速",
    "AI 团战网络加速"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-reno/reno15-f/",
    "https://nanoreview.net/en/phone/oppo-reno-15-f"
   ],
   "image": "img/phone/oppo-reno15-f-5g.png"
  },
  {
   "id": "oppo-reno15-pro-5g",
   "category": "phone",
   "brand": "OPPO",
   "model": "Reno15 Pro 5G",
   "launch_my": null,
   "price_myr": 3299,
   "status": "在售",
   "price_note": "OPPO 官网现价 RM3,299（12+512GB）；12.12 专属优惠已于 12 月 15 日结束",
   "variants": [
    {
     "label": "12+512GB",
     "price_myr": 3299,
     "price_date": "2026-12-16",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.32,
    "display_type": "AMOLED",
    "resolution": "2640×1216",
    "refresh_hz": 120,
    "brightness_nits": 1800,
    "chipset": "Dimensity 8450",
    "ram_gb": 12,
    "storage_gb": 512,
    "ultrawide_mp": 50,
    "tele_mp": 50,
    "front_mp": 50,
    "zoom_x": 3.5,
    "battery_mah": 6200,
    "wired_w": 80,
    "weight_g": 187,
    "thickness_mm": 7.99,
    "ip": "IP69",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 200
   },
   "features": [
    "舞动极光设计",
    "动态星环设计",
    "湿手触控与手套触控",
    "4K HDR 超级防抖视频",
    "前置超广角人像视频",
    "双景录像",
    "视频编辑 2.0",
    "Reno 人像引擎",
    "主体弹出",
    "全新 Trinity 引擎",
    "NFC"
   ],
   "ai_features": [
    "AI 闪光摄影 2.0",
    "AI 人像柔光",
    "AI 动态照片慢动作",
    "AI 动态照片消除",
    "AI 全场景调度",
    "AI 灵感空间 (Mind Space)",
    "AI 翻译",
    "AI 通话翻译",
    "AI 性能加速 2.0 (HyperBoost)",
    "AI 网络加速 3.0 (LinkBoost)",
    "AI 游戏天线加速",
    "AI 超级 Wi-Fi 加速",
    "AI 团战网络加速"
   ],
   "sources": [
    "https://www.oppo.com/my/smartphones/series-reno/reno15-pro/",
    "https://nanoreview.net/en/phone/oppo-reno-15-pro"
   ],
   "image": "img/phone/oppo-reno15-pro-5g.png"
  },
  {
   "id": "poco-c71",
   "category": "phone",
   "brand": "POCO",
   "model": "C71",
   "launch_my": null,
   "price_myr": 589,
   "status": "在售",
   "image": "img/phone/poco-c71.png",
   "price_note": "mi.com 官网现价 RM589（4+64GB，原价 RM659） / RM659（4+128GB，原价 RM699）",
   "variants": [
    {
     "label": "4+64GB",
     "price_myr": 589,
     "price_date": "2027-01-02",
     "ram_gb": 4,
     "storage_gb": 64,
     "price_old": 659
    },
    {
     "label": "4+128GB",
     "price_myr": 659,
     "price_date": "2027-01-02",
     "ram_gb": 4,
     "storage_gb": 128,
     "price_old": 699
    }
   ],
   "specs": {
    "display_size_in": 6.88,
    "resolution": "1640×720",
    "refresh_hz": 120,
    "brightness_nits": 450,
    "chipset": "Unisoc T7250",
    "antutu": 260000,
    "ram_gb": 4,
    "storage_gb": 128,
    "main_cam_mp": 32,
    "front_mp": 8,
    "battery_mah": 5200,
    "wired_w": 18,
    "weight_g": 193,
    "thickness_mm": 8.26,
    "dimming": null,
    "cooling": null,
    "speakers": "单扬声器",
    "certs": null
   },
   "features": [
    "3.5mm 耳机孔",
    "湿手触控技术",
    "DC 调光"
   ],
   "ai_features": [
    "AI 人脸解锁",
    "AI 人脸识别"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/xiaomi-poco-c71"
   ]
  },
  {
   "id": "poco-c85",
   "category": "phone",
   "brand": "POCO",
   "model": "C85",
   "launch_my": null,
   "price_myr": 629,
   "status": "在售",
   "image": "img/phone/poco-c85.png",
   "price_note": "",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 629,
     "price_date": "2026-11-26",
     "ram_gb": 6,
     "storage_gb": 128
    },
    {
     "label": "8+256GB",
     "price_myr": 749,
     "price_old": 759,
     "price_date": "2026-11-26",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "resolution": "1600×720",
    "refresh_hz": 120,
    "brightness_nits": 810,
    "chipset": "Helio G81-Ultra",
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "front_mp": 8,
    "battery_mah": 6000,
    "wired_w": 33,
    "weight_g": 205,
    "thickness_mm": 7.99,
    "ip": "IP64",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "单扬声器",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "3.5mm 耳机孔",
    "湿手触控屏 2.0",
    "DC 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 人脸解锁",
    "Google Gemini",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://www.mi.com/my/product/poco-c85/specs/",
    "https://nanoreview.net/en/phone/xiaomi-poco-c85"
   ]
  },
  {
   "id": "poco-m7",
   "category": "phone",
   "brand": "POCO",
   "model": "M7",
   "launch_my": null,
   "price_myr": 899,
   "status": "在售",
   "image": "img/phone/poco-m7.png",
   "price_note": "mi.com 现价 RM899（6+128GB）/ RM1,099（8+256GB）",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 899,
     "price_date": "2026-12-01",
     "ram_gb": 6,
     "storage_gb": 128
    },
    {
     "label": "8+256GB",
     "price_myr": 1099,
     "price_date": "2026-12-01",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "resolution": "2340×1080",
    "refresh_hz": 144,
    "brightness_nits": 850,
    "chipset": "Snapdragon 685",
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "front_mp": 8,
    "battery_mah": 7000,
    "wired_w": 33,
    "weight_g": 224,
    "thickness_mm": 8.55,
    "ip": "IP64",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": null,
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "-20℃ 低温电池性能",
    "智能充电引擎 2.0",
    "湿手触控技术 2.0",
    "互联生态",
    "自动夜间模式",
    "DC 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 人脸解锁",
    "Google Gemini",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://www.mi.com/my/product/poco-m7/specs/",
    "https://nanoreview.net/en/phone/xiaomi-poco-m7-4g"
   ]
  },
  {
   "id": "realme-15-5g",
   "category": "phone",
   "brand": "realme",
   "model": "15 5G",
   "launch_my": null,
   "price_myr": 1399,
   "status": "在售",
   "image": "img/phone/realme-15-5g.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 1399,
     "price_old": 1499,
     "price_date": "2026-07-13",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.77,
    "display_type": "AMOLED",
    "resolution": "2392×1080",
    "refresh_hz": 144,
    "brightness_nits": 4500,
    "chipset": "Dimensity 7300+",
    "antutu": 740000,
    "ram_gb": 12,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "front_mp": 50,
    "battery_mah": 7000,
    "wired_w": 80,
    "weight_g": 185,
    "thickness_mm": 7.66,
    "ip": "IP69",
    "dimming": "PWM 3840Hz · DC 调光",
    "cooling": "VC 均热板 7,000mm²",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "双镜头 4K 清晰录制",
    "夜景人像算法",
    "自定义派对水印",
    "GT 性能加速 (GT Boost)",
    "呼吸灯",
    "ArmorShell 防护",
    "全新图标设计",
    "景深壁纸",
    "通知与快捷设置分离",
    "7000mm² AirFlow VC 散热",
    "3840Hz PWM 调光"
   ],
   "ai_features": [
    "AI 派对模式",
    "派对三重 AI 算法",
    "AI 肤色还原算法",
    "AI HyperRAW 算法",
    "AI 修图精灵 (AI Edit Genie)",
    "AI 灵感",
    "AI 抓拍模式",
    "AI 风景",
    "AI 去眩光",
    "AI 游戏教练",
    "AI 多任务"
   ],
   "sources": [
    "https://www.realme.com/my/realme-15-5g",
    "https://nanoreview.net/en/phone/realme-15-5g-global"
   ]
  },
  {
   "id": "realme-15-pro-5g",
   "category": "phone",
   "brand": "realme",
   "model": "15 Pro 5G",
   "launch_my": null,
   "price_myr": 1699,
   "status": "在售",
   "image": "img/phone/realme-15-pro-5g.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 1699,
     "price_old": 1799,
     "price_date": "2026-07-13",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 1999,
     "price_old": 2099,
     "price_date": "2026-07-13",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "resolution": "2800×1280",
    "refresh_hz": 144,
    "brightness_nits": 6500,
    "chipset": "Snapdragon 7 Gen 4",
    "antutu": 1100000,
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "front_mp": 50,
    "battery_mah": 7000,
    "wired_w": 80,
    "weight_g": 187,
    "thickness_mm": 7.79,
    "ip": "IP69",
    "dimming": "PWM 4608Hz · DC 调光",
    "cooling": "VC 均热板 7,000mm²",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "2500Hz 瞬时触控采样率",
    "全焦段 4K 60fps",
    "自定义派对水印",
    "2K 实况照片",
    "GT 性能加速 (GT Boost)",
    "脉冲灯效",
    "ArmorShell 防护",
    "全新图标设计",
    "景深壁纸",
    "通知与快捷设置分离",
    "7000mm² AirFlow VC 散热",
    "4608Hz PWM 调光"
   ],
   "ai_features": [
    "AI 派对模式",
    "AI 算法",
    "AI HyperRAW 影像",
    "AI 修图精灵 (AI Edit Genie)",
    "AI 灵感",
    "AI 抓拍模式",
    "AI 风景",
    "AI 去眩光",
    "AI 游戏教练",
    "AI 超级触控",
    "AI 多任务"
   ],
   "sources": [
    "https://www.realme.com/my/realme-15-pro-5g",
    "https://nanoreview.net/en/phone/realme-15-pro-5g"
   ]
  },
  {
   "id": "realme-15t",
   "category": "phone",
   "brand": "realme",
   "model": "15T",
   "launch_my": null,
   "price_myr": 1099,
   "status": "在售",
   "image": "img/phone/realme-15t.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1099,
     "price_old": 1199,
     "price_date": "2026-07-13",
     "ram_gb": 8,
     "storage_gb": 256
    },
    {
     "label": "12+256GB",
     "price_myr": 1199,
     "price_old": 1299,
     "price_date": "2026-07-17",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.57,
    "display_type": "AMOLED",
    "resolution": "2372×1080",
    "refresh_hz": 120,
    "brightness_nits": 4000,
    "chipset": "Dimensity 6400 Max",
    "ram_gb": 12,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "front_mp": 50,
    "battery_mah": 7000,
    "wired_w": 60,
    "weight_g": 181,
    "thickness_mm": 7.79,
    "ip": "IP69",
    "dimming": "PWM 2160Hz · DC 调光",
    "cooling": "VC 均热板 6,050mm²",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "天线阵列矩阵 2.0",
    "迷你胶囊",
    "6050mm² AirFlow VC 散热",
    "2160Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 修图精灵 (AI Edit Genie)",
    "AI 灵感",
    "AI 智能循环",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://www.realme.com/my/realme-15t-5g",
    "https://nanoreview.net/en/phone/realme-15t"
   ]
  },
  {
   "id": "realme-c85",
   "category": "phone",
   "brand": "realme",
   "model": "C85",
   "launch_my": null,
   "price_myr": 749,
   "status": "在售",
   "image": "img/phone/realme-c85.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 749,
     "price_date": "2026-01-19",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "display_type": "LCD",
    "resolution": "1570×720",
    "refresh_hz": 144,
    "brightness_nits": 1200,
    "chipset": "Snapdragon 685",
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "front_mp": 8,
    "battery_mah": 7000,
    "wired_w": 45,
    "weight_g": 212,
    "thickness_mm": 8.38,
    "ip": "IP69",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "单扬声器",
    "certs": null
   },
   "features": [
    "湿手触控技术",
    "睡眠模式",
    "防盗报警",
    "旗舰圆角",
    "脉冲灯效",
    "5300+mm² VC 散热",
    "无频闪 DC 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 显示算法",
    "AI 户外模式",
    "AI 亮度增强",
    "AI 音量增强",
    "AI 网络加速",
    "AI 性能加速",
    "AI 网络导航 (Netpilot)",
    "AI 修图精灵 (AI Edit Genie)",
    "AI 编辑器",
    "AI 消除",
    "AI 超清晰",
    "AI 去模糊",
    "AI 智能循环",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://www.realme.com/my/realme-c85",
    "https://nanoreview.net/en/phone/realme-c85"
   ]
  },
  {
   "id": "realme-c85-5g",
   "category": "phone",
   "brand": "realme",
   "model": "C85 5G",
   "launch_my": null,
   "price_myr": 999,
   "status": "在售",
   "image": "img/phone/realme-c85-5g.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 999,
     "price_old": 1199,
     "price_date": "2026-10-28",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "display_type": "LCD",
    "resolution": "1570×720",
    "refresh_hz": 144,
    "brightness_nits": 1200,
    "chipset": "Dimensity 6300",
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "front_mp": 8,
    "battery_mah": 7000,
    "wired_w": 45,
    "weight_g": 215,
    "thickness_mm": 8.38,
    "ip": "IP69",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "单扬声器",
    "certs": null
   },
   "features": [
    "湿手触控技术",
    "睡眠模式",
    "防盗报警",
    "旗舰圆角",
    "脉冲灯效",
    "5300+mm² VC 散热",
    "无频闪 DC 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 显示算法",
    "AI 户外模式",
    "AI 亮度增强",
    "AI 音量增强",
    "AI 网络加速",
    "AI 性能加速",
    "AI 网络导航 (Netpilot)",
    "AI 修图精灵 (AI Edit Genie)",
    "AI 编辑器",
    "AI 消除",
    "AI 超清晰",
    "AI 去模糊",
    "AI 智能循环",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://www.realme.com/my/realme-c85-5g",
    "https://nanoreview.net/en/phone/realme-c85"
   ]
  },
  {
   "id": "redmagic-10-air",
   "category": "phone",
   "brand": "RedMagic",
   "model": "REDMAGIC 10 Air",
   "launch_my": null,
   "price_myr": 2099,
   "status": "在售",
   "image": "img/phone/redmagic-10-air.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 2099,
     "price_old": 3199,
     "price_date": "2026-01-12",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "16+512GB",
     "price_myr": 2699,
     "price_old": 4099,
     "price_date": "2026-01-12",
     "ram_gb": 16,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "display_type": "AMOLED",
    "resolution": "2480×1116",
    "refresh_hz": 120,
    "brightness_nits": 1600,
    "chipset": "Snapdragon 8 Gen 3",
    "ram_gb": 16,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "front_mp": 16,
    "battery_mah": 6000,
    "wired_w": 80,
    "weight_g": 205,
    "thickness_mm": 7.85,
    "ip": "IP54",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "航空铝中框 + 双面玻璃",
    "触控采样率最高 2000Hz（平均 960Hz）",
    "肩键",
    "魔法键",
    "RGB 灯效",
    "无线投屏最高 120FPS",
    "3A 游戏",
    "精准瞄准",
    "双频 5G Wi-Fi",
    "NFC"
   ],
   "ai_features": [
    "Google Gemini",
    "AI 照片搜索",
    "AI 图像编辑",
    "圈选即搜 (Circle to Search)",
    "实时翻译"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/zte-nubia-redmagic-10-air"
   ]
  },
  {
   "id": "redmagic-10-pro",
   "category": "phone",
   "brand": "RedMagic",
   "model": "REDMAGIC 10 Pro",
   "launch_my": null,
   "price_myr": 2999,
   "status": "在售",
   "image": "img/phone/redmagic-10-pro.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 2999,
     "price_old": 3999,
     "price_date": "2026-01-12",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "16+512GB",
     "price_myr": 3599,
     "price_old": 4899,
     "price_date": "2026-01-12",
     "ram_gb": 16,
     "storage_gb": 512
    },
    {
     "label": "24+1TB",
     "price_myr": 5999,
     "price_date": "2026-01-12",
     "ram_gb": 24,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 6.853,
    "display_type": "AMOLED",
    "resolution": "2688×1216",
    "refresh_hz": 144,
    "brightness_nits": 2000,
    "chipset": "Snapdragon 8 Elite (Gen 4)",
    "ram_gb": 24,
    "storage_gb": 1024,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "front_mp": 16,
    "battery_mah": 7050,
    "wired_w": 100,
    "weight_g": 229,
    "thickness_mm": 8.9,
    "dimming": "DC 调光",
    "cooling": "内置主动散热风扇",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "金属中框 + 玻璃后盖",
    "触控采样率最高 2500Hz（平均 960Hz）",
    "肩键",
    "游戏空间开关",
    "RGB 灯效",
    "3A 大作",
    "智能温控",
    "120FPS 无线串流",
    "360° 天线",
    "电梯模式",
    "2592Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [
    "Google Gemini",
    "Google 相册",
    "实时翻译"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/zte-nubia-red-magic-10-pro"
   ]
  },
  {
   "id": "redmagic-10s-pro",
   "category": "phone",
   "brand": "RedMagic",
   "model": "REDMAGIC 10S Pro",
   "launch_my": null,
   "price_myr": 2899,
   "status": "在售",
   "image": "img/phone/redmagic-10s-pro.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 2899,
     "price_old": 3999,
     "price_date": "2026-01-12",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "16+512GB",
     "price_myr": 3699,
     "price_old": 4899,
     "price_date": "2026-01-12",
     "ram_gb": 16,
     "storage_gb": 512
    },
    {
     "label": "24+1TB",
     "price_myr": 4799,
     "price_old": 5999,
     "price_date": "2026-01-12",
     "ram_gb": 24,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 6.853,
    "display_type": "AMOLED",
    "resolution": "2688×1216",
    "refresh_hz": 144,
    "brightness_nits": 2000,
    "chipset": "Snapdragon 8 Elite Leading version",
    "ram_gb": 24,
    "storage_gb": 1024,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "front_mp": 16,
    "battery_mah": 7050,
    "wired_w": 80,
    "weight_g": 229,
    "thickness_mm": 8.9,
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "金属中框 + 玻璃后盖",
    "触控采样率最高 2500Hz",
    "多指 960Hz 触控",
    "肩键",
    "魔法键",
    "RGB 灯效",
    "帧率提升",
    "魔法触控",
    "X-Gravity 智能游戏",
    "NFC"
   ],
   "ai_features": [
    "Google Gemini",
    "AI 照片搜索",
    "AI 图像编辑",
    "圈选即搜 (Circle to Search)",
    "实时翻译",
    "通话字幕",
    "AI 优化",
    "AI 肩键"
   ],
   "sources": []
  },
  {
   "id": "redmagic-11-pro",
   "category": "phone",
   "brand": "RedMagic",
   "model": "REDMAGIC 11 Pro",
   "launch_my": null,
   "price_myr": 3399,
   "status": "在售",
   "image": "img/phone/redmagic-11-pro.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 3399,
     "price_old": 4399,
     "price_date": "2026-01-19",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "16+512GB",
     "price_myr": 3999,
     "price_old": 4999,
     "price_date": "2026-01-19",
     "ram_gb": 16,
     "storage_gb": 512
    },
    {
     "label": "24+1TB",
     "price_myr": 4999,
     "price_old": 5999,
     "price_date": "2026-01-19",
     "ram_gb": 24,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 6.85,
    "display_type": "AMOLED",
    "resolution": "2688×1216",
    "refresh_hz": 144,
    "brightness_nits": 1800,
    "chipset": "Snapdragon 8 Elite Gen 5",
    "ram_gb": 24,
    "storage_gb": 1024,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "front_mp": 16,
    "battery_mah": 7500,
    "wireless_w": 80,
    "weight_g": 230,
    "thickness_mm": 8.9,
    "dimming": "DC 调光",
    "cooling": "内置主动散热风扇",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "触控采样率最高 3000Hz",
    "多指 360Hz 触控",
    "肩键",
    "魔法键",
    "RGB 灯效",
    "湿手触控模式",
    "自定义游戏设置",
    "金属中框 + 康宁玻璃后盖",
    "360° 天线",
    "支持副屏",
    "NFC"
   ],
   "ai_features": [
    "AI 算法增强",
    "Google Gemini",
    "照片搜索",
    "AI 图像编辑",
    "圈选即搜 (Circle to Search)",
    "实时翻译",
    "通话字幕"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/zte-nubia-red-magic-11-pro"
   ]
  },
  {
   "id": "redmi-15c",
   "category": "phone",
   "brand": "Redmi",
   "model": "REDMI 15C",
   "launch_my": null,
   "price_myr": 479,
   "status": "在售",
   "image": "img/phone/redmi-15c.png",
   "price_note": "",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 479,
     "price_date": "2026-04-27",
     "ram_gb": 6,
     "storage_gb": 128
    },
    {
     "label": "8+256GB",
     "price_myr": 549,
     "price_date": "2026-07-16",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "resolution": "1600×720",
    "refresh_hz": 120,
    "brightness_nits": 810,
    "chipset": "Helio G81-Ultra",
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "front_mp": 8,
    "battery_mah": 6000,
    "wired_w": 33,
    "weight_g": 205,
    "thickness_mm": 7.99,
    "ip": "IP64",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "单扬声器",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "反向充电",
    "湿手触控技术 2.0",
    "3.5mm 耳机孔",
    "DC 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 人脸解锁"
   ],
   "sources": [
    "https://www.mi.com/my/product/redmi-15c/specs/",
    "https://nanoreview.net/en/phone/xiaomi-redmi-15c-4g"
   ]
  },
  {
   "id": "samsung-galaxy-a07-lte",
   "category": "phone",
   "brand": "Samsung",
   "model": "Galaxy A07 LTE",
   "launch_my": null,
   "price_myr": 1299,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1299,
     "price_date": "2026-11-26",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.7,
    "display_type": "LCD",
    "resolution": "1600×720",
    "chipset": "Helio G99",
    "ram_gb": 8,
    "storage_gb": 256,
    "ultrawide_mp": null,
    "front_mp": 8,
    "battery_mah": 5000,
    "weight_g": 184,
    "thickness_mm": 7.6,
    "ip": "IP54",
    "dimming": null,
    "cooling": null,
    "speakers": "单扬声器 · Dolby Atmos",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "3.5mm 立体声",
    "6 次系统升级与安全更新"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/phone/samsung-galaxy-a07-4g"
   ],
   "image": "img/phone/samsung-galaxy-a07-lte.png"
  },
  {
   "id": "samsung-galaxy-a17-5g",
   "category": "phone",
   "brand": "Samsung",
   "model": "Galaxy A17 5G",
   "launch_my": null,
   "price_myr": 1449,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1449,
     "price_date": "2026-09-14",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.7,
    "display_type": "Super AMOLED",
    "resolution": "2340×1080",
    "refresh_hz": 90,
    "chipset": "Exynos 1330",
    "ram_gb": 8,
    "storage_gb": 256,
    "ultrawide_mp": null,
    "front_mp": 13,
    "battery_mah": 5000,
    "weight_g": 192,
    "thickness_mm": 7.5,
    "ip": "IP54",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "按键岛 2.0",
    "6 次系统升级与安全更新"
   ],
   "ai_features": [
    "Google Gemini",
    "Gemini Live",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [],
   "image": "img/phone/samsung-galaxy-a17-5g.png"
  },
  {
   "id": "samsung-galaxy-a17-lte",
   "category": "phone",
   "brand": "Samsung",
   "model": "Galaxy A17 LTE",
   "launch_my": null,
   "price_myr": 1299,
   "status": "在售",
   "image": "img/phone/samsung-galaxy-a17-lte.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1299,
     "price_date": "2026-11-26",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.7,
    "display_type": "Super AMOLED",
    "resolution": "2340×1080",
    "chipset": "Helio G99",
    "ram_gb": 8,
    "storage_gb": 256,
    "ultrawide_mp": 5,
    "front_mp": 13,
    "battery_mah": 5000,
    "weight_g": 190,
    "thickness_mm": 7.5,
    "ip": "IP54",
    "dimming": null,
    "cooling": null,
    "speakers": "单扬声器 · Dolby Atmos",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "按键岛 2.0",
    "6 次系统升级与安全更新",
    "NFC"
   ],
   "ai_features": [
    "Google Gemini",
    "Gemini Live",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/samsung-galaxy-a17-4g"
   ]
  },
  {
   "id": "samsung-galaxy-s25",
   "category": "phone",
   "brand": "Samsung",
   "model": "Galaxy S25",
   "launch_my": null,
   "price_myr": 3999,
   "status": "在售",
   "image": "img/phone/samsung-galaxy-s25.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 3999,
     "price_date": "2026-03-16",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 4599,
     "price_old": 4799,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.2,
    "display_type": "Dynamic AMOLED 2x",
    "resolution": "2340×1080",
    "refresh_hz": 120,
    "brightness_nits": 2600,
    "chipset": "Snapdragon 8 Elite (Gen 4)",
    "ram_gb": 12,
    "storage_gb": 512,
    "ultrawide_mp": 12,
    "tele_mp": 10,
    "front_mp": 12,
    "battery_mah": 4000,
    "weight_g": 162,
    "thickness_mm": 7.2,
    "ip": "IP68",
    "dimming": "PWM 240Hz",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "Now Brief 每日简报",
    "同声传译",
    "通话助手",
    "写作辅助",
    "照片助手",
    "绘画辅助",
    "增强型 Armor 铝合金中框",
    "NFC"
   ],
   "ai_features": [
    "Gemini Live",
    "跨应用无缝操作",
    "圈选即搜 (Circle to Search)",
    "AI 笔记助手",
    "AI 转录助手"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/samsung-galaxy-s25"
   ]
  },
  {
   "id": "samsung-galaxy-s25-fe",
   "category": "phone",
   "brand": "Samsung",
   "model": "Galaxy S25 FE",
   "launch_my": null,
   "price_myr": 3899,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "8+512GB",
     "price_myr": 3899,
     "price_date": "2026-09-14",
     "ram_gb": 8,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.7,
    "display_type": "Dynamic AMOLED 2x",
    "resolution": "2340×1080",
    "refresh_hz": 120,
    "chipset": "Samsung Exynos 2400",
    "ram_gb": 8,
    "storage_gb": 512,
    "ultrawide_mp": 12,
    "tele_mp": 8,
    "front_mp": 12,
    "battery_mah": 4900,
    "weight_g": 190,
    "thickness_mm": 7.4,
    "ip": "IP68",
    "dimming": null,
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null,
    "main_cam_mp": 50
   },
   "features": [
    "Armor 铝合金中框",
    "浏览助手",
    "ProVisual 影像引擎",
    "NFC"
   ],
   "ai_features": [
    "音频消除",
    "Google Gemini",
    "圈选即搜 (Circle to Search)",
    "Gemini Live",
    "跨应用无缝操作",
    "自动剪辑",
    "照片助手",
    "写作辅助",
    "Google AI Pro"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/samsung-galaxy-s25-fe"
   ],
   "image": "img/phone/samsung-galaxy-s25-fe.png"
  },
  {
   "id": "samsung-galaxy-s25-ultra",
   "category": "phone",
   "brand": "Samsung",
   "model": "Galaxy S25 Ultra",
   "launch_my": null,
   "price_myr": 5499,
   "status": "在售",
   "image": "img/phone/samsung-galaxy-s25-ultra.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 5499,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+512GB",
     "price_myr": 6099,
     "price_old": 6299,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 512
    },
    {
     "label": "12+1TB",
     "price_myr": 7299,
     "price_old": 7499,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "display_type": "Dynamic AMOLED 2x",
    "resolution": "3120×1440",
    "refresh_hz": 120,
    "chipset": "Snapdragon 8 Elite (Gen 4)",
    "ram_gb": 12,
    "storage_gb": 1024,
    "ultrawide_mp": 50,
    "tele_mp": 50,
    "front_mp": 12,
    "battery_mah": 5000,
    "weight_g": 218,
    "thickness_mm": 8.2,
    "ip": "IP68",
    "dimming": "PWM 240Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null,
    "main_cam_mp": 200
   },
   "features": [
    "支持 S Pen",
    "Now Brief 每日简报",
    "个人数据引擎",
    "Knox Matrix 信任链技术",
    "ProVisual 影像引擎",
    "10-bit HDR",
    "空间变焦",
    "Expert RAW",
    "Log 视频",
    "NFC"
   ],
   "ai_features": [
    "AI 伙伴",
    "Google Gemini",
    "Google AI Pro",
    "圈选即搜 (Circle to Search)",
    "音频消除",
    "Galaxy AI",
    "AI 算法"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/samsung-galaxy-s25-ultra"
   ]
  },
  {
   "id": "tecno-pova-slim-5g",
   "category": "phone",
   "brand": "Tecno",
   "model": "POVA Slim 5G",
   "launch_my": null,
   "price_myr": 1100,
   "status": "在售",
   "image": "img/phone/tecno-pova-slim-5g.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1100,
     "price_date": "2026-10-12",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.78,
    "display_type": "AMOLED",
    "resolution": "2720×1224",
    "refresh_hz": 144,
    "brightness_nits": 4500,
    "chipset": "Dimensity 6400",
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "front_mp": 13,
    "battery_mah": 5160,
    "wired_w": 45,
    "thickness_mm": 5.95,
    "ip": "IP64",
    "dimming": "PWM 60Hz · DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "畅联 FreeLink",
    "红外遥控",
    "全球最薄 3D 曲面 5G 手机",
    "氛围灯设计",
    "动态灯光效果",
    "5 年持久流畅保障",
    "2160Hz 瞬时触控采样率",
    "湿手触控",
    "闪拍 (FlashSnap)",
    "碰一碰传输",
    "24532mm² 散热面积",
    "NFC"
   ],
   "ai_features": [
    "AI 充电系统",
    "AI 消除 2.0",
    "AI 扩图",
    "AI 锐度增强",
    "Ella 助手",
    "AI 搜索",
    "AI 写作",
    "AI 翻译",
    "AI 通话降噪",
    "AI 通话翻译",
    "AI RAW 域算法",
    "AI 马赛克"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/tecno-pova-slim-5g"
   ]
  },
  {
   "id": "tecno-spark-go-3",
   "category": "phone",
   "brand": "Tecno",
   "model": "SPARK Go 3",
   "launch_my": null,
   "price_myr": 597,
   "status": "在售",
   "image": "img/phone/tecno-spark-go-3.png",
   "price_note": "",
   "variants": [
    {
     "label": "4+64GB",
     "price_myr": 597,
     "price_date": "2026-10-12",
     "ram_gb": 4,
     "storage_gb": 64
    }
   ],
   "specs": {
    "display_size_in": 6.75,
    "resolution": "1600×720",
    "refresh_hz": 120,
    "chipset": "Unisoc T7250",
    "ram_gb": 4,
    "storage_gb": 64,
    "ultrawide_mp": null,
    "front_mp": 8,
    "battery_mah": 5000,
    "wired_w": 15,
    "thickness_mm": 8.1,
    "ip": "IP64",
    "dimming": null,
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": null,
    "main_cam_mp": 13
   },
   "features": [
    "畅联 FreeLink 2.0",
    "红外遥控",
    "1.2 米抗摔",
    "湿手触控",
    "油污手触控",
    "闪拍 (FlashSnap)",
    "自动抓拍 (AutoSnap)"
   ],
   "ai_features": [
    "TECNO AI",
    "AI 相机",
    "AI 充电系统",
    "AI 影像",
    "Ella 助手",
    "AI 写作",
    "Hi 翻译"
   ],
   "sources": [
    "https://nanoreview.net/en/phone/tecno-spark-go-3"
   ]
  },
  {
   "id": "tecno-spark-50-5g",
   "category": "phone",
   "brand": "Tecno",
   "model": "SPARK 50 5G",
   "launch_my": null,
   "price_myr": null,
   "status": "在售",
   "image": "img/phone/tecno-spark-50-5g.png",
   "price_note": "TECNO 大马官网首页主推、未标价；未找到官方马来西亚售价与上市日期（Gemini 亦答 NONE）。授权经销商 KTS 以 TECNO 马来西亚原厂保修销售 4+128GB，标价 RM799、现价 RM788（非官方建议售价）",
   "variants": [
    {
     "label": "4+128GB",
     "ram_gb": 4,
     "storage_gb": 128,
     "price_myr": null,
     "price_date": "2026-12-09"
    }
   ],
   "specs": {
    "display_size_in": 6.78,
    "display_type": "IPS LCD",
    "resolution": "1576×720",
    "refresh_hz": 120,
    "brightness_nits": 560,
    "chipset": "Dimensity 6400",
    "ram_gb": 4,
    "storage_gb": 128,
    "main_cam_mp": 50,
    "ultrawide_mp": null,
    "tele_mp": null,
    "zoom_x": null,
    "front_mp": 8,
    "battery_mah": 6500,
    "wired_w": 45,
    "wireless_w": null,
    "weight_g": 210,
    "thickness_mm": 8.18,
    "ip": "IP64",
    "os": "Android 16",
    "update_years": null,
    "antutu": null,
    "dimming": null,
    "cooling": null,
    "speakers": "立体声双扬声器 · DTS 音效",
    "certs": "军规级抗冲击认证"
   },
   "features": [
    "航空级铝合金镜头装饰",
    "畅联 FreeLink 2.0（1.5 公里内）",
    "红外遥控",
    "NFC",
    "侧边指纹识别",
    "实况照片 (LivePhoto)",
    "闪拍 (FlashSnap)",
    "灵动接口 (Dynamic Port)",
    "全场景降噪",
    "与 iPhone 碰一碰互传",
    "查找设备（离线可找）",
    "湿手油手触控",
    "5 年流畅保证（TDV 认证）",
    "6 年后电池容量仍超 80%",
    "扩展内存 +8GB"
   ],
   "ai_features": [
    "Ella 助手",
    "AI 闪记 (AI FlashMemo)",
    "AI 写作",
    "圈选即搜 (Circle to Search)",
    "AI 消除 2.0"
   ],
   "sources": [
    "https://www.tecno.com/my/phones/product-detail/product/spark-50-5g/",
    "https://www.tecno.com/my/phones/tech-specs/techspecs/spark-50-5g/",
    "https://nanoreview.net/en/phone/tecno-spark-50-5g",
    "https://kts.my/product/tecno-spark-50-5g-malaysia/"
   ]
  },
  {
   "id": "vivo-v60-lite-5g",
   "category": "phone",
   "brand": "vivo",
   "model": "V60 Lite 5G",
   "launch_my": null,
   "price_myr": 1499,
   "status": "在售",
   "image": "img/phone/vivo-v60-lite-5g.png",
   "price_note": "vivo 官网商店恢复原价 RM1,499（8+256GB），目前缺货",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1499,
     "price_date": "2026-12-14",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.77,
    "display_type": "AMOLED",
    "resolution": "2392×1080",
    "refresh_hz": 120,
    "brightness_nits": 3000,
    "chipset": "Dimensity 7360-Turbo (4 × 2.5 GHz + 4 × 2.0 GHz)",
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "front_mp": 32,
    "battery_mah": 6500,
    "wired_w": 90,
    "weight_g": 194,
    "thickness_mm": 7.59,
    "ip": "IP65",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "立体声双扬声器 · 400% 音量",
    "certs": "SGS 五星抗摔认证"
   },
   "features": [
    "360° 天线",
    "极致游戏模式",
    "旁路充电",
    "游戏加速模式",
    "电竞勿扰模式",
    "AI 大师高清算法",
    "胶片相机模式",
    "复古滤镜",
    "拦截骚扰电话"
   ],
   "ai_features": [
    "AI 超级连接",
    "AI 网络选择",
    "AI 大师光环人像",
    "AI 光环灯效",
    "AI 四季人像",
    "AI 消除 3.0",
    "AI 照片增强",
    "Google Gemini",
    "AI 字幕",
    "AI 笔记助手",
    "AI 智能通话助手",
    "AI 转录助手"
   ],
   "sources": [
    "https://www.vivo.com/my/products/v60-lite-5g",
    "https://nanoreview.net/en/phone/vivo-v60-lite-5g"
   ]
  },
  {
   "id": "vivo-x-fold5",
   "category": "phone",
   "brand": "vivo",
   "model": "X Fold5",
   "launch_my": null,
   "price_myr": 5999,
   "status": "在售",
   "image": "img/phone/vivo-x-fold5.png",
   "price_note": "vivo 官网现价 RM5,999（16+512GB，原价 RM6,999）",
   "variants": [
    {
     "label": "16+512GB",
     "price_myr": 5999,
     "price_old": 6999,
     "price_date": "2026-12-20",
     "ram_gb": 16,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 8.03,
    "display_type": "LTPO AMOLED",
    "resolution": "2480×2200",
    "refresh_hz": 120,
    "brightness_nits": 4500,
    "chipset": "Snapdragon 8 Gen 3",
    "antutu": 2200000,
    "ram_gb": 16,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": 50,
    "battery_mah": 6000,
    "wired_w": 80,
    "wireless_w": 40,
    "weight_g": 217,
    "thickness_mm": null,
    "ip": "IP59",
    "cover_size_in": 6.53,
    "cover_type": "LTPO AMOLED · 2748×1172",
    "thickness_folded_mm": 9.2,
    "thickness_unfolded_mm": 4.3,
    "thickness_note": "部分颜色 9.7 / 4.55 mm、226 g",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": "TÜV 莱茵全周期护眼"
   },
   "features": [
    "第二代铠甲架构",
    "碳纤维支撑铰链",
    "安全芯片",
    "蔡司大师色彩屏",
    "舞台模式",
    "蔡司多焦段人像",
    "双屏预览",
    "长焦夜景",
    "vivo 文档大师",
    "Origin 工作台",
    "NFC"
   ],
   "ai_features": [
    "AI 图像工作室",
    "AI 消除",
    "AI 照片增强",
    "AI 扩图",
    "AI 魔法移动",
    "AI 视觉",
    "AI 智慧办公",
    "AI 字幕",
    "Google Gemini"
   ],
   "sources": [
    "https://www.vivo.com/my/products/x-fold5"
   ]
  },
  {
   "id": "vivo-x200-pro",
   "category": "phone",
   "brand": "vivo",
   "model": "X200 Pro",
   "launch_my": null,
   "price_myr": 3685,
   "status": "在售",
   "image": "img/phone/vivo-x200-pro.png",
   "price_note": "",
   "variants": [
    {
     "label": "16+512GB",
     "price_myr": 3685,
     "price_old": 4699,
     "price_date": "2026-07-20",
     "ram_gb": 16,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.78,
    "display_type": "LTPO AMOLED",
    "resolution": "2800×1260",
    "refresh_hz": 120,
    "brightness_nits": 4500,
    "chipset": "Dimensity 9400",
    "ram_gb": 16,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": 200,
    "front_mp": 32,
    "battery_mah": 6000,
    "wired_w": 90,
    "wireless_w": 30,
    "weight_g": 223,
    "thickness_mm": 8.2,
    "ip": "IP69",
    "dimming": "PWM 2160Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": "SGS 五星抗摔认证"
   },
   "features": [
    "蔡司 T* 镀膜",
    "蔡司 APO 色彩精准",
    "CIPA 4.5 级专业防抖",
    "长焦超级舞台",
    "长焦人像",
    "长焦微距",
    "长焦夜景",
    "vivo × 索尼 LYT-818 传感器",
    "大师级夜景",
    "超级风光模式",
    "2160Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 照片增强",
    "AI 消除",
    "AI 处理器 NPU 890",
    "AI 笔记助手",
    "AI 转录助手",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://www.vivo.com/my/products/x200-pro",
    "https://nanoreview.net/en/phone/vivo-x200-pro"
   ]
  },
  {
   "id": "vivo-x300",
   "category": "phone",
   "brand": "vivo",
   "model": "X300",
   "launch_my": null,
   "price_myr": 3165,
   "status": "在售",
   "image": "img/phone/vivo-x300.png",
   "price_note": "vivo 官网现价 RM3,165（12+256GB，原价 RM3,599） / RM4,099（16+512GB）",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 3165,
     "price_old": 3599,
     "price_date": "2026-03-16",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "16+512GB",
     "price_myr": 4099,
     "price_date": "2026-09-14",
     "ram_gb": 16,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.31,
    "display_type": "LTPO AMOLED",
    "resolution": "2640×1216",
    "refresh_hz": 120,
    "brightness_nits": 4500,
    "chipset": "Dimensity 9500",
    "ram_gb": 16,
    "storage_gb": 512,
    "main_cam_mp": 200,
    "ultrawide_mp": 50,
    "tele_mp": 50,
    "front_mp": 50,
    "battery_mah": 6040,
    "wired_w": 90,
    "wireless_w": 40,
    "weight_g": 190,
    "thickness_mm": 7.95,
    "ip": "IP69",
    "dimming": "PWM 2160Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": "TÜV 莱茵无频闪"
   },
   "features": [
    "一体式 3D 玻璃设计",
    "多风格精细编辑",
    "舞台模式 2.0",
    "多焦段高清人像",
    "自适应变焦闪光",
    "闪拍人像",
    "4K 60fps 人像视频",
    "V3+ 影像芯片",
    "电池续航延长",
    "3D 超声波指纹 2.0",
    "高效散热系统",
    "2160Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 一键多图裁剪",
    "AI 图像工作室",
    "AI 风光大师",
    "实况照片 AI 消除",
    "AI 超级连接"
   ],
   "sources": [
    "https://www.vivo.com/my/products/x300",
    "https://nanoreview.net/en/phone/vivo-x300"
   ]
  },
  {
   "id": "vivo-x300-pro",
   "category": "phone",
   "brand": "vivo",
   "model": "X300 Pro",
   "launch_my": null,
   "price_myr": 3799,
   "status": "在售",
   "image": "img/phone/vivo-x300-pro.png",
   "price_note": "vivo 官网现价 RM3,799（12+256GB，原价 RM4,299） / RM4,699（16+512GB） / RM5,199（16+1TB）",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 3799,
     "price_old": 4299,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "16+512GB",
     "price_myr": 4699,
     "price_date": "2026-09-07",
     "ram_gb": 16,
     "storage_gb": 512
    },
    {
     "label": "16+1TB",
     "price_myr": 5199,
     "price_date": "2026-01-02",
     "ram_gb": 16,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 6.78,
    "display_type": "AMOLED",
    "resolution": "2800×1260",
    "refresh_hz": 120,
    "brightness_nits": 4500,
    "chipset": "Dimensity 9500",
    "ram_gb": 16,
    "storage_gb": 1024,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": 200,
    "front_mp": 50,
    "battery_mah": 6510,
    "wired_w": 90,
    "wireless_w": 40,
    "weight_g": 226,
    "thickness_mm": 7.99,
    "ip": "IP69",
    "dimming": "PWM 2160Hz · DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": "TÜV 莱茵无频闪"
   },
   "features": [
    "自适应变焦闪光",
    "专业影像芯片 VS1",
    "舞台模式 2.0",
    "长焦花鸟拍摄",
    "4K 120fps 杜比视界视频",
    "4K 120fps 10-bit Log 视频",
    "4K 60fps 人像视频",
    "多焦段高清人像",
    "电池续航延长",
    "抓拍引擎",
    "高效散热系统",
    "2160Hz PWM 调光",
    "NFC"
   ],
   "ai_features": [
    "AI 图像工作室",
    "实况照片 AI 消除",
    "AI 风光大师",
    "AI 一键多图裁剪",
    "AI 超级连接"
   ],
   "sources": [
    "https://www.vivo.com/my/products/x300-pro",
    "https://nanoreview.net/en/phone/vivo-x300-pro"
   ]
  },
  {
   "id": "vivo-y21d",
   "category": "phone",
   "brand": "vivo",
   "model": "Y21d",
   "launch_my": null,
   "price_myr": 599,
   "status": "在售",
   "image": "img/phone/vivo-y21d.png",
   "price_note": "",
   "variants": [
    {
     "label": "6+256GB",
     "price_myr": 599,
     "price_date": "2026-06-29",
     "ram_gb": 6,
     "storage_gb": 256
    },
    {
     "label": "8+256GB",
     "price_myr": 999,
     "price_date": "2026-09-14",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 6.68,
    "display_type": "LCD",
    "resolution": "1608×720",
    "refresh_hz": 90,
    "brightness_nits": 1000,
    "chipset": "Unisoc T7225",
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "front_mp": 5,
    "battery_mah": 6500,
    "wired_w": 44,
    "weight_g": 209,
    "thickness_mm": 8.39,
    "ip": "IP69",
    "dimming": null,
    "cooling": null,
    "speakers": "立体声双扬声器 · 400% 音量",
    "certs": "SGS 五星抗摔认证 · TÜV 莱茵低蓝光"
   },
   "features": [
    "湿手触控技术",
    "一键排水",
    "三层防水结构",
    "水下摄影"
   ],
   "ai_features": [
    "圈选即搜 (Circle to Search)",
    "AI 屏幕翻译",
    "AI 照片增强"
   ],
   "sources": [
    "https://www.vivo.com/my/products/y21d"
   ]
  },
  {
   "id": "xiaomi-mix-flip",
   "category": "phone",
   "brand": "Xiaomi",
   "model": "Xiaomi MIX Flip",
   "launch_my": null,
   "price_myr": 4999,
   "status": "在售",
   "image": "img/phone/xiaomi-mix-flip.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+512GB",
     "price_myr": 4999,
     "price_date": "2025-12-24",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 6.86,
    "resolution": "2912×1224",
    "refresh_hz": 120,
    "brightness_nits": 3000,
    "chipset": "Snapdragon 8 Gen 3",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "tele_mp": 50,
    "front_mp": 32,
    "battery_mah": 4780,
    "wired_w": 67,
    "weight_g": 192,
    "thickness_mm": null,
    "display_type": "CrystalRes AMOLED",
    "cover_size_in": 4.01,
    "cover_type": "AMOLED · 1392×1208",
    "thickness_folded_mm": 15.99,
    "thickness_unfolded_mm": 7.6,
    "thickness_note": "尼龙纤维版 16.19 / 7.8 mm",
    "dimming": "PWM 2160Hz · DC 调光",
    "cooling": "VC 均热板 3,500mm² + 石墨 15,600mm²",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "高通 AI 引擎",
    "AI 图像引擎",
    "两种徕卡影调",
    "徕卡滤镜",
    "徕卡经典快门声",
    "大师镜头系统",
    "小米 ProFocus 对焦",
    "闪电连拍",
    "50MP 模式（广角/长焦）",
    "大师电影 (MasterCinema)",
    "2160Hz PWM + DC 调光",
    "NFC"
   ],
   "ai_features": [
    "圈选即搜 (Circle to Search)",
    "Google Gemini",
    "AI 同声传译",
    "AI 笔记",
    "AI 录音",
    "AI 字幕",
    "AI 电影感",
    "AI 图像编辑",
    "AI 人脸解锁"
   ],
   "sources": [
    "https://www.mi.com/my/product/xiaomi-mix-flip/specs/"
   ]
  },
  {
   "id": "ipad-mini-2026",
   "category": "tablet",
   "brand": "Apple",
   "model": "iPad mini (A20 Pro)",
   "launch_my": "2026-11-06",
   "price_myr": 2999,
   "status": "在售",
   "price_note": "Wi-Fi 128GB RM2,999 · 256GB RM3,399 · 512GB RM4,299 · 蜂窝版 RM3,699 起",
   "variants": [
    {
     "label": "128GB",
     "price_myr": 2999,
     "storage_gb": 128
    },
    {
     "label": "256GB",
     "price_myr": 3399,
     "storage_gb": 256
    },
    {
     "label": "512GB",
     "price_myr": 4299,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 8.5,
    "display_type": "OLED (Super Retina XDR)",
    "resolution": "2316×1512",
    "refresh_hz": null,
    "brightness_nits": 1200,
    "chipset": "A20 Pro",
    "ram_gb": null,
    "storage_gb": 512,
    "rear_mp": 12,
    "front_mp": 12,
    "battery_mah": null,
    "wired_w": 35,
    "weight_g": 255,
    "thickness_mm": 5.4,
    "stylus": "Apple Pencil Pro / USB-C",
    "cellular": true,
    "os": "iPadOS 27",
    "dimming": null,
    "cooling": null,
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "iPhone 通话中继",
    "查找 (Find My)",
    "Apple Pay",
    "实时语音与个人语音",
    "无边记",
    "快捷指令"
   ],
   "ai_features": [
    "Apple 智能 (Apple Intelligence)",
    "Siri AI"
   ],
   "sources": [
    "https://www.apple.com/my/ipad-mini/specs/",
    "https://www.apple.com/my/shop/buy-ipad/ipad-mini",
    "https://soyacincau.com/2026/10/26/ipad-mini-2026-malaysia-a20-pro-official-price-specs/",
    "https://nanoreview.net/en/tablet/apple-ipad-mini-8-5-8th-gen-2026"
   ],
   "image": "img/tablet/ipad-mini-2026.png"
  },
  {
   "id": "yoga-tab-plus-gen2",
   "category": "tablet",
   "brand": "Lenovo",
   "model": "Yoga Tab Plus Gen 2",
   "launch_my": "2026-11-03",
   "price_myr": 4799,
   "status": "在售",
   "price_note": "联想官网 1 月 2 日查：现价 RM4,799（含翻盖键盘与 Tab Pen Pro 2）；此前用 eCoupon NYSALE 为 RM3,699，该优惠券已不再显示于此型号",
   "specs": {
    "display_size_in": 13,
    "display_type": "PureSight Pro",
    "resolution": "4K",
    "refresh_hz": 144,
    "brightness_nits": null,
    "chipset": "Snapdragon 8 Elite",
    "ram_gb": 16,
    "storage_gb": 256,
    "rear_mp": 13,
    "front_mp": 8,
    "battery_mah": 12700,
    "wired_w": 68,
    "weight_g": 605,
    "thickness_mm": 6.09,
    "stylus": "Tab Pen Pro 2",
    "cellular": null,
    "os": null,
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "六扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵低蓝光"
   },
   "features": [
    "磁吸翻盖键盘：创作 / 笔记本模式切换"
   ],
   "ai_features": [],
   "sources": [
    "https://nasilemaktech.com/lenovo-tablet-lineup-malaysia-yoga-idea-tab-legion/",
    "https://gadgetmtech.com/lenovo-launches-new-tablet-line-up-in-malaysia",
    "https://nanoreview.net/en/tablet/lenovo-yoga-tab-plus-gen-2",
    "https://www.lenovo.com/my/en/tablets/",
    "https://www.lenovo.com/my/en/p/tablets/android-tablets/yoga-tab-series/lenovo-yoga-tab-plus-gen-2/zahx0137my"
   ],
   "image": "img/tablet/yoga-tab-plus-gen2.png",
   "price_date": "2027-01-02"
  },
  {
   "id": "legion-tab-gen5",
   "category": "tablet",
   "brand": "Lenovo",
   "model": "Legion Tab Gen 5 (8.8″)",
   "launch_my": "2026-11-03",
   "price_myr": 3599,
   "status": "在售",
   "price_note": "联想官网已恢复供货：结账用 eCoupon NYSALE 现价 RM3,599（含保护套与贴膜），此前标价 RM3,399；官网参考价 RM4,599",
   "specs": {
    "display_size_in": 8.8,
    "display_type": "IPS LCD",
    "resolution": "3K",
    "refresh_hz": 165,
    "brightness_nits": null,
    "chipset": "Snapdragon 8 Elite Gen 5",
    "ram_gb": 16,
    "storage_gb": 512,
    "rear_mp": null,
    "front_mp": null,
    "battery_mah": 9000,
    "wired_w": 68,
    "weight_g": 360,
    "thickness_mm": null,
    "stylus": null,
    "cellular": null,
    "os": null,
    "dimming": "无 PWM 频闪",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵低蓝光"
   },
   "features": [],
   "ai_features": [
    "Lenovo AI Engine+：游戏音效增强、通话降噪、按场景调整触控"
   ],
   "sources": [
    "https://nasilemaktech.com/lenovo-tablet-lineup-malaysia-yoga-idea-tab-legion/",
    "https://gadgetmtech.com/lenovo-launches-new-tablet-line-up-in-malaysia",
    "https://nanoreview.net/en/tablet/lenovo-legion-tab-gen-5",
    "https://www.lenovo.com/my/en/tablets/"
   ],
   "image": "img/tablet/legion-tab-gen5.png",
   "price_date": "2026-12-20"
  },
  {
   "id": "oppo-pad-mini",
   "category": "tablet",
   "brand": "OPPO",
   "model": "Pad Mini",
   "launch_my": "2026-10",
   "price_myr": 3699,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 3699,
     "price_date": "2026-11-02",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 8.8,
    "display_type": "AMOLED",
    "resolution": "2520×1680",
    "refresh_hz": 144,
    "brightness_nits": 1600,
    "chipset": "Snapdragon 8 Gen 5",
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 13,
    "front_mp": 8,
    "battery_mah": 8000,
    "wired_w": 67,
    "weight_g": 282,
    "thickness_mm": 5.46,
    "cellular": false,
    "os": "ColorOS 16.0",
    "dimming": null,
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": "TÜV 莱茵低蓝光"
   },
   "features": [
    "触控采样率最高 240Hz",
    "阅读模式",
    "自由流窗口"
   ],
   "ai_features": [
    "AI 灵感空间 (Mind Space)",
    "圈选即搜 (Circle to Search)",
    "AI 写作",
    "AI 摘要",
    "AI 拼贴",
    "AI 人像柔光",
    "AI 消除"
   ],
   "sources": [
    "https://nanoreview.net/en/tablet/oppo-pad-mini"
   ],
   "image": "img/tablet/oppo-pad-mini.png"
  },
  {
   "id": "samsung-galaxy-tab-s12-ultra",
   "category": "tablet",
   "brand": "Samsung",
   "model": "Galaxy Tab S12 Ultra",
   "launch_my": "2026-10",
   "price_myr": 6799,
   "status": "在售",
   "image": "img/tablet/samsung-galaxy-tab-s12-ultra.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB · Wi-Fi",
     "price_myr": 6799,
     "price_date": "2026-11-26",
     "ram_gb": 12,
     "storage_gb": 256,
     "specs": {
      "cellular": false
     }
    },
    {
     "label": "12+256GB · 5G",
     "price_myr": 7399,
     "price_date": "2026-11-26",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 14.6,
    "display_type": "Dynamic AMOLED 2x",
    "resolution": "2960×1848",
    "refresh_hz": 120,
    "brightness_nits": 1600,
    "chipset": "Dimensity 9500",
    "ram_gb": 12,
    "storage_gb": 256,
    "rear_mp": 13,
    "front_mp": 12,
    "battery_mah": 11600,
    "wired_w": 45,
    "weight_g": 692,
    "thickness_mm": 5.1,
    "cellular": true,
    "os": "Android 17 with One UI 9",
    "dimming": null,
    "cooling": "VC 均热板",
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "四扬声器",
    "Now Nudge 情境提示",
    "预装桌面级 Adobe Photoshop",
    "三星 DeX 多桌面",
    "Pro 键盘 AI 吸附",
    "IP68 · Armor 铝合金一体机身"
   ],
   "ai_features": [
    "Bixby",
    "Google Gemini",
    "圈选即搜 (Circle to Search)",
    "Gemini 笔记本",
    "笔记助手 (Note Assist)",
    "创意工作室",
    "AI 网络守护",
    "随心问 (Ask Anything)",
    "浏览器工具"
   ],
   "sources": [
    "https://nanoreview.net/en/tablet/samsung-galaxy-tab-s12-ultra"
   ]
  },
  {
   "id": "samsung-galaxy-tab-s12plus",
   "category": "tablet",
   "brand": "Samsung",
   "model": "Galaxy Tab S12+",
   "launch_my": "2026-10",
   "price_myr": 5599,
   "status": "在售",
   "image": "img/tablet/samsung-galaxy-tab-s12plus.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB · Wi-Fi",
     "price_myr": 5599,
     "price_date": "2026-11-26",
     "ram_gb": 12,
     "storage_gb": 256,
     "specs": {
      "cellular": false
     }
    },
    {
     "label": "12+256GB · 5G",
     "price_myr": 6299,
     "price_date": "2026-11-26",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 12.6,
    "display_type": "Dynamic AMOLED 2x",
    "resolution": "2800×1752",
    "chipset": "Dimensity 9500",
    "ram_gb": 12,
    "storage_gb": 256,
    "rear_mp": 13,
    "front_mp": 12,
    "battery_mah": 10600,
    "wired_w": 45,
    "weight_g": 555,
    "thickness_mm": 5.3,
    "cellular": true,
    "os": "Android 17 and One UI 9",
    "dimming": null,
    "cooling": "VC 均热板",
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "四扬声器",
    "Wi-Fi 6E",
    "7 年系统与安全大版本更新",
    "预装完整版 Adobe Photoshop",
    "专业级媒体编辑",
    "三星 DeX",
    "连接至 Windows",
    "IP68"
   ],
   "ai_features": [
    "Bixby",
    "Google Gemini",
    "圈选即搜 (Circle to Search)",
    "Gemini 笔记本与笔记助手",
    "Now Nudge 情境提示",
    "创意工作室",
    "AI 网络守护"
   ],
   "sources": [
    "https://nanoreview.net/en/tablet/samsung-galaxy-tab-s12-plus"
   ]
  },
  {
   "id": "honor-pad-x9b-max",
   "category": "tablet",
   "brand": "Honor",
   "model": "Pad X9b Max",
   "launch_my": "2026-11-24",
   "price_myr": 1499,
   "status": "在售",
   "image": "img/tablet/honor-pad-x9b-max.png",
   "price_note": "单一版本、灰色；首发送智能蓝牙键盘与 Magic-Pencil 4s 手写笔（总值 RM598）",
   "variants": [
    {
     "label": "8+256GB",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_myr": 1499,
     "price_date": "2026-11-25"
    }
   ],
   "specs": {
    "display_size_in": 13,
    "display_type": "LCD",
    "resolution": "2500×1560",
    "refresh_hz": 120,
    "brightness_nits": 700,
    "chipset": "Snapdragon 6s 4G Gen 2",
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 5,
    "front_mp": 5,
    "battery_mah": 10100,
    "wired_w": 45,
    "weight_g": 618,
    "thickness_mm": 6.72,
    "cellular": false,
    "os": "MagicOS 10 (Android 16)",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "四扬声器",
    "certs": "TÜV 莱茵低蓝光 · TÜV 莱茵无频闪 · TÜV 莱茵类纸护眼"
   },
   "features": [
    "IMAX Enhanced 认证",
    "DTS 音效",
    "四扬声器 · 荣耀自研音效算法",
    "硬件级低蓝光",
    "动态调光",
    "PC 级界面与文件管理",
    "支持 Magic-Pencil 4s 与智能蓝牙键盘",
    "16GB RAM Turbo 内存扩展",
    "microSD 最高 2TB",
    "铝合金一体机身",
    "90 天超长待机"
   ],
   "ai_features": [
    "AI 备忘录（会议自动转写与摘要）"
   ],
   "sources": [
    "https://www.honor.com/my/tablets/honor-pad-x9b-max/",
    "https://www.honor.com/my/tablets/honor-pad-x9b-max/spec/",
    "https://www.honor.com/my/tablets/honor-pad-x9b-max/buy/",
    "https://www.lowyat.net/2026/410338/honor-pad-x9b-max-malaysia/",
    "https://soyacincau.com/2026/11/24/honor-pad-x9b-max-13-tablet-malaysia-launch-price-specs/"
   ]
  },
  {
   "id": "honor-pad-20",
   "category": "tablet",
   "brand": "Honor",
   "model": "Pad 20",
   "launch_my": "2026-09",
   "price_myr": 1799,
   "status": "在售",
   "price_note": "荣耀官网现价 RM1,799（6+256GB，原价 RM1,999，优惠至 1 月 31 日） / RM2,299（8+256GB，原价 RM3,097）",
   "variants": [
    {
     "label": "6+256GB",
     "price_myr": 1799,
     "price_old": 1999,
     "price_date": "2027-01-01",
     "ram_gb": 6,
     "storage_gb": 256,
     "promo_until": "2027-01-31"
    },
    {
     "label": "8+256GB",
     "price_myr": 2299,
     "price_old": 3097,
     "price_date": "2026-10-19",
     "ram_gb": 8,
     "storage_gb": 256,
     "specs": {
      "rear_mp": 13,
      "weight_g": 548,
      "thickness_mm": 6.39,
      "cellular": true
     }
    }
   ],
   "specs": {
    "display_size_in": 12.1,
    "display_type": "LCD",
    "resolution": "3000×1872",
    "refresh_hz": 120,
    "brightness_nits": 700,
    "chipset": "Snapdragon 7 Gen 3",
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 8,
    "front_mp": 8,
    "battery_mah": 10100,
    "weight_g": 525,
    "thickness_mm": 6.29,
    "cellular": false,
    "os": "MagicOS 10 (Android 16",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "六扬声器",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵低蓝光"
   },
   "features": [
    "六扬声器 · 荣耀自研音效算法",
    "高动态 HDR 照片显示",
    "高级色彩调节",
    "硬件级低蓝光",
    "防晕车",
    "电脑模式",
    "PC 级文件管理",
    "PC 级生产力",
    "TÜV 莱茵低蓝光与无频闪认证"
   ],
   "ai_features": [
    "AI 超动态显示",
    "AI 鲜艳",
    "AI 离焦护眼显示",
    "AI 昼夜节律夜间显示",
    "AI 备忘录"
   ],
   "sources": [
    "https://www.honor.com/my/tablets/honor-pad-20/",
    "https://nanoreview.net/en/tablet/honor-pad-20"
   ],
   "image": "img/tablet/honor-pad-20.png"
  },
  {
   "id": "honor-pad-20-pro-paperlike-edition",
   "category": "tablet",
   "brand": "Honor",
   "model": "Pad 20 Pro Paperlike Edition",
   "launch_my": "2026-09",
   "price_myr": 2499,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 2499,
     "price_old": 3397,
     "price_date": "2026-10-19",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 12.1,
    "display_type": "LCD",
    "resolution": "3000×1872",
    "refresh_hz": 165,
    "brightness_nits": 700,
    "chipset": "Snapdragon 8s Gen 4",
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 13,
    "front_mp": 8,
    "battery_mah": 10100,
    "weight_g": 537,
    "thickness_mm": 6.29,
    "cellular": false,
    "os": "MagicOS 10 (Android 16",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "六扬声器",
    "certs": "TÜV 莱茵类纸护眼"
   },
   "features": [
    "六扬声器 · 荣耀自研音效算法",
    "高级色彩调节",
    "IMAX Enhanced 认证",
    "类纸磨砂屏",
    "硬件级低蓝光",
    "防晕车",
    "全彩类纸模式",
    "电脑模式",
    "PC 级文件管理",
    "PC 级生产力"
   ],
   "ai_features": [
    "AI 鲜艳显示",
    "AI 超动态显示",
    "AI 离焦护眼显示",
    "AI 昼夜节律夜间显示",
    "AI 备忘录"
   ],
   "sources": [
    "https://www.honor.com/my/tablets/honor-pad-20-pro-paperlike-edition/",
    "https://nanoreview.net/en/tablet/honor-pad-20-pro"
   ],
   "image": "img/tablet/honor-pad-20-pro-paperlike-edition.png"
  },
  {
   "id": "redmagic-astra-2",
   "category": "tablet",
   "brand": "RedMagic",
   "model": "REDMAGIC Astra 2",
   "launch_my": "2026-09",
   "price_myr": 3599,
   "status": "在售",
   "image": "img/tablet/redmagic-astra-2.png",
   "price_note": "REDMAGIC 大马官网 12 月 5 日回调：12+256GB RM3,599、16+512GB RM4,399（划线价 RM4,599 / RM5,399），截止日期未注明",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 3599,
     "price_old": 4599,
     "price_date": "2026-12-05",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "16+512GB",
     "price_myr": 4399,
     "price_old": 5399,
     "price_date": "2026-12-05",
     "ram_gb": 16,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 9.06,
    "display_type": "OLED",
    "refresh_hz": 185,
    "brightness_nits": 1600,
    "chipset": "Snapdragon 8 Elite Gen 5",
    "ram_gb": 16,
    "storage_gb": 512,
    "rear_mp": 13,
    "front_mp": 9,
    "battery_mah": 8300,
    "wired_w": 75,
    "weight_g": 363,
    "thickness_mm": 6.9,
    "dimming": null,
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "双 1227 立体声扬声器 · DTS:X Ultra 3D 音效",
    "瞬时触控采样率峰值 2000Hz",
    "300Hz 平均触控采样",
    "RGB 灯效",
    "红魔 RedCore R4 游戏芯片",
    "Synaptics S3930T 触控芯片",
    "电池健康优化",
    "SGS 低蓝光与无频闪认证 · IP54"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/tablet/zte-redmagic-astra-2",
    "https://my.redmagic.gg/products/redmagic-astra-2-gaming-tablet"
   ]
  },
  {
   "id": "matepad-air-2026",
   "category": "tablet",
   "brand": "Huawei",
   "model": "MatePad Air (2026)",
   "launch_my": "2026-08-18",
   "price_myr": 2999,
   "status": "在售",
   "image": "img/tablet/matepad-air-2026.png",
   "price_note": "华为官网限时价 8+256GB RM2,999（原价 RM3,999），至 1 月 31 日",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 2999,
     "price_date": "2026-12-25",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_old": 3999,
     "promo_until": "2027-01-31"
    }
   ],
   "specs": {
    "display_size_in": 12,
    "display_type": "OLED 柔光屏 (PaperMatte)",
    "resolution": "2800×1840",
    "refresh_hz": 144,
    "brightness_nits": 1200,
    "chipset": null,
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 50,
    "front_mp": 12,
    "battery_mah": 10100,
    "wired_w": 66,
    "weight_g": 509,
    "thickness_mm": 5.3,
    "stylus": "M-Pencil Pro",
    "cellular": false,
    "os": "HarmonyOS 4.3",
    "dimming": null,
    "cooling": "VC 均热板",
    "speakers": null,
    "certs": "TÜV 莱茵全周期护眼"
   },
   "features": [
    "电脑级 WPS Office",
    "GoPaint：手机照片一键传平板",
    "空中鼠标模式（触控笔翻页）",
    "护眼模式",
    "电子书模式（黑白 / 彩色）",
    "Filmora 剪辑"
   ],
   "ai_features": [
    "WPS AI",
    "AI 语音转文字",
    "AI 手写增强",
    "AI 辅导 (AI Tutor)",
    "智能创作 (Smart Create)",
    "AI 幻灯片",
    "AI 表格助手"
   ],
   "sources": [
    "https://consumer.huawei.com/my/tablets/matepad-air/specs/",
    "https://consumer.huawei.com/my/tablets/matepad-air/",
    "https://www.lowyat.net/2026/401881/huawei-matepad-air-2026-launch-malaysia/"
   ]
  },
  {
   "id": "honor-magicpad4",
   "category": "tablet",
   "brand": "Honor",
   "model": "MagicPad4",
   "launch_my": "2026-06",
   "price_myr": 3399,
   "status": "在售",
   "image": "img/tablet/honor-magicpad4.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 3399,
     "price_old": 4516,
     "price_date": "2026-10-05",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "16+512GB",
     "price_myr": 3999,
     "price_old": 5216,
     "price_date": "2026-10-05",
     "ram_gb": 16,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 12.3,
    "display_type": "OLED",
    "resolution": "3000×1920",
    "refresh_hz": 165,
    "brightness_nits": 2400,
    "chipset": "Snapdragon 8 Gen 5",
    "ram_gb": 16,
    "storage_gb": 512,
    "rear_mp": 13,
    "front_mp": 9,
    "battery_mah": 10100,
    "wired_w": 66,
    "weight_g": 450,
    "thickness_mm": 4.8,
    "cellular": false,
    "os": "MagicOS 10 (Android 16), Linux OS, Android OS",
    "dimming": "PWM 4320Hz",
    "cooling": "VC 均热板 + 石墨散热 81,717mm²",
    "speakers": "四扬声器",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵低蓝光"
   },
   "features": [
    "八扬声器 · 低音增强",
    "AI 平板与电脑双系统",
    "开发者级工作流",
    "IMAX Enhanced 认证",
    "硬件级低蓝光",
    "自然色调显示",
    "防晕车",
    "第三代黄金双 R 角曲线",
    "PC 级交互高效体验",
    "PC 级桌面",
    "PC 级多窗口",
    "新一代全金属一体机身"
   ],
   "ai_features": [
    "支持部署 AI 智能体",
    "AI 超动态显示",
    "AI 鲜艳显示",
    "芯片级 AI 离焦护眼",
    "AI 昼夜节律夜间显示",
    "AI 超分辨率",
    "轻松 AI 会议",
    "强大 AI 创作",
    "AI 魔法画笔",
    "AI 空间音频"
   ],
   "sources": [
    "https://www.honor.com/my/tablets/honor-magicpad-4/",
    "https://nanoreview.net/en/tablet/honor-magic-pad-4"
   ]
  },
  {
   "id": "huawei-matepad-pro-max",
   "category": "tablet",
   "brand": "Huawei",
   "model": "MatePad Pro Max",
   "launch_my": "2026-06",
   "price_myr": 5499,
   "status": "在售",
   "image": "img/tablet/huawei-matepad-pro-max.png",
   "price_note": "华为官网限时价 12+512GB RM5,499（原价 RM5,999），至 1 月 31 日；12 月 30 日前为 RM4,999",
   "variants": [
    {
     "label": "12+512GB",
     "price_myr": 5499,
     "price_date": "2026-12-31",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_old": 5999,
     "promo_until": "2027-01-31"
    }
   ],
   "specs": {
    "display_size_in": 13.2,
    "display_type": "OLED",
    "resolution": "3000×2000",
    "refresh_hz": 144,
    "brightness_nits": 1600,
    "ram_gb": 12,
    "storage_gb": 256,
    "rear_mp": 50,
    "front_mp": 12,
    "battery_mah": 10400,
    "wired_w": 66,
    "weight_g": 509,
    "thickness_mm": 4.7,
    "cellular": false,
    "os": "HarmonyOS 4.3",
    "dimming": null,
    "cooling": "VC 均热板",
    "speakers": null,
    "certs": "TÜV 莱茵超薄抗弯折"
   },
   "features": [
    "六扬声器 · 华为 SOUND",
    "PC 级 WPS Office",
    "GoPaint 绘画",
    "智能色卡",
    "泼溅笔刷",
    "流畅笔刷",
    "华为备忘录",
    "智能天线 2.0",
    "TÜV 莱茵全护眼显示 5.0 认证"
   ],
   "ai_features": [
    "PC 级 WPS Office AI"
   ],
   "sources": [
    "https://consumer.huawei.com/my/tablets/matepad-pro-max/"
   ]
  },
  {
   "id": "poco-pad-c1",
   "category": "tablet",
   "brand": "POCO",
   "model": "Pad C1",
   "launch_my": "2026-05",
   "price_myr": 649,
   "status": "在售",
   "image": "img/tablet/poco-pad-c1.png",
   "price_note": "mi.com 官网现价 RM649（4+64GB，原价 RM699） / RM799（6+128GB，原价 RM849）",
   "variants": [
    {
     "label": "4+64GB",
     "price_myr": 649,
     "price_date": "2027-01-02",
     "ram_gb": 4,
     "storage_gb": 64,
     "price_old": 699
    },
    {
     "label": "6+128GB",
     "price_myr": 799,
     "price_date": "2027-01-02",
     "ram_gb": 6,
     "storage_gb": 128,
     "price_old": 849
    }
   ],
   "specs": {
    "display_size_in": 9.7,
    "resolution": "2048×1280",
    "refresh_hz": 120,
    "brightness_nits": 600,
    "chipset": "Snapdragon 6s 4G Gen 2",
    "ram_gb": 6,
    "storage_gb": 128,
    "rear_mp": 8,
    "front_mp": 5,
    "battery_mah": 7600,
    "wired_w": 18,
    "weight_g": 406,
    "thickness_mm": 7.4,
    "cellular": false,
    "os": "Xiaomi HyperOS 3",
    "dimming": null,
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": "TÜV 莱茵低蓝光"
   },
   "features": [
    "双扬声器 · Hi-Res 音频",
    "触控采样率最高 180Hz",
    "共享剪贴板",
    "通话同步"
   ],
   "ai_features": [
    "AI 人脸解锁",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://nanoreview.net/en/tablet/xiaomi-poco-pad-c1"
   ]
  },
  {
   "id": "tecno-megapad-pro",
   "category": "tablet",
   "brand": "Tecno",
   "model": "Megapad Pro",
   "launch_my": "2026-04-02",
   "price_myr": 1217,
   "status": "在售",
   "image": "img/tablet/tecno-megapad-pro.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1217,
     "price_old": 1499,
     "price_date": "2026-10-12",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 12,
    "display_type": "IPS LCD",
    "resolution": "2000×1200",
    "refresh_hz": 90,
    "brightness_nits": null,
    "chipset": "Helio G100",
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 13,
    "front_mp": 8,
    "battery_mah": 10000,
    "wired_w": 33,
    "weight_g": 547,
    "thickness_mm": 6.9,
    "stylus": "首批附送",
    "cellular": null,
    "os": "Android 15",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": "TÜV 莱茵低蓝光"
   },
   "features": [
    "四扬声器 · Dolby Atmos",
    "microSD 扩展",
    "蓝牙 5.4"
   ],
   "ai_features": [
    "AI 快捷键"
   ],
   "sources": [
    "https://www.lowyat.net/2026/388136/tecno-megapad-pro-malaysia-launch/"
   ]
  },
  {
   "id": "honor-pad-x8b",
   "category": "tablet",
   "brand": "Honor",
   "model": "Pad X8b",
   "launch_my": "2026-04",
   "price_myr": 999,
   "status": "在售",
   "image": "img/tablet/honor-pad-x8b.png",
   "price_note": "",
   "variants": [
    {
     "label": "6+128GB · LTE",
     "price_myr": 999,
     "price_old": 1158,
     "price_date": "2026-09-14",
     "ram_gb": 6,
     "storage_gb": 128
    },
    {
     "label": "8+256GB · LTE",
     "price_myr": 1199,
     "price_old": 1598,
     "price_date": "2026-09-14",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 11,
    "display_type": "TFT LCD",
    "resolution": "1920×1200",
    "refresh_hz": 90,
    "brightness_nits": 500,
    "chipset": "Snapdragon 680（4*Cortex-A73@2.4GHz + 4*Cortex-A53@1.9GHz）",
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 5,
    "front_mp": 5,
    "battery_mah": 10100,
    "weight_g": 496,
    "thickness_mm": 7.25,
    "cellular": true,
    "os": "MagicOS 10 (Android 16",
    "dimming": null,
    "cooling": null,
    "speakers": "四扬声器",
    "certs": "SGS 五星抗摔认证 · TÜV 莱茵无频闪 · TÜV 莱茵低蓝光"
   },
   "features": [
    "四扬声器",
    "电子书模式",
    "家长控制",
    "儿童专属独立安全系统",
    "多重视力健康保护"
   ],
   "ai_features": [
    "Gemini Live"
   ],
   "sources": [
    "https://www.honor.com/my/tablets/honor-pad-x8b/"
   ]
  },
  {
   "id": "huawei-matepad-11-5-s-2026",
   "category": "tablet",
   "brand": "Huawei",
   "model": "MatePad 11.5 S 2026",
   "launch_my": "2026-04",
   "price_myr": 2199,
   "status": "在售",
   "image": "img/tablet/huawei-matepad-11-5-s-2026.png",
   "price_note": "华为官网商店 12 月 23 日起显示「已无法购买」；原价 RM2,199，此前限时价 RM1,599 已于 12 月 31 日结束",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 2199,
     "price_date": "2027-01-01",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 11.5,
    "display_type": "LCD",
    "resolution": "2800×1840",
    "refresh_hz": 144,
    "brightness_nits": 500,
    "ram_gb": 12,
    "storage_gb": 256,
    "rear_mp": 13,
    "front_mp": 8,
    "battery_mah": 8800,
    "wired_w": 40,
    "weight_g": 515,
    "thickness_mm": 6.1,
    "cellular": false,
    "os": "HarmonyOS 4.3",
    "stylus": true,
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": "TÜV 莱茵无频闪"
   },
   "features": [
    "四扬声器 · 华为 Histen 9.0",
    "华为备忘录",
    "M-Pencil 手写笔与可拆卸键盘",
    "专业应用",
    "GoPaint 绘画",
    "护眼模式",
    "超级中枢 (SuperHub)",
    "Wi-Fi 信噪比提升 5dB"
   ],
   "ai_features": [],
   "sources": [
    "https://consumer.huawei.com/my/tablets/matepad-11-5-s-2026/"
   ]
  },
  {
   "id": "huawei-matepad-mini-papermatte-edition",
   "category": "tablet",
   "brand": "Huawei",
   "model": "MatePad Mini PaperMatte Edition",
   "launch_my": "2026-04",
   "price_myr": 2399,
   "status": "在售",
   "image": "img/tablet/huawei-matepad-mini-papermatte-edition.png",
   "price_note": "优惠已于 11 月 30 日结束，华为官网恢复 RM2,399",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 2399,
     "price_date": "2026-12-01",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 8.8,
    "display_type": "OLED",
    "resolution": "2560×1600",
    "brightness_nits": 1800,
    "ram_gb": 12,
    "storage_gb": 256,
    "rear_mp": 50,
    "front_mp": 32,
    "battery_mah": 6400,
    "wired_w": 66,
    "weight_g": 260,
    "thickness_mm": 5.2,
    "cellular": false,
    "os": "HarmonyOS 4.3.0",
    "stylus": true,
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵低蓝光"
   },
   "features": [
    "双扬声器 · 华为 Histen 9.5",
    "华为 M-Pencil Pro 手写笔",
    "华为备忘录",
    "电子书模式",
    "护眼模式"
   ],
   "ai_features": [
    "AI 手写增强",
    "AI 公式识别"
   ],
   "sources": []
  },
  {
   "id": "redmi-pad-2-9-7",
   "category": "tablet",
   "brand": "Redmi",
   "model": "Pad 2 9.7",
   "launch_my": "2026-04",
   "price_myr": 649,
   "status": "在售",
   "image": "img/tablet/redmi-pad-2-9-7.png",
   "price_note": "mi.com 官网现价 RM649（4+64GB） / RM749（4+128GB） / RM749（4+64GB · 4G） / RM849（4+128GB · 4G）",
   "variants": [
    {
     "label": "4+64GB",
     "price_myr": 649,
     "price_date": "2027-01-02",
     "ram_gb": 4,
     "storage_gb": 64
    },
    {
     "label": "4+128GB",
     "price_myr": 749,
     "price_date": "2026-12-02",
     "ram_gb": 4,
     "storage_gb": 128
    },
    {
     "label": "4+64GB · 4G",
     "price_myr": 749,
     "price_date": "2027-01-02",
     "ram_gb": 4,
     "storage_gb": 64,
     "specs": {
      "weight_g": 401,
      "cellular": true
     }
    },
    {
     "label": "4+128GB · 4G",
     "price_myr": 849,
     "price_date": "2026-12-02",
     "ram_gb": 4,
     "storage_gb": 128,
     "specs": {
      "weight_g": 401,
      "cellular": true
     }
    }
   ],
   "specs": {
    "display_size_in": 9.7,
    "resolution": "2048×1280",
    "refresh_hz": 120,
    "brightness_nits": 600,
    "chipset": "Snapdragon 6s 4G Gen 2",
    "ram_gb": 4,
    "storage_gb": 128,
    "rear_mp": 8,
    "front_mp": 5,
    "battery_mah": 7600,
    "wired_w": 18,
    "weight_g": 406,
    "thickness_mm": 7.4,
    "cellular": false,
    "os": "Xiaomi HyperOS 3",
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": "TÜV 莱茵低蓝光"
   },
   "features": [
    "双扬声器 · Hi-Res",
    "触控采样率最高 240Hz",
    "免费 2 个月 YouTube Premium",
    "全新界面美学",
    "共享剪贴板",
    "通话同步"
   ],
   "ai_features": [
    "AI 人脸解锁",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://nanoreview.net/en/tablet/xiaomi-redmi-pad-2-9-7"
   ]
  },
  {
   "id": "xiaomi-pad-8-pro",
   "category": "tablet",
   "brand": "Xiaomi",
   "model": "Xiaomi Pad 8 Pro",
   "launch_my": "2026-03-03",
   "price_myr": 2699,
   "status": "在售",
   "image": "img/tablet/xiaomi-pad-8-pro.png",
   "price_note": "mi.com 8+256GB 现价 RM2,699（划线 RM2,799）；12+512GB 12 月 3 日涨至 RM3,299（暂缺货）",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 2699,
     "price_date": "2026-12-01",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_old": 2799
    },
    {
     "label": "12+512GB",
     "price_myr": 3299,
     "price_date": "2026-12-03",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 11.2,
    "display_type": "LCD",
    "resolution": "3.2K",
    "refresh_hz": 144,
    "brightness_nits": 800,
    "chipset": "Snapdragon 8 Elite",
    "ram_gb": 12,
    "storage_gb": 512,
    "rear_mp": 50,
    "front_mp": 32,
    "battery_mah": 9200,
    "wired_w": 67,
    "weight_g": 485,
    "thickness_mm": 5.75,
    "stylus": "Xiaomi Focus Pen Pro",
    "cellular": false,
    "os": "Xiaomi HyperOS 3",
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "上下 / 左右分屏",
    "工作站模式",
    "电脑级浏览器（标签页）",
    "预装 WPS Office PC"
   ],
   "ai_features": [
    "AI 人脸解锁",
    "小米澎湃 AI (HyperAI)",
    "AI 智能体",
    "AI 艺术创作",
    "AI 写作",
    "AI 对话翻译",
    "AI 计算器"
   ],
   "sources": [
    "https://newswav.com/article/xiaomi-pad-8-series-powerful-11-2-tablets-with-up-to-snapdragon-8-elite-fro-A2603_06dLuM",
    "https://my.priceshop.com/en/news/xiaomi-pad-8-series-powerful-11-2-tablets-with-up-to-snapdragon-8-elite-from-rm1699",
    "https://www.mi.com/my/product/xiaomi-pad-8-pro/specs/",
    "https://nanoreview.net/en/tablet/xiaomi-pad-8-pro"
   ]
  },
  {
   "id": "ipad-air-m4-11",
   "category": "tablet",
   "brand": "Apple",
   "model": "iPad Air 11″ (M4)",
   "launch_my": "2026-03",
   "price_myr": 3499,
   "status": "在售",
   "price_note": "128GB RM3,499 · 256GB RM3,899 · 512GB RM4,799 · 1TB RM6,099 · 13″ 版 RM4,399 起",
   "variants": [
    {
     "label": "128GB",
     "price_myr": 3499,
     "storage_gb": 128
    },
    {
     "label": "256GB",
     "price_myr": 3899,
     "storage_gb": 256
    },
    {
     "label": "512GB",
     "price_myr": 4799,
     "storage_gb": 512
    },
    {
     "label": "1TB",
     "price_myr": 6099,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 11,
    "display_type": "Liquid Retina (IPS)",
    "resolution": "2360×1640",
    "refresh_hz": null,
    "brightness_nits": 500,
    "chipset": "Apple M4",
    "ram_gb": 12,
    "storage_gb": 1024,
    "rear_mp": 12,
    "front_mp": 12,
    "battery_mah": null,
    "wired_w": null,
    "weight_g": 464,
    "thickness_mm": 6.1,
    "stylus": "Apple Pencil Pro / USB-C",
    "cellular": true,
    "os": "iPadOS 27",
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "全新窗口系统",
    "FaceTime 屏幕共享 / SharePlay",
    "语音隔离麦克风模式",
    "iPhone 通话中继",
    "查找 (Find My)",
    "快捷指令"
   ],
   "ai_features": [
    "Apple 智能 (Apple Intelligence)",
    "Siri AI",
    "写作工具 (Writing Tools)",
    "图像魔杖 (Image Wand)",
    "图乐园 (Image Playground)",
    "清除 (Clean Up)",
    "视觉查询 (Visual Look Up)"
   ],
   "sources": [
    "https://www.apple.com/my/ipad-air/specs/",
    "https://www.apple.com/my/ipad-air/",
    "https://www.apple.com/my/shop/buy-ipad/ipad-air",
    "https://nanoreview.net/en/tablet/apple-ipad-air-11-8th-gen-2026"
   ],
   "image": "img/tablet/ipad-air-m4-11.png"
  },
  {
   "id": "honor-pad-x7",
   "category": "tablet",
   "brand": "Honor",
   "model": "Pad X7",
   "launch_my": "2026-03",
   "price_myr": 599,
   "status": "在售",
   "image": "img/tablet/honor-pad-x7.png",
   "price_note": "",
   "variants": [
    {
     "label": "4+128GB · LTE",
     "price_myr": 599,
     "price_old": 698,
     "price_date": "2026-04-06",
     "ram_gb": 4,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 8.7,
    "display_type": "TFT LCD",
    "resolution": "1340×800",
    "refresh_hz": 90,
    "brightness_nits": 625,
    "chipset": "Snapdragon 680（4*Cortex-A73@2.4GHz + 4*Cortex-A53@1.9GHz）",
    "ram_gb": 4,
    "storage_gb": 128,
    "rear_mp": 8,
    "front_mp": 5,
    "battery_mah": 7020,
    "wired_w": 10,
    "weight_g": 365,
    "thickness_mm": 7.99,
    "cellular": true,
    "os": "Android 15.0",
    "dimming": null,
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵低蓝光"
   },
   "features": [
    "一体式金属背板",
    "电子书模式",
    "人脸识别解锁",
    "Google 儿童空间"
   ],
   "ai_features": [
    "AI 通话降噪",
    "Google Gemini",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://www.honor.com/my/tablets/honor-pad-x7/",
    "https://nanoreview.net/en/tablet/honor-pad-x7"
   ]
  },
  {
   "id": "redmagic-astra-golden-saga-limited-edition",
   "category": "tablet",
   "brand": "RedMagic",
   "model": "REDMAGIC Astra Golden Saga Limited Edition",
   "launch_my": "2026-03",
   "price_myr": 5999,
   "status": "在售",
   "image": "img/tablet/redmagic-astra-golden-saga-limited-edition.png",
   "price_note": "",
   "variants": [
    {
     "label": "24+1TB",
     "price_myr": 5999,
     "price_date": "2026-09-28",
     "ram_gb": 24,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 9.06,
    "display_type": "OLED",
    "refresh_hz": 165,
    "brightness_nits": 1600,
    "chipset": "Snapdragon 8 Elite (Gen 4)",
    "ram_gb": 24,
    "storage_gb": 1024,
    "rear_mp": 13,
    "front_mp": 9,
    "battery_mah": 8200,
    "weight_g": 370,
    "thickness_mm": 6.9,
    "os": "REDMAGIC OS 10.5 Based on Android 15.0",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "DTS:X Ultra · 双 1620 立体声扬声器",
    "触控采样率最高 2000Hz",
    "多指 240Hz 触控",
    "RedCore R3 Pro 芯片",
    "魔法键",
    "RGB 灯效",
    "双 X 轴线性马达（0815）"
   ],
   "ai_features": [
    "AI 算法"
   ],
   "sources": []
  },
  {
   "id": "xiaomi-pad-8",
   "category": "tablet",
   "brand": "Xiaomi",
   "model": "Pad 8",
   "launch_my": "2026-03",
   "price_myr": 1699,
   "status": "在售",
   "image": "img/tablet/xiaomi-pad-8.png",
   "price_note": "mi.com 官网现价 RM1,699（8+128GB，原价 RM1,799） / RM2,099（8+256GB）",
   "variants": [
    {
     "label": "8+128GB",
     "price_myr": 1699,
     "price_date": "2027-01-02",
     "ram_gb": 8,
     "storage_gb": 128,
     "price_old": 1799
    },
    {
     "label": "8+256GB",
     "price_myr": 2099,
     "price_date": "2026-11-19",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 11.2,
    "resolution": "3200×2136",
    "refresh_hz": 144,
    "brightness_nits": 800,
    "chipset": "Snapdragon 8s Gen 4",
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 13,
    "front_mp": 8,
    "battery_mah": 9200,
    "wired_w": 45,
    "weight_g": 485,
    "thickness_mm": 5.75,
    "cellular": false,
    "dimming": null,
    "cooling": null,
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "四扬声器 · Hi-Res 与 Hi-Res 无线音频",
    "湿手触控技术",
    "阳光模式",
    "阅读模式",
    "PC 级生产力硬件",
    "增强工作站模式"
   ],
   "ai_features": [
    "AI 人脸解锁",
    "小米澎湃 AI (HyperAI)",
    "AI 智能体",
    "AI 艺术创作",
    "AI 写作",
    "AI 对话翻译",
    "AI 计算器"
   ],
   "sources": [
    "https://www.mi.com/my/product/xiaomi-pad-8/specs/",
    "https://nanoreview.net/en/tablet/xiaomi-pad-8"
   ]
  },
  {
   "id": "poco-pad-m1",
   "category": "tablet",
   "brand": "POCO",
   "model": "Pad M1",
   "launch_my": "2026-01",
   "price_myr": 1399,
   "status": "在售",
   "image": "img/tablet/poco-pad-m1.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1399,
     "price_old": 1499,
     "price_date": "2026-11-26",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 12.1,
    "resolution": "2560×1600",
    "refresh_hz": 120,
    "brightness_nits": 600,
    "chipset": "Snapdragon 8 Elite (Gen 4)",
    "antutu": 1000000,
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 8,
    "front_mp": 8,
    "battery_mah": 12000,
    "wired_w": 33,
    "weight_g": 610,
    "thickness_mm": 7.5,
    "cellular": false,
    "os": "Xiaomi HyperOS 2",
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "四扬声器 · 杜比全景声",
    "阳光模式",
    "阅读模式",
    "湿手触控技术",
    "主屏 +",
    "共享剪贴板",
    "通话同步"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/tablet/xiaomi-poco-pad-m1"
   ]
  },
  {
   "id": "ipad-pro-m5-11",
   "category": "tablet",
   "brand": "Apple",
   "model": "iPad Pro 11″ (M5)",
   "launch_my": "2025-10",
   "price_myr": 5499,
   "status": "在售",
   "price_note": "256GB RM5,499 · 512GB RM6,399 · 1TB RM8,199 · 2TB RM10,399 · 蜂窝版 RM6,399 起",
   "variants": [
    {
     "label": "256GB",
     "price_myr": 5499,
     "storage_gb": 256
    },
    {
     "label": "512GB",
     "price_myr": 6399,
     "storage_gb": 512
    },
    {
     "label": "1TB",
     "price_myr": 8199,
     "storage_gb": 1024
    },
    {
     "label": "2TB",
     "price_myr": 10399,
     "storage_gb": 2048
    }
   ],
   "specs": {
    "display_size_in": 11,
    "display_type": "Tandem OLED (Ultra Retina XDR)",
    "resolution": "2420×1668",
    "refresh_hz": 120,
    "brightness_nits": 1600,
    "chipset": "Apple M5",
    "ram_gb": 16,
    "storage_gb": 2048,
    "rear_mp": 12,
    "front_mp": 12,
    "battery_mah": null,
    "wired_w": null,
    "weight_g": 444,
    "thickness_mm": 5.3,
    "stylus": "Apple Pencil Pro / USB-C",
    "cellular": true,
    "os": "iPadOS 27",
    "dimming": "PWM 240Hz",
    "cooling": null,
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "全新窗口系统",
    "多任务分屏（最多四分）",
    "后台任务",
    "实时活动",
    "FaceTime 屏幕共享 / SharePlay",
    "iPhone 通话中继",
    "查找 (Find My)"
   ],
   "ai_features": [
    "Apple 智能 (Apple Intelligence)",
    "Siri AI",
    "图像魔杖 (Image Wand)",
    "实时翻译 (Live Translation)",
    "清除 (Clean Up)",
    "图乐园 (Image Playground)",
    "ChatGPT 集成",
    "Logic Pro AI 伴奏乐手"
   ],
   "sources": [
    "https://www.apple.com/my/ipad-pro/specs/",
    "https://www.apple.com/my/ipad-pro/",
    "https://www.apple.com/my/shop/buy-ipad/ipad-pro",
    "https://nanoreview.net/en/tablet/apple-ipad-pro-11-6th-gen-2025"
   ],
   "image": "img/tablet/ipad-pro-m5-11.png"
  },
  {
   "id": "redmi-pad-2-pro",
   "category": "tablet",
   "brand": "Redmi",
   "model": "Pad 2 Pro",
   "launch_my": "2025-09-25",
   "price_myr": 1399,
   "status": "在售",
   "image": "img/tablet/redmi-pad-2-pro.png",
   "price_note": "mi.com 官网现价 RM1,399（6+128GB） / RM1,599（8+256GB） / RM1,799（8+256GB · 5G）",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 1399,
     "price_date": "2027-01-02",
     "ram_gb": 6,
     "storage_gb": 128
    },
    {
     "label": "8+256GB",
     "price_myr": 1599,
     "price_date": "2026-11-27",
     "ram_gb": 8,
     "storage_gb": 256
    },
    {
     "label": "8+256GB · 5G",
     "price_myr": 1799,
     "price_date": "2026-07-06",
     "ram_gb": 8,
     "storage_gb": 256,
     "specs": {
      "rear_mp": 13,
      "weight_g": 600,
      "cellular": true
     }
    }
   ],
   "specs": {
    "display_size_in": 12.1,
    "display_type": "IPS LCD · Dolby Vision",
    "resolution": "2560×1600",
    "refresh_hz": 120,
    "brightness_nits": 600,
    "chipset": "Snapdragon 7s Gen 4",
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 8,
    "front_mp": 8,
    "battery_mah": 12000,
    "wired_w": 33,
    "weight_g": 610,
    "thickness_mm": 7.5,
    "stylus": "Redmi Smart Pen（另购）",
    "cellular": true,
    "os": "Xiaomi HyperOS 2",
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "27W 反向有线充电",
    "全尺寸键盘（另购）",
    "带笔槽保护套（另购）"
   ],
   "ai_features": [],
   "sources": [
    "https://technave.com/gadget/Redmi-Pad-2-Pro-Series-Malaysia-release-12000mAh-battery-and-120Hz-Dolby-Vision-display-starting-price-at-RM799-44254.html",
    "https://www.lowyat.net/2025/367287/xiaomi-pad-mini-redmi-pad-2-pro-launches-in-malaysia/",
    "https://www.mi.com/my/product/redmi-pad-2-pro-5g/specs/",
    "https://nanoreview.net/en/tablet/xiaomi-redmi-pad-2-pro"
   ]
  },
  {
   "id": "galaxy-tab-s11",
   "category": "tablet",
   "brand": "Samsung",
   "model": "Galaxy Tab S11",
   "launch_my": "2025-09-19",
   "price_myr": 4199,
   "status": "在售",
   "image": "img/tablet/galaxy-tab-s11.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB · 5G",
     "price_myr": 4699,
     "price_date": "2026-11-26",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+256GB · Wi-Fi",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_myr": 4199,
     "price_date": "2026-11-26"
    }
   ],
   "specs": {
    "display_size_in": 11,
    "display_type": "Dynamic AMOLED 2X",
    "resolution": "2560×1600",
    "refresh_hz": 120,
    "brightness_nits": 1600,
    "chipset": "Dimensity 9400+",
    "ram_gb": 12,
    "storage_gb": 256,
    "rear_mp": 13,
    "front_mp": 12,
    "battery_mah": 8400,
    "wired_w": 45,
    "weight_g": 469,
    "thickness_mm": 5.5,
    "stylus": "S Pen（随附）",
    "cellular": true,
    "os": "Android 16 / One UI 8",
    "dimming": "PWM 480Hz",
    "cooling": "VC 均热板",
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "Samsung DeX 桌面模式",
    "One UI 8 多任务"
   ],
   "ai_features": [
    "Galaxy AI",
    "Google Gemini"
   ],
   "sources": [
    "https://www.lowyat.net/2025/365118/samsung-galaxy-tab-s11-series-launches/",
    "https://nanoreview.net/en/tablet/samsung-galaxy-tab-s11"
   ]
  },
  {
   "id": "honor-magicpad-3",
   "category": "tablet",
   "brand": "Honor",
   "model": "MagicPad 3",
   "launch_my": "2025-08-22",
   "price_myr": 2999,
   "status": "在售",
   "price_note": "16GB（+16GB 扩展）+512GB RM2,999",
   "specs": {
    "display_size_in": 13.3,
    "display_type": "IPS LCD",
    "resolution": "3200×2136",
    "refresh_hz": 165,
    "brightness_nits": null,
    "chipset": "Snapdragon 8 Gen 3",
    "ram_gb": 16,
    "storage_gb": 512,
    "rear_mp": 13,
    "front_mp": 9,
    "battery_mah": 12450,
    "wired_w": 66,
    "weight_g": 595,
    "thickness_mm": 5.79,
    "stylus": null,
    "cellular": null,
    "os": "MagicOS 9.0.1",
    "dimming": "无 PWM 频闪",
    "cooling": "VC 均热板（总散热面积 38,773mm²）",
    "speakers": "八扬声器",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵低蓝光"
   },
   "features": [
    "165Hz 高刷大屏",
    "硅碳电池",
    "5.79mm 轻薄机身"
   ],
   "ai_features": [],
   "sources": [
    "https://technave.com/gadget/HONOR-MagicPad-3-Malaysia-release-12450mAh-battery-and-up-to-32GB-512GB-priced-at-RM2999-43842.html",
    "https://productnation.co/my/31032/honor-magicpad-3-price-malaysia",
    "https://www.honor.com/my/tablets/honor-magicpad-3/",
    "https://nanoreview.net/en/tablet/honor-magicpad-3"
   ],
   "image": "img/tablet/honor-magicpad-3.png"
  },
  {
   "id": "honor-pad-10",
   "category": "tablet",
   "brand": "Honor",
   "model": "Pad 10",
   "launch_my": null,
   "price_myr": 1899,
   "status": "在售",
   "image": "img/tablet/honor-pad-10.png",
   "price_note": "荣耀官网现价 RM1,899（8+256GB · Wi-Fi，原价 RM1,999，优惠至 1 月 31 日） / RM2,099（8+256GB · 5G，原价 RM2,199，优惠至 1 月 31 日）",
   "variants": [
    {
     "label": "8+256GB · Wi-Fi",
     "price_myr": 1899,
     "price_date": "2026-12-02",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_old": 1999,
     "promo_until": "2027-01-31"
    },
    {
     "label": "8+256GB · 5G",
     "price_myr": 2099,
     "price_date": "2026-12-02",
     "ram_gb": 8,
     "storage_gb": 256,
     "specs": {
      "cellular": true
     },
     "price_old": 2199,
     "promo_until": "2027-01-31"
    }
   ],
   "specs": {
    "display_size_in": 12.1,
    "display_type": "TFT LCD",
    "resolution": "2560×1600",
    "refresh_hz": 120,
    "brightness_nits": 500,
    "chipset": "Snapdragon 7 Gen 3",
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 8,
    "front_mp": 8,
    "battery_mah": 10100,
    "wired_w": 35,
    "weight_g": 525,
    "thickness_mm": 6.29,
    "cellular": false,
    "os": "MagicOS 9.0 (Android 15",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "六扬声器",
    "certs": "TÜV 莱茵护眼认证 · TÜV 莱茵低蓝光"
   },
   "features": [
    "六扬声器",
    "湿手触控",
    "荣耀空间音频",
    "魔法传送门 (Magic Portal)",
    "魔法环 (MagicRing)",
    "类 PC 办公体验"
   ],
   "ai_features": [
    "AI 离焦护眼显示",
    "AI 荣耀笔记",
    "AI 语音笔记同步",
    "AI 笔记助手",
    "AI 写作工具"
   ],
   "sources": [
    "https://www.honor.com/my/tablets/honor-pad-10/",
    "https://nanoreview.net/en/tablet/honor-pad-10"
   ]
  },
  {
   "id": "honor-pad-x8a",
   "category": "tablet",
   "brand": "Honor",
   "model": "Pad X8a",
   "launch_my": null,
   "price_myr": 799,
   "status": "在售",
   "image": "img/tablet/honor-pad-x8a.png",
   "price_note": "HONOR 官网标价 RM799，目前缺货",
   "variants": [
    {
     "label": "4+128GB · LTE",
     "price_myr": 799,
     "price_date": "2026-11-26",
     "ram_gb": 4,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 11,
    "display_type": "TFT LCD",
    "resolution": "1920×1200",
    "refresh_hz": 90,
    "brightness_nits": 400,
    "chipset": "Snapdragon 680（4*Cortex-A73@2.4GHz + 4*Cortex-A53@1.9GHz）",
    "antutu": 310000,
    "ram_gb": 4,
    "storage_gb": 128,
    "rear_mp": 5,
    "front_mp": 5,
    "battery_mah": 8300,
    "weight_g": 495,
    "thickness_mm": 7.25,
    "cellular": true,
    "os": "MagicOS 8.0 (Android 14",
    "dimming": null,
    "cooling": null,
    "speakers": "四扬声器",
    "certs": null
   },
   "features": [
    "四扬声器 · 荣耀 Histen",
    "电子书模式",
    "OS Turbo X",
    "智能分屏",
    "应用扩展",
    "多屏协同",
    "互联应用",
    "网络共享"
   ],
   "ai_features": [],
   "sources": [
    "https://www.honor.com/my/tablets/honor-pad-x8a/"
   ]
  },
  {
   "id": "honor-pad-x9a",
   "category": "tablet",
   "brand": "Honor",
   "model": "Pad X9a",
   "launch_my": null,
   "price_myr": 1199,
   "status": "在售",
   "image": "img/tablet/honor-pad-x9a.png",
   "price_note": "荣耀官网现价 RM1,499（8+128GB） / RM1,199（8+256GB · LTE，原价 RM1,699，优惠至 1 月 31 日）",
   "variants": [
    {
     "label": "8+128GB",
     "price_myr": 1499,
     "price_date": "2026-09-14",
     "ram_gb": 8,
     "storage_gb": 128
    },
    {
     "label": "8+256GB · LTE",
     "price_myr": 1199,
     "price_date": "2026-12-02",
     "ram_gb": 8,
     "storage_gb": 256,
     "specs": {
      "weight_g": 475,
      "cellular": true
     },
     "price_old": 1699,
     "promo_until": "2027-01-31"
    }
   ],
   "specs": {
    "display_size_in": 11.5,
    "display_type": "LCD",
    "resolution": "2508×1504",
    "refresh_hz": 120,
    "brightness_nits": 400,
    "chipset": "Snapdragon 685",
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 8,
    "front_mp": 5,
    "battery_mah": 8300,
    "wired_w": 35,
    "weight_g": 480,
    "thickness_mm": 6.77,
    "cellular": false,
    "os": "MagicOS 9.0 (Android 15",
    "dimming": null,
    "cooling": null,
    "speakers": "四扬声器",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵低蓝光"
   },
   "features": [
    "四扬声器 · 200% 音量",
    "自研人声增强算法",
    "双环闪砂设计",
    "多屏协同",
    "信息共享",
    "平板版 Google 儿童空间",
    "四扬声器"
   ],
   "ai_features": [
    "AI 助手"
   ],
   "sources": [
    "https://www.honor.com/my/tablets/honor-pad-x9a/",
    "https://nanoreview.net/en/tablet/honor-pad-x9a"
   ]
  },
  {
   "id": "huawei-matepad-11-5-2025",
   "category": "tablet",
   "brand": "Huawei",
   "model": "MatePad 11.5 2025",
   "launch_my": null,
   "price_myr": 1299,
   "status": "在售",
   "image": "img/tablet/huawei-matepad-11-5-2025.png",
   "price_note": "华为官网限时价 8+128GB RM1,299（原价 RM1,599），至 1 月 31 日",
   "variants": [
    {
     "label": "8+128GB",
     "price_myr": 1299,
     "price_date": "2026-12-25",
     "ram_gb": 8,
     "storage_gb": 128,
     "price_old": 1599,
     "promo_until": "2027-01-31"
    }
   ],
   "specs": {
    "display_size_in": 11.5,
    "display_type": "TFT LCD",
    "resolution": "2456×1600",
    "refresh_hz": 120,
    "brightness_nits": 600,
    "chipset": "Kirin T82B",
    "ram_gb": 8,
    "storage_gb": 128,
    "rear_mp": 13,
    "front_mp": 8,
    "battery_mah": 10100,
    "wired_w": 40,
    "weight_g": 515,
    "thickness_mm": 6.1,
    "cellular": false,
    "os": "HarmonyOS 4.3",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "四扬声器",
    "certs": "TÜV 莱茵圆偏振光护眼"
   },
   "features": [
    "四扬声器 · 华为 Histen 9.0",
    "华为备忘录",
    "PC 级 WPS Office",
    "资源中心",
    "魔法备忘录",
    "一键分屏",
    "笔记回放",
    "无缝共享",
    "悬浮窗",
    "超级中枢 (SuperHub)"
   ],
   "ai_features": [
    "AI 手写增强"
   ],
   "sources": [
    "https://consumer.huawei.com/my/tablets/matepad-11-5-2025/"
   ]
  },
  {
   "id": "huawei-matepad-11-5-2025-papermatte-edition",
   "category": "tablet",
   "brand": "Huawei",
   "model": "MatePad 11.5 2025 PaperMatte Edition",
   "launch_my": null,
   "price_myr": 1599,
   "status": "在售",
   "image": "img/tablet/huawei-matepad-11-5-2025-papermatte-edition.png",
   "price_note": "华为官网限时价 8+256GB RM1,599（原价 RM1,899），至 1 月 31 日",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1599,
     "price_date": "2026-12-25",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_old": 1899,
     "promo_until": "2027-01-31"
    }
   ],
   "specs": {
    "display_size_in": 11.5,
    "display_type": "TFT LCD",
    "resolution": "2456×1600",
    "refresh_hz": 120,
    "brightness_nits": 600,
    "chipset": "Kirin T82B",
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 13,
    "front_mp": 8,
    "battery_mah": 10100,
    "wired_w": 40,
    "weight_g": 515,
    "thickness_mm": 6.1,
    "cellular": false,
    "os": "HarmonyOS 4.3",
    "dimming": null,
    "cooling": null,
    "speakers": "四扬声器",
    "certs": "SGS 低视觉疲劳认证 · TÜV 莱茵无频闪 · TÜV 莱茵低蓝光 · TÜV 莱茵无反射"
   },
   "features": [
    "四扬声器 · 华为 Histen 9.0",
    "华为备忘录",
    "PC 级 WPS Office",
    "资源中心",
    "魔法备忘录",
    "一键分屏",
    "笔记回放",
    "无缝共享",
    "悬浮窗",
    "超级中枢 (SuperHub)"
   ],
   "ai_features": [
    "AI 手写增强"
   ],
   "sources": [
    "https://consumer.huawei.com/my/tablets/matepad-11-5-papermatte-edition/"
   ]
  },
  {
   "id": "huawei-matepad-12-x-papermatte-edition",
   "category": "tablet",
   "brand": "Huawei",
   "model": "MatePad 12 X PaperMatte Edition",
   "launch_my": null,
   "price_myr": 2199,
   "status": "在售",
   "image": "img/tablet/huawei-matepad-12-x-papermatte-edition.png",
   "price_note": "华为官网限时价 12+256GB RM2,199（原价 RM2,499），至 1 月 31 日",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 2199,
     "price_date": "2026-12-31",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_old": 2499,
     "promo_until": "2027-01-31"
    }
   ],
   "specs": {
    "display_size_in": 12,
    "display_type": "IPS",
    "resolution": "2800×1840",
    "refresh_hz": 144,
    "brightness_nits": 1000,
    "chipset": "Kirin T92B",
    "ram_gb": 12,
    "storage_gb": 256,
    "rear_mp": 50,
    "front_mp": 8,
    "battery_mah": 10100,
    "wired_w": 66,
    "weight_g": 555,
    "thickness_mm": 5.9,
    "cellular": false,
    "os": "HarmonyOS 4.3",
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "六扬声器",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵低蓝光"
   },
   "features": [
    "六扬声器 · 华为 SOUND",
    "资源中心",
    "GoPaint 应用"
   ],
   "ai_features": [
    "AI 手写增强"
   ],
   "sources": [
    "https://nanoreview.net/en/tablet/huawei-matepad-12-x"
   ]
  },
  {
   "id": "huawei-matepad-se-11",
   "category": "tablet",
   "brand": "Huawei",
   "model": "MatePad SE 11\"",
   "launch_my": null,
   "price_myr": 899,
   "status": "在售",
   "image": "img/tablet/huawei-matepad-se-11.png",
   "price_note": "华为官网限时价：4+128GB RM899（原价 RM1,099）至 1 月 31 日；8+128GB 目前未在官网列出（原价 RM1,299，此前优惠价 RM1,199 已结束）",
   "variants": [
    {
     "label": "4+128GB · Wi-Fi",
     "price_myr": 899,
     "price_old": 1099,
     "price_date": "2026-12-31",
     "ram_gb": 4,
     "storage_gb": 128,
     "promo_until": "2027-01-31"
    },
    {
     "label": "8+128GB · Wi-Fi",
     "price_myr": 1299,
     "price_date": "2027-01-01",
     "ram_gb": 8,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 11,
    "display_type": "TFT LCD",
    "resolution": "1920×1200",
    "brightness_nits": 400,
    "chipset": "Snapdragon 685",
    "antutu": 330000,
    "ram_gb": 8,
    "storage_gb": 128,
    "rear_mp": 8,
    "front_mp": 5,
    "battery_mah": 7700,
    "weight_g": 475,
    "thickness_mm": 6.9,
    "cellular": false,
    "os": "HarmonyOS 2.0",
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "四扬声器",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵低蓝光"
   },
   "features": [
    "四扬声器 · 华为 Histen 9.0",
    "多屏协同",
    "多窗口",
    "儿童空间",
    "四扬声器"
   ],
   "ai_features": [],
   "sources": [
    "https://consumer.huawei.com/my/tablets/matepad-se-11/",
    "https://nanoreview.net/en/tablet/huawei-matepad-se-11"
   ]
  },
  {
   "id": "huawei-matepad-pro-12",
   "category": "tablet",
   "brand": "Huawei",
   "model": "MatePad Pro 12 (2026)",
   "launch_my": "2027-01-01",
   "price_myr": 5499,
   "status": "在售",
   "image": "img/tablet/huawei-matepad-pro-12.png",
   "price_note": "1 月 1 日起在华为官网开卖：12+512GB 柔光版（附键盘）RM5,499；12+256GB 未在大马官网列出",
   "variants": [
    {
     "label": "12+256GB",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_myr": null,
     "price_date": "2026-12-31"
    },
    {
     "label": "12+512GB",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_myr": 5499,
     "price_date": "2026-12-31"
    }
   ],
   "specs": {
    "display_size_in": 12,
    "display_type": "柔性 OLED 柔光屏 (PaperMatte)",
    "resolution": "3036×1952",
    "refresh_hz": 144,
    "brightness_nits": 1600,
    "chipset": "Kirin T93A",
    "ram_gb": 12,
    "storage_gb": 512,
    "rear_mp": 50,
    "front_mp": 12,
    "battery_mah": 10400,
    "wired_w": 66,
    "weight_g": 454,
    "thickness_mm": 4.7,
    "stylus": "M-Pencil Pro",
    "cellular": false,
    "os": "HarmonyOS 4.3",
    "dimming": null,
    "cooling": "7.2W 集中散热系统",
    "speakers": "四扬声器",
    "certs": "TÜV 莱茵全护眼显示 5.0 · SGS 低视觉疲劳 A+ 3.0"
   },
   "features": [
    "仅 4.7mm 厚、454g，全金属一体机身",
    "40W 有线反向充电",
    "GoPaint 绘画（3D 油画、泼溅、流畅笔刷）",
    "华为备忘录",
    "空中鼠标模式（触控笔翻页）",
    "智能天线 2.0（四 Wi-Fi 天线）",
    "华为 SOUND 四扬声器分频系统",
    "可选配 HUAWEI Glide Keyboard 键盘"
   ],
   "ai_features": [
    "PC 级 WPS Office AI",
    "AI 语音转文字（区分说话人）",
    "AI 辅导 (AI Tutor)",
    "触控笔 AI 键唤起 Celia"
   ],
   "sources": [
    "https://consumer.huawei.com/my/offer/tablets/matepad-pro-12-buy/",
    "https://consumer.huawei.com/my/tablets/matepad-pro-12/specs/",
    "https://consumer.huawei.com/my/tablets/matepad-pro-12/",
    "https://www.notebookcheck.net/Ultra-thin-tablet-with-a-brilliant-OLED-Huawei-MatePad-Pro-12-2026-review.1468363.0.html"
   ]
  },
  {
   "id": "infinix-xpad-30e",
   "category": "tablet",
   "brand": "Infinix",
   "model": "XPAD 30E",
   "launch_my": null,
   "price_myr": 699,
   "status": "在售",
   "image": "img/tablet/infinix-xpad-30e.png",
   "price_note": "Infinix 佳节优惠价 RM699（4+128GB），2026 年 12 月 12 日至 2027 年 1 月 9 日，Infinix 品牌店与 Shopee / TikTok Shop 官方店",
   "variants": [
    {
     "label": "4+128GB",
     "price_myr": 699,
     "price_old": 899,
     "price_date": "2026-12-23",
     "ram_gb": 4,
     "storage_gb": 128,
     "promo_until": "2027-01-09"
    },
    {
     "label": "8+256GB",
     "price_myr": 1159,
     "price_old": null,
     "price_date": "2026-12-24",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 11,
    "display_type": "IPS LCD",
    "resolution": "1920×1200",
    "refresh_hz": 60,
    "brightness_nits": 440,
    "chipset": "Helio G80",
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 8,
    "front_mp": 5,
    "battery_mah": 7200,
    "wired_w": 10,
    "weight_g": 498,
    "thickness_mm": 7.9,
    "cellular": true,
    "os": "Android 15",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": "TÜV 莱茵低蓝光"
   },
   "features": [
    "3.5mm 耳机孔",
    "触控采样率 120Hz",
    "12 万+ 高级资源",
    "多设备协同",
    "Infinix 学习桌 (EduDesk)",
    "Google 教育"
   ],
   "ai_features": [
    "AI 一键辅导",
    "AI 屏幕识别"
   ],
   "sources": [
    "https://productnation.co/my/32476/infinix-christmas-gift-deals-malaysia-373M/",
    "https://www.lazada.com.my/products/pdp-i14904838671.html"
   ]
  },
  {
   "id": "infinix-xpad-edge",
   "category": "tablet",
   "brand": "Infinix",
   "model": "XPAD Edge",
   "launch_my": null,
   "price_myr": 1499,
   "status": "在售",
   "image": "img/tablet/infinix-xpad-edge.png",
   "price_note": "Infinix 佳节优惠价 RM1,499（8+256GB），2026 年 12 月 12 日至 2027 年 1 月 9 日，Infinix 品牌店与 Shopee / TikTok Shop 官方店",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1499,
     "price_old": 1689,
     "price_date": "2026-12-23",
     "ram_gb": 8,
     "storage_gb": 256,
     "promo_until": "2027-01-09"
    }
   ],
   "specs": {
    "display_size_in": 13.2,
    "display_type": "IPS",
    "resolution": "2400×1600",
    "refresh_hz": 60,
    "brightness_nits": 400,
    "chipset": "Snapdragon 685",
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 8,
    "front_mp": 8,
    "battery_mah": 8000,
    "wired_w": 18,
    "weight_g": 588,
    "thickness_mm": 6.19,
    "cellular": true,
    "os": "Android 15",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "四扬声器 · DTS",
    "预装 WPS Office",
    "电脑无线副屏",
    "手机投屏",
    "通用剪贴板",
    "无缝文件共享",
    "平行视窗",
    "分屏",
    "拖放",
    "预装剪映 CapCut",
    "Infinix 学习中心"
   ],
   "ai_features": [
    "Infinix AI",
    "Folax 个人语音助手",
    "AI 翻译",
    "AI 屏幕识别",
    "AI 摘要",
    "AI 写作",
    "AI 艺术创作"
   ],
   "sources": [
    "https://productnation.co/my/32476/infinix-christmas-gift-deals-malaysia-373M/",
    "https://www.lazada.com.my/products/pdp-i4803645756.html"
   ]
  },
  {
   "id": "infinix-xpad-gt",
   "category": "tablet",
   "brand": "Infinix",
   "model": "XPAD GT",
   "launch_my": null,
   "price_myr": 1899,
   "status": "在售",
   "price_note": "Infinix Lazada 官方店售价（12 月 24 日查，不含平台优惠）",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1899,
     "price_old": null,
     "price_date": "2026-12-24",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 13,
    "resolution": "2880×1840",
    "refresh_hz": 144,
    "chipset": "Snapdragon 888",
    "ram_gb": 8,
    "storage_gb": 256,
    "battery_mah": 10000,
    "wired_w": 33,
    "thickness_mm": 6.5,
    "cellular": false,
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "八扬声器 · DTS",
    "Infinix AI"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lazada.com.my/products/pdp-i4610681197.html"
   ],
   "image": "img/tablet/infinix-xpad-gt.png"
  },
  {
   "id": "nubia-pad-pro",
   "category": "tablet",
   "brand": "nubia",
   "model": "nubia Pad Pro",
   "launch_my": null,
   "price_myr": 1499,
   "status": "在售",
   "image": "img/tablet/nubia-pad-pro.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1499,
     "price_old": 2399,
     "price_date": "2026-01-21",
     "ram_gb": 8,
     "storage_gb": 256
    },
    {
     "label": "16+512GB",
     "price_myr": 1999,
     "price_old": 3099,
     "price_date": "2026-01-21",
     "ram_gb": 16,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 10.9,
    "display_type": "TFT",
    "resolution": "2880×1800",
    "refresh_hz": 144,
    "chipset": "Snapdragon 8 Gen 3",
    "ram_gb": 16,
    "storage_gb": 512,
    "rear_mp": 13,
    "front_mp": 20,
    "battery_mah": 10100,
    "wired_w": 66,
    "weight_g": 523,
    "thickness_mm": 7.3,
    "os": "MyOS15.0",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "四扬声器 · DTS:X Ultra",
    "星云性能调度引擎",
    "4K 超清智能投屏",
    "3 麦阵列降噪",
    "840Hz 瞬时触控采样率",
    "NFC（标签）"
   ],
   "ai_features": [
    "AI 魔术橡皮擦",
    "AI 天空"
   ],
   "sources": []
  },
  {
   "id": "oneplus-pad-3",
   "category": "tablet",
   "brand": "OnePlus",
   "model": "Pad 3",
   "launch_my": null,
   "price_myr": null,
   "status": "在售",
   "price_note": "OnePlus 马来西亚官网有售（Buy now），官方未公布售价",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": null,
     "price_date": "2026-01-09",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "16+512GB",
     "price_myr": null,
     "price_date": "2026-01-09",
     "ram_gb": 16,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 13.2,
    "display_type": "LCD",
    "resolution": "3392×2400",
    "refresh_hz": 144,
    "brightness_nits": 900,
    "chipset": "Snapdragon 8 Elite (Gen 4)",
    "ram_gb": 16,
    "storage_gb": 512,
    "rear_mp": 13,
    "front_mp": 8,
    "battery_mah": 12140,
    "wired_w": 80,
    "weight_g": 675,
    "thickness_mm": 5.97,
    "dimming": null,
    "cooling": null,
    "speakers": "八扬声器",
    "certs": null
   },
   "features": [
    "八扬声器",
    "铝合金一体机身"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/tablet/oneplus-pad-3",
    "https://www.oneplus.com/my/oneplus-pad-3"
   ],
   "image": "img/tablet/oneplus-pad-3.png"
  },
  {
   "id": "oneplus-pad-go-2",
   "category": "tablet",
   "brand": "OnePlus",
   "model": "Pad Go 2",
   "launch_my": "2025-12",
   "price_myr": null,
   "status": "在售",
   "image": "img/tablet/oneplus-pad-go-2.png",
   "price_note": "OnePlus 马来西亚官网有售（Buy now），官方未公布售价",
   "specs": {
    "display_size_in": 12.1,
    "display_type": "LCD",
    "resolution": "2800×1980",
    "refresh_hz": 120,
    "brightness_nits": 900,
    "chipset": "Dimensity 7300-Ultra",
    "rear_mp": 8,
    "front_mp": 8,
    "battery_mah": 10050,
    "wired_w": 33,
    "weight_g": 597,
    "thickness_mm": 6.83,
    "os": "OxygenOS 16",
    "ram_gb": null,
    "storage_gb": null,
    "dimming": null,
    "cooling": null,
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "四扬声器",
    "熄屏快记",
    "手写识别",
    "手写计算器",
    "手写增强",
    "丝滑分享",
    "屏幕镜像",
    "内容同步",
    "应用接力",
    "TÜV 南德 48 个月持久流畅认证"
   ],
   "ai_features": [
    "AI 录音",
    "AI 翻译",
    "AI 摘要",
    "AI 扬声器",
    "AI 照片编辑",
    "Google Gemini",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://nanoreview.net/en/tablet/oneplus-pad-go-2",
    "https://www.oneplus.com/my/oneplus-pad-go-2",
    "https://www.lowyat.net/2025/376581/preorders-for-oneplus-15r-pad-go-2-watch-lite",
    "https://www.croma.com/unboxed/oneplus-pad-go-2-watch-lite-launched-price-specifications"
   ]
  },
  {
   "id": "oneplus-pad-lite",
   "category": "tablet",
   "brand": "OnePlus",
   "model": "Pad Lite",
   "launch_my": null,
   "price_myr": null,
   "status": "即将上市",
   "price_note": "",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": null,
     "price_date": "2026-01-09",
     "ram_gb": 6,
     "storage_gb": 128
    },
    {
     "label": "8+128GB",
     "price_myr": null,
     "price_date": "2026-01-09",
     "ram_gb": 8,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 11,
    "display_type": "LCD",
    "resolution": "1920×1200",
    "refresh_hz": 90,
    "brightness_nits": 500,
    "chipset": "Helio G100",
    "ram_gb": 8,
    "storage_gb": 128,
    "rear_mp": 5,
    "front_mp": 5,
    "battery_mah": 9340,
    "wired_w": 33,
    "weight_g": 530,
    "thickness_mm": 7.39,
    "cellular": false,
    "os": "OxygenOS 15.0.1",
    "stylus": true,
    "dimming": null,
    "cooling": null,
    "speakers": "四扬声器",
    "certs": null
   },
   "features": [
    "四扬声器 · Hi-Res 金标",
    "与 iPhone 共享 · 双应用多任务 · 儿童模式"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/tablet/oneplus-pad-lite"
   ],
   "image": "img/tablet/oneplus-pad-lite.png"
  },
  {
   "id": "oppo-pad-3-matte-display-edition",
   "category": "tablet",
   "brand": "OPPO",
   "model": "Pad 3 Matte Display Edition",
   "launch_my": null,
   "price_myr": 1599,
   "status": "在售",
   "price_note": "OPPO 官网现价 RM1,599（8+256GB，划线价 RM1,999）；12.12 Mega Sale 原定 12 月 15 日结束，官网目前仍显示此价，未标明新截止日期",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1599,
     "price_date": "2026-12-02",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_old": 1999
    }
   ],
   "specs": {
    "display_size_in": 11.6,
    "display_type": "LCD",
    "resolution": "2800×2000",
    "refresh_hz": 144,
    "brightness_nits": 700,
    "chipset": "Dimensity 8350",
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 8,
    "front_mp": 8,
    "battery_mah": 9520,
    "wired_w": 67,
    "weight_g": 536,
    "thickness_mm": 6.29,
    "cellular": false,
    "os": "ColorOS 15.0",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "Holo Audio 2.0 音效",
    "跨设备文件管理",
    "O+ 互联",
    "无界视图多任务",
    "超频游戏体验"
   ],
   "ai_features": [
    "文档摘要",
    "AI 改写",
    "文档翻译",
    "AI 工具箱 2.0",
    "AI 回复",
    "AI 摘要",
    "AI 写作",
    "屏幕翻译",
    "AI 老照片修复",
    "AI 去反光",
    "AI 去模糊",
    "AI 清晰度增强"
   ],
   "sources": [],
   "image": "img/tablet/oppo-pad-3-matte-display-edition.png"
  },
  {
   "id": "oppo-pad-3-pro",
   "category": "tablet",
   "brand": "OPPO",
   "model": "Pad 3 Pro",
   "launch_my": null,
   "price_myr": 2499,
   "status": "在售",
   "image": "img/tablet/oppo-pad-3-pro.png",
   "price_note": "OPPO 官网商店显示已下架（12 月 14 日查），官网产品介绍页仍在",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 2499,
     "price_old": 3299,
     "price_date": "2026-08-18",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 12.1,
    "display_type": "LCD",
    "resolution": "3000×2120",
    "refresh_hz": 144,
    "brightness_nits": 900,
    "chipset": "Snapdragon 8 Gen 3",
    "antutu": 2000000,
    "ram_gb": 12,
    "storage_gb": 256,
    "rear_mp": 13,
    "front_mp": 8,
    "battery_mah": 9510,
    "wired_w": 67,
    "weight_g": 586,
    "thickness_mm": 6.49,
    "cellular": false,
    "os": "ColorOS 14.1",
    "dimming": null,
    "cooling": null,
    "speakers": "四扬声器",
    "certs": null
   },
   "features": [
    "八扬声器 · Oreality 音效",
    "通信共享",
    "内容同步",
    "拖放",
    "屏幕镜像",
    "NFC 传输智能键盘"
   ],
   "ai_features": [
    "AI 摘要",
    "AI 写作",
    "AI 语音",
    "AI 消除",
    "AI 智能抠图"
   ],
   "sources": [
    "https://nanoreview.net/en/tablet/oppo-pad-3-pro"
   ]
  },
  {
   "id": "oppo-pad-5-matte-display-edition",
   "category": "tablet",
   "brand": "OPPO",
   "model": "Pad 5 Matte Display Edition",
   "launch_my": null,
   "price_myr": 2099,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 2099,
     "price_date": "2026-09-14",
     "ram_gb": 8,
     "storage_gb": 256
    },
    {
     "label": "8+256GB · 5G",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_myr": 2199,
     "price_date": "2026-11-26"
    }
   ],
   "specs": {
    "display_size_in": 12.1,
    "display_type": "LCD",
    "resolution": "2800×1980",
    "refresh_hz": 120,
    "brightness_nits": 900,
    "chipset": "Dimensity 7300-Ultra",
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 8,
    "front_mp": 8,
    "battery_mah": 10050,
    "wired_w": 33,
    "weight_g": 599,
    "thickness_mm": 6.83,
    "cellular": false,
    "os": "ColorOS 16.0",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "四扬声器",
    "4096 级压感",
    "实时手写润色",
    "跨生态无缝连接",
    "应用快速启动与切换",
    "Flux 主屏幕"
   ],
   "ai_features": [
    "AI 笔记",
    "AI 录音摘要",
    "AI 摘要",
    "手写公式计算",
    "AI 消除"
   ],
   "sources": [],
   "image": "img/tablet/oppo-pad-5-matte-display-edition.png"
  },
  {
   "id": "oppo-pad-neo",
   "category": "tablet",
   "brand": "OPPO",
   "model": "Pad NEO",
   "launch_my": null,
   "price_myr": 1399,
   "status": "在售",
   "image": "img/tablet/oppo-pad-neo.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+128GB",
     "price_myr": 1399,
     "price_date": "2026-08-24",
     "ram_gb": 8,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 11.4,
    "display_type": "LCD",
    "resolution": "2408×1720",
    "refresh_hz": 90,
    "brightness_nits": 400,
    "chipset": "Helio G99",
    "antutu": 350000,
    "ram_gb": 8,
    "storage_gb": 128,
    "rear_mp": 8,
    "front_mp": 8,
    "battery_mah": 8000,
    "wired_w": 33,
    "weight_g": 538,
    "thickness_mm": 6.89,
    "cellular": true,
    "os": "ColorOS 13.2",
    "dimming": null,
    "cooling": null,
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "四扬声器 · 杜比全景声",
    "智能色温调节",
    "自动连接",
    "通信共享",
    "应用接力",
    "内容同步",
    "屏幕镜像",
    "特殊手势",
    "高效任务栏"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/tablet/oppo-pad-neo"
   ]
  },
  {
   "id": "oppo-pad-se",
   "category": "tablet",
   "brand": "OPPO",
   "model": "Pad SE",
   "launch_my": null,
   "price_myr": 999,
   "status": "在售",
   "image": "img/tablet/oppo-pad-se.png",
   "price_note": "",
   "variants": [
    {
     "label": "4+128GB · Wi-Fi",
     "price_myr": 999,
     "price_date": "2026-11-24",
     "ram_gb": 4,
     "storage_gb": 128
    },
    {
     "label": "4+128GB · LTE",
     "price_myr": 1199,
     "price_date": "2026-11-26",
     "ram_gb": 4,
     "storage_gb": 128,
     "specs": {
      "cellular": true
     }
    }
   ],
   "specs": {
    "display_type": "LCD",
    "resolution": "1920×1200",
    "refresh_hz": 90,
    "brightness_nits": 500,
    "chipset": "Helio G100",
    "ram_gb": 4,
    "storage_gb": 128,
    "rear_mp": 5,
    "front_mp": 5,
    "battery_mah": 9340,
    "wired_w": 33,
    "weight_g": 530,
    "thickness_mm": 7.39,
    "cellular": false,
    "os": "ColorOS 15.0.1",
    "display_size_in": 11,
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "四扬声器",
    "个性化儿童模式 · Google Gemini · 轻松互联"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "oppo-pad-se-matte-display",
   "category": "tablet",
   "brand": "OPPO",
   "model": "Pad SE Matte Display",
   "launch_my": null,
   "price_myr": 1099,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "4+128GB",
     "price_myr": 1099,
     "price_date": "2026-11-26",
     "ram_gb": 4,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_type": "LCD",
    "resolution": "1920×1200",
    "refresh_hz": 90,
    "brightness_nits": 500,
    "chipset": "Helio G100",
    "ram_gb": 4,
    "storage_gb": 128,
    "rear_mp": 5,
    "front_mp": 5,
    "battery_mah": 9340,
    "wired_w": 33,
    "weight_g": 530,
    "thickness_mm": 7.39,
    "cellular": false,
    "os": "ColorOS 15.0.1",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "四扬声器",
    "个性化儿童模式 · Google Gemini · 轻松互联"
   ],
   "ai_features": [],
   "sources": [],
   "image": "img/tablet/oppo-pad-se-matte-display.png"
  },
  {
   "id": "poco-pad",
   "category": "tablet",
   "brand": "POCO",
   "model": "Pad",
   "launch_my": null,
   "price_myr": 1399,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1399,
     "price_date": "2026-10-05",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 12.1,
    "display_type": "LCD",
    "resolution": "2560×1600",
    "refresh_hz": 120,
    "brightness_nits": 600,
    "chipset": "Snapdragon 7s Gen 2",
    "antutu": 620000,
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 8,
    "front_mp": 8,
    "battery_mah": 10000,
    "wired_w": 33,
    "weight_g": 571,
    "thickness_mm": 7.52,
    "cellular": false,
    "dimming": null,
    "cooling": null,
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵低蓝光"
   },
   "features": [
    "四扬声器 · 杜比全景声"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/tablet/xiaomi-poco-pad"
   ],
   "image": "img/tablet/poco-pad.png"
  },
  {
   "id": "poco-pad-x1",
   "category": "tablet",
   "brand": "POCO",
   "model": "Pad X1",
   "launch_my": null,
   "price_myr": 1599,
   "status": "在售",
   "image": "img/tablet/poco-pad-x1.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+512GB",
     "price_myr": 1599,
     "price_old": 1699,
     "price_date": "2026-11-26",
     "ram_gb": 8,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 11.2,
    "resolution": "3200×2136",
    "refresh_hz": 144,
    "brightness_nits": 800,
    "chipset": "Snapdragon 7 Plus Gen 3",
    "antutu": 1700000,
    "ram_gb": 8,
    "storage_gb": 512,
    "rear_mp": 13,
    "front_mp": 8,
    "battery_mah": 8850,
    "wired_w": 45,
    "weight_g": 500,
    "thickness_mm": 6.18,
    "cellular": false,
    "os": "Xiaomi HyperOS 2",
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "四扬声器 · 杜比全景声",
    "阳光模式",
    "阅读模式",
    "湿手触控技术",
    "主屏 + 2.0",
    "跨设备相机",
    "会议工具 2.0"
   ],
   "ai_features": [
    "AI 图像引擎",
    "Gemini 悬浮窗",
    "Gemini Live",
    "图像生成",
    "Gemini 扩展",
    "AI 艺术创作",
    "AI 计算器",
    "AI 写作",
    "AI 语音识别"
   ],
   "sources": [
    "https://nanoreview.net/en/tablet/xiaomi-poco-pad-x1"
   ]
  },
  {
   "id": "realme-pad-2",
   "category": "tablet",
   "brand": "realme",
   "model": "Pad 2",
   "launch_my": null,
   "price_myr": 1299,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 1299,
     "price_date": "2026-01-19",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 11.5,
    "display_type": "IPS",
    "resolution": "2000×1200",
    "refresh_hz": 120,
    "brightness_nits": 450,
    "chipset": "Helio G99",
    "antutu": 350000,
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 8,
    "front_mp": 5,
    "battery_mah": 8360,
    "wired_w": 33,
    "weight_g": 518,
    "thickness_mm": 7.2,
    "cellular": true,
    "os": "Android 13, realme UI 4.0",
    "dimming": "DC 调光",
    "cooling": null,
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "四扬声器 · 杜比全景声",
    "O1 超视觉引擎",
    "多屏协同",
    "屏幕镜像",
    "内容同步",
    "双窗口",
    "分屏",
    "灵活窗口",
    "智能侧边栏",
    "阅读模式 2.0",
    "Google 儿童空间",
    "Hi-Res 音频认证"
   ],
   "ai_features": [],
   "sources": [
    "https://www.realme.com/my/realme-pad-2"
   ],
   "image": "img/tablet/realme-pad-2.png"
  },
  {
   "id": "realme-pad-2-lite",
   "category": "tablet",
   "brand": "realme",
   "model": "Pad 2 Lite",
   "launch_my": null,
   "price_myr": 849,
   "status": "在售",
   "image": "img/tablet/realme-pad-2-lite.png",
   "price_note": "",
   "variants": [
    {
     "label": "4+128GB",
     "price_myr": 849,
     "price_date": "2026-01-19",
     "ram_gb": 4,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 10.95,
    "display_type": "IPS",
    "resolution": "1920×1200",
    "refresh_hz": 90,
    "brightness_nits": 450,
    "chipset": "Helio G99",
    "antutu": 420000,
    "ram_gb": 4,
    "storage_gb": 128,
    "rear_mp": 8,
    "front_mp": 5,
    "battery_mah": 8300,
    "wired_w": 15,
    "weight_g": 525,
    "thickness_mm": 8.32,
    "cellular": true,
    "os": "Android 14, realme UI 5.0",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "四扬声器 · Oreality 音效",
    "全新控制中心",
    "全色温调节",
    "分屏",
    "护眼模式",
    "阅读模式 2.0",
    "阳光模式",
    "深色模式"
   ],
   "ai_features": [
    "AI 护眼",
    "AI 加速引擎"
   ],
   "sources": []
  },
  {
   "id": "realme-pad-x",
   "category": "tablet",
   "brand": "realme",
   "model": "Pad X",
   "launch_my": null,
   "price_myr": 1699,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 1699,
     "price_date": "2026-01-09",
     "ram_gb": 6,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 10.95,
    "display_type": "LCD",
    "resolution": "2000×1200",
    "brightness_nits": 450,
    "chipset": "Snapdragon 695",
    "antutu": 400000,
    "ram_gb": 6,
    "storage_gb": 128,
    "rear_mp": 13,
    "front_mp": 8,
    "battery_mah": 8340,
    "wired_w": 33,
    "weight_g": 506,
    "thickness_mm": 7.1,
    "cellular": true,
    "os": "Android 12",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "四扬声器 · 杜比全景声",
    "多屏协同 · 阅读模式 · Google 儿童空间"
   ],
   "ai_features": [],
   "sources": [],
   "image": "img/tablet/realme-pad-x.png"
  },
  {
   "id": "realme-pad3",
   "category": "tablet",
   "brand": "realme",
   "model": "Pad3",
   "launch_my": null,
   "price_myr": 1699,
   "status": "在售",
   "image": "img/tablet/realme-pad3.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB · 5G",
     "price_myr": 1699,
     "price_date": "2026-05-08",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 11.61,
    "resolution": "2800×2000",
    "refresh_hz": 120,
    "brightness_nits": 550,
    "chipset": "Dimensity 7300-Max",
    "antutu": 1000000,
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 8,
    "front_mp": 8,
    "battery_mah": 12200,
    "wired_w": 45,
    "weight_g": 578,
    "thickness_mm": 6.6,
    "cellular": true,
    "dimming": null,
    "cooling": null,
    "speakers": "四扬声器",
    "certs": null
   },
   "features": [
    "四扬声器",
    "书本视图显示",
    "睡眠模式"
   ],
   "ai_features": [
    "AI 录音摘要",
    "圈选即搜 (Circle to Search)",
    "Google Gemini",
    "AI 文档"
   ],
   "sources": [
    "https://www.realme.com/my/realme-pad-3",
    "https://nanoreview.net/en/tablet/realme-pad-3"
   ]
  },
  {
   "id": "redmagic-astra",
   "category": "tablet",
   "brand": "RedMagic",
   "model": "REDMAGIC Astra",
   "launch_my": null,
   "price_myr": 2349,
   "status": "在售",
   "image": "img/tablet/redmagic-astra.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 2349,
     "price_old": 3399,
     "price_date": "2026-01-12",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "16+512GB",
     "price_myr": 3049,
     "price_old": 4199,
     "price_date": "2026-01-12",
     "ram_gb": 16,
     "storage_gb": 512
    },
    {
     "label": "24+1TB",
     "price_myr": 3949,
     "price_old": 5199,
     "price_date": "2026-01-12",
     "ram_gb": 24,
     "storage_gb": 1024
    }
   ],
   "specs": {
    "display_size_in": 9.06,
    "display_type": "OLED",
    "resolution": "2400×1504",
    "refresh_hz": 165,
    "brightness_nits": 1600,
    "chipset": "Snapdragon 8 Elite (Gen 4)",
    "ram_gb": 24,
    "storage_gb": 1024,
    "rear_mp": 13,
    "front_mp": 9,
    "battery_mah": 8200,
    "wired_w": 80,
    "weight_g": 370,
    "thickness_mm": 6.9,
    "os": "REDMAGIC OS 10.5 Based on Android 15.0",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "DTS:X Ultra · 双 1620 立体声扬声器",
    "触控采样率最高 2000Hz",
    "多指 240Hz 触控",
    "RGB 灯效",
    "魔法键",
    "IP54 · SGS 护眼显示认证"
   ],
   "ai_features": [
    "AI 算法",
    "Google Gemini"
   ],
   "sources": []
  },
  {
   "id": "redmagic-nova",
   "category": "tablet",
   "brand": "RedMagic",
   "model": "REDMAGIC Nova",
   "launch_my": null,
   "price_myr": 2699,
   "status": "在售",
   "image": "img/tablet/redmagic-nova.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 2699,
     "price_old": 3199,
     "price_date": "2026-01-12",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "16+512GB",
     "price_myr": 3499,
     "price_old": 3999,
     "price_date": "2026-01-12",
     "ram_gb": 16,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 10.9,
    "resolution": "2880×1800",
    "refresh_hz": 144,
    "brightness_nits": 550,
    "chipset": "Snapdragon 8 Gen 3-LEADING VERSION",
    "ram_gb": 16,
    "storage_gb": 512,
    "rear_mp": 50,
    "front_mp": 20,
    "battery_mah": 10100,
    "wired_w": 80,
    "weight_g": 530,
    "thickness_mm": 7.3,
    "cellular": false,
    "os": "REDMAGIC OS 9.5",
    "dimming": null,
    "cooling": "内置主动散热风扇",
    "speakers": "四扬声器",
    "certs": null
   },
   "features": [
    "四扬声器 · DTS:X Ultra",
    "大型游戏流畅帧率",
    "瞬时触控采样率最高 840Hz",
    "SGS 低蓝光护眼认证"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/tablet/zte-nubia-red-magic-nova"
   ]
  },
  {
   "id": "redmi-pad-2",
   "category": "tablet",
   "brand": "Redmi",
   "model": "Pad 2",
   "launch_my": null,
   "price_myr": 899,
   "status": "在售",
   "image": "img/tablet/redmi-pad-2.png",
   "price_note": "mi.com 官网现价 RM899（4+128GB） / RM999（4+128GB · 4G） / RM999（4+256GB） / RM1,099（4+256GB · 4G） / RM999（8+256GB） / RM1,199（8+256GB · 4G）；8+256GB（Wi-Fi）石墨灰仍标 RM1,099",
   "variants": [
    {
     "label": "4+128GB",
     "price_myr": 899,
     "price_date": "2027-01-02",
     "ram_gb": 4,
     "storage_gb": 128
    },
    {
     "label": "4+128GB · 4G",
     "price_myr": 999,
     "price_date": "2027-01-02",
     "ram_gb": 4,
     "storage_gb": 128,
     "specs": {
      "weight_g": 519,
      "cellular": true
     }
    },
    {
     "label": "4+256GB",
     "price_myr": 999,
     "price_date": "2026-11-26",
     "ram_gb": 4,
     "storage_gb": 256
    },
    {
     "label": "4+256GB · 4G",
     "price_myr": 1099,
     "price_date": "2026-11-26",
     "ram_gb": 4,
     "storage_gb": 256,
     "specs": {
      "weight_g": 519,
      "cellular": true
     }
    },
    {
     "label": "8+256GB",
     "price_myr": 999,
     "price_date": "2026-12-18",
     "ram_gb": 8,
     "storage_gb": 256
    },
    {
     "label": "8+256GB · 4G",
     "price_myr": 1199,
     "price_date": "2026-09-14",
     "ram_gb": 8,
     "storage_gb": 256,
     "specs": {
      "weight_g": 519,
      "cellular": true
     }
    }
   ],
   "specs": {
    "display_size_in": 11,
    "resolution": "2560×1600",
    "refresh_hz": 90,
    "brightness_nits": 600,
    "chipset": "Helio G100-Ultra",
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 8,
    "front_mp": 5,
    "battery_mah": 9000,
    "wired_w": 18,
    "weight_g": 510,
    "thickness_mm": 7.36,
    "cellular": false,
    "stylus": true,
    "os": "Xiaomi HyperOS 2",
    "dimming": "PWM 14999Hz",
    "cooling": null,
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵低蓝光"
   },
   "features": [
    "四扬声器 · 杜比全景声",
    "湿手触控技术",
    "阅读模式",
    "通话同步",
    "网络同步",
    "共享剪贴板",
    "预装 bekids 涂色应用"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/tablet/xiaomi-redmi-pad",
    "https://www.mi.com/my/product/redmi-pad-2/buy/"
   ]
  },
  {
   "id": "redmi-pad-pro",
   "category": "tablet",
   "brand": "Redmi",
   "model": "Pad Pro",
   "launch_my": null,
   "price_myr": 1099,
   "status": "在售",
   "image": "img/tablet/redmi-pad-pro.png",
   "price_note": "",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 1099,
     "price_date": "2026-05-04",
     "ram_gb": 6,
     "storage_gb": 128
    },
    {
     "label": "8+256GB · 5G",
     "price_myr": 1799,
     "price_date": "2026-11-26",
     "ram_gb": 8,
     "storage_gb": 256,
     "specs": {
      "display_type": "IPS",
      "antutu": 600000,
      "weight_g": 566,
      "cellular": true
     }
    }
   ],
   "specs": {
    "display_size_in": 12.1,
    "display_type": "LCD",
    "resolution": "2560×1600",
    "refresh_hz": 120,
    "brightness_nits": 600,
    "chipset": "Snapdragon 7s Gen 2",
    "antutu": 620000,
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 8,
    "front_mp": 8,
    "battery_mah": 10000,
    "wired_w": 33,
    "weight_g": 571,
    "thickness_mm": 7.52,
    "cellular": false,
    "os": "Xiaomi HyperOS, Android U",
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "四扬声器 · 杜比全景声",
    "自适应色彩",
    "自适应阅读模式",
    "网络同步",
    "主屏 +",
    "共享剪贴板",
    "跨设备笔记与照片",
    "小米互联"
   ],
   "ai_features": [],
   "sources": [
    "https://www.mi.com/my/product/redmi-pad-pro-5g/specs/",
    "https://nanoreview.net/en/tablet/xiaomi-redmi-pad-pro"
   ]
  },
  {
   "id": "redmi-pad-se-8-7",
   "category": "tablet",
   "brand": "Redmi",
   "model": "Pad SE 8.7",
   "launch_my": null,
   "price_myr": 599,
   "status": "在售",
   "image": "img/tablet/redmi-pad-se-8-7.png",
   "price_note": "",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 599,
     "price_date": "2026-10-05",
     "ram_gb": 6,
     "storage_gb": 128
    },
    {
     "label": "4+64GB · 4G",
     "price_myr": 599,
     "price_date": "2026-05-04",
     "ram_gb": 4,
     "storage_gb": 64,
     "specs": {
      "weight_g": 375,
      "cellular": true
     }
    },
    {
     "label": "6+128GB · 4G",
     "price_myr": 699,
     "price_date": "2026-05-04",
     "ram_gb": 6,
     "storage_gb": 128,
     "specs": {
      "weight_g": 375,
      "cellular": true
     }
    }
   ],
   "specs": {
    "display_size_in": 8.7,
    "display_type": "LCD",
    "resolution": "1340×800",
    "refresh_hz": 90,
    "brightness_nits": 600,
    "chipset": "Helio G85",
    "ram_gb": 6,
    "storage_gb": 128,
    "rear_mp": 8,
    "front_mp": 5,
    "battery_mah": 6650,
    "wired_w": 18,
    "weight_g": 373,
    "thickness_mm": 8.8,
    "cellular": false,
    "antutu": 260000,
    "os": "Xiaomi HyperOS, Android U",
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵低蓝光"
   },
   "features": [
    "双扬声器 · 杜比全景声",
    "阅读模式"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/tablet/xiaomi-redmi-pad-se-8-7"
   ]
  },
  {
   "id": "samsung-galaxy-tab-a11",
   "category": "tablet",
   "brand": "Samsung",
   "model": "Galaxy Tab A11",
   "launch_my": null,
   "price_myr": 899,
   "status": "在售",
   "image": "img/tablet/samsung-galaxy-tab-a11.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+128GB",
     "price_myr": 899,
     "price_date": "2026-09-14",
     "ram_gb": 8,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 8.7,
    "display_type": "TFT",
    "resolution": "1340×800",
    "refresh_hz": 90,
    "ram_gb": 8,
    "storage_gb": 128,
    "rear_mp": 8,
    "front_mp": 5,
    "battery_mah": 5100,
    "weight_g": 335,
    "thickness_mm": 8,
    "cellular": false,
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "3.5mm 立体声 · 双扬声器"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/tablet/samsung-galaxy-tab-a11"
   ]
  },
  {
   "id": "samsung-galaxy-tab-a11-lte-8-7",
   "category": "tablet",
   "brand": "Samsung",
   "model": "Galaxy Tab A11 (LTE, 8.7\")",
   "launch_my": null,
   "price_myr": 999,
   "status": "在售",
   "image": "img/tablet/samsung-galaxy-tab-a11-lte-8-7.png",
   "price_note": "",
   "variants": [
    {
     "label": "8+128GB",
     "price_myr": 999,
     "price_date": "2026-09-14",
     "ram_gb": 8,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 8.7,
    "display_type": "TFT",
    "resolution": "1340×800",
    "refresh_hz": 90,
    "ram_gb": 8,
    "storage_gb": 128,
    "rear_mp": 8,
    "front_mp": 5,
    "battery_mah": 5100,
    "weight_g": 337,
    "thickness_mm": 8,
    "cellular": true,
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "3.5mm 立体声 · 双扬声器"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/tablet/samsung-galaxy-tab-a11"
   ]
  },
  {
   "id": "samsung-galaxy-tab-a11plus",
   "category": "tablet",
   "brand": "Samsung",
   "model": "Galaxy Tab A11+",
   "launch_my": null,
   "price_myr": 1299,
   "status": "在售",
   "image": "img/tablet/samsung-galaxy-tab-a11plus.png",
   "price_note": "",
   "variants": [
    {
     "label": "6+128GB",
     "price_myr": 1299,
     "price_date": "2026-09-14",
     "ram_gb": 6,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 11,
    "display_type": "TFT",
    "resolution": "1920×1200",
    "refresh_hz": 90,
    "ram_gb": 6,
    "storage_gb": 128,
    "rear_mp": 8,
    "front_mp": 5,
    "battery_mah": 7040,
    "wired_w": 25,
    "weight_g": 477,
    "thickness_mm": 6.9,
    "cellular": false,
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "3.5mm 立体声 · 四扬声器",
    "3D 立体声"
   ],
   "ai_features": [
    "Google Gemini"
   ],
   "sources": [
    "https://nanoreview.net/en/tablet/samsung-galaxy-tab-a11-plus"
   ]
  },
  {
   "id": "samsung-galaxy-tab-s10-fe",
   "category": "tablet",
   "brand": "Samsung",
   "model": "Galaxy Tab S10 FE",
   "launch_my": null,
   "price_myr": 2399,
   "status": "在售",
   "image": "img/tablet/samsung-galaxy-tab-s10-fe.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB · Wi-Fi",
     "price_myr": 2399,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+256GB · 5G",
     "price_myr": 2899,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 256,
     "specs": {
      "cellular": true
     }
    }
   ],
   "specs": {
    "display_size_in": 10.9,
    "display_type": "LCD",
    "refresh_hz": 90,
    "brightness_nits": 800,
    "chipset": "Exynos 1580",
    "ram_gb": 12,
    "storage_gb": 256,
    "rear_mp": 13,
    "front_mp": 12,
    "battery_mah": 8000,
    "wired_w": 45,
    "weight_g": 500,
    "thickness_mm": 6,
    "cellular": false,
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "圈选即搜 · Gemini",
    "IP68"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/tablet/samsung-galaxy-tab-s10-fe-2025"
   ]
  },
  {
   "id": "samsung-galaxy-tab-s10-feplus",
   "category": "tablet",
   "brand": "Samsung",
   "model": "Galaxy Tab S10 FE+",
   "launch_my": null,
   "price_myr": 2999,
   "status": "在售",
   "image": "img/tablet/samsung-galaxy-tab-s10-feplus.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB · Wi-Fi",
     "price_myr": 2999,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 256
    },
    {
     "label": "12+256GB · 5G",
     "price_myr": 3499,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 256,
     "specs": {
      "cellular": true
     }
    }
   ],
   "specs": {
    "display_size_in": 13.1,
    "display_type": "LCD",
    "refresh_hz": 90,
    "brightness_nits": 800,
    "chipset": "Exynos 1580",
    "ram_gb": 12,
    "storage_gb": 256,
    "rear_mp": 13,
    "front_mp": 12,
    "battery_mah": 10090,
    "wired_w": 45,
    "weight_g": 668,
    "thickness_mm": 6,
    "cellular": false,
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "圈选即搜 · Gemini · Luma",
    "预装 Goodnotes、Clip Studio Paint 等创作应用",
    "IP68"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/tablet/samsung-galaxy-tab-s10-fe"
   ]
  },
  {
   "id": "samsung-galaxy-tab-s10-lite",
   "category": "tablet",
   "brand": "Samsung",
   "model": "Galaxy Tab S10 Lite",
   "launch_my": null,
   "price_myr": 1649,
   "status": "在售",
   "image": "img/tablet/samsung-galaxy-tab-s10-lite.png",
   "price_note": "",
   "variants": [
    {
     "label": "6+128GB · Wi-Fi",
     "price_myr": 1649,
     "price_date": "2026-09-14",
     "ram_gb": 6,
     "storage_gb": 128
    },
    {
     "label": "6+128GB · 5G",
     "price_myr": 1949,
     "price_date": "2026-09-14",
     "ram_gb": 6,
     "storage_gb": 128,
     "specs": {
      "cellular": true
     }
    }
   ],
   "specs": {
    "display_size_in": 10.9,
    "display_type": "TFT",
    "resolution": "2112×1320",
    "refresh_hz": 90,
    "ram_gb": 6,
    "storage_gb": 128,
    "rear_mp": 8,
    "front_mp": 5,
    "battery_mah": 8000,
    "wired_w": 25,
    "weight_g": 524,
    "thickness_mm": 6.6,
    "cellular": false,
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "一键开启 AI",
    "IP42 · SGS 低蓝光认证"
   ],
   "ai_features": [
    "Galaxy AI",
    "物体消除"
   ],
   "sources": [
    "https://nanoreview.net/en/tablet/samsung-galaxy-tab-s10-lite"
   ]
  },
  {
   "id": "samsung-galaxy-tab-s10plus",
   "category": "tablet",
   "brand": "Samsung",
   "model": "Galaxy Tab S10+",
   "launch_my": null,
   "price_myr": 4699,
   "status": "在售",
   "image": "img/tablet/samsung-galaxy-tab-s10plus.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 4699,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 12.4,
    "display_type": "Dynamic AMOLED 2x",
    "resolution": "2800×1752",
    "refresh_hz": 120,
    "brightness_nits": 650,
    "chipset": "Dimensity 9300 Plus",
    "antutu": 2100000,
    "ram_gb": 12,
    "storage_gb": 256,
    "rear_mp": 13,
    "front_mp": 8,
    "battery_mah": 10090,
    "wired_w": 45,
    "weight_g": 571,
    "thickness_mm": 5.6,
    "cellular": false,
    "os": "Android 14",
    "stylus": true,
    "dimming": "PWM 120Hz",
    "cooling": null,
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "四扬声器",
    "IP68"
   ],
   "ai_features": [],
   "sources": [
    "https://nanoreview.net/en/tablet/samsung-galaxy-tab-s10"
   ]
  },
  {
   "id": "samsung-galaxy-tab-s11-ultra",
   "category": "tablet",
   "brand": "Samsung",
   "model": "Galaxy Tab S11 Ultra",
   "launch_my": null,
   "price_myr": 5999,
   "status": "在售",
   "image": "img/tablet/samsung-galaxy-tab-s11-ultra.png",
   "price_note": "",
   "variants": [
    {
     "label": "12+256GB",
     "price_myr": 5999,
     "price_date": "2026-09-14",
     "ram_gb": 12,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 14.6,
    "display_type": "Dynamic AMOLED 2x",
    "resolution": "2960×1848",
    "refresh_hz": 120,
    "brightness_nits": 1600,
    "ram_gb": 12,
    "storage_gb": 256,
    "rear_mp": 13,
    "front_mp": 12,
    "battery_mah": 11600,
    "wired_w": 45,
    "weight_g": 695,
    "thickness_mm": 5.1,
    "cellular": false,
    "dimming": "PWM 480Hz",
    "cooling": "VC 均热板",
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "三星 DeX",
    "快捷工具",
    "三星笔记",
    "7 次安卓系统升级",
    "IP68"
   ],
   "ai_features": [
    "Google Gemini",
    "AI 草图转笔记",
    "AI 通话助手",
    "AI 笔记助手",
    "AI 浏览助手",
    "AI 同声传译",
    "AI 转录助手"
   ],
   "sources": [
    "https://nanoreview.net/en/tablet/samsung-galaxy-tab-s11-ultra"
   ]
  },
  {
   "id": "techlife-neo",
   "category": "tablet",
   "brand": "TechLife",
   "model": "NEO",
   "launch_my": null,
   "price_myr": 599,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 599,
     "price_date": "2026-01-09",
     "ram_gb": 8,
     "storage_gb": 256
    }
   ],
   "specs": {
    "display_size_in": 10.1,
    "display_type": "IPS",
    "resolution": "1280×800",
    "refresh_hz": 60,
    "brightness_nits": 350,
    "chipset": "Helio G80",
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 13,
    "front_mp": 5,
    "battery_mah": 6000,
    "wired_w": 10,
    "weight_g": 560,
    "thickness_mm": 8.5,
    "cellular": true,
    "os": "Android 15",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "双扬声器",
    "儿童模式 · 分屏"
   ],
   "ai_features": [],
   "sources": [],
   "image": "img/tablet/techlife-neo.png"
  },
  {
   "id": "xiaomi-pad-7",
   "category": "tablet",
   "brand": "Xiaomi",
   "model": "Pad 7",
   "launch_my": null,
   "price_myr": 1299,
   "status": "在售",
   "image": "img/tablet/xiaomi-pad-7.png",
   "price_note": "官网现价 RM1,299（8+128GB）/ RM1,499（8+256GB，划线价 RM1,599），未标明截止日期",
   "variants": [
    {
     "label": "8+128GB",
     "price_myr": 1299,
     "price_date": "2026-08-03",
     "ram_gb": 8,
     "storage_gb": 128
    },
    {
     "label": "8+256GB",
     "price_myr": 1499,
     "price_date": "2026-12-02",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_old": 1599
    }
   ],
   "specs": {
    "display_size_in": 11.2,
    "resolution": "3200×2136",
    "refresh_hz": 144,
    "brightness_nits": 800,
    "chipset": "Snapdragon 7 Plus Gen 3",
    "ram_gb": 8,
    "storage_gb": 256,
    "rear_mp": 13,
    "front_mp": 8,
    "battery_mah": 8850,
    "wired_w": 45,
    "weight_g": 500,
    "thickness_mm": 6.18,
    "cellular": false,
    "os": "Xiaomi HyperOS 2",
    "antutu": 1300000,
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵低蓝光"
   },
   "features": [
    "四扬声器 · 杜比全景声",
    "湿手触控屏",
    "工作站模式 PC 级操作",
    "主屏 + 2.0",
    "跨设备相机",
    "会议工具 2.0",
    "隐藏式天线"
   ],
   "ai_features": [
    "AI 图像引擎",
    "Gemini 悬浮窗",
    "Gemini Live",
    "图像生成",
    "Gemini 扩展",
    "AI 艺术创作",
    "AI 计算器",
    "AI 写作",
    "AI 语音识别"
   ],
   "sources": [
    "https://nanoreview.net/en/tablet/xiaomi-pad-7"
   ]
  },
  {
   "id": "xiaomi-pad-7-pro",
   "category": "tablet",
   "brand": "Xiaomi",
   "model": "Pad 7 Pro",
   "launch_my": null,
   "price_myr": 2299,
   "status": "在售",
   "image": "img/tablet/xiaomi-pad-7-pro.png",
   "price_note": "mi.com 官网现价 RM2,299（8+256GB，原价 RM2,499） / RM2,599（12+512GB，原价 RM2,699）",
   "variants": [
    {
     "label": "8+256GB",
     "price_myr": 2299,
     "price_date": "2027-01-01",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_old": 2499
    },
    {
     "label": "12+512GB",
     "price_myr": 2599,
     "price_date": "2027-01-01",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_old": 2699
    }
   ],
   "specs": {
    "display_size_in": 11.2,
    "resolution": "3200×2136",
    "refresh_hz": 144,
    "brightness_nits": 800,
    "chipset": "Snapdragon 8s Gen 3",
    "antutu": 1500000,
    "ram_gb": 12,
    "storage_gb": 512,
    "rear_mp": 50,
    "front_mp": 32,
    "battery_mah": 8850,
    "wired_w": 67,
    "weight_g": 500,
    "thickness_mm": 6.18,
    "cellular": false,
    "os": "Xiaomi HyperOS 2",
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵低蓝光"
   },
   "features": [
    "四扬声器 · 杜比全景声",
    "湿手触控技术",
    "工作站模式 PC 级操作",
    "主屏 + 2.0",
    "跨设备相机",
    "会议工具 2.0",
    "隐藏式天线",
    "侧边指纹识别"
   ],
   "ai_features": [
    "AI 图像引擎",
    "Gemini 悬浮窗",
    "Gemini Live",
    "图像生成",
    "Gemini 扩展",
    "AI 艺术创作",
    "AI 计算器",
    "AI 写作",
    "AI 语音识别"
   ],
   "sources": [
    "https://www.mi.com/my/product/xiaomi-pad-7-pro/specs/",
    "https://nanoreview.net/en/tablet/xiaomi-pad-7-pro"
   ]
  },
  {
   "id": "xiaomi-pad-mini",
   "category": "tablet",
   "brand": "Xiaomi",
   "model": "Pad Mini",
   "launch_my": null,
   "price_myr": 2199,
   "status": "在售",
   "image": "img/tablet/xiaomi-pad-mini.png",
   "price_note": "mi.com 官网现价 RM2,199（12+512GB，划线价 RM2,299）；12.12 优惠价已结束（12 月 16 日查）",
   "variants": [
    {
     "label": "12+512GB",
     "price_myr": 2199,
     "price_old": 2299,
     "price_date": "2026-12-16",
     "ram_gb": 12,
     "storage_gb": 512
    }
   ],
   "specs": {
    "display_size_in": 8.8,
    "resolution": "3008×1880",
    "refresh_hz": 165,
    "brightness_nits": 700,
    "chipset": "Dimensity 9400+",
    "ram_gb": 12,
    "storage_gb": 512,
    "rear_mp": 13,
    "front_mp": 8,
    "battery_mah": 7500,
    "wired_w": 67,
    "weight_g": 326,
    "thickness_mm": 6.46,
    "cellular": false,
    "os": "Xiaomi HyperOS 2",
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好"
   },
   "features": [
    "湿手触控技术",
    "双 Type-C 接口"
   ],
   "ai_features": [
    "AI 图像引擎",
    "AI 写作",
    "AI 语音识别",
    "AI 同声传译",
    "AI 计算器",
    "AI 艺术创作",
    "圈选即搜 (Circle to Search)",
    "Google Gemini"
   ],
   "sources": [
    "https://www.mi.com/my/product/xiaomi-pad-mini/specs/",
    "https://nanoreview.net/en/tablet/xiaomi-pad-mini"
   ]
  },
  {
   "id": "realme-buds-t500-pro-harry-potter-edition",
   "category": "earbuds",
   "brand": "realme",
   "model": "Buds T500 Pro Harry Potter Edition",
   "launch_my": "2026-09-21",
   "price_myr": 399,
   "status": "在售",
   "image": "img/earbuds/realme-buds-t500-pro-harry-potter-edition.png",
   "price_note": "RM399（发布价）",
   "specs": {
    "driver": "12.4mm",
    "codecs": "Hi-Res Audio with LHDC 5.0, Up to 1000kbps Full-Bandwidth Transmission",
    "anc_db": 50,
    "anc": true,
    "latency_ms": 45,
    "battery_buds_h": 13.5,
    "battery_total_h": 56,
    "ip": "IP55",
    "bt_version": 6.1
   },
   "features": [
    "3 麦克风",
    "糖果盒设计",
    "心流模式 (Mindflow)",
    "多种 EQ 模式",
    "AI 面对面翻译",
    "3 设备无缝切换",
    "查找我的耳机",
    "迷你行李箱充电盒",
    "学院风针织斜挎带"
   ],
   "ai_features": [],
   "sources": [
    "https://www.realme.com/my/realme-buds-t500-pro-harry-potter-edition",
    "https://technave.com/gadget/realme-16-Pro-Harry-Potter-Edition-Malaysia-release-200MP-LumaColor-Camera-Hogwarts-Crest-Glow-Wonder-and-Quadra-Light-Sensing-Tech-for-RM2-699-47496.html"
   ]
  },
  {
   "id": "honor-earbuds-5e",
   "category": "earbuds",
   "brand": "Honor",
   "model": "Earbuds 5e",
   "launch_my": "2026-10-30",
   "price_myr": 149,
   "status": "在售",
   "image": "img/earbuds/honor-earbuds-5e.png",
   "price_note": "荣耀官网优惠已于 12 月 31 日结束，恢复原价 RM149",
   "specs": {
    "driver": "12mm 动圈单元",
    "codecs": "Hi-Res Lossless Certification, 24bit, 110dB, LHDC 5.0",
    "anc_db": 52,
    "anc": true,
    "battery_buds_h": 9,
    "battery_total_h": 45,
    "ip": "IP54",
    "bt_version": 6,
    "multipoint": true
   },
   "features": [
    "发现附近耳机",
    "自动回连",
    "查找耳机",
    "免账号配对",
    "佩戴检测",
    "弹窗配对",
    "滑动与触控操作",
    "双设备连接",
    "AI 翻译器",
    "充电 10 分钟听 3 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://www.honor.com/my/audio/honor-earbuds-5e/buy/",
    "https://pokde.net/?p=265066"
   ],
   "price_date": "2027-01-01"
  },
  {
   "id": "honor-earbuds-x10-play",
   "category": "earbuds",
   "brand": "Honor",
   "model": "Earbuds X10 Play",
   "launch_my": "2026-10-30",
   "price_myr": 59,
   "status": "在售",
   "image": "img/earbuds/honor-earbuds-x10-play.png",
   "price_note": "荣耀官网优惠已于 12 月 31 日结束，恢复原价 RM59",
   "specs": {
    "driver": "13mm 强劲单元, 20 Hz - 20 kHz",
    "codecs": "AAC, SBC, HONOR Lab EQ Preset Optimization Configuration",
    "anc": true,
    "battery_buds_h": 9,
    "battery_total_h": 49,
    "ip": "IP54",
    "bt_version": 6,
    "multipoint": true
   },
   "features": [
    "发现附近耳机",
    "自动回连",
    "查找耳机",
    "免账号配对",
    "弹窗配对",
    "佩戴检测",
    "轻触控制",
    "双设备连接",
    "超轻人体工学半入耳开放式设计",
    "智能佩戴检测加速",
    "充电 10 分钟听 3 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://www.honor.com/my/audio/honor-earbuds-x10-play/buy/",
    "https://www.lowyat.net/2026/408832/honor-pad-x7b-affordable-earbuds/"
   ],
   "price_date": "2027-01-01"
  },
  {
   "id": "vivo-buds-clip",
   "category": "earbuds",
   "brand": "vivo",
   "model": "Buds Clip",
   "launch_my": "2026-11",
   "price_myr": 799,
   "status": "在售",
   "price_note": "",
   "specs": {
    "driver": "12mm, 20 Hz to 40 kHz",
    "codecs": "Hi-Res Audio Wireless, LDAC, LC3, AAC, SBC",
    "latency_ms": 70,
    "battery_buds_h": 10,
    "battery_total_h": 42,
    "ip": "IP55",
    "bt_version": 5.4,
    "spatial_audio": true
   },
   "features": [
    "3 麦克风",
    "10 段可调均衡器",
    "防漏音模式",
    "3 设备连接",
    "实时 AI 语言翻译",
    "自动识别左右耳",
    "大面积耳廓触控",
    "3D 空间音频调校",
    "自定义主题弹出动画",
    "远程相机快门",
    "离线查找耳机",
    "充电 10 分钟听 3 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://shop.vivo.com/my/products/accessories"
   ],
   "image": "img/earbuds/vivo-buds-clip.png"
  },
  {
   "id": "vivo-buds-ultra",
   "category": "earbuds",
   "brand": "vivo",
   "model": "Buds Ultra",
   "launch_my": "2026-11",
   "price_myr": 999,
   "status": "在售",
   "image": "img/earbuds/vivo-buds-ultra.png",
   "price_note": "",
   "specs": {
    "driver": "纯净谐波混合单元, 16 Hz - 60 kHz",
    "codecs": "LDAC, AAC, SBC, 3D Spatial Audio, DeepX 4.0 调音, 10段自定义均衡器",
    "anc_db": 60,
    "anc": true,
    "latency_ms": 42,
    "battery_buds_h": 11,
    "battery_total_h": 50,
    "ip": "IP54",
    "bt_version": 6.1,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "4 麦克风",
    "纯净谐波混合单元调音",
    "三设备多点连接",
    "空间音频模拟",
    "AI 通话降噪",
    "个性化听力配置",
    "智能出行降噪匹配",
    "远程相机快门",
    "离线查找耳机",
    "自定义主题弹出动画",
    "情景便捷控制中心",
    "充电 10 分钟听 4 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://shop.vivo.com/my/products/accessories"
   ]
  },
  {
   "id": "vivo-headphones-studio",
   "category": "earbuds",
   "brand": "vivo",
   "model": "Headphones Studio",
   "launch_my": "2026-11",
   "price_myr": 599,
   "status": "在售",
   "price_note": "",
   "specs": {
    "driver": "40mm 生物纤维复合振膜, 10 Hz - 45 kHz",
    "codecs": "LDAC, LHDC 5.0, AAC, SBC, 3D Spatial Audio Simulation",
    "anc": true,
    "latency_ms": 35,
    "battery_total_h": 65,
    "bt_version": 6.1,
    "spatial_audio": true
   },
   "features": [
    "5 麦克风",
    "头戴式云感舒适耳垫",
    "智能佩戴方向与耳型校准",
    "入耳检测自动播放",
    "暂停传感器",
    "无级混合触控与自定义物理滚轮映射",
    "实时 AI 语言翻译",
    "智能行程语音播报",
    "无损有线直通模式",
    "智能环境通透模式",
    "情景便捷控制中心",
    "充电 10 分钟听 8 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://shop.vivo.com/my/products/accessories"
   ],
   "image": "img/earbuds/vivo-headphones-studio.png"
  },
  {
   "id": "huawei-freebuds-se-5-max",
   "category": "earbuds",
   "brand": "Huawei",
   "model": "FreeBuds SE 5 Max",
   "launch_my": "2026-11-03",
   "price_myr": 189,
   "status": "在售",
   "image": "img/earbuds/huawei-freebuds-se-5-max.png",
   "price_note": "华为官网限时价 RM189（原价 RM249），至 1 月 31 日",
   "specs": {
    "driver": "10mm 动圈单元, 20 Hz - 20 kHz",
    "codecs": "LDAC, AAC, SBC, mSBC, Certified Hi-Res Audio Wireless",
    "anc_db": 52,
    "anc": true,
    "battery_buds_h": 10,
    "battery_total_h": 80,
    "ip": "IP55",
    "bt_version": 5.4,
    "multipoint": true
   },
   "features": [
    "3 麦克风",
    "双设备连接",
    "半透明现代充电盒设计",
    "定制密封硅胶耳塞",
    "多手势自定义指尖敲击映射",
    "靠近自动弹窗快速配对",
    "环境通透模式",
    "华为 AI 生活生态联动",
    "充电 10 分钟听 4 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lowyat.net/2026/409083/huawei-watch-6-series-launch-malaysia/",
    "https://technave.com/gadget/HUAWEI-FreeBuds-SE-5-Max-Malaysia-Launch-Up-to-10-Hours-of-Battery-Life-and-Adaptive-ANC-priced-at-RM249-47800.html"
   ],
   "price_old": 249,
   "price_date": "2026-12-15",
   "promo_until": "2027-01-31"
  },
  {
   "id": "nothing-headphone-1-pro",
   "category": "earbuds",
   "brand": "Nothing",
   "model": "Headphone (1) Pro",
   "launch_my": "2026-10",
   "price_myr": 1349,
   "status": "在售",
   "image": "img/earbuds/nothing-headphone-1-pro.png",
   "price_note": "Nothing 官网年终优惠延长至 2027 年 1 月 10 日；原价 RM1,499",
   "specs": {
    "driver": "40mm, 13 × 8 mm, 3.2 × 6.0 × 1.15 mm, 20 Hz - 40000 Hz",
    "codecs": "AAC, LDAC, SBC, LC3",
    "anc_db": 46,
    "anc": true,
    "battery_total_h": 68,
    "ip": "IP52",
    "bt_version": 6.1
   },
   "features": [
    "5 麥克風混合式 ANC（單側） mic",
    "與 Metropolis Studios 共同調音",
    "支援頭部追蹤的空間音訊",
    "個人化音效",
    "平衡 EQ",
    "通透模式",
    "通話用 4 麥克風演算法",
    "Google Fast Pair 與 Microsoft Swift Pair",
    "無損 USB-C 音訊",
    "最高 24-bit/192 kHz",
    "Hi-Res AUX 音訊",
    "充电 10 分钟听 4 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://my.nothing.tech/collections/sale",
    "https://newswav.com/article/nothing-and-cmf-extend-malaysia-new-year-deals-until-10-january-2027-A2612_GqXE9U"
   ],
   "price_old": 1499,
   "price_date": "2026-12-01",
   "promo_until": "2027-01-10"
  },
  {
   "id": "huawei-freebuds-neo",
   "category": "earbuds",
   "brand": "Huawei",
   "model": "FreeBuds Neo",
   "launch_my": "2026-09",
   "price_myr": 399,
   "status": "在售",
   "price_note": "华为官网限时价 RM399（原价 RM499），至 1 月 31 日",
   "specs": {
    "driver": "11 mm 多孔均衡动圈单元, 20–40000 Hz",
    "codecs": "Authentic sound, LDAC, HWA Audio Wireless, Hi-Res",
    "anc_db": 55,
    "anc": true,
    "battery_buds_h": 10,
    "battery_total_h": 40,
    "ip": "IP55",
    "bt_version": 6,
    "spatial_audio": true
   },
   "features": [
    "平均 30dB 全频降噪（峰值 55dB）",
    "弹窗配对",
    "直观触控",
    "在线搜索"
   ],
   "ai_features": [],
   "sources": [],
   "image": "img/earbuds/huawei-freebuds-neo.png",
   "price_date": "2026-12-25",
   "price_old": 499,
   "promo_until": "2027-01-31"
  },
  {
   "id": "nothing-ear-3a",
   "category": "earbuds",
   "brand": "Nothing",
   "model": "Ear (3a)",
   "launch_my": "2026-09",
   "price_myr": 349,
   "status": "在售",
   "image": "img/earbuds/nothing-ear-3a.png",
   "price_note": "Nothing 官网年终优惠延长至 2027 年 1 月 10 日；原价 RM399",
   "specs": {
    "driver": "12mm, 20 Hz - 40000 Hz, PMI+TPU",
    "codecs": "LDAC, SBC, AAC",
    "anc_db": 45,
    "anc": true,
    "battery_buds_h": 10,
    "battery_total_h": 42,
    "ip": "IP54",
    "bt_version": 6
   },
   "features": [
    "3 麦克风",
    "Google 快速配對與 Microsoft 迅速配對",
    "低延遲以提供靈敏的使用者體驗",
    "LDAC 和 Hi-Res 認證",
    "LED 充電狀態",
    "低延遲模式",
    "尋找我的耳機",
    "雙裝置連接",
    "自訂控制",
    "充电 10 分钟听 2 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://my.nothing.tech/collections/sale",
    "https://newswav.com/article/nothing-and-cmf-extend-malaysia-new-year-deals-until-10-january-2027-A2612_GqXE9U"
   ],
   "price_old": 399,
   "price_date": "2026-12-01",
   "promo_until": "2027-01-10"
  },
  {
   "id": "oppo-enco-buds3s",
   "category": "earbuds",
   "brand": "OPPO",
   "model": "Enco Buds3s",
   "launch_my": "2026-09",
   "price_myr": 149,
   "status": "在售",
   "image": "img/earbuds/oppo-enco-buds3s.png",
   "price_note": "OPPO 官网现价 RM149（原价 RM249）",
   "specs": {
    "driver": "12.4mm 动圈单元, 114 dB@1kHz, 20 Hz~20 KHz",
    "codecs": "AAC, SBC, OPPO Alive Audio",
    "latency_ms": 47,
    "battery_buds_h": 12,
    "battery_total_h": 54,
    "ip": "IP55",
    "bt_version": 5.4,
    "multipoint": true
   },
   "features": [
    "双麦克风",
    "双麦 AI 通话降噪算法",
    "音效大师 EQ",
    "AI 翻译",
    "轻点拍照 (Tap 2 Take)",
    "双设备连接",
    "快速配对",
    "语音助手快捷键",
    "查找我的耳机",
    "触控同步",
    "充电 10 分钟听 8 小时"
   ],
   "ai_features": [],
   "sources": [],
   "price_date": "2027-01-01",
   "price_old": 249
  },
  {
   "id": "honor-choice-headphones-max",
   "category": "earbuds",
   "brand": "Honor",
   "model": "CHOICE Headphones Max",
   "launch_my": "2026-08",
   "price_myr": 349,
   "status": "在售",
   "image": "img/earbuds/honor-choice-headphones-max.png",
   "price_note": "",
   "specs": {
    "driver": "倾斜单元结构",
    "codecs": "Dual Hi-res Lossless Audio, AAC, SBC, LDAC",
    "anc_db": 57,
    "anc": true,
    "battery_total_h": 70,
    "bt_version": 6,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "自密封设计",
    "自适应深度调节",
    "360° 动态空间音频",
    "大独立声学后腔",
    "多种 EQ 预设",
    "人体工学倾斜耳罩",
    "3D 自适应转轴铰链",
    "Kona 亲肤皮革包覆",
    "超薄金属头梁",
    "可折叠便携设计",
    "充电 10 分钟听 8 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "huawei-freeclip-2-s",
   "category": "earbuds",
   "brand": "Huawei",
   "model": "FreeClip 2 S",
   "launch_my": "2026-07",
   "price_myr": 899,
   "status": "在售",
   "image": "img/earbuds/huawei-freeclip-2-s.png",
   "price_note": "",
   "specs": {
    "driver": "10.8 mm 强劲双振膜单元, 20 Hz to 20 kHz",
    "battery_buds_h": 9,
    "battery_total_h": 38,
    "ip": "IP57 · IP54",
    "bt_version": 6
   },
   "features": [
    "双击操作",
    "三击操作",
    "滑动操作",
    "弹窗配对",
    "自适应音量",
    "自适应人声增强",
    "清澈通话",
    "头部控制"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "oppo-enco-air5",
   "category": "earbuds",
   "brand": "OPPO",
   "model": "Enco Air5",
   "launch_my": "2026-07",
   "price_myr": 249,
   "status": "在售",
   "image": "img/earbuds/oppo-enco-air5.png",
   "price_note": "",
   "specs": {
    "driver": "12 mm 动圈单元, 20Hz~20KHz, 122dB@1kHz",
    "codecs": "AAC, SBC, OPPO Alive Audio",
    "anc_db": 52,
    "anc": true,
    "battery_buds_h": 13,
    "battery_total_h": 54,
    "ip": "IP55",
    "bt_version": 6.1,
    "multipoint": true
   },
   "features": [
    "三麦 AI 清晰通话",
    "音效大师 EQ",
    "10 段 EQ 调音",
    "跨系统双连接",
    "轻触启动",
    "即时配对无延迟",
    "充电 10 分钟听 11 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "oppo-enco-air5s",
   "category": "earbuds",
   "brand": "OPPO",
   "model": "Enco Air5s",
   "launch_my": "2026-07",
   "price_myr": 249,
   "status": "在售",
   "image": "img/earbuds/oppo-enco-air5s.png",
   "price_note": "OPPO 官网现价 RM249（划线价 RM299）；12.12 Mega Sale 原定 12 月 15 日结束，官网目前仍显示此价，未标明新截止日期",
   "specs": {
    "driver": "12 mm 动圈单元, 20Hz~20KHz, 122 dB@1kHz",
    "codecs": "AAC, SBC, Adaptive Sound Enhancement, OPPO Alive Audio",
    "anc": true,
    "battery_buds_h": 9,
    "battery_total_h": 48,
    "ip": "IP55",
    "bt_version": 6,
    "multipoint": true
   },
   "features": [
    "三麦 AI 清晰通话",
    "人体工学半入耳设计",
    "3.9g 轻盈佩戴",
    "触控操作",
    "10 段自定义 EQ",
    "AI 翻译",
    "跨系统双连接"
   ],
   "ai_features": [],
   "sources": [],
   "price_date": "2026-12-02",
   "price_old": 299
  },
  {
   "id": "honor-choice-earbuds-clip-2-pro",
   "category": "earbuds",
   "brand": "Honor",
   "model": "CHOICE Earbuds Clip 2 Pro",
   "launch_my": "2026-06",
   "price_myr": 349,
   "status": "在售",
   "image": "img/earbuds/honor-choice-earbuds-clip-2-pro.png",
   "price_note": "",
   "specs": {
    "driver": "12mm 双磁动圈单元, LCP 振膜",
    "codecs": "Dynamic Bass, Enhanced Surround Sound, AAC/SBC",
    "battery_buds_h": 10,
    "battery_total_h": 44,
    "bt_version": 5.4,
    "multipoint": true
   },
   "features": [
    "钛合金拱桥 2.0",
    "全新拱形外观",
    "定向传声",
    "软件优化",
    "自动左右识别",
    "佩戴自动检测",
    "双设备自动切换",
    "跌落提醒",
    "AI 实时翻译"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "honor-choice-earbuds-s8",
   "category": "earbuds",
   "brand": "Honor",
   "model": "CHOICE Earbuds S8",
   "launch_my": "2026-06",
   "price_myr": 299,
   "status": "在售",
   "image": "img/earbuds/honor-choice-earbuds-s8.png",
   "price_note": "",
   "specs": {
    "driver": "20Hz-40kHz, 11mm 动圈单元",
    "codecs": "Hi-Res Sound, 96kHz/24bit, 990 kbps, Spatial Surround Sound, LDAC, AAC",
    "anc_db": 50,
    "anc": true,
    "battery_buds_h": 8,
    "battery_total_h": 38,
    "ip": "IP54",
    "bt_version": 5.4,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "独立腔体设计",
    "动态 EQ 调节",
    "双重感知模式",
    "抗菌耳塞",
    "智能语音助手",
    "荣耀 AI 空间应用",
    "佩戴检测",
    "耳机响铃查找",
    "双设备连接",
    "弹窗通知",
    "充电 10 分钟听 2 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "honor-choice-earbuds-x8i",
   "category": "earbuds",
   "brand": "Honor",
   "model": "CHOICE Earbuds X8i",
   "launch_my": "2026-06",
   "price_myr": 179,
   "status": "在售",
   "image": "img/earbuds/honor-choice-earbuds-x8i.png",
   "price_note": "",
   "specs": {
    "driver": "12mm 强磁单元",
    "codecs": "Enhanced Surrounding Sound, AAC, SBC",
    "anc_db": 50,
    "anc": true,
    "latency_ms": 60,
    "battery_buds_h": 9,
    "battery_total_h": 44,
    "ip": "IP54",
    "bt_version": 6
   },
   "features": [
    "智能感知",
    "多级深度智能调节",
    "音频流轻松切换"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "honor-choice-mousebuds-pro",
   "category": "earbuds",
   "brand": "Honor",
   "model": "CHOICE MouseBuds Pro",
   "launch_my": "2026-06",
   "price_myr": 359,
   "status": "在售",
   "image": "img/earbuds/honor-choice-mousebuds-pro.png",
   "price_note": "",
   "specs": {
    "driver": "双磁动圈单元, LCP 振膜",
    "codecs": "Superior Sound Quality",
    "anc": true
   },
   "features": [
    "鼠标与耳机二合一",
    "静音按键",
    "准分子类肤涂层",
    "无需配对",
    "轻松办公",
    "无线轻松娱乐",
    "双模式可选",
    "电脑模式",
    "手机模式",
    "精准光学追踪"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "honor-earbuds-4",
   "category": "earbuds",
   "brand": "Honor",
   "model": "Earbuds 4",
   "launch_my": "2026-06",
   "price_myr": 399,
   "status": "在售",
   "image": "img/earbuds/honor-earbuds-4.png",
   "price_note": "",
   "specs": {
    "driver": "11mm+6mm 双钛镀膜单元, 10–20kHz",
    "codecs": "3D Soundstage",
    "anc_db": 50,
    "anc": true,
    "battery_buds_h": 9,
    "battery_total_h": 46,
    "ip": "IP54",
    "bt_version": 5.3
   },
   "features": [
    "按压控制：双击 / 三击 / 长按",
    "上下滑动控制",
    "佩戴检测",
    "弹窗配对",
    "主动降噪",
    "通话降噪",
    "深度降噪",
    "3 档降噪调节",
    "双通透模式",
    "AI 通话降噪",
    "充电 10 分钟听 3 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "honor-earbuds-a-pro",
   "category": "earbuds",
   "brand": "Honor",
   "model": "Earbuds A Pro",
   "launch_my": "2026-06",
   "price_myr": 199,
   "status": "在售",
   "image": "img/earbuds/honor-earbuds-a-pro.png",
   "price_note": "",
   "specs": {
    "driver": "12.4mm 动圈单元",
    "codecs": "Spatial Audio, Dynamic Bass",
    "anc_db": 49,
    "anc": true,
    "battery_buds_h": 9,
    "battery_total_h": 42,
    "ip": "IP54",
    "bt_version": 5.3,
    "spatial_audio": true
   },
   "features": [
    "按压控制：双击 / 三击 / 长按",
    "弹窗配对",
    "潮流风格",
    "云同步",
    "查找我的耳机",
    "充电 10 分钟听 3 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "honor-earbuds-x10-lite",
   "category": "earbuds",
   "brand": "Honor",
   "model": "Earbuds X10 Lite",
   "launch_my": "2026-06",
   "price_myr": 99,
   "status": "在售",
   "image": "img/earbuds/honor-earbuds-x10-lite.png",
   "price_note": "荣耀官网优惠已于 12 月 31 日结束，恢复原价 RM99",
   "specs": {
    "driver": "12.4mm 动圈单元",
    "codecs": "Dynamic Bass",
    "anc_db": 42,
    "anc": true,
    "battery_buds_h": 8,
    "battery_total_h": 45,
    "ip": "IP54",
    "bt_version": 5.4
   },
   "features": [
    "按压控制：双击 / 三击 / 长按",
    "主动降噪",
    "通话降噪",
    "降噪清晰通话",
    "智能弹窗一键配对",
    "云配对无缝切换",
    "轻松查找耳机",
    "AI 翻译",
    "充电 10 分钟听 3 小时"
   ],
   "ai_features": [],
   "sources": [],
   "price_date": "2027-01-01"
  },
  {
   "id": "redmi-buds-8",
   "category": "earbuds",
   "brand": "Redmi",
   "model": "Buds 8",
   "launch_my": "2026-06",
   "price_myr": 249,
   "status": "在售",
   "image": "img/earbuds/redmi-buds-8.png",
   "price_note": "",
   "specs": {
    "driver": "11mm 动圈单元",
    "codecs": "SBC / AAC / LHDC, Hi-Res Audio Wireless",
    "anc_db": 50,
    "anc": true,
    "battery_buds_h": 11,
    "battery_total_h": 44,
    "ip": "IP54",
    "bt_version": 5.4,
    "multipoint": true
   },
   "features": [
    "3 麦克风",
    "主动降噪",
    "个性化耳道降噪",
    "3 档通透模式",
    "3 麦 AI 通话降噪",
    "5 种 EQ 模式",
    "Sound ID 个性化音频",
    "电量指示灯带 2.0",
    "双设备连接",
    "音频共享",
    "快速配对"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "redmi-headphones-neo",
   "category": "earbuds",
   "brand": "Redmi",
   "model": "Headphones Neo",
   "launch_my": "2026-06",
   "price_myr": 239,
   "status": "在售",
   "image": "img/earbuds/redmi-headphones-neo.png",
   "price_note": "",
   "specs": {
    "driver": "蓝牙模式: 20Hz-20kHz, USB 音频模式: 20Hz-40kHz",
    "codecs": "Hi-Res Audio certification",
    "anc_db": 42,
    "anc": true,
    "battery_total_h": 72,
    "bt_version": 5.4,
    "multipoint": true
   },
   "features": [
    "3 麦克风",
    "42dB 深度降噪",
    "3 麦 AI 通话降噪",
    "通话抗风噪",
    "可自定义 EQ 音效",
    "双设备连接",
    "音频共享",
    "快速配对",
    "充电 10 分钟听 5 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "vivo-buds-pro",
   "category": "earbuds",
   "brand": "vivo",
   "model": "Buds Pro",
   "launch_my": "2026-06",
   "price_myr": 199,
   "status": "在售",
   "image": "img/earbuds/vivo-buds-pro.png",
   "price_note": "",
   "specs": {
    "driver": "11 mm 高解析单元",
    "codecs": "Spatial audios, DeepX 4.0 sound effects",
    "anc_db": 55,
    "anc": true,
    "latency_ms": 42,
    "battery_buds_h": 13,
    "battery_total_h": 55,
    "bt_version": 6.1,
    "spatial_audio": true
   },
   "features": [
    "有声书收听",
    "清亮高音",
    "超重低音",
    "清晰人声",
    "个性化萌宠主题弹窗",
    "首次配对",
    "智能触控",
    "充电 10 分钟听 3.5 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "xiaomi-buds-6",
   "category": "earbuds",
   "brand": "Xiaomi",
   "model": "Buds 6",
   "launch_my": "2026-06",
   "price_myr": 399,
   "status": "在售",
   "image": "img/earbuds/xiaomi-buds-6.png",
   "price_note": "",
   "specs": {
    "driver": "16Hz–40kHz, 11mm 三磁镀金 driver",
    "codecs": "AAC / SBC / aptX Lossless / aptX Adaptive / LC3 (only on selected",
    "anc_db": null,
    "anc": true,
    "battery_buds_h": 6,
    "battery_total_h": 35,
    "ip": "IP54",
    "bt_version": 5.4,
    "multipoint": true
   },
   "features": [
    "3 麦克风",
    "人体工学半入耳舒适设计",
    "Harman AudioEFX 模式",
    "Harman 大师模式",
    "多种模式可选",
    "半入耳降噪",
    "3 麦 AI 通话降噪",
    "95dB 环境噪音通话降噪",
    "抗 12m/s 强风噪",
    "主动降噪",
    "独立空间音频"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "nothing-headphone-a",
   "category": "earbuds",
   "brand": "Nothing",
   "model": "Headphone (a)",
   "launch_my": "2026-04",
   "price_myr": 659,
   "status": "在售",
   "image": "img/earbuds/nothing-headphone-a.png",
   "price_note": "Nothing 官网年终优惠延长至 2027 年 1 月 10 日；原价 RM699",
   "specs": {
    "driver": "40mm, RF 20 Hz 到 40000 Hz",
    "codecs": "AAC, LDAC, SBC, LDAC 與 HI-RES 認證",
    "anc_db": 40,
    "anc": true,
    "battery_total_h": 135,
    "ip": "IP52",
    "bt_version": 5.4,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "双设备连接",
    "GOOGLE FAST PAIR 與 MICROSOFT SWIFT PAIR",
    "LED 充電狀態",
    "低延遲模式",
    "ChatGPT",
    "相机快门",
    "个人声音配置",
    "静态空间音频",
    "Essential 新闻",
    "Essential Space",
    "10-min charge: 充電 5 分鐘，可播放 8 小時"
   ],
   "ai_features": [],
   "sources": [
    "https://my.nothing.tech/collections/sale",
    "https://newswav.com/article/nothing-and-cmf-extend-malaysia-new-year-deals-until-10-january-2027-A2612_GqXE9U"
   ],
   "price_old": 699,
   "price_date": "2026-12-01",
   "promo_until": "2027-01-10"
  },
  {
   "id": "oppo-enco-clip2-open-earbuds",
   "category": "earbuds",
   "brand": "OPPO",
   "model": "Enco Clip2 Open Earbuds",
   "launch_my": "2026-04",
   "price_myr": 699,
   "status": "在售",
   "image": "img/earbuds/oppo-enco-clip2-open-earbuds.png",
   "price_note": "OPPO 官网现价 RM699（原价 RM799）",
   "specs": {
    "driver": "11mm + 9mm, 20~40kHz",
    "codecs": "LHDC 5.0/AAC/SBC, Sound Tuning by Dynaudio, Hi-Res Audio",
    "battery_buds_h": 9.5,
    "battery_total_h": 40,
    "ip": "IP55",
    "bt_version": 6.1,
    "multipoint": true
   },
   "features": [
    "一体式耳夹设计",
    "高级 NCVM 金属质感涂层",
    "EarHug 舒适贴合",
    "记忆镍钛合金弧",
    "更大球面更舒适触感",
    "无感夹持曲线",
    "骨传导清晰通话",
    "AI 清晰通话 NPU",
    "AI 大模型清晰通话算法",
    "滑动调节音量"
   ],
   "ai_features": [],
   "sources": [
    "https://www.oppo.com/my/product/oppo-enco-clip2-open-earbuds.P.P1100809"
   ],
   "price_date": "2027-01-01",
   "price_old": 799
  },
  {
   "id": "redmi-buds-8-active",
   "category": "earbuds",
   "brand": "Redmi",
   "model": "Buds 8 Active",
   "launch_my": "2026-04",
   "price_myr": 79,
   "status": "在售",
   "image": "img/earbuds/redmi-buds-8-active.png",
   "price_note": "",
   "specs": {
    "driver": "14.2mm 钛振膜动圈单元",
    "codecs": "AAC, SBC",
    "battery_buds_h": 7,
    "battery_total_h": 37,
    "ip": "IP54",
    "bt_version": 5.4,
    "multipoint": true
   },
   "features": [
    "双麦克风",
    "人体工学半入耳舒适设计",
    "双麦 AI 通话降噪",
    "可自定义 EQ",
    "6m/s 抗风噪清晰通话",
    "双设备连接",
    "Google 快速配对",
    "充电 10 分钟听 2 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "freebuds-pro-5",
   "category": "earbuds",
   "brand": "Huawei",
   "model": "FreeBuds Pro 5",
   "launch_my": "2026-03-12",
   "price_myr": 699,
   "status": "在售",
   "price_note": "",
   "specs": {
    "anc": true,
    "driver": "11mm 动圈 + 微平面高音单元",
    "codecs": "L2HC 4.0 / LDAC / AAC",
    "spatial_audio": true,
    "bt_version": 6,
    "multipoint": true,
    "battery_buds_h": 6,
    "battery_total_h": 25,
    "wireless_charging": true,
    "bud_weight_g": 5.5,
    "ip": "IP57（耳机）/ IP54（盒）"
   },
   "features": [
    "华为 SOUND 四种听感模式",
    "无限空间音频（头部追踪）",
    "弹窗配对 (Pop-Up Pair)",
    "双设备同时连接",
    "动态均衡器",
    "人声透传",
    "智能动态感知"
   ],
   "ai_features": [
    "AI 智能降噪",
    "对话感知",
    "环境感知模式",
    "自适应音量"
   ],
   "sources": [
    "https://consumer.huawei.com/my/headphones/freebuds-pro-5/specs/",
    "https://www.lowyat.net/2026/386176/huawei-freebuds-pro-5-malaysia/"
   ],
   "image": "img/earbuds/freebuds-pro-5.png"
  },
  {
   "id": "galaxy-buds4-pro",
   "category": "earbuds",
   "brand": "Samsung",
   "model": "Galaxy Buds4 Pro",
   "launch_my": "2026-03-11",
   "price_myr": 999,
   "status": "在售",
   "image": "img/earbuds/galaxy-buds4-pro.png",
   "price_note": "",
   "specs": {
    "anc": true,
    "driver": "11mm 低音单元 + 5.5mm 平面高音单元",
    "codecs": "SSC UHQ · AAC · SBC · LC3",
    "spatial_audio": true,
    "bt_version": 6.1,
    "multipoint": null,
    "battery_buds_h": 6,
    "battery_total_h": 26,
    "wireless_charging": true,
    "bud_weight_g": 5.1,
    "ip": "IP57"
   },
   "features": [
    "头部手势（接听 / Bixby）",
    "开盒即连",
    "快捷面板控制",
    "自动切换设备",
    "声音检测 (Voice Detect)",
    "警笛检测 (Siren Detect)",
    "查找 (Find My Buds)"
   ],
   "ai_features": [
    "Bixby 语音",
    "Google Gemini 语音指令",
    "Perplexity 语音指令"
   ],
   "sources": [
    "https://www.samsung.com/my/audio-sound/galaxy-buds/galaxy-buds4-pro-white-sm-r640nzwaxme/",
    "https://vernonchan.com/samsung-galaxy-buds4-pro-malaysia-planar-tweeter/",
    "https://my.priceshop.com/en/news/samsung-galaxy-buds4-and-buds4-pro-improved-anc-galaxy-only-ai-features-from-rm699",
    "https://www.notebookcheck.net/Samsung-Galaxy-Buds-4-Pro-go-official-with-bigger-drivers-refined-ANC-and-long-battery.1234726.0.html"
   ]
  },
  {
   "id": "galaxy-buds4",
   "category": "earbuds",
   "brand": "Samsung",
   "model": "Galaxy Buds4",
   "launch_my": "2026-03-11",
   "price_myr": 699,
   "status": "在售",
   "image": "img/earbuds/galaxy-buds4.png",
   "price_note": "",
   "specs": {
    "anc": true,
    "driver": "11mm 单动圈",
    "codecs": "SSC / SSC-UHQ / AAC / SBC / LC3",
    "spatial_audio": true,
    "bt_version": 6.1,
    "multipoint": null,
    "battery_buds_h": 5,
    "battery_total_h": 24,
    "wireless_charging": true,
    "bud_weight_g": 4.6,
    "ip": "IP54"
   },
   "features": [
    "捏合控制 (Pinch Control)",
    "自动切换设备",
    "快捷面板控制",
    "Samsung Find 查找",
    "颈部拉伸提醒",
    "9 段均衡器",
    "自适应贴合"
   ],
   "ai_features": [
    "Galaxy AI 同声传译 (Interpreter)",
    "自适应降噪 (Adaptive ANC)",
    "自适应均衡器 (Adaptive EQ)",
    "超清通话 (Super Clear Call)",
    "Bixby 语音唤醒",
    "Google Gemini 语音指令"
   ],
   "sources": [
    "https://www.samsung.com/my/audio-sound/galaxy-buds/galaxy-buds4-black-sm-r540nzkaxme/",
    "https://my.priceshop.com/en/news/samsung-galaxy-buds4-and-buds4-pro-improved-anc-galaxy-only-ai-features-from-rm699"
   ]
  },
  {
   "id": "sony-wf-1000xm6",
   "category": "earbuds",
   "brand": "Sony",
   "model": "WF-1000XM6",
   "launch_my": "2026-03-03",
   "price_myr": 1199,
   "status": "在售",
   "price_note": "Sony Store 现售 RM1,199（原价 RM1,599），未注明截止日期",
   "specs": {
    "anc": true,
    "driver": "新一代多材料振膜单元",
    "codecs": null,
    "spatial_audio": null,
    "bt_version": null,
    "multipoint": true,
    "battery_buds_h": 8,
    "battery_total_h": 24,
    "wireless_charging": true,
    "bud_weight_g": null,
    "ip": "IPX4"
   },
   "features": [
    "自适应降噪优化 (Adaptive NC Optimizer)",
    "32-bit 音频处理",
    "多设备连接"
   ],
   "ai_features": [
    "AI 波束成形通话降噪"
   ],
   "sources": [
    "https://hitechcentury.com/sony-wf-1000xm6-malaysia/",
    "https://store.sony.com.my/products/wf-1000xm6"
   ],
   "image": "img/earbuds/sony-wf-1000xm6.png",
   "price_old": 1599
  },
  {
   "id": "redmi-buds-8-pro",
   "category": "earbuds",
   "brand": "Redmi",
   "model": "Buds 8 Pro",
   "launch_my": "2026-02",
   "price_myr": 289,
   "status": "在售",
   "image": "img/earbuds/redmi-buds-8-pro.png",
   "price_note": "",
   "specs": {
    "anc": true,
    "driver": "双单元",
    "codecs": "Dolby Audio, AAC, SBC, LDAC, LHDC 5.0",
    "spatial_audio": null,
    "bt_version": 5.4,
    "multipoint": true,
    "battery_buds_h": 8,
    "battery_total_h": 33,
    "wireless_charging": null,
    "bud_weight_g": null,
    "ip": "IP54",
    "anc_db": 55
   },
   "features": [
    "自适应降噪（最高约 52dB）",
    "Hi-Res Audio Wireless 认证"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lowyat.net/2026/383990/redmi-buds-8-pro/",
    "https://adamlobo.tv/?p=36107"
   ]
  },
  {
   "id": "huawei-freeclip-2-color-play",
   "category": "earbuds",
   "brand": "Huawei",
   "model": "FreeClip 2 Color Play",
   "launch_my": "2027-01-06",
   "price_myr": null,
   "status": "预购",
   "image": "img/earbuds/huawei-freeclip-2-color-play.png",
   "price_note": "华为大马官网 12 月 15 日开放预售：订金 RM50（至 2027 年 1 月 6 日 14:59），1 月 6–20 日付尾款；1 月 6 日正式推出，预购赠品最高值 RM149；马来西亚售价尚未公布",
   "specs": {
    "driver": "10.8 mm 强劲双振膜单元, 20 Hz to 20 kHz",
    "battery_buds_h": 9,
    "battery_total_h": 38,
    "ip": "IP57 · IP54",
    "bt_version": 6,
    "multipoint": true,
    "wireless_charging": true
   },
   "features": [
    "红蓝撞色声学球体",
    "红蓝黄装饰夹",
    "亮黄色充电盒",
    "C 形桥轻盈设计",
    "自适应音量",
    "清澈通话",
    "双设备连接"
   ],
   "ai_features": [],
   "sources": [
    "https://consumer.huawei.com/my/offer/audios/freeclip2-buy/",
    "https://consumer.huawei.com/my/headphones/freeclip2/specs/",
    "https://www.lowyat.net/2026/412083/huawei-freeclip-2-color-play-6-jan-2027/"
   ]
  },
  {
   "id": "huawei-freeclip-2",
   "category": "earbuds",
   "brand": "Huawei",
   "model": "FreeClip 2",
   "launch_my": "2026-01",
   "price_myr": 699,
   "status": "在售",
   "image": "img/earbuds/huawei-freeclip-2.png",
   "price_note": "华为官网限时价 RM699（原价 RM749），至 1 月 31 日",
   "specs": {
    "driver": "10.8 mm 强劲双振膜单元, 20 Hz to 20 kHz",
    "battery_buds_h": 9,
    "battery_total_h": 38,
    "ip": "IP57 · IP54",
    "bt_version": 6,
    "multipoint": true,
    "wireless_charging": true
   },
   "features": [
    "3 麦克风",
    "C 形桥轻盈设计",
    "舒适豆形设计",
    "声学球体",
    "精致方形表壳",
    "前沿科技",
    "自适应音量",
    "自适应人声增强",
    "清澈通话",
    "头部动作控制",
    "双设备连接",
    "充电 10 分钟听 3 小时"
   ],
   "ai_features": [],
   "sources": [],
   "price_date": "2026-12-25",
   "price_old": 749,
   "promo_until": "2027-01-31"
  },
  {
   "id": "redmi-buds-8-lite",
   "category": "earbuds",
   "brand": "Redmi",
   "model": "Buds 8 Lite",
   "launch_my": "2026-01",
   "price_myr": 99,
   "status": "在售",
   "image": "img/earbuds/redmi-buds-8-lite.png",
   "price_note": "",
   "specs": {
    "driver": "12.4mm 钛振膜动圈单元",
    "codecs": "AAC, SBC",
    "anc_db": 42,
    "anc": true,
    "battery_buds_h": 8,
    "battery_total_h": 36,
    "ip": "IP54",
    "bt_version": 5.4,
    "multipoint": true
   },
   "features": [
    "双麦 AI ENC 降噪",
    "频响范围 20Hz–20kHz",
    "出色抗风噪",
    "支持 Android / iOS 设备",
    "可自定义 EQ",
    "双设备连接",
    "Google 快速配对",
    "小米耳机应用",
    "智能敲击控制",
    "充电 10 分钟听 2 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "nothing-ear-3",
   "category": "earbuds",
   "brand": "Nothing",
   "model": "Ear (3)",
   "launch_my": "2025-10-06",
   "price_myr": 629,
   "status": "在售",
   "image": "img/earbuds/nothing-ear-3.png",
   "price_note": "Nothing 官网年终优惠延长至 2027 年 1 月 10 日；原价 RM759",
   "specs": {
    "anc": true,
    "driver": "12mm 动圈",
    "codecs": "AAC、SBC、LDAC, Hi-Res",
    "spatial_audio": null,
    "bt_version": 5.4,
    "multipoint": true,
    "battery_buds_h": 10,
    "battery_total_h": 38,
    "wireless_charging": null,
    "bud_weight_g": null,
    "ip": "IP54",
    "anc_db": 45
   },
   "features": [
    "Super Mic 通话（每耳 3 麦克风 + 骨传导拾音）",
    "45dB 实时自适应降噪",
    "10 分钟快充听 10 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://soyacincau.com/2025/09/19/nothing-ear-3-launched-rm-759-in-malaysia-features-super-mic-45db-anc-and-longer-battery-life/",
    "https://productnation.co/my/31143/nothing-ear-3-launch-RM759-release-malaysia",
    "https://my.nothing.tech/collections/sale",
    "https://newswav.com/article/nothing-and-cmf-extend-malaysia-new-year-deals-until-10-january-2027-A2612_GqXE9U"
   ],
   "price_old": 759,
   "price_date": "2026-11-28",
   "promo_until": "2027-01-10"
  },
  {
   "id": "airpods-pro-3",
   "category": "earbuds",
   "brand": "Apple",
   "model": "AirPods Pro 3",
   "launch_my": "2025-10",
   "price_myr": 999,
   "status": "在售",
   "price_note": "RM999",
   "specs": {
    "anc": true,
    "driver": "Apple 定制高振幅单元",
    "codecs": null,
    "spatial_audio": true,
    "bt_version": 5.3,
    "multipoint": null,
    "battery_buds_h": 8,
    "battery_total_h": 24,
    "wireless_charging": true,
    "bud_weight_g": 5.55,
    "ip": "IP57"
   },
   "features": [
    "自动切换设备",
    "音频共享",
    "查找 / 精确查找",
    "头部手势回应 Siri",
    "听力测试与助听功能",
    "个性化空间音频（头部追踪）",
    "运动心率追踪"
   ],
   "ai_features": [
    "自适应音频 (Adaptive Audio)",
    "对话感知 (Conversation Awareness)",
    "个性化音量 (Personalised Volume)",
    "Apple 智能 Siri"
   ],
   "sources": [
    "https://www.apple.com/my/airpods-pro/specs/",
    "https://www.apple.com/my/airpods-pro/"
   ],
   "image": "img/earbuds/airpods-pro-3.png"
  },
  {
   "id": "pixel-buds-pro-2",
   "category": "earbuds",
   "brand": "Google",
   "model": "Pixel Buds Pro 2",
   "launch_my": "2024-09-22",
   "price_myr": 1099,
   "status": "在售",
   "price_note": "",
   "specs": {
    "anc": true,
    "driver": "11mm 动圈",
    "codecs": "AAC, SBC",
    "spatial_audio": true,
    "bt_version": null,
    "multipoint": true,
    "battery_buds_h": 8,
    "battery_total_h": 30,
    "wireless_charging": true,
    "bud_weight_g": null,
    "ip": "IP54",
    "weight_total_g": 65
   },
   "features": [
    "Tensor A1 芯片",
    "Silent Seal 2.0 降噪",
    "对话检测",
    "Clear Calling 通话降噪"
   ],
   "ai_features": [
    "Gemini 免手机对话"
   ],
   "sources": [
    "https://soyacincau.com/2024/08/14/google-pixel-buds-pro-2-malaysia-price-specs-features/",
    "https://www.etvbharat.com/en/technology/google-pixel-watch-5-pixel-tag-pixel-buds-2-pro-pixel-buds-2a-enn26081301742"
   ],
   "image": "img/earbuds/pixel-buds-pro-2.png"
  },
  {
   "id": "google-pixel-buds-2a",
   "category": "earbuds",
   "brand": "Google",
   "model": "Pixel Buds 2a",
   "launch_my": null,
   "price_myr": 649,
   "status": "在售",
   "image": "img/earbuds/google-pixel-buds-2a.png",
   "price_note": "",
   "specs": {
    "driver": "11mm",
    "battery_buds_h": 10,
    "battery_total_h": 27,
    "ip": "IP54",
    "bt_version": 5.4
   },
   "features": [
    "双麦克风",
    "充电 10 分钟听 2 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "honor-choice-earbuds-clip",
   "category": "earbuds",
   "brand": "Honor",
   "model": "CHOICE Earbuds Clip",
   "launch_my": null,
   "price_myr": 499,
   "status": "在售",
   "image": "img/earbuds/honor-choice-earbuds-clip.png",
   "price_note": "",
   "specs": {
    "driver": "10.8mm, 双磁动圈单元",
    "codecs": "AAC, SBC",
    "battery_buds_h": 7,
    "battery_total_h": 36,
    "ip": "IP54",
    "bt_version": 5.3,
    "multipoint": true
   },
   "features": [
    "钛合金拱桥",
    "5.1g 轻量",
    "定向传声 · 减少漏音",
    "单手操作",
    "增强环绕声",
    "AI 通话降噪",
    "双设备连接",
    "语音助手",
    "轻触控制",
    "低延迟模式"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "honor-choice-earbuds-x5",
   "category": "earbuds",
   "brand": "Honor",
   "model": "CHOICE Earbuds X5",
   "launch_my": null,
   "price_myr": 259,
   "status": "在售",
   "image": "img/earbuds/honor-choice-earbuds-x5.png",
   "price_note": "",
   "specs": {
    "driver": "大动圈, 10mm",
    "codecs": "ACC HD, AAC, SBC",
    "anc_db": 30,
    "anc": true,
    "battery_buds_h": 9,
    "battery_total_h": 35,
    "ip": "IP54",
    "bt_version": 5.3
   },
   "features": [
    "双麦 ENC 通话降噪",
    "主动降噪",
    "通透环境声",
    "全入耳式佩戴",
    "游戏低延迟",
    "荣耀 AI 空间应用"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "honor-choice-earbuds-x7e",
   "category": "earbuds",
   "brand": "Honor",
   "model": "CHOICE Earbuds X7e",
   "launch_my": null,
   "price_myr": 199,
   "status": "在售",
   "image": "img/earbuds/honor-choice-earbuds-x7e.png",
   "price_note": "HONOR 官网现价 RM199（此前 RM99），目前缺货",
   "specs": {
    "driver": "双磁动圈单元, 12.4mm",
    "codecs": "AAC, SBC",
    "anc_db": 45,
    "anc": true,
    "latency_ms": 90,
    "battery_buds_h": 8,
    "battery_total_h": 40,
    "ip": "IP54",
    "bt_version": 5.3,
    "spatial_audio": true
   },
   "features": [
    "双麦 AI ENC 降噪",
    "半开放式主动降噪",
    "增强空间环绕声",
    "单耳 4.8g",
    "AI 降噪",
    "游戏模式",
    "查找耳机",
    "快速连接",
    "充电 10 分钟听 2 小时"
   ],
   "ai_features": [],
   "sources": [],
   "price_date": "2026-11-27"
  },
  {
   "id": "honor-choice-headphones-pro",
   "category": "earbuds",
   "brand": "Honor",
   "model": "CHOICE Headphones Pro",
   "launch_my": null,
   "price_myr": 399,
   "status": "在售",
   "image": "img/earbuds/honor-choice-headphones-pro.png",
   "price_note": "",
   "specs": {
    "driver": "40mm, 20 Hz ~ 20 kHz",
    "codecs": "Hi-Res",
    "battery_total_h": 80,
    "bt_version": 5.4
   },
   "features": [
    "自适应主动降噪",
    "耳道自适应技术",
    "游戏模式"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "huawei-freearc",
   "category": "earbuds",
   "brand": "Huawei",
   "model": "FreeArc",
   "launch_my": null,
   "price_myr": 299,
   "status": "在售",
   "image": "img/earbuds/huawei-freearc.png",
   "price_note": "",
   "specs": {
    "weight_total_g": 84.8,
    "driver": "17*12mm",
    "codecs": "AAC, SBC",
    "battery_buds_h": 7,
    "battery_total_h": 28,
    "ip": "IP57",
    "bt_version": 5.2
   },
   "features": [
    "双麦克风",
    "充电 10 分钟听 3 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "huawei-freebuds-6i",
   "category": "earbuds",
   "brand": "Huawei",
   "model": "FreeBuds 6i",
   "launch_my": null,
   "price_myr": 399,
   "status": "在售",
   "image": "img/earbuds/huawei-freebuds-6i.png",
   "price_note": "华为官网标价 RM399（此前 RM199），目前缺货",
   "specs": {
    "weight_total_g": 44.8,
    "driver": "11mm",
    "codecs": "AAC, SBC, LDAC, L2HC 2.0, Hi-Res",
    "anc_db": 27,
    "anc": true,
    "battery_buds_h": 8,
    "battery_total_h": 35,
    "ip": "IP54",
    "bt_version": 5.3,
    "multipoint": true
   },
   "features": [
    "3 麦克风",
    "充电 10 分钟听 4 小时"
   ],
   "ai_features": [],
   "sources": [],
   "price_date": "2026-11-27"
  },
  {
   "id": "huawei-freebuds-7i",
   "category": "earbuds",
   "brand": "Huawei",
   "model": "FreeBuds 7i",
   "launch_my": null,
   "price_myr": 299,
   "status": "在售",
   "image": "img/earbuds/huawei-freebuds-7i.png",
   "price_note": "华为官网限时价 RM299（原价 RM329），至 1 月 31 日",
   "specs": {
    "driver": "11 mm 四磁动圈单元, 20 Hz to 40 kHz",
    "codecs": "Hi-Res",
    "anc_db": 28,
    "anc": true,
    "battery_buds_h": 8,
    "battery_total_h": 35,
    "ip": "IP54",
    "bt_version": 5.4,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "智能动态降噪 4.0",
    "畅所欲言",
    "最高 90dB 无失真",
    "10 段 EQ",
    "360° 环绕声",
    "手势控制",
    "点头接听",
    "双设备连接",
    "AI 生活",
    "靠近配对",
    "充电 10 分钟听 4 小时"
   ],
   "ai_features": [],
   "sources": [],
   "price_date": "2026-12-25",
   "price_old": 329,
   "promo_until": "2027-01-31"
  },
  {
   "id": "huawei-freebuds-se-4-anc",
   "category": "earbuds",
   "brand": "Huawei",
   "model": "FreeBuds SE 4 ANC",
   "launch_my": null,
   "price_myr": 109,
   "status": "在售",
   "image": "img/earbuds/huawei-freebuds-se-4-anc.png",
   "price_note": "华为官网限时价 RM109（原价 RM249），至 1 月 31 日",
   "specs": {
    "driver": "10mm, 20-20KHz",
    "codecs": "AAC, SBC, mSBC",
    "latency_ms": 180,
    "battery_buds_h": 10,
    "battery_total_h": 50,
    "ip": "IP54",
    "bt_version": 5.4
   },
   "features": [
    "充电 10 分钟听 4 小时"
   ],
   "ai_features": [],
   "sources": [],
   "price_old": 249,
   "price_date": "2026-12-15",
   "promo_until": "2027-01-31"
  },
  {
   "id": "huawei-freeclip",
   "category": "earbuds",
   "brand": "Huawei",
   "model": "FreeClip",
   "launch_my": null,
   "price_myr": 899,
   "status": "在售",
   "price_note": "华为官网优惠价 RM459 已于 12 月 31 日到期，恢复原价 RM899；目前官网购买页读不到价格",
   "specs": {
    "weight_total_g": 55.7,
    "driver": "10.8mm",
    "codecs": "AAC, SBC, L2HC 2.0",
    "battery_buds_h": 8,
    "battery_total_h": 36,
    "ip": "IP54"
   },
   "features": [
    "双麦克风",
    "充电 10 分钟听 3 小时"
   ],
   "ai_features": [],
   "sources": [],
   "image": "img/earbuds/huawei-freeclip.png",
   "price_date": "2027-01-01"
  },
  {
   "id": "infinix-ai-buds",
   "category": "earbuds",
   "brand": "Infinix",
   "model": "AI BUDS",
   "launch_my": null,
   "price_myr": 399,
   "status": "在售",
   "image": "img/earbuds/infinix-ai-buds.png",
   "price_note": "Infinix Lazada 官方店售价（12 月 24 日查，不含平台优惠）",
   "specs": {
    "driver": "20Hz~20KHz, 10mm",
    "codecs": "Superior Sound Quality",
    "anc_db": 45,
    "anc": true,
    "bt_version": 5.4
   },
   "features": [
    "双麦克风",
    "游戏模式",
    "AI 翻译",
    "AI 语音助手",
    "智能触屏充电盒",
    "162 种语言翻译",
    "Folax 语音助手"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lazada.com.my/products/pdp-i4583493031.html"
   ],
   "price_date": "2026-12-24",
   "price_old": null
  },
  {
   "id": "infinix-gt-buds-5",
   "category": "earbuds",
   "brand": "Infinix",
   "model": "GT Buds 5",
   "launch_my": null,
   "price_myr": 169,
   "status": "在售",
   "image": "img/earbuds/infinix-gt-buds-5.png",
   "price_note": "",
   "specs": {
    "driver": "12mm, 20Hz~20KHz",
    "codecs": "LC3, Dolby Spatial Audio",
    "anc_db": 50,
    "anc": true,
    "latency_ms": 44,
    "battery_buds_h": 10,
    "battery_total_h": 40,
    "ip": "IP54",
    "bt_version": 6,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "电竞级稳固佩戴",
    "多点连接",
    "AI EQ",
    "AI 语音助手",
    "模式设置",
    "查找耳机",
    "充电 10 分钟听 3 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lowyat.net/2026/391745/infinix-gtwatch-5-pro-gtbuds-5-malaysia/"
   ],
   "price_date": "2026-12-24",
   "price_old": null
  },
  {
   "id": "infinix-xbuds-h5",
   "category": "earbuds",
   "brand": "Infinix",
   "model": "XBUDS H5",
   "launch_my": null,
   "price_myr": 59,
   "status": "在售",
   "image": "img/earbuds/infinix-xbuds-h5.png",
   "price_note": "Infinix Lazada 官方店售价（12 月 24 日查，不含平台优惠）",
   "specs": {
    "driver": "10mm",
    "codecs": "360° spatial audio",
    "latency_ms": 45,
    "battery_buds_h": 7.5,
    "battery_total_h": 30,
    "ip": "IP54",
    "bt_version": 6,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "双麦克风",
    "双设备连接",
    "智能弹窗配对",
    "游戏模式",
    "AI 驱动 DNS 3.0",
    "AI Mate 集成",
    "充电 10 分钟听 2 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lazada.com.my/products/pdp-i14950529677.html"
   ],
   "price_date": "2026-12-24",
   "price_old": null
  },
  {
   "id": "infinix-zclip",
   "category": "earbuds",
   "brand": "Infinix",
   "model": "ZCLIP",
   "launch_my": null,
   "price_myr": 189,
   "status": "在售",
   "image": "img/earbuds/infinix-zclip.png",
   "price_note": "Infinix Lazada 官方店售价（12 月 24 日查，不含平台优惠）",
   "specs": {
    "driver": "10 mm, 20Hz~20KHz",
    "battery_buds_h": 6.5,
    "battery_total_h": 23,
    "ip": "IP54",
    "bt_version": 6
   },
   "features": [
    "潮流耳夹设计",
    "动态低音增强",
    "零漏音"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lazada.com.my/products/pdp-i4711694968.html"
   ],
   "price_date": "2026-12-24",
   "price_old": null
  },
  {
   "id": "iqoo-buds-1i",
   "category": "earbuds",
   "brand": "iQOO",
   "model": "Buds 1i",
   "launch_my": null,
   "price_myr": 129,
   "status": "在售",
   "image": "img/earbuds/iqoo-buds-1i.png",
   "price_note": "",
   "specs": {
    "driver": "10mm",
    "latency_ms": 88,
    "battery_buds_h": 12,
    "battery_total_h": 50,
    "ip": "IP54",
    "bt_version": 5.4,
    "multipoint": true
   },
   "features": [
    "超重低音",
    "清晰人声",
    "充电 10 分钟听 3 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "iqoo-buds-air",
   "category": "earbuds",
   "brand": "iQOO",
   "model": "Buds Air",
   "launch_my": null,
   "price_myr": 99,
   "status": "在售",
   "image": "img/earbuds/iqoo-buds-air.png",
   "price_note": "vivo 官网现价 RM99（原价 RM129，优惠至 1 月 5 日）",
   "specs": {
    "driver": "12mm, 20 Hz-20000 Hz",
    "codecs": "AAC/SBC",
    "latency_ms": 88,
    "battery_buds_h": 5,
    "battery_total_h": 50,
    "ip": "IP54",
    "bt_version": 6,
    "multipoint": true
   },
   "features": [
    "AI 通话降噪麦克风",
    "游戏怪兽音效",
    "多设备双连接",
    "官方品质保证",
    "DeepX 3.0 音效",
    "人体工学设计",
    "全新半透明充电盒盖设计",
    "个性化主题弹窗",
    "充电 10 分钟听 2 小时"
   ],
   "ai_features": [],
   "sources": [],
   "price_old": 129,
   "price_date": "2027-01-01",
   "promo_until": "2027-01-05"
  },
  {
   "id": "iqoo-buds-pro",
   "category": "earbuds",
   "brand": "iQOO",
   "model": "Buds Pro",
   "launch_my": null,
   "price_myr": 149,
   "status": "在售",
   "price_note": "vivo 官网现价 RM149（原价 RM199，优惠至 1 月 5 日）",
   "specs": {
    "driver": "10mm, 20 Hz-20000 Hz",
    "codecs": "AAC, SBC, DeepX 4.0 stereo sound",
    "anc_db": 55,
    "anc": true,
    "latency_ms": 42,
    "battery_buds_h": 12,
    "battery_total_h": 55,
    "ip": "IP54",
    "bt_version": 6.1,
    "multipoint": true
   },
   "features": [
    "双麦克风",
    "双设备连接",
    "Google 快速配对",
    "查找我的耳机",
    "充电 10 分钟听 3.5 小时"
   ],
   "ai_features": [],
   "sources": [],
   "image": "img/earbuds/iqoo-buds-pro.png",
   "price_old": 199,
   "price_date": "2026-11-21",
   "promo_until": "2027-01-05"
  },
  {
   "id": "nothing-cmf-buds-2",
   "category": "earbuds",
   "brand": "Nothing",
   "model": "CMF Buds 2",
   "launch_my": null,
   "price_myr": 299,
   "status": "在售",
   "image": "img/earbuds/nothing-cmf-buds-2.png",
   "price_note": "Nothing 官网优惠结束，恢复 RM299",
   "specs": {
    "weight_total_g": 50.5,
    "driver": "11mm",
    "codecs": "AAC, SBC, DIRAC",
    "anc_db": 48,
    "anc": true,
    "latency_ms": 110,
    "battery_buds_h": 13.5,
    "battery_total_h": 55,
    "ip": "IP55",
    "bt_version": 5.4
   },
   "features": [
    "3 麦克风",
    "充电 10 分钟听 4 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://my.nothing.tech/collections/sale"
   ],
   "price_date": "2026-12-02"
  },
  {
   "id": "nothing-cmf-buds-2-plus",
   "category": "earbuds",
   "brand": "Nothing",
   "model": "CMF Buds 2 Plus",
   "launch_my": null,
   "price_myr": 229,
   "status": "在售",
   "image": "img/earbuds/nothing-cmf-buds-2-plus.png",
   "price_note": "",
   "specs": {
    "weight_total_g": 51.5,
    "driver": "12mm",
    "codecs": "Hi-Res, LDAC, AAC, SBC",
    "anc_db": 50,
    "anc": true,
    "latency_ms": 105,
    "battery_buds_h": 14,
    "battery_total_h": 61.5,
    "ip": "IP55",
    "bt_version": 5.4,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "3 麦克风",
    "充电 10 分钟听 8.5 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "nothing-cmf-buds-2a",
   "category": "earbuds",
   "brand": "Nothing",
   "model": "CMF Buds 2a",
   "launch_my": null,
   "price_myr": 159,
   "status": "在售",
   "image": "img/earbuds/nothing-cmf-buds-2a.png",
   "price_note": "",
   "specs": {
    "weight_total_g": 51.31,
    "driver": "12.4mm",
    "codecs": "DIRAC, AAC, SBC",
    "anc_db": 42,
    "anc": true,
    "latency_ms": 110,
    "battery_buds_h": 8,
    "battery_total_h": 35.5,
    "ip": "IP54",
    "bt_version": 5.4,
    "multipoint": true
   },
   "features": [
    "双麦克风",
    "充电 10 分钟听 5.5 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "nothing-cmf-buds-pro-2",
   "category": "earbuds",
   "brand": "Nothing",
   "model": "CMF Buds Pro 2",
   "launch_my": null,
   "price_myr": 249,
   "status": "在售",
   "image": "img/earbuds/nothing-cmf-buds-pro-2.png",
   "price_note": "Nothing 官网年终优惠延长至 2027 年 1 月 10 日；原价 RM299",
   "specs": {
    "weight_total_g": 55.8,
    "driver": "11mm, 6mm",
    "codecs": "Hi-Res, LDAC, DIRAC, AAC, SBC",
    "anc_db": 50,
    "anc": true,
    "latency_ms": 120,
    "battery_buds_h": 11,
    "battery_total_h": 43,
    "ip": "IP55",
    "bt_version": 5.4,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "3 麦克风",
    "充电 10 分钟听 3 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://newswav.com/article/nothing-and-cmf-extend-malaysia-new-year-deals-until-10-january-2027-A2612_GqXE9U"
   ],
   "price_old": 299,
   "price_date": "2026-12-01",
   "promo_until": "2027-01-10"
  },
  {
   "id": "nothing-cmf-headphone-pro",
   "category": "earbuds",
   "brand": "Nothing",
   "model": "CMF Headphone Pro",
   "launch_my": null,
   "price_myr": 389,
   "status": "在售",
   "image": "img/earbuds/nothing-cmf-headphone-pro.png",
   "price_note": "Nothing 官网年终优惠延长至 2027 年 1 月 10 日；原价 RM429",
   "specs": {
    "driver": "40mm, 20 Hz – 20 kHz",
    "codecs": "AAC、SBC、LDAC, Hi-Res",
    "anc_db": 40,
    "anc": true,
    "battery_total_h": 100,
    "bt_version": 5.4
   },
   "features": [
    "5 麦克风",
    "混合主动降噪",
    "ENVIRONMENT ADAPTIVE ANC 演算法",
    "通透模式",
    "3 個麥克風 ENC 通話架構",
    "抗風切聲網眼",
    "Google 快速配对与 Microsoft Swift Pair",
    "低延迟响应体验",
    "LED 充電狀態",
    "自訂等化器和控制",
    "尋找我的耳機"
   ],
   "ai_features": [],
   "sources": [
    "https://my.nothing.tech/collections/sale",
    "https://newswav.com/article/nothing-and-cmf-extend-malaysia-new-year-deals-until-10-january-2027-A2612_GqXE9U"
   ],
   "price_old": 429,
   "price_date": "2026-12-01",
   "promo_until": "2027-01-10"
  },
  {
   "id": "nothing-ear",
   "category": "earbuds",
   "brand": "Nothing",
   "model": "Ear",
   "launch_my": null,
   "price_myr": 659,
   "status": "在售",
   "image": "img/earbuds/nothing-ear.png",
   "price_note": "",
   "specs": {
    "weight_total_g": 51.9,
    "driver": "11mm",
    "codecs": "LHDC 5.0, LDAC, AAC, SBC",
    "anc_db": 45,
    "anc": true,
    "latency_ms": 120,
    "battery_buds_h": 8.5,
    "battery_total_h": 40.5,
    "ip": "IP54",
    "bt_version": 5.3,
    "multipoint": true
   },
   "features": [
    "3 麦克风",
    "充电 10 分钟听 10 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "nothing-ear-a",
   "category": "earbuds",
   "brand": "Nothing",
   "model": "Ear (a)",
   "launch_my": null,
   "price_myr": 399,
   "status": "在售",
   "image": "img/earbuds/nothing-ear-a.png",
   "price_note": "",
   "specs": {
    "weight_total_g": 49.2,
    "driver": "11mm",
    "codecs": "LDAC, AAC, SBC",
    "anc_db": 45,
    "anc": true,
    "latency_ms": 120,
    "battery_buds_h": 9.5,
    "battery_total_h": 42.5,
    "ip": "IP54",
    "bt_version": 5.3,
    "multipoint": true
   },
   "features": [
    "3 麦克风",
    "充电 10 分钟听 10 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "nothing-ear-open",
   "category": "earbuds",
   "brand": "Nothing",
   "model": "Ear (open)",
   "launch_my": null,
   "price_myr": 499,
   "status": "在售",
   "image": "img/earbuds/nothing-ear-open.png",
   "price_note": "Nothing 大马官网现价 RM499（划线价 RM659），截止日期未注明",
   "specs": {
    "weight_total_g": 80,
    "driver": "14.2mm",
    "codecs": "AAC, SBC",
    "battery_buds_h": 8,
    "battery_total_h": 30,
    "ip": "IP54",
    "bt_version": 5.3,
    "multipoint": true
   },
   "features": [
    "双麦克风",
    "充电 10 分钟听 2 小时"
   ],
   "ai_features": [],
   "sources": [],
   "price_old": 659
  },
  {
   "id": "nothing-headphone-1",
   "category": "earbuds",
   "brand": "Nothing",
   "model": "Headphone (1)",
   "launch_my": null,
   "price_myr": 1099,
   "status": "在售",
   "image": "img/earbuds/nothing-headphone-1.png",
   "price_note": "Nothing 官网优惠结束，恢复 RM1,099",
   "specs": {
    "weight_total_g": 329,
    "driver": "40mm",
    "codecs": "AAC, LDAC, SBC, Hi-Res, KEF",
    "anc_db": 42,
    "anc": true,
    "battery_total_h": 80,
    "ip": "IP52",
    "bt_version": 5.3,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "3 麦克风",
    "幫你分門別類",
    "充电 10 分钟听 10 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://my.nothing.tech/collections/sale"
   ],
   "price_date": "2026-12-02"
  },
  {
   "id": "nubia-liveclip",
   "category": "earbuds",
   "brand": "nubia",
   "model": "nubia LiveClip",
   "launch_my": null,
   "price_myr": 128,
   "status": "在售",
   "image": "img/earbuds/nubia-liveclip.png",
   "price_note": "",
   "specs": {
    "driver": "10mm",
    "codecs": "AAC, SBC",
    "battery_buds_h": 5,
    "battery_total_h": 20,
    "bt_version": 5.4
   },
   "features": [
    "内置智能芯片",
    "记忆合金 · 男女通用",
    "常驻智能陪伴助手",
    "nubia OPEN MUSIC 技术"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "nubia-wireless-earphones",
   "category": "earbuds",
   "brand": "nubia",
   "model": "nubia Wireless Earphones",
   "launch_my": null,
   "price_myr": 299,
   "status": "在售",
   "price_note": "",
   "specs": {},
   "features": [],
   "ai_features": [],
   "sources": [],
   "image": "img/earbuds/nubia-wireless-earphones.png"
  },
  {
   "id": "oppo-enco-air4",
   "category": "earbuds",
   "brand": "OPPO",
   "model": "Enco Air4",
   "launch_my": null,
   "price_myr": 149,
   "status": "在售",
   "image": "img/earbuds/oppo-enco-air4.png",
   "price_note": "OPPO 官网现价 RM149（划线价 RM249），未标明截止日期",
   "specs": {
    "weight_total_g": 46.2,
    "driver": "12.4mm",
    "codecs": "AAC, SBC",
    "anc_db": 32,
    "anc": true,
    "latency_ms": 47,
    "battery_buds_h": 12,
    "battery_total_h": 43,
    "ip": "IP55",
    "bt_version": 5.4
   },
   "features": [
    "双麦克风",
    "充电 10 分钟听 4 小时"
   ],
   "ai_features": [],
   "sources": [],
   "price_date": "2026-12-24",
   "price_old": 249
  },
  {
   "id": "oppo-enco-air5-pro",
   "category": "earbuds",
   "brand": "OPPO",
   "model": "Enco Air5 Pro",
   "launch_my": null,
   "price_myr": 349,
   "status": "在售",
   "image": "img/earbuds/oppo-enco-air5-pro.png",
   "price_note": "",
   "specs": {
    "driver": "12mm, 20 Hz~40 KHz",
    "codecs": "LHDC 5.0/AAC/SBC, Hi-Res",
    "anc_db": 55,
    "anc": true,
    "battery_buds_h": 13,
    "battery_total_h": 54,
    "ip": "IP55",
    "bt_version": 6,
    "multipoint": true
   },
   "features": [
    "3 麦克风",
    "人声降噪提升 2 倍",
    "三麦 AI 清晰通话",
    "智能场景降噪",
    "OPPO 灵动音频",
    "音效大师 EQ",
    "跨系统双连接",
    "Spotify 一键播放",
    "AI 翻译",
    "滑动调节音量"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "oppo-enco-buds3",
   "category": "earbuds",
   "brand": "OPPO",
   "model": "Enco Buds3",
   "launch_my": null,
   "price_myr": 99,
   "status": "在售",
   "image": "img/earbuds/oppo-enco-buds3.png",
   "price_note": "OPPO 官网现价 RM99（划线价 RM129）；12.12 Mega Sale 原定 12 月 15 日结束，官网目前仍显示此价，未标明新截止日期",
   "specs": {
    "weight_total_g": 39.2,
    "driver": "12.4mm",
    "codecs": "AAC, SBC",
    "latency_ms": 47,
    "battery_buds_h": 9.5,
    "battery_total_h": 48,
    "ip": "IP55",
    "bt_version": 5.4,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "旋律",
    "充电 10 分钟听 3 小时"
   ],
   "ai_features": [],
   "sources": [],
   "price_date": "2026-12-02",
   "price_old": 129
  },
  {
   "id": "oppo-enco-buds3-pro",
   "category": "earbuds",
   "brand": "OPPO",
   "model": "Enco Buds3 Pro",
   "launch_my": null,
   "price_myr": 169,
   "status": "在售",
   "image": "img/earbuds/oppo-enco-buds3-pro.png",
   "price_note": "",
   "specs": {
    "weight_total_g": 42.7,
    "driver": "12.4mm, 20-20KHz",
    "codecs": "AAC, SBC",
    "anc_db": 32,
    "anc": true,
    "latency_ms": 47,
    "battery_buds_h": 12,
    "battery_total_h": 54,
    "ip": "IP55",
    "bt_version": 5.4,
    "multipoint": true
   },
   "features": [
    "单击 / 双击 / 三击 / 超长按",
    "智能 AI 助手",
    "双设备连接",
    "Google 快速配对",
    "Enco 大师均衡器",
    "充电 10 分钟听 4 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "oppo-enco-x3s",
   "category": "earbuds",
   "brand": "OPPO",
   "model": "Enco X3s",
   "launch_my": null,
   "price_myr": 599,
   "status": "在售",
   "image": "img/earbuds/oppo-enco-x3s.png",
   "price_note": "OPPO 官网商店显示已下架（12 月 14 日查），官网产品介绍页仍在",
   "specs": {
    "driver": "Dual 动圈单元s with 强劲Dual DACs, 11mm + 6mm",
    "codecs": "Hi-Res Audio with LHDC 5.0, LHDC 5.0/AAC/SBC",
    "anc_db": 55,
    "anc": true,
    "battery_buds_h": 11,
    "battery_total_h": 45,
    "ip": "IP55",
    "bt_version": 5.4,
    "multipoint": true
   },
   "features": [
    "丹拿 (Dynaudio) 调音",
    "AI 翻译",
    "OPPO 灵动音频",
    "黄金音质 2.0",
    "高级人声降噪系统",
    "实时动态降噪",
    "自适应模式",
    "AI 清晰通话",
    "触控音量调节",
    "双设备连接"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "realme-buds-air6",
   "category": "earbuds",
   "brand": "realme",
   "model": "Buds Air6",
   "launch_my": null,
   "price_myr": 199,
   "status": "在售",
   "image": "img/earbuds/realme-buds-air6.png",
   "price_note": "",
   "specs": {
    "driver": "12.4mm",
    "codecs": "LHDC 5.0, AAC, SBC",
    "anc_db": 50,
    "anc": true,
    "latency_ms": 55,
    "battery_buds_h": 10,
    "battery_total_h": 40,
    "ip": "IP55",
    "bt_version": 5.3
   },
   "features": [
    "3 麦克风",
    "心流模式 (Mindflow)",
    "充电 10 分钟听 7 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "realme-buds-air6-pro",
   "category": "earbuds",
   "brand": "realme",
   "model": "Buds Air6 Pro",
   "launch_my": null,
   "price_myr": 399,
   "status": "在售",
   "image": "img/earbuds/realme-buds-air6-pro.png",
   "price_note": "",
   "specs": {
    "driver": "11mm, 6mm",
    "codecs": "LDAC, AAC, SBC, Hi-Res",
    "anc_db": 50,
    "anc": true,
    "latency_ms": 55,
    "battery_buds_h": 10,
    "battery_total_h": 40,
    "ip": "IP55",
    "bt_version": 5.3,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "3 麦克风",
    "360° 空间音频",
    "降噪",
    "双设备连接",
    "充电 10 分钟听 7 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "realme-buds-air7",
   "category": "earbuds",
   "brand": "realme",
   "model": "Buds Air7",
   "launch_my": null,
   "price_myr": 299,
   "status": "在售",
   "image": "img/earbuds/realme-buds-air7.png",
   "price_note": "",
   "specs": {
    "driver": "12.4mm",
    "codecs": "LHDC 5.0, Hi-Res, SBC, AAC",
    "anc_db": 52,
    "anc": true,
    "latency_ms": 45,
    "battery_buds_h": 13,
    "battery_total_h": 52,
    "ip": "IP55",
    "bt_version": 5.4,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "3 麦克风",
    "充电 10 分钟听 10 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "realme-buds-air7-pro",
   "category": "earbuds",
   "brand": "realme",
   "model": "Buds Air7 Pro",
   "launch_my": null,
   "price_myr": 399,
   "status": "在售",
   "image": "img/earbuds/realme-buds-air7-pro.png",
   "price_note": "",
   "specs": {
    "driver": "11mm, 6mm",
    "codecs": "Hi-Res, LHDC 5.0, SBC, AAC",
    "anc_db": 53,
    "anc": true,
    "latency_ms": 45,
    "battery_buds_h": 12,
    "battery_total_h": 48,
    "ip": "IP55",
    "bt_version": 5.4
   },
   "features": [
    "3 麦克风",
    "AI 实时翻译",
    "AI 面对面翻译",
    "同级首款航空铝设计",
    "充电 10 分钟听 11 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "realme-buds-air8",
   "category": "earbuds",
   "brand": "realme",
   "model": "Buds Air8",
   "launch_my": null,
   "price_myr": 299,
   "status": "在售",
   "price_note": "realme Lazada 官方店售价（12 月 24 日查，不含平台优惠）",
   "specs": {
    "driver": "11mm + 6mm",
    "codecs": "SBC, AAC, LHDC, Hi-Res",
    "anc_db": 55,
    "anc": true,
    "latency_ms": 45,
    "battery_buds_h": 14,
    "battery_total_h": 58,
    "ip": "IP55",
    "bt_version": 5.4,
    "spatial_audio": true
   },
   "features": [
    "3 麦克风",
    "3 设备连接",
    "Swift Pair 快速配对",
    "Google Gemini",
    "AI 面对面翻译",
    "AI 实时翻译",
    "实时自适应降噪",
    "耳道自适应降噪",
    "3D 空间与动态音频",
    "NextBass 低音算法",
    "充电 10 分钟听 11 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lazada.com.my/products/pdp-i14884798086.html"
   ],
   "image": "img/earbuds/realme-buds-air8.png",
   "price_date": "2026-12-24",
   "price_old": null
  },
  {
   "id": "realme-buds-clip",
   "category": "earbuds",
   "brand": "realme",
   "model": "Buds Clip",
   "launch_my": null,
   "price_myr": 249,
   "status": "在售",
   "image": "img/earbuds/realme-buds-clip.png",
   "price_note": "realme Lazada 官方店标价 RM399，减店家券 RM150 后的价格（12 月 25 日查，不含平台优惠）",
   "specs": {
    "driver": "11mm Dual-Magnet 大振幅",
    "codecs": "AAC, SBC",
    "latency_ms": 45,
    "battery_buds_h": 7,
    "battery_total_h": 36,
    "ip": "IP55",
    "bt_version": 5.4,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "贴耳设计",
    "钛合金贴合设计",
    "5.3g 轻如纸",
    "AI 翻译器",
    "NextBass 低音算法",
    "磨砂质感设计",
    "85dB 整机声压",
    "3D 空间音频",
    "定向声跃技术",
    "智能敲击控制"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lazada.com.my/products/pdp-i4780816036.html"
   ],
   "price_old": 399,
   "price_date": "2026-12-25"
  },
  {
   "id": "realme-buds-t01",
   "category": "earbuds",
   "brand": "realme",
   "model": "Buds T01",
   "launch_my": null,
   "price_myr": 119,
   "status": "在售",
   "image": "img/earbuds/realme-buds-t01.png",
   "price_note": "",
   "specs": {
    "driver": "13mm, 20-40KHz",
    "latency_ms": 88,
    "battery_buds_h": 6,
    "battery_total_h": 28,
    "bt_version": 5.4
   },
   "features": [
    "AI 通话 ENC 降噪",
    "充电 10 分钟听 2 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "realme-buds-t200",
   "category": "earbuds",
   "brand": "realme",
   "model": "Buds T200",
   "launch_my": null,
   "price_myr": 99,
   "status": "在售",
   "image": "img/earbuds/realme-buds-t200.png",
   "price_note": "realme Lazada 官方店标价 RM199，减店家券 RM100 后的价格（12 月 25 日查，不含平台优惠）",
   "specs": {
    "driver": "12.4mm",
    "codecs": "Hi-Res, LDAC, 990kbps, 20-40KHz, AAC, SBC",
    "anc_db": 32,
    "anc": true,
    "latency_ms": 45,
    "battery_buds_h": 10,
    "battery_total_h": 50,
    "ip": "IP55",
    "bt_version": 5.4,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "双麦克风",
    "双设备连接 2.0",
    "动态音频",
    "3D 空间音效",
    "充电 10 分钟听 5 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lazada.com.my/products/pdp-i4718629541.html"
   ],
   "price_old": 199,
   "price_date": "2026-12-25"
  },
  {
   "id": "realme-buds-t200-lite",
   "category": "earbuds",
   "brand": "realme",
   "model": "Buds T200 Lite",
   "launch_my": null,
   "price_myr": 69,
   "status": "在售",
   "image": "img/earbuds/realme-buds-t200-lite.png",
   "price_note": "realme Lazada 官方店标价 RM119，减店家券 RM50 后的价格（12 月 24 日查，不含平台优惠）",
   "specs": {
    "driver": "12.4mm",
    "codecs": "AAC, SBC",
    "battery_buds_h": 7,
    "battery_total_h": 48,
    "bt_version": 5.4,
    "multipoint": true
   },
   "features": [
    "双麦克风",
    "四麦 AI 深度通话降噪",
    "双设备连接",
    "超低延迟",
    "充电 10 分钟听 5 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lazada.com.my/products/pdp-i4581564584.html"
   ],
   "price_date": "2026-12-24",
   "price_old": 119
  },
  {
   "id": "realme-buds-t310",
   "category": "earbuds",
   "brand": "realme",
   "model": "Buds T310",
   "launch_my": null,
   "price_myr": 169,
   "status": "在售",
   "image": "img/earbuds/realme-buds-t310.png",
   "price_note": "",
   "specs": {
    "driver": "12.4mm",
    "codecs": "AAC, SBC",
    "anc_db": 46,
    "anc": true,
    "latency_ms": 45,
    "battery_buds_h": 9,
    "battery_total_h": 40,
    "ip": "IP55",
    "bt_version": 5.4,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "3 麦克风",
    "充电 10 分钟听 5 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "realme-buds-t500-pro",
   "category": "earbuds",
   "brand": "realme",
   "model": "Buds T500 Pro",
   "launch_my": "2026-04",
   "price_myr": 199,
   "status": "在售",
   "image": "img/earbuds/realme-buds-t500-pro.png",
   "price_note": "2026 年 4 月随 realme 16 Pro 系列在大马推出，网上独家，首发价 RM199；realme 官网「Buy Now」跳转官方 Shopee / Lazada / TikTok Shop",
   "specs": {
    "driver": "12.4mm",
    "codecs": "Hi-Res Audio with LHDC 5.0, Up to 1000kbps Full-Bandwidth Transmission",
    "anc_db": 50,
    "anc": true,
    "latency_ms": 45,
    "battery_buds_h": 13.5,
    "battery_total_h": 56,
    "ip": "IP55",
    "bt_version": 6.1
   },
   "features": [
    "3 麦克风",
    "糖果盒设计",
    "心流模式 (Mindflow)",
    "多种 EQ 模式",
    "AI 面对面翻译",
    "3 设备无缝切换",
    "查找我的耳机"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lowyat.net/2026/388609/realme-buds-t500-pro-buds-air-8-from-rm199/"
   ]
  },
  {
   "id": "redmagic-cyberbuds-dao-tws",
   "category": "earbuds",
   "brand": "RedMagic",
   "model": "REDMAGIC Cyberbuds DAO TWS",
   "launch_my": null,
   "price_myr": 1299,
   "status": "在售",
   "image": "img/earbuds/redmagic-cyberbuds-dao-tws.png",
   "price_note": "",
   "specs": {
    "driver": "11mm 线性石墨烯单元",
    "codecs": "Hi-Res, DTSX, AAC, SBC, LE Audio, LHDC 5.0, aptX",
    "anc_db": 48,
    "anc": true,
    "latency_ms": 28,
    "battery_total_h": null,
    "bt_version": 5.3,
    "wireless_charging": true,
    "battery_buds_h": 7
   },
   "features": [
    "极致美学",
    "独特开盒设计",
    "高通 S3 Gen 2 音频平台",
    "AI 主动降噪",
    "兼容多设备",
    "无线充电座",
    "高通 LE Audio 2.4G 芯片"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "redmi-buds-4-active",
   "category": "earbuds",
   "brand": "Redmi",
   "model": "Buds 4 Active",
   "launch_my": null,
   "price_myr": 69,
   "status": "在售",
   "image": "img/earbuds/redmi-buds-4-active.png",
   "price_note": "",
   "specs": {
    "weight_total_g": 42,
    "driver": "12mm",
    "codecs": "SBC",
    "battery_buds_h": 5,
    "battery_total_h": 28,
    "bt_version": 5.3
   },
   "features": [
    "通话降噪",
    "充电 10 分钟听 2 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "redmi-buds-5",
   "category": "earbuds",
   "brand": "Redmi",
   "model": "Buds 5",
   "launch_my": null,
   "price_myr": 109,
   "status": "在售",
   "image": "img/earbuds/redmi-buds-5.png",
   "price_note": "",
   "specs": {
    "weight_total_g": 42,
    "driver": "12.4mm",
    "anc_db": 46,
    "anc": true,
    "battery_buds_h": 10,
    "battery_total_h": 40,
    "bt_version": 5.3,
    "multipoint": true
   },
   "features": [
    "双麦克风"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "redmi-buds-5-pro",
   "category": "earbuds",
   "brand": "Redmi",
   "model": "Buds 5 Pro",
   "launch_my": null,
   "price_myr": 179,
   "status": "在售",
   "image": "img/earbuds/redmi-buds-5-pro.png",
   "price_note": "mi.com 现价 RM179，划线价 RM299",
   "specs": {
    "weight_total_g": 42.8,
    "driver": "10mm, 11mm",
    "codecs": "LDAC",
    "anc_db": 52,
    "anc": true,
    "battery_buds_h": 10,
    "battery_total_h": 38,
    "ip": "IP54",
    "bt_version": 5.3,
    "multipoint": true
   },
   "features": [
    "3 麦克风",
    "三击操作",
    "长按操作 · 双设备智能连接 · 入耳检测",
    "充电 10 分钟听 4 小时"
   ],
   "ai_features": [],
   "sources": [],
   "price_old": 299,
   "price_date": "2026-12-01"
  },
  {
   "id": "redmi-buds-6",
   "category": "earbuds",
   "brand": "Redmi",
   "model": "Buds 6",
   "launch_my": null,
   "price_myr": 149,
   "status": "在售",
   "price_note": "",
   "specs": {
    "weight_total_g": 43.2,
    "driver": "12.4mm, 5.5mm",
    "codecs": "AAC, SBC",
    "anc_db": 49,
    "anc": true,
    "battery_buds_h": 10,
    "battery_total_h": 42,
    "ip": "IP54",
    "bt_version": 5.4,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "双麦克风",
    "充电 10 分钟听 4 小时"
   ],
   "ai_features": [],
   "sources": [],
   "image": "img/earbuds/redmi-buds-6.png"
  },
  {
   "id": "redmi-buds-6-active",
   "category": "earbuds",
   "brand": "Redmi",
   "model": "Buds 6 Active",
   "launch_my": null,
   "price_myr": 69,
   "status": "在售",
   "image": "img/earbuds/redmi-buds-6-active.png",
   "price_note": "",
   "specs": {
    "weight_total_g": 38,
    "driver": "14.2mm 动圈单元",
    "codecs": "SBC",
    "latency_ms": 90,
    "battery_buds_h": 6,
    "battery_total_h": 30,
    "bt_version": 5.4,
    "spatial_audio": true
   },
   "features": [
    "双麦克风",
    "5 种内置 EQ",
    "语音助手",
    "快速连接",
    "快速配对",
    "充电 10 分钟听 1 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "redmi-buds-6-lite",
   "category": "earbuds",
   "brand": "Redmi",
   "model": "Buds 6 Lite",
   "launch_my": null,
   "price_myr": 85,
   "status": "在售",
   "image": "img/earbuds/redmi-buds-6-lite.png",
   "price_note": "",
   "specs": {
    "weight_total_g": 47,
    "driver": "12.4mm",
    "codecs": "AAC",
    "anc_db": 40,
    "anc": true,
    "battery_buds_h": 7,
    "battery_total_h": 38,
    "bt_version": 5.3
   },
   "features": [
    "双麦克风",
    "充电 10 分钟听 2 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "redmi-buds-6-play",
   "category": "earbuds",
   "brand": "Redmi",
   "model": "Buds 6 Play",
   "launch_my": null,
   "price_myr": 55,
   "status": "在售",
   "image": "img/earbuds/redmi-buds-6-play.png",
   "price_note": "",
   "specs": {
    "weight_total_g": 40,
    "driver": "10mm",
    "battery_buds_h": 7.5,
    "battery_total_h": 35,
    "bt_version": 5.4
   },
   "features": [
    "AI 通话降噪 · 5 种 EQ 模式",
    "充电 10 分钟听 3 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "redmi-buds-6-pro",
   "category": "earbuds",
   "brand": "Redmi",
   "model": "Buds 6 Pro",
   "launch_my": null,
   "price_myr": 279,
   "status": "在售",
   "image": "img/earbuds/redmi-buds-6-pro.png",
   "price_note": "",
   "specs": {
    "weight_total_g": 46.5,
    "driver": "11mm, 6.7mm",
    "codecs": "LDAC, AAC, SBC",
    "anc_db": 55,
    "anc": true,
    "battery_buds_h": 9.5,
    "battery_total_h": 36,
    "ip": "IP54",
    "bt_version": 5.3
   },
   "features": [
    "3 麦克风",
    "充电 10 分钟听 3 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "samsung-galaxy-buds-core",
   "category": "earbuds",
   "brand": "Samsung",
   "model": "Galaxy Buds Core",
   "launch_my": null,
   "price_myr": 199,
   "status": "在售",
   "image": "img/earbuds/samsung-galaxy-buds-core.png",
   "price_note": "",
   "specs": {
    "driver": "10mm",
    "codecs": "AAC, SBC, Scalable Codec",
    "battery_buds_h": 8,
    "battery_total_h": 35,
    "ip": "IP54",
    "bt_version": 5.4
   },
   "features": [
    "3 麦克风",
    "充电 10 分钟听 2.5 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "samsung-galaxy-buds3",
   "category": "earbuds",
   "brand": "Samsung",
   "model": "Galaxy Buds3",
   "launch_my": null,
   "price_myr": 599,
   "status": "在售",
   "image": "img/earbuds/samsung-galaxy-buds3.png",
   "price_note": "",
   "specs": {
    "weight_total_g": 55.9,
    "driver": "11mm",
    "codecs": "SSC-UHQ, SSC, AAC, SBC",
    "battery_buds_h": 6.5,
    "battery_total_h": 30,
    "ip": "IP57",
    "bt_version": 5.4
   },
   "features": [
    "3 麦克风"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "samsung-galaxy-buds3-fe",
   "category": "earbuds",
   "brand": "Samsung",
   "model": "Galaxy Buds3 FE",
   "launch_my": null,
   "price_myr": 499,
   "status": "在售",
   "price_note": "",
   "specs": {
    "battery_buds_h": 8.5,
    "battery_total_h": 30,
    "ip": "IP54",
    "spatial_audio": true
   },
   "features": [
    "360 音频",
    "主动降噪",
    "捏合控制",
    "与 Gemini 对话"
   ],
   "ai_features": [],
   "sources": [],
   "image": "img/earbuds/samsung-galaxy-buds3-fe.png"
  },
  {
   "id": "sony-inzone-buds",
   "category": "earbuds",
   "brand": "Sony",
   "model": "INZONE Buds",
   "launch_my": null,
   "price_myr": 699,
   "status": "在售",
   "price_note": "Sony 大马官网现价 RM699（原价 RM899），未注明截止日期",
   "specs": {
    "weight_total_g": 63,
    "driver": "8.4mm",
    "codecs": "LC3",
    "battery_buds_h": 12,
    "battery_total_h": 24,
    "bt_version": 5.3,
    "spatial_audio": true
   },
   "features": [
    "充电 10 分钟听 1 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://www.sony.com.my/gaming-gear/products/inzone-buds"
   ],
   "image": "img/earbuds/sony-inzone-buds.png",
   "price_old": 899,
   "price_date": "2026-12-14"
  },
  {
   "id": "sony-linkbuds-fit",
   "category": "earbuds",
   "brand": "Sony",
   "model": "LinkBuds Fit",
   "launch_my": null,
   "price_myr": 499,
   "status": "在售",
   "image": "img/earbuds/sony-linkbuds-fit.png",
   "price_note": "Sony 大马官网特价 RM499（原价 RM999），截止日期未注明",
   "specs": {
    "driver": "8.4mm, 20 Hz-20000 Hz, 20 Hz-40000 Hz, 动圈单元 X",
    "codecs": "DSEE, AAC, SBC, LDAC, LC3, Hi-Res, DSEE Extreme, BRAVIA",
    "battery_buds_h": 5.5,
    "battery_total_h": 21,
    "bt_version": 5.3,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "环境声模式 · 快速关注 · DSEE",
    "直观操作",
    "自动环境声",
    "高级降噪",
    "超清通话",
    "头部追踪",
    "360 Reality Audio 认证",
    "360 空间声场个性化",
    "快捷访问",
    "场景化聆听",
    "充电 10 分钟听 2 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://www.sony.com.my/headphones/products/linkbuds-fit"
   ],
   "price_old": 999,
   "price_date": "2026-12-07"
  },
  {
   "id": "sony-linkbuds-open",
   "category": "earbuds",
   "brand": "Sony",
   "model": "LinkBuds Open",
   "launch_my": null,
   "price_myr": 599,
   "status": "在售",
   "image": "img/earbuds/sony-linkbuds-open.png",
   "price_note": "Sony 大马官网特价 RM599（原价 RM999），截止日期未注明",
   "specs": {
    "driver": "11mm, 20 Hz-20000 Hz",
    "codecs": "DSEE, AAC, SBC, LC3, BRAVIA",
    "battery_buds_h": 8,
    "battery_total_h": 22,
    "bt_version": 5.3,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "集成处理器 V2",
    "自适应音量控制",
    "头部追踪",
    "360 Reality Audio 认证",
    "360 空间声场个性化",
    "快捷访问",
    "场景化聆听",
    "自动播放音乐",
    "大面积触控",
    "即停即播",
    "充电 10 分钟听 2 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://www.sony.com.my/headphones/products/linkbuds-open"
   ],
   "price_old": 999,
   "price_date": "2026-12-07"
  },
  {
   "id": "sony-linkbuds-s",
   "category": "earbuds",
   "brand": "Sony",
   "model": "LinkBuds S",
   "launch_my": null,
   "price_myr": 399,
   "status": "在售",
   "image": "img/earbuds/sony-linkbuds-s.png",
   "price_note": "Sony 大马官网现价 RM399（原价 RM929），未注明截止日期",
   "specs": {
    "weight_total_g": 44.6,
    "driver": "5mm",
    "codecs": "LDAC, AAC, SBC",
    "battery_buds_h": 9,
    "battery_total_h": 20,
    "bt_version": 5.2
   },
   "features": [
    "环境声模式 · 快速关注 · DSEE",
    "充电 10 分钟听 2 小时"
   ],
   "ai_features": [],
   "sources": [],
   "price_old": 929,
   "price_date": "2026-12-14"
  },
  {
   "id": "sony-wf-1000xm5",
   "category": "earbuds",
   "brand": "Sony",
   "model": "WF-1000XM5",
   "launch_my": null,
   "price_myr": 699,
   "status": "在售",
   "image": "img/earbuds/sony-wf-1000xm5.png",
   "price_note": "Sony 大马官网现售 RM699（原价 RM1,399），未注明截止日期",
   "specs": {
    "weight_total_g": 50.8,
    "driver": "8.4mm",
    "codecs": "LC3, LDAC, AAC, SBC",
    "battery_buds_h": 12,
    "battery_total_h": 36,
    "bt_version": 5.3,
    "multipoint": true
   },
   "features": [
    "3 麦克风",
    "触控播放控制",
    "充电 10 分钟听 3 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://www.sony.com.my/headphones/products/wf-1000xm5"
   ],
   "price_old": 1399
  },
  {
   "id": "sony-wf-c510",
   "category": "earbuds",
   "brand": "Sony",
   "model": "WF-C510",
   "launch_my": null,
   "price_myr": 213,
   "status": "在售",
   "image": "img/earbuds/sony-wf-c510.png",
   "price_note": "Sony 大马官网现售 RM213（原价 RM299），未注明截止日期",
   "specs": {
    "driver": "6mm, 20 Hz-20000 Hz",
    "codecs": "AAC, SBC, DSEE",
    "battery_buds_h": 11,
    "battery_total_h": 22,
    "bt_version": 5.3,
    "spatial_audio": true
   },
   "features": [
    "360 Reality Audio 认证",
    "360 空间声场个性化",
    "快捷访问",
    "语音控制",
    "快速配对",
    "充电 10 分钟听 2 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://www.sony.com.my/headphones/products/wf-c510"
   ],
   "price_old": 299,
   "price_date": "2026-12-30"
  },
  {
   "id": "sony-wf-c710n",
   "category": "earbuds",
   "brand": "Sony",
   "model": "WF-C710N",
   "launch_my": null,
   "price_myr": 369,
   "status": "在售",
   "image": "img/earbuds/sony-wf-c710n.png",
   "price_note": "Sony 大马官网现价 RM369（原价 RM499）",
   "specs": {
    "driver": "5mm, 20 Hz-20000 Hz",
    "codecs": "DSEE, AAC, SBC, BRAVIA, Dolby Atmos",
    "battery_buds_h": 8.5,
    "battery_total_h": 30,
    "bt_version": 5.3,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "双麦克风 + 双噪声传感器",
    "清澈通话",
    "360 Reality Audio 认证",
    "360 空间声场个性化",
    "触控操作",
    "快捷访问",
    "多点连接",
    "语音控制",
    "快速配对"
   ],
   "ai_features": [],
   "sources": [],
   "price_old": 499,
   "price_date": "2026-11-25"
  },
  {
   "id": "techlife-clip-on-earbuds-2",
   "category": "earbuds",
   "brand": "TechLife",
   "model": "Clip-On Earbuds 2",
   "launch_my": null,
   "price_myr": 99,
   "status": "在售",
   "price_note": "",
   "specs": {
    "driver": "13mm",
    "latency_ms": 53,
    "battery_total_h": 25
   },
   "features": [
    "环境降噪 · 智能触控"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "techlife-studio-h1",
   "category": "earbuds",
   "brand": "TechLife",
   "model": "TechLife Studio H1",
   "launch_my": null,
   "price_myr": 199,
   "status": "在售",
   "price_note": "realme Lazada 官方店标价 RM399，减店家券 RM200 后的价格（12 月 24 日查，不含平台优惠）",
   "specs": {
    "driver": "40mm",
    "codecs": "AAC, SBC, LDAC, Hi-Res",
    "anc_db": 43,
    "anc": true,
    "latency_ms": 80,
    "battery_total_h": 70,
    "bt_version": 5.4,
    "spatial_audio": true,
    "multipoint": true
   },
   "features": [
    "亲肤素皮材质",
    "可伸缩头梁",
    "功能键",
    "记忆海绵耳垫",
    "Google 快速配对 · 双设备连接",
    "充电 10 分钟听 10 小时"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lazada.com.my/products/pdp-i4653777446.html"
   ],
   "image": "img/earbuds/techlife-studio-h1.png",
   "price_date": "2026-12-24",
   "price_old": 399
  },
  {
   "id": "techlife-wireless-earbuds",
   "category": "earbuds",
   "brand": "TechLife",
   "model": "Wireless Earbuds",
   "launch_my": null,
   "price_myr": 169,
   "status": "在售",
   "price_note": "",
   "specs": {
    "driver": "13mm",
    "latency_ms": 58,
    "battery_total_h": 30
   },
   "features": [
    "AI 环境降噪"
   ],
   "ai_features": [],
   "sources": [],
   "image": "img/earbuds/techlife-wireless-earbuds.png"
  },
  {
   "id": "tecno-buds-4-air",
   "category": "earbuds",
   "brand": "Tecno",
   "model": "Buds 4 Air",
   "launch_my": null,
   "price_myr": 91,
   "status": "在售",
   "image": "img/earbuds/tecno-buds-4-air.png",
   "price_note": "",
   "specs": {
    "driver": "10mm",
    "bt_version": 5.4
   },
   "features": [
    "超级迷你",
    "快速连接弹窗（可换皮肤）"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "tecno-true-1-air",
   "category": "earbuds",
   "brand": "Tecno",
   "model": "True 1 Air",
   "launch_my": null,
   "price_myr": 193,
   "status": "在售",
   "image": "img/earbuds/tecno-true-1-air.png",
   "price_note": "",
   "specs": {
    "anc_db": 42,
    "anc": true,
    "battery_buds_h": 8.5,
    "battery_total_h": 50,
    "bt_version": 5.4
   },
   "features": [
    "三麦 ENC 清晰通话",
    "单手易滑设计"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "vivo-buds",
   "category": "earbuds",
   "brand": "vivo",
   "model": "Buds",
   "launch_my": null,
   "price_myr": 129,
   "status": "在售",
   "image": "img/earbuds/vivo-buds.png",
   "price_note": "",
   "specs": {
    "driver": "10mm",
    "codecs": "AAC",
    "latency_ms": 88,
    "battery_buds_h": 12,
    "battery_total_h": 50,
    "ip": "IP54",
    "bt_version": 5.4,
    "multipoint": true
   },
   "features": [
    "充电 10 分钟听 3 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "vivo-buds-air3",
   "category": "earbuds",
   "brand": "vivo",
   "model": "Buds Air3",
   "launch_my": null,
   "price_myr": 129,
   "status": "在售",
   "image": "img/earbuds/vivo-buds-air3.png",
   "price_note": "",
   "specs": {
    "driver": "12mm, vivo 金耳朵调音",
    "codecs": "DeepX Sound Effects",
    "latency_ms": 88,
    "battery_buds_h": 10,
    "battery_total_h": 50,
    "ip": "IP54",
    "multipoint": true
   },
   "features": [
    "AI 通话降噪麦克风",
    "3.6g 轻盈佩戴",
    "人体工学设计",
    "双设备连接",
    "个性化萌宠弹窗",
    "远程相机控制",
    "查找我的耳机",
    "Google 语音助手",
    "便捷控制",
    "多设备双连接",
    "vivo 品质保证",
    "充电 10 分钟听 3 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "vivo-tws-3e",
   "category": "earbuds",
   "brand": "vivo",
   "model": "TWS 3e",
   "launch_my": null,
   "price_myr": 199,
   "status": "在售",
   "image": "img/earbuds/vivo-tws-3e.png",
   "price_note": "",
   "specs": {
    "driver": "11mm",
    "codecs": "AAC, SBC",
    "anc_db": 30,
    "anc": true,
    "latency_ms": 88,
    "battery_buds_h": 10.5,
    "battery_total_h": 42,
    "ip": "IP54",
    "bt_version": 5.3,
    "multipoint": true
   },
   "features": [
    "充电 10 分钟听 3 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "xiaomi-buds-5",
   "category": "earbuds",
   "brand": "Xiaomi",
   "model": "Buds 5",
   "launch_my": null,
   "price_myr": 379,
   "status": "在售",
   "image": "img/earbuds/xiaomi-buds-5.png",
   "price_note": "",
   "specs": {
    "weight_total_g": 45,
    "driver": "11mm",
    "codecs": "aptX Lossless, AAC, SBC",
    "latency_ms": 73,
    "battery_buds_h": 6.5,
    "battery_total_h": 39,
    "ip": "IP54",
    "bt_version": 5.4
   },
   "features": [
    "3 麦克风"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "xiaomi-buds-5-pro",
   "category": "earbuds",
   "brand": "Xiaomi",
   "model": "Buds 5 Pro",
   "launch_my": null,
   "price_myr": 749,
   "status": "在售",
   "image": "img/earbuds/xiaomi-buds-5-pro.png",
   "price_note": "",
   "variants": [
    {
     "label": "标准版",
     "price_myr": 749,
     "price_old": 799,
     "price_date": "2026-06-22",
     "label_en": "Standard"
    },
    {
     "label": "版本 2",
     "price_myr": 859,
     "price_old": 899,
     "price_date": "2026-06-22",
     "specs": {
      "codecs": "AAC, SBC, aptX Lossless, Hi-Res, Harman AudioEFX",
      "battery_buds_h": 10
     },
     "label_en": "Version 2"
    }
   ],
   "specs": {
    "weight_total_g": 53,
    "driver": "11mm, 11 mm",
    "codecs": "aptX Lossless, AAC, SBC, Hi-Res, Harman AudioEFX",
    "anc_db": 55,
    "anc": true,
    "latency_ms": 50,
    "battery_buds_h": 8,
    "battery_total_h": 40,
    "ip": "IP54",
    "bt_version": 5.4
   },
   "features": [
    "3 麦克风",
    "内置录音 · 一键翻译与转写",
    "充电 10 分钟听 4.5 小时",
    "充电 10 分钟听 4 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "xiaomi-openwear-stereo",
   "category": "earbuds",
   "brand": "Xiaomi",
   "model": "OpenWear Stereo",
   "launch_my": null,
   "price_myr": 375,
   "status": "在售",
   "image": "img/earbuds/xiaomi-openwear-stereo.png",
   "price_note": "mi.com 现价 RM375（划线 RM599），部分颜色 RM499 缺货",
   "specs": {
    "weight_total_g": 88,
    "driver": "10mm, 20-40KHz",
    "codecs": "LHDC, AAC",
    "battery_buds_h": 7.5,
    "battery_total_h": 38.5,
    "ip": "IP54",
    "bt_version": 5.3
   },
   "features": [
    "双麦克风"
   ],
   "ai_features": [],
   "sources": [],
   "price_old": 599,
   "price_date": "2026-12-01"
  },
  {
   "id": "xiaomi-openwear-stereo-pro",
   "category": "earbuds",
   "brand": "Xiaomi",
   "model": "OpenWear Stereo Pro",
   "launch_my": null,
   "price_myr": 569,
   "status": "在售",
   "image": "img/earbuds/xiaomi-openwear-stereo-pro.png",
   "price_note": "",
   "specs": {
    "driver": "20Hz-40kHz",
    "codecs": "AAC/SBC/LDAC",
    "battery_buds_h": 8.5,
    "battery_total_h": 45,
    "ip": "IP54",
    "bt_version": 5.4
   },
   "features": [],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "zte-buds-2",
   "category": "earbuds",
   "brand": "ZTE",
   "model": "ZTE Buds 2",
   "launch_my": null,
   "price_myr": 99,
   "status": "在售",
   "image": "img/earbuds/zte-buds-2.png",
   "price_note": "",
   "specs": {
    "driver": "13mm, 20 Hz to 20000 Hz",
    "codecs": "3D spatial sound",
    "latency_ms": 90,
    "battery_buds_h": 5,
    "battery_total_h": 25,
    "bt_version": 5.3,
    "spatial_audio": true
   },
   "features": [
    "双麦克风",
    "直观触控",
    "充电 10 分钟听 1 小时"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "huawei-watch-6",
   "category": "watch",
   "brand": "Huawei",
   "model": "Watch 6 (46mm)",
   "launch_my": "2026-11-05",
   "price_myr": 1799,
   "status": "在售",
   "price_note": "",
   "variants": [
    {
     "label": "42mm",
     "price_myr": 1799,
     "price_date": "2026-11-28",
     "specs": {
      "case_mm": 42
     }
    },
    {
     "label": "46mm",
     "price_myr": 1799,
     "price_date": "2026-11-28",
     "specs": {
      "case_mm": 46,
      "display_size_in": 1.5,
      "display_type": "LTPO 2.0 AMOLED, 466 × 466, 310 PPI",
      "battery_mah": 867,
      "battery_days": 11
     }
    }
   ],
   "specs": {
    "display_size_in": 1.5,
    "case_mm": 46,
    "display_type": "LTPO 2.0 AMOLED 466×466",
    "brightness_nits": 3500,
    "chipset": "Kirin A2",
    "storage_gb": 4,
    "battery_mah": 540,
    "battery_days": 4.5,
    "weight_g": 60,
    "water": "5ATM · IP69 · EN13319 潜水 40 米",
    "lte": true,
    "gps": "支持",
    "health_sensors": "X-Tap、心电、光学心率、体温、气压、深度",
    "os": null
   },
   "features": [
    "eSIM 独立通话",
    "蓝牙通话",
    "双手机连接切换",
    "安全检查（分享位置与身体状况）",
    "TruSleep 睡眠监测",
    "压力监测",
    "脉搏波心律失常分析",
    "息屏显示"
   ],
   "health": [
    "X-TAP 指尖健康快检（12 通道 PPG + 压力传感器）",
    "心电图 ECG",
    "心率与血氧",
    "动脉硬化检测",
    "脉搏波心律失常筛查",
    "高原适应评估",
    "高血压 / 糖尿病 / 冠心病风险评估（视地区开放）"
   ],
   "ai_features": [
    "Health Glance：60 秒测 13 项指标",
    "高血压风险研究",
    "糖尿病风险研究",
    "晨间简报 (Morning Briefing)",
    "健康洞察 (Health Insights)",
    "每日准备度 (Readiness)"
   ],
   "sources": [
    "https://consumer.huawei.com/my/wearables/watch-6/specs/",
    "https://soyacincau.com/2026/11/05/huawei-watch-6-series-malaysia-launch-price-specs/",
    "https://propakistani.pk/2026/09/03/huawei-watch-6-series-goes-official-with-new-health-features/",
    "https://www.lowyat.net/2026/408370/huawei-watch-6-series-malaysia-3-nov/"
   ],
   "image": "img/watch/huawei-watch-6.png"
  },
  {
   "id": "huawei-watch-6-pro",
   "category": "watch",
   "brand": "Huawei",
   "model": "WATCH 6 Pro",
   "launch_my": "2026-11-03",
   "price_myr": 2699,
   "status": "在售",
   "price_note": "43mm 陶瓷版与 46mm 太空版华为官网均为 RM2,699",
   "variants": [
    {
     "label": "43mm",
     "price_myr": 2699,
     "price_date": "2026-11-28",
     "specs": {
      "case_mm": 43
     }
    },
    {
     "label": "46mm",
     "price_myr": 2699,
     "price_date": "2026-11-28",
     "specs": {
      "case_mm": 46,
      "display_size_in": 1.5,
      "display_type": "466 × 466, Tandem LTPO AMOLED, 310 PPI",
      "battery_mah": 900,
      "battery_days": 14,
      "water": "5ATM, IP69, Dive (Depth up to 40 metres), EN13319"
     }
    }
   ],
   "specs": {
    "display_size_in": 1.38,
    "display_type": "466 × 466, PPI 338, Tandem LTPO AMOLED",
    "brightness_nits": 3500,
    "chipset": "Kirin A2 Pro",
    "storage_gb": 8,
    "battery_mah": 560,
    "battery_days": 9,
    "water": "5ATM, IP69, 潜水（最深 40 米）",
    "gps": "双频 五星 GNSS · 定向贴片天线",
    "health_sensors": "加速度计、陀螺仪、电子罗盘、光学心率、气压计、环境光传感器"
   },
   "features": [
    "支持扬声器",
    "支持麦克风",
    "免提",
    "安全检查",
    "星闪 2.0 超级连接",
    "智能手势控制",
    "双手机配对",
    "内置扬声器与麦克风",
    "NFC"
   ],
   "health": [
    "十核",
    "医疗级心电图分析",
    "连续动态心率监测",
    "TruSleep 4.0 睡眠监测",
    "全天连续血氧监测",
    "全天压力监测",
    "健康一览 3.0",
    "血管健康研究",
    "连续皮肤温度检测",
    "无袖带血压追踪",
    "血糖风险评估"
   ],
   "ai_features": [],
   "sources": [
    "https://soyacincau.com/2026/11/05/huawei-watch-6-series-malaysia-launch-price-specs/",
    "https://www.lowyat.net/2026/409083/huawei-watch-6-series-launch-malaysia/"
   ],
   "image": "img/watch/huawei-watch-6-pro.png"
  },
  {
   "id": "apple-watch-series-12",
   "category": "watch",
   "brand": "Apple",
   "model": "Apple Watch Series 12",
   "launch_my": "2026-09-18",
   "price_myr": 1799,
   "status": "在售",
   "price_note": "42mm 铝金属 GPS RM1,799 起 · 钛金属蜂窝 42mm RM3,299",
   "variants": [
    {
     "label": "42mm 铝金属 GPS",
     "price_myr": 1799,
     "label_en": "42mm Aluminium GPS"
    },
    {
     "label": "钛金属蜂窝 42mm",
     "price_myr": 3299,
     "label_en": "TitaniumCellular 42mm"
    }
   ],
   "specs": {
    "display_size_in": null,
    "case_mm": 46,
    "display_type": "LTPO3 广视角 OLED",
    "brightness_nits": 2000,
    "chipset": "S11",
    "storage_gb": 64,
    "battery_mah": null,
    "battery_days": 1,
    "weight_g": 39.5,
    "water": "50 米防水 · IP6X",
    "lte": true,
    "gps": "L1 GPS（多系统）",
    "health_sensors": "第二代心电、光学心率、血氧、温度、海拔",
    "os": "watchOS 27"
   },
   "features": [
    "车祸检测",
    "摔倒检测",
    "紧急 SOS",
    "离线地图",
    "Apple Pay",
    "睡眠评分",
    "智能叠放",
    "多种运动模式"
   ],
   "health": [
    "准备度评分 (Readiness)",
    "生命体征 (Vitals)：心率、呼吸频率、手腕温度、血氧、HRV",
    "血氧 App",
    "心电图 ECG",
    "高 / 低心率通知",
    "不规则心律通知",
    "恢复 HRV",
    "高频背景心率追踪",
    "睡眠阶段与睡眠评分",
    "睡眠呼吸暂停通知",
    "进阶周期追踪（含围绝经期支持）",
    "用药提醒",
    "正念与心理状态记录",
    "环境噪音监测"
   ],
   "ai_features": [
    "Siri AI",
    "Apple 智能 (Apple Intelligence)",
    "健身伙伴 (Workout Buddy)"
   ],
   "sources": [
    "https://www.apple.com/my/apple-watch-series-12/specs/",
    "https://newswav.com/article/apple-watch-series-12-and-ultra-4-arrive-in-malaysia-from-rm1-799-A2609_as9ELH"
   ],
   "image": "img/watch/apple-watch-series-12.png"
  },
  {
   "id": "apple-watch-ultra-4",
   "category": "watch",
   "brand": "Apple",
   "model": "Apple Watch Ultra 4",
   "launch_my": "2026-09-18",
   "price_myr": 3699,
   "status": "在售",
   "price_note": "49mm 钛金属 RM3,699 起",
   "specs": {
    "display_size_in": null,
    "case_mm": 49,
    "display_type": "LTPO3 广视角 OLED · 平面蓝宝石",
    "brightness_nits": 3000,
    "chipset": "S11",
    "storage_gb": 64,
    "battery_mah": null,
    "battery_days": 2.1,
    "weight_g": 63,
    "water": "100 米防水 · EN13319 潜水 40 米",
    "lte": true,
    "gps": "双频 GPS",
    "health_sensors": "第二代心电、光学心率、血氧、温度、深度计、水温",
    "os": "watchOS 27"
   },
   "features": [
    "车祸检测",
    "摔倒检测",
    "紧急 SOS",
    "警报器 (Siren)",
    "离线地图",
    "潜水 (Oceanic+)",
    "回溯路线 (Backtrack)",
    "多项运动 (Multisport)",
    "Apple Pay"
   ],
   "health": [
    "准备度评分 (Readiness)",
    "生命体征 (Vitals)：心率、呼吸频率、手腕温度、血氧、HRV",
    "血氧 App",
    "心电图 ECG",
    "高 / 低心率通知",
    "不规则心律通知",
    "恢复 HRV",
    "高频背景心率追踪",
    "睡眠阶段与睡眠评分",
    "睡眠呼吸暂停通知",
    "进阶周期追踪",
    "用药提醒",
    "正念与心理状态记录",
    "环境噪音监测",
    "深度计（休闲潜水至 40 米）",
    "水温传感器"
   ],
   "ai_features": [
    "Siri AI",
    "Apple 智能 (Apple Intelligence)",
    "健身伙伴 (Workout Buddy)"
   ],
   "sources": [
    "https://www.apple.com/my/apple-watch-ultra-4/specs/",
    "https://www.apple.com/my/apple-watch-ultra-4/",
    "https://klgadgetguy.com/apple-watch-series-12-ultra-4-malaysia-price/"
   ],
   "image": "img/watch/apple-watch-ultra-4.png"
  },
  {
   "id": "honor-watch-x5-play",
   "category": "watch",
   "brand": "Honor",
   "model": "Watch X5 Play",
   "launch_my": "2026-09",
   "price_myr": 159,
   "status": "在售",
   "image": "img/watch/honor-watch-x5-play.png",
   "price_note": "荣耀官网优惠已于 12 月 31 日结束，恢复原价 RM159",
   "specs": {
    "display_size_in": 2.01,
    "display_type": "320 x 385, 251 PPI, TFT",
    "brightness_nits": 550,
    "battery_mah": 450,
    "battery_days": 18,
    "water": "IP68",
    "health_sensors": "加速度计、光学心率"
   },
   "features": [
    "支持扬声器",
    "支持麦克风",
    "手表蓝牙通话",
    "多样功能",
    "荣耀运动健康应用",
    "109 种运动记录"
   ],
   "health": [
    "全天候心率监测",
    "压力追踪",
    "血氧",
    "睡眠追踪"
   ],
   "ai_features": [],
   "sources": [],
   "price_date": "2027-01-01"
  },
  {
   "id": "huawei-watch-gt-7",
   "category": "watch",
   "brand": "Huawei",
   "model": "WATCH GT 7",
   "launch_my": "2026-09",
   "price_myr": 999,
   "status": "在售",
   "image": "img/watch/huawei-watch-gt-7.png",
   "price_note": "华为官网限时价 RM999（原价 RM1,199），至 1 月 31 日",
   "specs": {
    "display_size_in": 1.47,
    "display_type": "AMOLED, 466 × 466, PPI 317, PPI 352",
    "brightness_nits": 3000,
    "battery_days": 21,
    "water": "5ATM, IP69",
    "gps": "GPS (L1 + L5 双频)/GLONASS/BeiDou (B1I + B1C + B2a",
    "health_sensors": "加速度计、陀螺仪、磁力计、光学心率、气压计"
   },
   "features": [
    "旋转表冠 + 侧键",
    "2.4GHz",
    "支持蓝牙 6.0 · BR + BLE",
    "AI-XDR 算法",
    "下载离线地图",
    "免提通话",
    "NFC",
    "30 种动画动作"
   ],
   "health": [
    "脉搏波心律失常分析",
    "健康生活助手",
    "心率变异性 (HRV) 监测",
    "睡眠管理",
    "情绪健康",
    "健康社区",
    "女性健康"
   ],
   "ai_features": [],
   "sources": [],
   "price_date": "2026-12-25",
   "price_old": 1199,
   "promo_until": "2027-01-31"
  },
  {
   "id": "huawei-watch-gt-7-pro",
   "category": "watch",
   "brand": "Huawei",
   "model": "WATCH GT 7 Pro",
   "launch_my": "2026-09",
   "price_myr": 1299,
   "status": "在售",
   "image": "img/watch/huawei-watch-gt-7-pro.png",
   "price_note": "华为官网限时价 RM1,299（原价 RM1,499），至 1 月 31 日",
   "specs": {
    "display_size_in": 1.47,
    "display_type": "AMOLED, 466 × 466, PPI 317",
    "brightness_nits": 3000,
    "battery_days": 21,
    "water": "5ATM, IP69, 潜水（最深 40 米）",
    "gps": "GPS (L1 + L5 双频)/GLONASS/BeiDou (B1I + B1C + B2a",
    "health_sensors": "加速度计、陀螺仪、磁力计、光学心率"
   },
   "features": [
    "旋转表冠 + 侧键",
    "蓝牙 6.0 · BR + BLE",
    "支持扬声器",
    "支持麦克风",
    "糖尿病风险研究",
    "免提通话",
    "NFC",
    "30 种动画动作"
   ],
   "health": [
    "心电图分析",
    "脉搏波心律失常分析",
    "健康生活助手",
    "心率变异性 (HRV) 监测",
    "睡眠管理",
    "情绪健康",
    "健康社区"
   ],
   "ai_features": [],
   "sources": [],
   "price_date": "2026-12-25",
   "price_old": 1499,
   "promo_until": "2027-01-31"
  },
  {
   "id": "redmi-watch-6-active",
   "category": "watch",
   "brand": "Redmi",
   "model": "Watch 6 Active",
   "launch_my": "2026-09",
   "price_myr": 159,
   "status": "在售",
   "image": "img/watch/redmi-watch-6-active.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.85,
    "display_type": "390 × 450, 322 ppi, AMOLED",
    "brightness_nits": 1200,
    "battery_mah": 470,
    "battery_days": 18,
    "water": "IP68",
    "health_sensors": "心率传感器、加速度计"
   },
   "features": [
    "蓝牙通话",
    "支持扬声器",
    "息屏显示 (AOD)",
    "140+ 运动模式"
   ],
   "health": [
    "全天睡眠监测",
    "全天血氧监测",
    "全天心率监测",
    "呼吸练习",
    "全天压力监测",
    "女性健康管理",
    "活力评分"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "redmi-watch-6-lite",
   "category": "watch",
   "brand": "Redmi",
   "model": "Watch 6 Lite",
   "launch_my": "2026-09",
   "price_myr": 219,
   "status": "在售",
   "image": "img/watch/redmi-watch-6-lite.png",
   "price_note": "小米官网现价 RM219（划线价 RM299），未注明截止日期",
   "specs": {
    "display_size_in": 1.96,
    "display_type": "410 × 502, 332 PPI, AMOLED",
    "brightness_nits": 1500,
    "battery_mah": 470,
    "battery_days": 18,
    "water": "5ATM",
    "gps": "GPS | Galileo | Glonass | BeiDou | QZSS, 内置 GNSS",
    "health_sensors": "心率传感器、加速度计、陀螺仪、环境光传感器"
   },
   "features": [
    "支持扬声器",
    "蓝牙通话",
    "息屏显示 (AOD)"
   ],
   "health": [
    "全天睡眠监测",
    "全天血氧监测",
    "全天心率监测",
    "呼吸练习",
    "全天压力监测",
    "女性健康管理"
   ],
   "ai_features": [],
   "sources": [],
   "price_old": 299,
   "price_date": "2026-12-15"
  },
  {
   "id": "xiaomi-smart-band-11-active",
   "category": "watch",
   "brand": "Xiaomi",
   "model": "Smart Band 11 Active",
   "launch_my": "2026-09",
   "price_myr": 119,
   "status": "在售",
   "image": "img/watch/xiaomi-smart-band-11-active.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.47,
    "display_type": "TFT, 172 x 320, 247 PPI",
    "battery_mah": 300,
    "battery_days": 21,
    "water": "5ATM, 一体金属质感边框",
    "health_sensors": "PPG 传感器、加速度计、ERM 马达"
   },
   "features": [
    "全天压力监测",
    "日程管理",
    "音乐控制",
    "天气查看",
    "50+ 运动模式",
    "100+ 表盘"
   ],
   "health": [
    "心率监测",
    "血氧追踪",
    "睡眠追踪",
    "女性健康管理",
    "压力监测"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "pixel-watch-5",
   "category": "watch",
   "brand": "Google",
   "model": "Pixel Watch 5 (45mm)",
   "launch_my": "2026-08-20",
   "price_myr": 1799,
   "status": "在售",
   "price_note": "",
   "specs": {
    "display_size_in": 1.4,
    "case_mm": 45,
    "display_type": "AMOLED LTPO（1–60Hz）",
    "brightness_nits": 3000,
    "chipset": "Snapdragon W5 Gen 2",
    "storage_gb": 64,
    "battery_mah": 465,
    "battery_days": 1.7,
    "weight_g": 36.7,
    "water": "5ATM · IP68",
    "lte": true,
    "gps": "双频 GPS: GPS, Galileo, Glonass, Beidou, QZSS",
    "health_sensors": "光学心率、电极心电、血氧、皮肤温度",
    "os": "Wear OS 7"
   },
   "features": [
    "智能唤醒与就寝自动化",
    "省电模式最长 72 小时"
   ],
   "health": [
    "心电图 ECG",
    "不规则心律通知",
    "高 / 低心率提醒",
    "脉搏消失检测 (Loss of Pulse)",
    "呼吸紧急检测（新）",
    "血氧 SpO2",
    "呼吸频率",
    "压力追踪",
    "睡眠阶段（准确度提升 15%）",
    "智能唤醒窗口",
    "部分健康守护功能视地区开放"
   ],
   "ai_features": [
    "Gemini（内置）",
    "离线 Gemini 控制计时器与闹钟",
    "Google Health Premium AI 训练建议"
   ],
   "sources": [
    "https://soyacincau.com/2026/08/12/google-pixel-11-pro-pixel-11-pro-fold-watch-5-malaysia-price/",
    "https://malaysia.googleblog.com/2026/08/pixel-watch-5-proactive-assistance-and.html",
    "https://www.droid-life.com/2026/08/12/pixel-watch-5-official-at-399-with-huge-health-upgrades/"
   ],
   "image": "img/watch/pixel-watch-5.png"
  },
  {
   "id": "galaxy-watch9",
   "category": "watch",
   "brand": "Samsung",
   "model": "Galaxy Watch9",
   "launch_my": "2026-08-14",
   "price_myr": 1499,
   "status": "在售",
   "image": "img/watch/galaxy-watch9.png",
   "price_note": "",
   "variants": [
    {
     "label": "蓝牙, 40mm",
     "price_myr": 1499,
     "price_date": "2026-09-28",
     "specs": {
      "lte": false,
      "case_mm": 40
     },
     "label_en": "Bluetooth, 40mm"
    },
    {
     "label": "蓝牙, 44mm",
     "price_myr": 1599,
     "price_date": "2026-09-28",
     "specs": {
      "lte": false,
      "case_mm": 44
     },
     "label_en": "Bluetooth, 44mm"
    },
    {
     "label": "LTE, 40mm",
     "price_myr": 1799,
     "price_date": "2026-09-28",
     "specs": {
      "lte": true,
      "case_mm": 40
     }
    },
    {
     "label": "LTE, 44mm",
     "price_myr": 1899,
     "price_date": "2026-09-28",
     "specs": {
      "lte": true,
      "case_mm": 44
     }
    }
   ],
   "specs": {
    "display_size_in": 1.47,
    "case_mm": 44,
    "display_type": "Super AMOLED 480×480",
    "brightness_nits": 3000,
    "chipset": "Snapdragon Wear Elite",
    "storage_gb": 32,
    "battery_mah": 445,
    "battery_days": 1.25,
    "weight_g": 34,
    "water": "5ATM · IP68 · MIL-STD-810H",
    "lte": true,
    "gps": "L1+L5 双频 GPS",
    "health_sensors": "升级版 BioActive 传感器",
    "os": "One UI 9 Watch"
   },
   "features": [
    "睡眠追踪",
    "睡眠呼吸暂停检测",
    "就寝指导",
    "运动训练指导",
    "抬腕语音助手"
   ],
   "health": [
    "心脏健康评分 (Heart Health Score)",
    "生命体征 (Vitals)：心率、HRV、呼吸频率、皮肤温度、睡眠血氧",
    "睡眠呼吸暂停检测",
    "睡眠指导 (Sleep Coaching)",
    "每日心肺负荷 (Daily Cardio Load)",
    "体能指数 (Fitness Index)",
    "听力检测 (Hearing)"
   ],
   "ai_features": [
    "Galaxy AI",
    "Google Gemini",
    "生命体征基线 (Vitals)",
    "心脏健康评分 (Heart Health Score)",
    "每日心肺负荷 (Daily Cardio Load)",
    "体能指数 (Fitness Index)",
    "听力监测 (Hearing)",
    "能量分数 (Energy Score)",
    "睡眠辅导 (Sleep Coaching)"
   ],
   "sources": [
    "https://www.samsung.com/my/watches/galaxy-watch/galaxy-watch9-40mm-graphite-bluetooth-sm-l340nzkaxme/",
    "https://nasilemaktech.com/samsung-galaxy-watch-ultra2-watch9-series-price-malaysia/",
    "https://www.samsung.com/ph/mobile/mobile-phone-buying-guide/galaxy-watch9-watch-ultra2-specs-features/"
   ]
  },
  {
   "id": "galaxy-watch-ultra2",
   "category": "watch",
   "brand": "Samsung",
   "model": "Galaxy Watch Ultra2",
   "launch_my": "2026-08-14",
   "price_myr": 3399,
   "status": "在售",
   "image": "img/watch/galaxy-watch-ultra2.png",
   "price_note": "",
   "variants": [
    {
     "label": "47mm",
     "price_myr": 3399,
     "price_date": "2026-09-28",
     "specs": {
      "case_mm": 47
     }
    }
   ],
   "specs": {
    "display_size_in": 1.52,
    "case_mm": 47,
    "display_type": "Super AMOLED 498×498",
    "brightness_nits": 5000,
    "chipset": "Snapdragon Wear Elite",
    "storage_gb": 64,
    "battery_mah": 800,
    "battery_days": 2.5,
    "weight_g": 61.5,
    "water": "10ATM · IP69K · EN13319 潜水 40 米",
    "lte": true,
    "gps": "L1 + L5 双频 GPS",
    "health_sensors": "BioActive 传感器（心率、血氧、血压、体温）",
    "os": "One UI 9 Watch"
   },
   "features": [
    "越野跑模式 (Trail Run)",
    "补水提醒 (Nutrition Alert)",
    "潜水记录（深度 / 时间 / 水温）",
    "越野路线显示"
   ],
   "health": [
    "心脏健康评分 (Heart Health Score)",
    "生命体征 (Vitals)：心率、HRV、呼吸频率、皮肤温度、睡眠血氧",
    "睡眠呼吸暂停检测",
    "每日心肺负荷 (Daily Cardio Load)",
    "体能指数 (Fitness Index)",
    "听力检测 (Hearing)",
    "越野跑追踪 (Trail Run)",
    "补水提醒 (Nutrition Alert)",
    "自动潜水追踪（深度、时长、水温）",
    "Mares 潜水支持（即将推出）"
   ],
   "ai_features": [
    "Google Gemini 语音",
    "抬腕说话 (Raise to Talk)"
   ],
   "sources": [
    "https://www.samsung.com/my/watches/galaxy-watch/galaxy-watch-ultra2-titanium-silver-lte-sm-l715fzsaxme/",
    "https://nasilemaktech.com/samsung-galaxy-watch-ultra2-watch9-series-price-malaysia/",
    "https://www.samsung.com/nz/mobile/mobile-phone-buying-guide/galaxy-watch9-vs-watch-ultra2-comparison/"
   ]
  },
  {
   "id": "honor-choice-watch-2-pro",
   "category": "watch",
   "brand": "Honor",
   "model": "CHOICE Watch 2 Pro",
   "launch_my": "2026-06",
   "price_myr": 399,
   "status": "在售",
   "image": "img/watch/honor-choice-watch-2-pro.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.97,
    "display_type": "AMOLED, 390*450",
    "battery_mah": 360,
    "battery_days": 14,
    "water": "5 ATM, IP68",
    "gps": "GNSS"
   },
   "features": [
    "息屏显示 (AOD)",
    "液态硅胶表带",
    "荣耀运动健康应用",
    "手表蓝牙通话",
    "远程相机控制",
    "音乐控制",
    "一键 SOS 紧急求助",
    "勿扰模式",
    "迷你游戏放松"
   ],
   "health": [
    "全天候心率与血氧监测",
    "睡眠追踪",
    "一键身体检测",
    "呼吸训练"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "huawei-watch-kids-x1",
   "category": "watch",
   "brand": "Huawei",
   "model": "WATCH KIDS X1",
   "launch_my": "2026-06",
   "price_myr": 999,
   "status": "在售",
   "image": "img/watch/huawei-watch-kids-x1.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.82,
    "display_type": "480 × 408, AMOLED, Flippable and 360° Rotatable Design",
    "storage_gb": 2,
    "battery_mah": 850,
    "battery_days": 1,
    "water": "2ATM, IP69",
    "lte": false,
    "gps": "GNSS",
    "health_sensors": "气压计、陀螺仪、加速度计、光学心率、磁力计"
   },
   "features": [
    "500 万前置 + 1300 万后置",
    "支持扬声器",
    "支持麦克风",
    "户外定位",
    "室内定位",
    "秒级定位",
    "实时活动状态",
    "安全区域保护",
    "紧急 SOS",
    "高清视频通话"
   ],
   "health": [],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "huawei-watch-kids-x1-pro",
   "category": "watch",
   "brand": "Huawei",
   "model": "WATCH KIDS X1 Pro",
   "launch_my": "2026-06",
   "price_myr": 1299,
   "status": "在售",
   "image": "img/watch/huawei-watch-kids-x1-pro.png",
   "price_note": "华为官网限时价 RM1,299（原价 RM1,599），至 1 月 31 日",
   "specs": {
    "display_size_in": 1.82,
    "display_type": "480 × 408, AMOLED",
    "storage_gb": 2,
    "battery_mah": 850,
    "battery_days": 1,
    "water": "2 ATM, IP69",
    "lte": true,
    "gps": "GNSS"
   },
   "features": [
    "500 万前置 + 1300 万后置",
    "双频 Wi-Fi",
    "SOS 辅助定位",
    "户外定位",
    "室内定位",
    "秒级定位",
    "实时活动状态",
    "安全区域保护",
    "紧急 SOS",
    "定时模式"
   ],
   "health": [
    "情绪",
    "心率"
   ],
   "ai_features": [],
   "sources": [],
   "price_date": "2026-12-25",
   "price_old": 1599,
   "promo_until": "2027-01-31"
  },
  {
   "id": "vivo-watch-gt-2",
   "category": "watch",
   "brand": "vivo",
   "model": "Watch GT 2",
   "launch_my": "2026-06",
   "price_myr": 499,
   "status": "在售",
   "image": "img/watch/vivo-watch-gt-2.png",
   "price_note": "",
   "specs": {
    "display_size_in": 2.07,
    "brightness_nits": 2400,
    "battery_days": 25,
    "water": "5 ATM"
   },
   "features": [
    "蓝河 BlueOS 3.0",
    "快拆表带",
    "Smart View 投屏",
    "快捷卡片",
    "iOS 互联",
    "蓝牙相机遥控",
    "NFC 门禁卡",
    "成就系统",
    "活动圆环",
    "成就徽章",
    "NFC",
    "精美表盘"
   ],
   "health": [
    "睡眠监测",
    "AI 健康监测",
    "心率监测",
    "血氧监测",
    "压力监测与呼吸引导",
    "经期追踪",
    "紧急 SOS 辅助"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "xiaomi-smart-band-10-pro",
   "category": "watch",
   "brand": "Xiaomi",
   "model": "Smart Band 10 Pro",
   "launch_my": "2026-06",
   "price_myr": 289,
   "status": "在售",
   "image": "img/watch/xiaomi-smart-band-10-pro.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.74,
    "display_type": "AMOLED, 480 x 336, 336 PPI",
    "brightness_nits": 2000,
    "battery_mah": 350,
    "battery_days": 21,
    "water": "5ATM",
    "gps": "GPS, GLONASS, BeiDou, Galileo, QZSS",
    "health_sensors": "心率传感器、加速度计、陀螺仪、电子罗盘"
   },
   "features": [
    "双设备消息同步",
    "高压线性马达",
    "赛道模式",
    "蓝牙心率广播",
    "200+ 表盘"
   ],
   "health": [
    "心率监测",
    "心率变异性 (HRV) 监测",
    "睡眠算法 2.0 升级",
    "睡眠趋势报告",
    "睡眠改善计划",
    "多维睡眠分析",
    "全天压力监测",
    "经期健康追踪",
    "全天血氧监测",
    "全天心率监测",
    "水下心率监测"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "xiaomi-watch-s5",
   "category": "watch",
   "brand": "Xiaomi",
   "model": "Watch S5",
   "launch_my": "2026-06",
   "price_myr": 659,
   "status": "在售",
   "image": "img/watch/xiaomi-watch-s5.png",
   "price_note": "mi.com 现价 RM659（黑 / 银，标价 RM799）/ RM719（绿 / 陶瓷蓝，标价 RM899），优惠结束日期未公布",
   "variants": [
    {
     "label": "46mm",
     "price_myr": 659,
     "price_old": 799,
     "price_date": "2026-12-25",
     "specs": {
      "case_mm": 46
     }
    }
   ],
   "specs": {
    "display_size_in": 1.48,
    "display_type": "480 × 480, PPI 323, AMOLED",
    "brightness_nits": 2500,
    "battery_mah": 815,
    "battery_days": 21,
    "water": "5ATM",
    "gps": "GPS | Galileo | Glonass | BeiDou | QZSS",
    "health_sensors": "心率传感器、加速度计、陀螺仪、环境光传感器"
   },
   "features": [
    "支持扬声器",
    "支持麦克风",
    "双模蓝牙 BLE / BT 5.4",
    "湿手触控保护",
    "高级运动追踪",
    "升级骑行模式",
    "运动 Vlog",
    "腕上私人跑步教练",
    "腕上跑步课程",
    "跑姿识别",
    "NFC",
    "150+ 运动模式"
   ],
   "health": [
    "蓝牙心率广播",
    "跌倒检测保安全",
    "全新四灯",
    "四 PD 心率与血氧传感器",
    "高精度心率监测",
    "全天血氧监测",
    "全天压力监测",
    "女性健康管理",
    "呼吸练习",
    "高级睡眠监测",
    "睡眠趋势报告",
    "睡眠改善计划"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "huawei-watch-fit-5",
   "category": "watch",
   "brand": "Huawei",
   "model": "WATCH FIT 5",
   "launch_my": "2026-05",
   "price_myr": 599,
   "status": "在售",
   "image": "img/watch/huawei-watch-fit-5.png",
   "price_note": "华为官网限时价至 1 月 31 日：绿色氟橡胶表带版 RM599，其他颜色 RM649（原价 RM799）",
   "specs": {
    "display_size_in": 1.82,
    "display_type": "480 × 408, AMOLED, PPI 347",
    "brightness_nits": 2500,
    "battery_days": 10,
    "water": "5 ATM, IP6x",
    "gps": "GPS (L1 + L5 双频)/GLONASS/BeiDou (B1I + B1C + B2a"
   },
   "features": [
    "微运动",
    "华为 TruSleep 5.0 睡眠算法",
    "录音机",
    "天气",
    "NFC"
   ],
   "health": [
    "心率",
    "血氧 SpO2",
    "睡眠追踪",
    "安稳睡眠",
    "脉搏波心律失常分析",
    "情绪健康",
    "女性健康",
    "健康洞察"
   ],
   "ai_features": [],
   "sources": [],
   "price_old": 799,
   "price_date": "2026-12-31",
   "promo_until": "2027-01-31"
  },
  {
   "id": "huawei-watch-fit-5-pro",
   "category": "watch",
   "brand": "Huawei",
   "model": "WATCH FIT 5 Pro",
   "launch_my": "2026-05",
   "price_myr": 899,
   "status": "在售",
   "image": "img/watch/huawei-watch-fit-5-pro.png",
   "price_note": "华为官网限时价 RM899（原价 RM1,099），至 1 月 31 日",
   "specs": {
    "display_size_in": 1.92,
    "display_type": "AMOLED, 480 × 408, PPI 328",
    "brightness_nits": 3000,
    "battery_days": 10,
    "water": "中框：铝合金, 表圈：钛 alloy, 5 ATM",
    "gps": "GPS (L1 + L5 双频)/GLONASS/BeiDou (B1I + B1C + B2a"
   },
   "features": [
    "2.4GHz",
    "支持蓝牙 6.0 · BR + BLE",
    "微运动模式",
    "情绪健康",
    "女性健康",
    "健康洞察",
    "糖尿病风险研究",
    "NFC",
    "100+ 运动模式"
   ],
   "health": [
    "心率",
    "血氧",
    "睡眠模式",
    "压力模式",
    "华为 TruSleep 5.0 睡眠算法",
    "心电图分析",
    "脉搏波心律失常分析"
   ],
   "ai_features": [],
   "sources": [],
   "price_date": "2026-12-25",
   "price_old": 1099,
   "promo_until": "2027-01-31"
  },
  {
   "id": "huawei-watch-ultimate-design-spring-edition",
   "category": "watch",
   "brand": "Huawei",
   "model": "WATCH ULTIMATE DESIGN Spring Edition",
   "launch_my": "2026-05",
   "price_myr": 17999,
   "status": "在售",
   "image": "img/watch/huawei-watch-ultimate-design-spring-edition.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.38,
    "display_type": "LTPO 2.0 AMOLED, 466 × 466, PPI 338",
    "brightness_nits": 3000,
    "battery_days": 7,
    "lte": true,
    "gps": "L1: GPS + GLONASS + GALILEO + BeiDou + QZSS",
    "health_sensors": "加速度计、陀螺仪、磁力计"
   },
   "features": [
    "国际珠宝设计师 Francesca Amfitheatrof 合作",
    "钻石切割蓝宝石镜面",
    "镶钻表冠",
    "镶钻藤蔓纹表带",
    "紧急 SOS",
    "Touch 'n Go 电子钱包扫码支付",
    "NFC",
    "100+ 运动模式",
    "动态表盘"
   ],
   "health": [
    "健康一览"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "redmi-watch-6",
   "category": "watch",
   "brand": "Redmi",
   "model": "Watch 6",
   "launch_my": "2026-05",
   "price_myr": 379,
   "status": "在售",
   "image": "img/watch/redmi-watch-6.png",
   "price_note": "",
   "specs": {
    "display_size_in": 2.07,
    "case_mm": null,
    "display_type": "AMOLED",
    "brightness_nits": 2000,
    "chipset": null,
    "storage_gb": null,
    "battery_mah": 550,
    "battery_days": 24,
    "weight_g": 31,
    "water": "5ATM",
    "lte": false,
    "gps": "独立 GNSS（双 L1 天线）",
    "health_sensors": "心率、血氧",
    "os": null
   },
   "features": [
    "NFC 支付（NFC 版）",
    "实体按键",
    "铝合金中框"
   ],
   "health": [
    "24 小时心率监测",
    "异常心率提醒",
    "血氧测量",
    "低血氧提醒",
    "压力管理",
    "睡眠分析"
   ],
   "ai_features": [],
   "sources": [
    "https://technave.com/gadget/REDMI-Headphones-Neo-Watch-6-and-Buds-8-Malaysia-release-Now-available-from-RM239-46754.html",
    "https://www.91mobiles.com/hub/redmi-watch-6-launched-globally-price-specifications/"
   ]
  },
  {
   "id": "huawei-watch-gt-runner-2",
   "category": "watch",
   "brand": "Huawei",
   "model": "WATCH GT Runner 2",
   "launch_my": "2026-04",
   "price_myr": 1099,
   "status": "在售",
   "image": "img/watch/huawei-watch-gt-runner-2.png",
   "price_note": "华为官网限时价 43mm RM1,099（原价 RM1,499），至 1 月 31 日",
   "variants": [
    {
     "label": "43mm",
     "price_myr": 1099,
     "price_date": "2026-12-25",
     "specs": {
      "case_mm": 43
     },
     "price_old": 1499,
     "promo_until": "2027-01-31"
    }
   ],
   "specs": {
    "display_size_in": 1.32,
    "display_type": "AMOLED, 466 × 466, PPI 352",
    "brightness_nits": 3000,
    "battery_days": 14,
    "water": "5 ATM, IP69, 潜水（最深 40 米）",
    "gps": "GPS (L1 + L5 双频)/GLONASS/BeiDou (B1I + B1C + B2a"
   },
   "features": [
    "业界领先 3D 悬浮天线",
    "智能马拉松模式",
    "日程助手",
    "个性化科学训练计划",
    "专业数据指标",
    "性能预测",
    "训练分析",
    "可分享海报",
    "跑步课程",
    "跑前热身",
    "NFC"
   ],
   "health": [
    "心电图分析",
    "脉搏波心律失常分析",
    "睡眠呼吸感知",
    "心率变异性 (HRV)",
    "血氧测量",
    "识别 12 种情绪状态",
    "高原适应评估",
    "健康洞察",
    "SOS 紧急呼叫"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "oppo-watch-x3",
   "category": "watch",
   "brand": "OPPO",
   "model": "Watch X3",
   "launch_my": "2026-04",
   "price_myr": 1399,
   "status": "在售",
   "image": "img/watch/oppo-watch-x3.png",
   "price_note": "OPPO 官网购买页：雾钛色 RM1,499（原价 RM1,599）、曜石黑 RM1,399（原价 RM1,499）；购买页未写截止日期",
   "variants": [
    {
     "label": "雾钛色",
     "label_en": "Misty Titanium",
     "price_myr": 1499,
     "price_date": "2026-12-03",
     "price_old": 1599
    },
    {
     "label": "曜石黑",
     "label_en": "Obsidian Black",
     "price_myr": 1399,
     "price_date": "2026-12-03",
     "price_old": 1499
    }
   ],
   "specs": {
    "display_size_in": 1.5,
    "display_type": "LTPO AMOLED, 310 PPI, 466 * 466",
    "brightness_nits": 3000,
    "chipset": "Snapdragon W5 Gen 1",
    "storage_gb": 2,
    "battery_mah": 646,
    "battery_days": 16,
    "water": "IP69, 5ATM 防护, MIL-STD-810H",
    "gps": "双频 L1+L5: Beidou, GPS, Galileo, GLONASS, QZSS"
   },
   "features": [
    "VOOC 闪充",
    "充电 10 分钟用 1 天",
    "Google Play",
    "Google 助理",
    "Google 钱包",
    "Google 地图",
    "Google 日历",
    "信息",
    "湿手触控",
    "腕上拍照控制",
    "NFC",
    "100+ 原创表盘"
   ],
   "health": [
    "全天睡眠记录",
    "睡眠质量评分",
    "呼吸频率",
    "睡眠血氧",
    "睡眠日报",
    "智能进入睡眠模式",
    "心率监测",
    "血氧监测",
    "跌倒检测",
    "手腕温度",
    "放松",
    "久坐提醒"
   ],
   "ai_features": [],
   "sources": [
    "https://www.oppo.com/my/product/oppo-watch-x3.P.P1100803"
   ]
  },
  {
   "id": "huawei-band-11",
   "category": "watch",
   "brand": "Huawei",
   "model": "Band 11",
   "launch_my": "2026-03",
   "price_myr": 139,
   "status": "在售",
   "image": "img/watch/huawei-band-11.png",
   "price_note": "华为官网限时价至 1 月 5 日：聚合物表壳版 RM139（原价 RM189），铝合金表壳版 RM169（原价 RM219）",
   "specs": {
    "display_size_in": 1.62,
    "display_type": "AMOLED, 286 × 482, PPI 347",
    "brightness_nits": 1500,
    "battery_days": 14,
    "water": "5 ATM"
   },
   "features": [
    "九轴 IMU 传感器",
    "光学心率传感器",
    "环境光传感器",
    "远程快门",
    "呼吸练习",
    "100 种运动",
    "100+ 表盘"
   ],
   "health": [
    "与心率、血氧同步追踪",
    "心率变异性 (HRV)",
    "睡眠呼吸感知",
    "脉搏波心律失常分析"
   ],
   "ai_features": [],
   "sources": [],
   "price_date": "2026-12-31",
   "price_old": 189,
   "promo_until": "2027-01-05"
  },
  {
   "id": "huawei-band-11-pro",
   "category": "watch",
   "brand": "Huawei",
   "model": "Band 11 Pro",
   "launch_my": "2026-03",
   "price_myr": 229,
   "status": "在售",
   "image": "img/watch/huawei-band-11-pro.png",
   "price_note": "华为官网限时价 RM229（原价 RM269），至 1 月 5 日",
   "specs": {
    "display_size_in": 1.62,
    "display_type": "AMOLED, 286 × 482, PPI 347",
    "brightness_nits": 2000,
    "battery_days": 14,
    "water": "5 ATM",
    "gps": "GNSS"
   },
   "features": [
    "九轴 IMU 传感器",
    "100+ 种运动",
    "100+ 表盘"
   ],
   "health": [
    "睡眠模式",
    "心率"
   ],
   "ai_features": [],
   "sources": [],
   "price_date": "2026-12-31",
   "price_old": 269,
   "promo_until": "2027-01-05"
  },
  {
   "id": "xiaomi-watch-5",
   "category": "watch",
   "brand": "Xiaomi",
   "model": "Watch 5",
   "launch_my": "2026-03",
   "price_myr": 1299,
   "status": "在售",
   "image": "img/watch/xiaomi-watch-5.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.54,
    "display_type": "AMOLED, 480 x 480, 312 PPI",
    "brightness_nits": 1500,
    "chipset": "Qualcomm Snapdragon W5 Gen 1",
    "storage_gb": 2,
    "battery_mah": 930,
    "battery_days": 18,
    "water": "5ATM, 316L 不锈钢表壳",
    "lte": false,
    "gps": "内置 GNSS, 双频 : L1+L5 GPS | Galileo | Glonass |"
   },
   "features": [
    "蓝牙通话",
    "双面蓝宝石玻璃",
    "2.6mm 窄边框",
    "双芯片架构",
    "Google Gemini",
    "Google 钱包",
    "Google 地图",
    "Google 日历",
    "Google Play",
    "升级检测模块",
    "NFC",
    "150+ 运动模式"
   ],
   "health": [
    "一键健康评估",
    "全天心率监测",
    "全天血氧饱和度监测",
    "全天压力监测",
    "睡眠管理",
    "呼吸放松",
    "女性健康管理"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "cmf-watch-3-pro",
   "category": "watch",
   "brand": "Nothing",
   "model": "CMF Watch 3 Pro",
   "launch_my": "2025-09-08",
   "price_myr": 369,
   "status": "在售",
   "image": "img/watch/cmf-watch-3-pro.png",
   "price_note": "Nothing 官网年终优惠延长至 2027 年 1 月 10 日；原价 RM419",
   "specs": {
    "display_size_in": 1.43,
    "case_mm": null,
    "display_type": "AMOLED 466×466 · 60Hz",
    "brightness_nits": 650,
    "chipset": null,
    "storage_gb": null,
    "battery_mah": 350,
    "battery_days": 13,
    "weight_g": null,
    "water": "IP68",
    "lte": false,
    "gps": "雙頻 GPS (L1 + L5)/GLONASS/GALILEO/QZSS/BEIDOU",
    "health_sensors": "4 通道光学心率",
    "os": null
   },
   "features": [
    "蓝牙通话（加装第二麦克风）",
    "Nothing X 应用",
    "同步 Strava / Apple 健康 / Health Connect",
    "99 分钟充满"
   ],
   "health": [
    "4 通道光学心率",
    "心率监测",
    "睡眠追踪"
   ],
   "ai_features": [
    "ChatGPT 语音助手"
   ],
   "sources": [
    "https://soyacincau.com/2025/09/08/cmf-watch-3-pro-malaysia-price-specs-features/",
    "https://www.lowyat.net/2025/365287/cmf-watch-3-pro-lands-in-malaysia/",
    "https://my.nothing.tech/collections/sale",
    "https://newswav.com/article/nothing-and-cmf-extend-malaysia-new-year-deals-until-10-january-2027-A2612_GqXE9U"
   ],
   "price_old": 419,
   "price_date": "2026-12-01",
   "promo_until": "2027-01-10"
  },
  {
   "id": "huawei-watch-gt6-pro",
   "category": "watch",
   "brand": "Huawei",
   "model": "Watch GT 6 Pro",
   "launch_my": "2025-09",
   "price_myr": 1299,
   "status": "在售",
   "image": "img/watch/huawei-watch-gt6-pro.png",
   "price_note": "华为官网现价 RM1,299 起（此前 RM1,099）",
   "specs": {
    "display_size_in": 1.47,
    "case_mm": 46,
    "display_type": "AMOLED 466×466 · 蓝宝石玻璃",
    "brightness_nits": 3000,
    "chipset": null,
    "storage_gb": null,
    "battery_mah": null,
    "battery_days": 12,
    "weight_g": 54.7,
    "water": "5ATM · IP69 · 40 米潜水",
    "lte": null,
    "gps": "太阳花定位系统",
    "health_sensors": "心电、光学心率、体温、气压、深度",
    "os": null
   },
   "features": [
    "100+ 运动模式",
    "高尔夫球场地图（17,000+ 球场）",
    "Touch 'n Go eWallet 支付",
    "MyBorderPass 通关",
    "骑行虚拟功率",
    "摔倒检测",
    "智能跑步教练"
   ],
   "health": [
    "心电图 ECG（报告可导出）",
    "TruSense：心率、血氧、呼吸频率、体温",
    "TruSleep 睡眠分析",
    "情绪健康 (Emotional well-being)",
    "压力监测"
   ],
   "ai_features": [
    "TruSense 健康监测",
    "情绪健康监测",
    "心电分析"
   ],
   "sources": [
    "https://consumer.huawei.com/my/wearables/watch-gt6-pro/specs/",
    "https://hitechcentury.com/huawei-watch-gt-6-pro-and-watch-gt-6-launched-in-malaysia-up-to-21-days-battery-life-from-rm999/",
    "https://m.gsmarena.com/huawei_watch_gt_6_pro_review-news-69885.php"
   ],
   "price_date": "2026-12-11"
  },
  {
   "id": "honor-watch-5-ultra",
   "category": "watch",
   "brand": "Honor",
   "model": "Watch 5 Ultra",
   "launch_my": "2025-05",
   "price_myr": 1099,
   "status": "在售",
   "image": "img/watch/honor-watch-5-ultra.png",
   "price_note": "HONOR 官网标价 RM1,099，目前缺货（到货通知）",
   "specs": {
    "display_size_in": 1.5,
    "case_mm": null,
    "display_type": "LTPO AMOLED 466×466 · 蓝宝石玻璃",
    "brightness_nits": null,
    "chipset": null,
    "storage_gb": null,
    "battery_mah": 480,
    "battery_days": 15,
    "weight_g": 51.8,
    "water": "5ATM · 自由潜 40 米",
    "lte": null,
    "gps": "GPS+GLONASS+GALILEO+BDS+QZSS",
    "health_sensors": "心电、心率、血氧",
    "os": null
   },
   "features": [
    "5 级钛金属表壳",
    "无线充电与反向充电",
    "100+ 运动模式"
   ],
   "health": [
    "1 分钟健康快检 (Health Scan)",
    "心电图 ECG",
    "实时血氧",
    "睡眠追踪",
    "自由潜水模式（40 米）"
   ],
   "ai_features": [],
   "sources": [
    "https://www.gizmochina.com/2025/05/25/honor-watch-5-ultra-launched-malaysia/",
    "https://technave.com/gadget/Honor-Watch-5-Ultra-Price-in-Malaysia-Specs-41690.html"
   ],
   "price_date": "2026-11-26"
  },
  {
   "id": "google-pixel-watch-4",
   "category": "watch",
   "brand": "Google",
   "model": "Pixel Watch 4",
   "launch_my": null,
   "price_myr": 1540,
   "status": "在售",
   "image": "img/watch/google-pixel-watch-4.png",
   "price_note": "",
   "variants": [
    {
     "label": "41mm",
     "price_myr": 1540,
     "price_old": 1749,
     "price_date": "2026-09-28",
     "specs": {
      "case_mm": 41,
      "display_size_in": 1.2,
      "battery_mah": 325,
      "battery_days": 1.3
     }
    },
    {
     "label": "45mm",
     "price_myr": 1732,
     "price_old": 1999,
     "price_date": "2026-09-28",
     "specs": {
      "case_mm": 45,
      "display_size_in": 1.4,
      "battery_mah": 455,
      "battery_days": 1.7
     }
    }
   ],
   "specs": {
    "display_size_in": 1.2,
    "display_type": "LTPO AMOLED, 320 ppi",
    "brightness_nits": 3000,
    "chipset": "Snapdragon W5 Gen 2",
    "storage_gb": 32,
    "battery_mah": 325,
    "battery_days": 1.3,
    "water": "IP68, 5ATM",
    "gps": "双频 GPS: GPS, Galileo, Glonass, Beidou, QZSS",
    "case_mm": 41
   },
   "features": [
    "红光与红外血氧传感器",
    "多用途电极传感器（支持心电图 App）",
    "多路径光学心率传感器",
    "三轴加速度计",
    "Pixel 相机模式",
    "NFC"
   ],
   "health": [
    "心率",
    "血氧",
    "睡眠模式",
    "压力模式"
   ],
   "ai_features": [],
   "sources": [
    "https://store.google.com/product/pixel_watch_4_specs"
   ]
  },
  {
   "id": "honor-band-10",
   "category": "watch",
   "brand": "Honor",
   "model": "Band 10",
   "launch_my": null,
   "price_myr": 199,
   "status": "在售",
   "image": "img/watch/honor-band-10.png",
   "price_note": "限时价已于 11 月 30 日结束，官网恢复 RM199",
   "specs": {
    "display_size_in": 1.57,
    "display_type": "AMOLED, 256 x 402, 302PPI",
    "battery_days": 14,
    "weight_g": 14.7,
    "water": "5ATM"
   },
   "features": [
    "健康洞察",
    "心率广播",
    "查找手机",
    "远程快门",
    "多功能",
    "10000+ 表盘"
   ],
   "health": [
    "心率",
    "血氧",
    "睡眠模式",
    "压力模式"
   ],
   "ai_features": [],
   "sources": [],
   "price_date": "2026-12-01"
  },
  {
   "id": "honor-choice-watch-2i",
   "category": "watch",
   "brand": "Honor",
   "model": "CHOICE Watch 2i",
   "launch_my": null,
   "price_myr": 299,
   "status": "在售",
   "image": "img/watch/honor-choice-watch-2i.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.85,
    "display_type": "AMOLED, 322 ppi, 390*450",
    "battery_mah": 330,
    "battery_days": 14,
    "water": "10 米防水, IP68"
   },
   "features": [
    "可自定义表盘",
    "蓝牙通话",
    "发起通话",
    "快捷回复消息",
    "睡眠日志",
    "相机控制",
    "智能通知",
    "勿扰模式",
    "一键 SOS 求助",
    "音乐控制",
    "109 种运动记录"
   ],
   "health": [
    "心率",
    "血氧",
    "压力水平",
    "一键健康检测"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "honor-watch-5",
   "category": "watch",
   "brand": "Honor",
   "model": "Watch 5",
   "launch_my": null,
   "price_myr": 499,
   "status": "在售",
   "image": "img/watch/honor-watch-5.png",
   "price_note": "荣耀官网限时特价 RM499（原价 RM599），至 1 月 31 日；另有款式 RM649",
   "specs": {
    "display_size_in": 1.85,
    "display_type": "AMOLED, 450 x 390, 322PPI",
    "brightness_nits": 1000,
    "battery_mah": 480,
    "battery_days": 15,
    "weight_g": 53,
    "water": "IP68, 5ATM",
    "gps": "GPS/Glonass/Beidou/GALILEO/QZSS, HONOR AccuTrack 定位"
   },
   "features": [
    "支持扬声器",
    "支持麦克风",
    "Android Headlines IFA 2024 最佳奖",
    "45 齿 CNC 旋钮",
    "情景服务卡片",
    "随时快速访问",
    "健康晨报",
    "科学睡眠管理",
    "增强蓝牙传输距离",
    "NFC",
    "100+ 运动模式"
   ],
   "health": [
    "心率",
    "血氧",
    "睡眠模式",
    "健康快检"
   ],
   "ai_features": [],
   "sources": [],
   "price_date": "2026-12-02",
   "price_old": 599,
   "promo_until": "2027-01-31"
  },
  {
   "id": "honor-watch-fit",
   "category": "watch",
   "brand": "Honor",
   "model": "Watch Fit",
   "launch_my": null,
   "price_myr": 399,
   "status": "在售",
   "image": "img/watch/honor-watch-fit.png",
   "price_note": "荣耀官网优惠已于 12 月 31 日结束，恢复 RM399（硅胶表带）；另有款式 RM449",
   "specs": {
    "display_size_in": 1.32,
    "display_type": "466 x 466, 352 PPI, AMOLED",
    "brightness_nits": 1500,
    "battery_days": 23,
    "water": "5ATM, IP68",
    "gps": "GPS+GLONASS+GALILEO+BDS+QZSS"
   },
   "features": [
    "支持麦克风",
    "支持扬声器",
    "时尚快拆表带",
    "蓝牙通话",
    "心率变异性 (HRV)",
    "能量水平",
    "智能健身建议",
    "动态表盘"
   ],
   "health": [
    "全天心率监测",
    "荣耀健康快检"
   ],
   "ai_features": [],
   "sources": [],
   "price_date": "2027-01-01"
  },
  {
   "id": "huawei-watch-d2",
   "category": "watch",
   "brand": "Huawei",
   "model": "WATCH D2",
   "launch_my": null,
   "price_myr": 1499,
   "status": "在售",
   "image": "img/watch/huawei-watch-d2.png",
   "price_note": "华为官网限时价 RM1,499（原价 RM1,999），至 1 月 31 日",
   "specs": {
    "display_size_in": 1.82,
    "display_type": "AMOLED, 480 × 408, PPI 347",
    "brightness_nits": 1500,
    "battery_days": 6,
    "weight_g": 40,
    "water": "IP68",
    "gps": "✅"
   },
   "features": [
    "工作温度 5℃–40℃",
    "存储",
    "运输温度 -20℃–55℃",
    "NFC",
    "80+ 运动模式"
   ],
   "health": [
    "心率",
    "血氧",
    "睡眠模式",
    "压力模式"
   ],
   "ai_features": [],
   "sources": [],
   "price_date": "2026-12-25",
   "price_old": 1999,
   "promo_until": "2027-01-31"
  },
  {
   "id": "huawei-watch-fit-4",
   "category": "watch",
   "brand": "Huawei",
   "model": "WATCH FIT 4",
   "launch_my": null,
   "price_myr": 449,
   "status": "在售",
   "image": "img/watch/huawei-watch-fit-4.png",
   "price_note": "华为官网限时价 RM449（原价 RM599，非 NFC 版），至 1 月 31 日",
   "specs": {
    "display_size_in": 1.82,
    "display_type": "AMOLED, 480 × 408, PPI 347",
    "brightness_nits": 2000,
    "battery_days": 10,
    "weight_g": 27,
    "water": "5ATM",
    "gps": "L1: GPS + GLONASS + GALILEO + BDS + QZSS"
   },
   "features": [
    "自定义贴纸表盘 · 气压计",
    "实时数据",
    "华为向日葵定位系统",
    "NFC",
    "100+ 运动模式",
    "30+ 表盘"
   ],
   "health": [
    "心率",
    "睡眠模式",
    "压力模式",
    "血氧"
   ],
   "ai_features": [],
   "sources": [],
   "price_old": 599,
   "price_date": "2026-12-31",
   "promo_until": "2027-01-31"
  },
  {
   "id": "huawei-watch-fit-4-nfc",
   "category": "watch",
   "brand": "Huawei",
   "model": "WATCH FIT 4 NFC",
   "launch_my": null,
   "price_myr": 499,
   "status": "在售",
   "image": "img/watch/huawei-watch-fit-4-nfc.png",
   "price_note": "华为官网限时价 RM499（原价 RM599，NFC 版），至 1 月 31 日",
   "specs": {
    "display_size_in": 1.82,
    "display_type": "AMOLED, 480 × 408, PPI 347",
    "brightness_nits": 2000,
    "battery_days": 10,
    "water": "5ATM",
    "gps": "L1: GPS + GLONASS + GALILEO + BDS + QZSS"
   },
   "features": [
    "自定义贴纸表盘 · 气压计",
    "实时数据",
    "华为向日葵定位系统",
    "NFC",
    "100+ 运动模式",
    "30+ 表盘"
   ],
   "health": [
    "心率",
    "睡眠模式",
    "压力模式",
    "血氧"
   ],
   "ai_features": [],
   "sources": [],
   "price_old": 599,
   "price_date": "2026-12-31",
   "promo_until": "2027-01-31"
  },
  {
   "id": "huawei-watch-fit-4-pro",
   "category": "watch",
   "brand": "Huawei",
   "model": "WATCH FIT 4 Pro",
   "launch_my": null,
   "price_myr": 699,
   "status": "在售",
   "image": "img/watch/huawei-watch-fit-4-pro.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.82,
    "display_type": "AMOLED, 480 × 408, PPI 347",
    "brightness_nits": 3000,
    "battery_days": 10,
    "weight_g": 30.4,
    "water": "IP6x, 5ATM, 潜水（最深 40 米）",
    "gps": "L1: GPS + GLONASS + GALILEO + BDS + QZSS"
   },
   "features": [
    "工作温度 -20°C–45°C",
    "支持扬声器",
    "支持麦克风",
    "NFC",
    "50+ 运动模式",
    "30+ 表盘"
   ],
   "health": [
    "心率",
    "睡眠模式",
    "压力模式"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "huawei-watch-gt-6",
   "category": "watch",
   "brand": "Huawei",
   "model": "WATCH GT 6",
   "launch_my": null,
   "price_myr": 1099,
   "status": "在售",
   "image": "img/watch/huawei-watch-gt-6.png",
   "price_note": "华为官网优惠已于 12 月 31 日结束，41mm 棕色复合皮表带版恢复原价 RM1,099；46mm 目前未在官网商店列出",
   "variants": [
    {
     "label": "41mm",
     "price_myr": 1099,
     "price_date": "2027-01-01",
     "specs": {
      "case_mm": 41
     }
    },
    {
     "label": "46mm",
     "price_myr": 1099,
     "price_date": "2027-01-01",
     "specs": {
      "case_mm": 46,
      "display_size_in": 1.47,
      "display_type": "AMOLED, 466 × 466, PPI 317",
      "battery_days": 21
     }
    }
   ],
   "specs": {
    "display_size_in": 1.32,
    "display_type": "AMOLED, 466 × 466, PPI 352",
    "brightness_nits": 3000,
    "battery_days": 14,
    "water": "5 ATM, IP69",
    "gps": "GPS (L1 + L5 双频)/GLONASS/BeiDou(B1I + B1C + B2a"
   },
   "features": [
    "工作温度 -20℃ 至 45℃",
    "支持扬声器",
    "支持麦克风",
    "骑行",
    "跑步引导",
    "滑雪",
    "室内运动",
    "NFC"
   ],
   "health": [],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "huawei-watch-ultimate-design-royal-gold-edition",
   "category": "watch",
   "brand": "Huawei",
   "model": "WATCH ULTIMATE DESIGN Royal Gold Edition",
   "launch_my": null,
   "price_myr": 13999,
   "status": "在售",
   "image": "img/watch/huawei-watch-ultimate-design-royal-gold-edition.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.5,
    "display_type": "LTPO 2.0 AMOLED, 466 × 466, PPI 310",
    "brightness_nits": 3500,
    "battery_days": 4.5,
    "water": "防水：20 ATM + IP68 + IP69",
    "lte": true,
    "gps": "L1: GPS + GLONASS + GALILEO + BeiDou + QZSS"
   },
   "features": [
    "贴肤佩戴温度 -20°C–55°C",
    "潜水工作温度 0°C–38°C",
    "eSIM 通话温度 0°C–35°C",
    "存放温度 -20°C–55°C",
    "支持扬声器",
    "支持麦克风",
    "紫色陶瓷表圈 · 18K 金",
    "eSIM 独立通话（无需手机）",
    "声呐水下通信",
    "eSIM 独立通话",
    "NFC",
    "专属表盘"
   ],
   "health": [
    "X-TAP 多维感知",
    "健康一览",
    "健康洞察",
    "血氧健康",
    "情绪健康",
    "睡眠健康",
    "心脏健康"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "huawei-watch-ultimate-2",
   "category": "watch",
   "brand": "Huawei",
   "model": "WATCH Ultimate 2",
   "launch_my": null,
   "price_myr": 2999,
   "status": "在售",
   "image": "img/watch/huawei-watch-ultimate-2.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.5,
    "display_type": "LTPO 2.0 AMOLED, 466 × 466, PPI 310",
    "brightness_nits": 3500,
    "battery_days": 4.5,
    "water": "20 ATM + IP68 + IP69, 潜水",
    "lte": true,
    "gps": "L1: GPS + GLONASS + GALILEO + BeiDou + QZSS"
   },
   "features": [
    "工作温度 0°C–35°C",
    "贴肤佩戴温度 -20°C–55°C",
    "潜水工作温度 0°C–38°C",
    "eSIM 通话温度 0°C–35°C",
    "存放温度 -20°C–55°C",
    "支持扬声器",
    "支持麦克风",
    "声呐水下通信",
    "NFC"
   ],
   "health": [
    "X-TAP 指尖健康检测",
    "健康一览",
    "血氧健康",
    "情绪健康",
    "睡眠健康",
    "心脏健康",
    "健康洞察"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "infinix-gtwatch-5-pro",
   "category": "watch",
   "brand": "Infinix",
   "model": "GTWatch 5 PRO",
   "launch_my": null,
   "price_myr": 299,
   "status": "在售",
   "image": "img/watch/infinix-gtwatch-5-pro.png",
   "price_note": "Infinix 佳节优惠价 RM299，2026 年 12 月 12 日至 2027 年 1 月 9 日，Infinix 品牌店与 Shopee / TikTok Shop 官方店",
   "specs": {
    "display_size_in": 1.43,
    "display_type": "AMOLED, 466 * 466",
    "battery_mah": 460,
    "battery_days": 21,
    "water": "5ATM",
    "gps": "内置 Multi-GNSS"
   },
   "features": [
    "蓝牙通话",
    "AI 键",
    "专业游戏体验",
    "计步 · 电竞模式",
    "150+ 表盘"
   ],
   "health": [
    "全天心率",
    "睡眠血氧",
    "全天压力",
    "女性经期",
    "呼吸练习",
    "一键智能健康检测"
   ],
   "ai_features": [],
   "sources": [
    "https://productnation.co/my/32476/infinix-christmas-gift-deals-malaysia-373M/"
   ],
   "price_old": 340,
   "price_date": "2026-12-23",
   "promo_until": "2027-01-09"
  },
  {
   "id": "infinix-xband",
   "category": "watch",
   "brand": "Infinix",
   "model": "XBAND",
   "launch_my": null,
   "price_myr": 169,
   "status": "在售",
   "image": "img/watch/infinix-xband.png",
   "price_note": "Infinix Lazada 官方店售价（12 月 24 日查，不含平台优惠）",
   "specs": {
    "display_size_in": 1.57,
    "battery_mah": 230,
    "battery_days": 12,
    "water": "IP68"
   },
   "features": [
    "女性关爱模式"
   ],
   "health": [
    "心率",
    "血氧 SpO2",
    "睡眠",
    "压力模式",
    "女性经期",
    "呼吸练习",
    "一键血氧与压力监测"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lazada.com.my/products/pdp-i4672051708.html"
   ],
   "price_date": "2026-12-24",
   "price_old": null
  },
  {
   "id": "nothing-cmf-watch-pro-2",
   "category": "watch",
   "brand": "Nothing",
   "model": "CMF Watch Pro 2",
   "launch_my": null,
   "price_myr": 229,
   "status": "在售",
   "image": "img/watch/nothing-cmf-watch-pro-2.png",
   "price_note": "Nothing 官网黑色星期五优惠价，截止日期未注明；原价 RM339",
   "specs": {
    "display_size_in": 1.32,
    "display_type": "AMOLED, 466x466",
    "brightness_nits": 620,
    "battery_mah": 305,
    "battery_days": 11,
    "weight_g": 48.1,
    "water": "IP68",
    "gps": "✅"
   },
   "features": [
    "120+ 运动模式",
    "100+ 表盘"
   ],
   "health": [
    "心率",
    "血氧",
    "睡眠模式",
    "压力模式"
   ],
   "ai_features": [],
   "sources": [
    "https://my.nothing.tech/collections/sale"
   ],
   "price_old": 339,
   "price_date": "2026-11-28"
  },
  {
   "id": "oneplus-watch-lite",
   "category": "watch",
   "brand": "OnePlus",
   "model": "Watch Lite",
   "launch_my": "2025-12",
   "price_myr": null,
   "status": "在售",
   "price_note": "OnePlus 马来西亚官网有售（Buy now），官方未公布售价",
   "specs": {
    "display_size_in": 1.46,
    "display_type": "AMOLED, 464 x 464, 317 PPI",
    "brightness_nits": 3000,
    "chipset": "BES2800BP",
    "storage_gb": 4,
    "battery_mah": 339,
    "battery_days": 10,
    "water": "5ATM; IP68",
    "gps": "双频 L1+L5, Beidou, GPS, Galileo, GLONASS, QZSS"
   },
   "features": [
    "充电 10 分钟用 24 小时",
    "蓝牙通话",
    "跨系统双手机配对",
    "跌倒检测",
    "生理周期追踪",
    "手腕温度",
    "NFC",
    "350+ 款表盘"
   ],
   "health": [
    "60 秒健康概览",
    "身心健康",
    "睡眠",
    "心率",
    "每日活动与成就提醒",
    "血氧监测",
    "呼吸练习"
   ],
   "ai_features": [],
   "sources": [
    "https://www.oneplus.com/my/oneplus-watch-lite",
    "https://www.lowyat.net/2025/376581/preorders-for-oneplus-15r-pad-go-2-watch-lite"
   ],
   "image": "img/watch/oneplus-watch-lite.png"
  },
  {
   "id": "oppo-watch-s",
   "category": "watch",
   "brand": "OPPO",
   "model": "Watch S",
   "launch_my": null,
   "price_myr": 699,
   "status": "在售",
   "image": "img/watch/oppo-watch-s.png",
   "price_note": "OPPO 官网现价 RM699（银光色） / RM699（幻影黑） / RM699（空气银）",
   "variants": [
    {
     "label": "银光色",
     "label_en": "Silver Gleam",
     "price_myr": 699,
     "price_date": "2027-01-01"
    },
    {
     "label": "幻影黑",
     "label_en": "Phantom Black",
     "price_myr": 699,
     "price_date": "2027-01-01"
    },
    {
     "label": "空气银",
     "label_en": "Air Silver",
     "price_myr": 699,
     "price_date": "2027-01-01"
    }
   ],
   "specs": {
    "display_size_in": 1.46,
    "display_type": "AMOLED, 317 PPI, 464 * 464",
    "brightness_nits": 3000,
    "storage_gb": 4,
    "battery_mah": 330,
    "battery_days": 10,
    "water": "5ATM, IP68",
    "gps": "Bluetooth 5.2, 双频 L1 + L5: Beidou, GPS, Galileo"
   },
   "features": [
    "黑色氟橡胶表带 + 不锈钢表扣",
    "三色编织表带 + 不锈钢表扣",
    "不锈钢中框",
    "后壳 PA + 55% 玻纤",
    "蓝牙接听",
    "蓝牙拨号",
    "蓝牙通话",
    "支持湿手触控",
    "跨系统双手机配对",
    "相机遥控",
    "NFC"
   ],
   "health": [
    "60 秒健康概览",
    "身心健康",
    "睡眠",
    "心率",
    "血氧监测",
    "跌倒检测",
    "生理周期追踪",
    "手腕温度"
   ],
   "ai_features": [],
   "sources": [
    "https://www.oppo.com/my/product/oppo-watch-s.P.P1100536"
   ]
  },
  {
   "id": "oppo-watch-x2-mini",
   "category": "watch",
   "brand": "OPPO",
   "model": "Watch X2 Mini",
   "launch_my": null,
   "price_myr": 999,
   "status": "在售",
   "image": "img/watch/oppo-watch-x2-mini.png",
   "price_note": "",
   "variants": [
    {
     "label": "标准版",
     "price_myr": 999,
     "price_date": "2026-09-28",
     "label_en": "Standard"
    },
    {
     "label": "版本 2",
     "price_myr": 1099,
     "price_date": "2026-09-28",
     "label_en": "Version 2"
    }
   ],
   "specs": {
    "display_size_in": 1.32,
    "display_type": "AMOLED, 466x466, 352 PPI",
    "brightness_nits": 1000,
    "chipset": "Snapdragon W5 Gen 1 Wearable Platform",
    "storage_gb": 2,
    "battery_mah": 354,
    "battery_days": 7,
    "water": "5ATM, IP68",
    "gps": "Bluetooth 5.2, Beidou, GPS, Galileo, GLONASS, QZSS"
   },
   "features": [
    "18K PVD 镀金不锈钢（微光金）",
    "316L 不锈钢（星云黑）",
    "PA 塑料 + 双色注塑",
    "Google 助理",
    "Google Play",
    "Google 地图",
    "控制手机",
    "短视频控制",
    "相机遥控",
    "蓝牙通话",
    "NFC",
    "100+ 原创表盘"
   ],
   "health": [
    "身心健康",
    "呼吸",
    "生理周期追踪",
    "全天血氧追踪",
    "低血氧提醒",
    "全天心率追踪",
    "全天睡眠记录",
    "睡眠质量评分",
    "呼吸频率",
    "睡眠打鼾风险评估",
    "睡眠血氧",
    "睡眠日报",
    "智能进入睡眠模式",
    "每日活动与久坐提醒"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "realme-watch-5",
   "category": "watch",
   "brand": "realme",
   "model": "Watch 5",
   "launch_my": null,
   "price_myr": 279,
   "status": "在售",
   "image": "img/watch/realme-watch-5.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.97,
    "brightness_nits": 600,
    "battery_mah": 460,
    "battery_days": 20,
    "water": "IP68",
    "gps": "GPS （5 系统 GNSS）"
   },
   "features": [
    "铝合金表冠",
    "蜂窝扬声器孔",
    "息屏显示 (AOD)",
    "蓝牙通话",
    "蓝牙对讲",
    "游戏守护模式",
    "NFC",
    "108 种运动模式",
    "300+ 表盘主题"
   ],
   "health": [
    "睡眠监测",
    "3 种呼吸训练",
    "经期管理"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "realme-watch-s2",
   "category": "watch",
   "brand": "realme",
   "model": "Watch S2",
   "launch_my": null,
   "price_myr": 499,
   "status": "在售",
   "price_note": "",
   "specs": {
    "display_size_in": 1.43,
    "display_type": "AMOLED",
    "brightness_nits": 600,
    "battery_mah": 380,
    "battery_days": 20,
    "weight_g": 41,
    "water": "IP68, 5ATM"
   },
   "features": [
    "蓝牙通话",
    "110+ 运动模式",
    "150+ 表盘"
   ],
   "health": [
    "心率",
    "血氧",
    "睡眠模式",
    "压力模式"
   ],
   "ai_features": [],
   "sources": [],
   "image": "img/watch/realme-watch-s2.png"
  },
  {
   "id": "redmi-watch-5",
   "category": "watch",
   "brand": "Redmi",
   "model": "Watch 5",
   "launch_my": null,
   "price_myr": 389,
   "status": "在售",
   "image": "img/watch/redmi-watch-5.png",
   "price_note": "",
   "specs": {
    "display_size_in": 2.07,
    "display_type": "AMOLED, 324PPI, 5Hz LTPS, 432 × 514",
    "brightness_nits": 1500,
    "battery_mah": 550,
    "battery_days": 24,
    "weight_g": 33.5,
    "water": "5ATM",
    "gps": "独立 GNSS 定位"
   },
   "features": [
    "双麦抗风噪",
    "腕上音乐",
    "独立录音",
    "线性马达",
    "升级 AFE 芯片",
    "专业训练伙伴",
    "腕上跑步课程",
    "呼吸练习",
    "活力评分",
    "双麦克风",
    "NFC",
    "150+ 运动模式",
    "200 款个性表盘"
   ],
   "health": [
    "全天候健康监测",
    "全天心率监测",
    "全天血氧饱和度监测",
    "全天科学睡眠监测",
    "全天压力监测"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "redmi-watch-5-active",
   "category": "watch",
   "brand": "Redmi",
   "model": "Watch 5 Active",
   "launch_my": null,
   "price_myr": 159,
   "status": "在售",
   "image": "img/watch/redmi-watch-5-active.png",
   "price_note": "",
   "specs": {
    "display_size_in": 2,
    "display_type": "LCD, 320 x 385, 250PPI",
    "brightness_nits": 500,
    "battery_mah": 470,
    "battery_days": 18,
    "weight_g": 30.6,
    "water": "5ATM"
   },
   "features": [
    "蓝牙通话",
    "支持扬声器",
    "140+ 运动模式",
    "200+ 表盘"
   ],
   "health": [
    "心率",
    "血氧",
    "睡眠模式",
    "压力模式"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "redmi-watch-5-lite",
   "category": "watch",
   "brand": "Redmi",
   "model": "Watch 5 Lite",
   "launch_my": null,
   "price_myr": 199,
   "status": "在售",
   "image": "img/watch/redmi-watch-5-lite.png",
   "price_note": "mi.com 现价 RM199，划线价 RM259",
   "specs": {
    "display_size_in": 1.96,
    "display_type": "AMOLED, 410 x 502, 332 PPI",
    "brightness_nits": 600,
    "battery_mah": 470,
    "battery_days": 18,
    "weight_g": 29.2,
    "water": "5ATM",
    "gps": "内置 五星 GNSS 定位"
   },
   "features": [
    "蓝牙通话",
    "语音助手",
    "NFC",
    "150+ 运动模式",
    "200+ 表盘"
   ],
   "health": [
    "心率",
    "血氧",
    "睡眠模式",
    "压力模式"
   ],
   "ai_features": [],
   "sources": [],
   "price_old": 259,
   "price_date": "2026-12-01"
  },
  {
   "id": "samsung-fit3",
   "category": "watch",
   "brand": "Samsung",
   "model": "Fit3",
   "launch_my": null,
   "price_myr": 299,
   "status": "在售",
   "image": "img/watch/samsung-fit3.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.6,
    "display_type": "AMOLED",
    "brightness_nits": 1000,
    "battery_mah": 208,
    "battery_days": 13,
    "weight_g": 36.8,
    "water": "IP68, 5ATM"
   },
   "features": [
    "100+ 运动模式",
    "100+ 表盘"
   ],
   "health": [
    "心率",
    "血氧",
    "睡眠模式",
    "压力模式"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "samsung-galaxy-watch-ultra-2025",
   "category": "watch",
   "brand": "Samsung",
   "model": "Galaxy Watch Ultra 2025",
   "launch_my": null,
   "price_myr": 3099,
   "status": "在售",
   "image": "img/watch/samsung-galaxy-watch-ultra-2025.png",
   "price_note": "",
   "specs": {
    "brightness_nits": 3000,
    "storage_gb": 2,
    "battery_mah": 590,
    "water": "10ATM, IP68",
    "lte": true,
    "gps": "L1+L5 Dual- Frequency"
   },
   "features": [
    "跌倒检测"
   ],
   "health": [],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "samsung-galaxy-watch8",
   "category": "watch",
   "brand": "Samsung",
   "model": "Galaxy Watch8",
   "launch_my": null,
   "price_myr": 1199,
   "status": "在售",
   "image": "img/watch/samsung-galaxy-watch8.png",
   "price_note": "三星官网现价 RM1,199，已无划线价",
   "variants": [
    {
     "label": "44mm",
     "price_myr": 1199,
     "price_date": "2026-12-01",
     "specs": {
      "case_mm": 44
     }
    }
   ],
   "specs": {
    "brightness_nits": 3000,
    "storage_gb": 2,
    "battery_mah": 325,
    "water": "IP68, 5ATM",
    "lte": false,
    "gps": "L1+L5 Dual- Frequency"
   },
   "features": [
    "正念（每日记录）",
    "跌倒检测"
   ],
   "health": [
    "心率",
    "血氧",
    "睡眠模式",
    "压力模式"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "techlife-smart-band",
   "category": "watch",
   "brand": "TechLife",
   "model": "Smart Band",
   "launch_my": null,
   "price_myr": 99,
   "status": "在售",
   "price_note": "",
   "specs": {
    "display_size_in": 1.47,
    "display_type": "TFT",
    "battery_mah": 190,
    "battery_days": 7,
    "water": "IP68"
   },
   "features": [
    "100+ 运动模式",
    "90+ 表盘"
   ],
   "health": [
    "心率",
    "血氧",
    "睡眠模式",
    "压力模式"
   ],
   "ai_features": [],
   "sources": [],
   "image": "img/watch/techlife-smart-band.png"
  },
  {
   "id": "techlife-smart-watch-l1",
   "category": "watch",
   "brand": "TechLife",
   "model": "Smart Watch L1",
   "launch_my": null,
   "price_myr": 219,
   "status": "在售",
   "price_note": "",
   "specs": {
    "display_size_in": 1.96,
    "display_type": "AMOLED",
    "battery_days": 7,
    "water": "IP68"
   },
   "features": [
    "110+ 运动模式",
    "200+ 表盘"
   ],
   "health": [
    "心率",
    "血氧",
    "睡眠模式"
   ],
   "ai_features": [],
   "sources": [],
   "image": "img/watch/techlife-smart-watch-l1.png"
  },
  {
   "id": "techlife-smart-watch-p1",
   "category": "watch",
   "brand": "TechLife",
   "model": "Smart Watch P1",
   "launch_my": null,
   "price_myr": 299,
   "status": "在售",
   "price_note": "",
   "specs": {
    "display_size_in": 1.43,
    "display_type": "AMOLED",
    "brightness_nits": 500,
    "battery_mah": 300,
    "battery_days": 7,
    "weight_g": 44.69,
    "water": "IP68, 5ATM",
    "gps": "✅"
   },
   "features": [
    "蓝牙通话 · ChatGPT AI",
    "100+ 运动模式",
    "20+ 表盘"
   ],
   "health": [
    "心率",
    "血氧",
    "睡眠模式",
    "压力模式"
   ],
   "ai_features": [],
   "sources": [],
   "image": "img/watch/techlife-smart-watch-p1.png"
  },
  {
   "id": "techlife-watch-a1",
   "category": "watch",
   "brand": "TechLife",
   "model": "Watch A1",
   "launch_my": null,
   "price_myr": 399,
   "status": "在售",
   "price_note": "",
   "specs": {
    "display_size_in": 1.43,
    "battery_mah": 250,
    "battery_days": 7,
    "water": "IP68"
   },
   "features": [
    "110+ 运动模式"
   ],
   "health": [
    "心率",
    "血氧",
    "睡眠模式"
   ],
   "ai_features": [],
   "sources": [],
   "image": "img/watch/techlife-watch-a1.png"
  },
  {
   "id": "techlife-watch-t16c",
   "category": "watch",
   "brand": "TechLife",
   "model": "Watch T16C",
   "launch_my": null,
   "price_myr": 79,
   "status": "在售",
   "price_note": "",
   "specs": {
    "display_size_in": 2.09,
    "water": "IP67"
   },
   "features": [
    "蓝牙通话 · 无线充电 · 消息提醒",
    "20+ 运动模式"
   ],
   "health": [
    "心率"
   ],
   "ai_features": [],
   "sources": [],
   "image": "img/watch/techlife-watch-t16c.png"
  },
  {
   "id": "techlife-watch-t17c",
   "category": "watch",
   "brand": "TechLife",
   "model": "Watch T17C",
   "launch_my": null,
   "price_myr": 299,
   "status": "在售",
   "price_note": "",
   "specs": {
    "display_size_in": 1.83,
    "display_type": "TFT",
    "water": "IP68"
   },
   "features": [
    "蓝牙通话 · 语音助手"
   ],
   "health": [
    "心率",
    "血氧"
   ],
   "ai_features": [],
   "sources": [],
   "image": "img/watch/techlife-watch-t17c.png"
  },
  {
   "id": "techlife-watch-t18c",
   "category": "watch",
   "brand": "TechLife",
   "model": "Watch T18C",
   "launch_my": null,
   "price_myr": 79,
   "status": "在售",
   "price_note": "",
   "specs": {
    "display_size_in": 2.09,
    "water": "IP67"
   },
   "features": [],
   "health": [],
   "ai_features": [],
   "sources": [],
   "image": "img/watch/techlife-watch-t18c.png"
  },
  {
   "id": "vivo-watch-3",
   "category": "watch",
   "brand": "vivo",
   "model": "Watch 3",
   "launch_my": null,
   "price_myr": 699,
   "status": "在售",
   "image": "img/watch/vivo-watch-3.png",
   "price_note": "vivo 官网现价 RM699（原价 RM899，优惠至 1 月 31 日）；另有 RM799（原价 RM999）款式；目前显示缺货",
   "specs": {
    "display_size_in": 1.43,
    "display_type": "AMOLED",
    "battery_mah": 505,
    "battery_days": 16,
    "weight_g": 36,
    "water": "5ATM",
    "gps": "✅"
   },
   "features": [
    "息屏显示 (AOD)",
    "自研 vivo 蓝河系统 (BlueOS)",
    "体感手势",
    "蓝牙通话",
    "音乐控制",
    "8 通道心率 + 16 通道血氧监测",
    "睡眠监测 + 静音模式",
    "NFC",
    "100+ 运动模式"
   ],
   "health": [
    "24 小时心率与血氧监测",
    "经期预测",
    "压力监测",
    "噪音检测"
   ],
   "ai_features": [],
   "sources": [],
   "price_old": 899,
   "promo_until": "2027-01-31",
   "price_date": "2026-12-16"
  },
  {
   "id": "vivo-watch-gt",
   "category": "watch",
   "brand": "vivo",
   "model": "Watch GT",
   "launch_my": null,
   "price_myr": 499,
   "status": "在售",
   "image": "img/watch/vivo-watch-gt.png",
   "price_note": "",
   "variants": [
    {
     "label": "标准版",
     "price_myr": 499,
     "price_date": "2026-09-28",
     "label_en": "Standard"
    },
    {
     "label": "版本 2",
     "price_myr": 549,
     "price_date": "2026-09-28",
     "specs": {
      "display_type": "AMOLED, 450x390"
     },
     "label_en": "Version 2"
    }
   ],
   "specs": {
    "display_size_in": 1.85,
    "display_type": "450x390, HD AMOLED",
    "battery_mah": 505,
    "battery_days": 21,
    "weight_g": 33,
    "gps": "GLONASS, GPS, Beidou, Galileo, QZSS"
   },
   "features": [
    "自定义快捷卡片",
    "专业球拍运动模式",
    "运动全程追踪",
    "vivo 自研算法",
    "个性化训练教练",
    "配速与心率提醒",
    "卡路里与进度追踪",
    "静默监测安心睡眠",
    "轻松追踪睡眠数据",
    "噪音检测提醒",
    "NFC",
    "100+ 运动模式"
   ],
   "health": [
    "全天候心率与血氧监测",
    "AI 健康监测",
    "睡眠监测",
    "压力管理",
    "心率",
    "血氧",
    "睡眠模式",
    "压力模式"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "xiaomi-smart-band-10",
   "category": "watch",
   "brand": "Xiaomi",
   "model": "Smart Band 10",
   "launch_my": null,
   "price_myr": 199,
   "status": "在售",
   "image": "img/watch/xiaomi-smart-band-10.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.72,
    "display_type": "AMOLED, 520x212",
    "brightness_nits": 1500,
    "battery_mah": 233,
    "battery_days": 21,
    "weight_g": 15.95,
    "water": "5ATM"
   },
   "features": [
    "增强游泳模式",
    "水下实时心率监测",
    "心率广播 · 骑行专业指导",
    "腕上跑步课程",
    "智能跑步伙伴",
    "活力评分",
    "高级睡眠智能分析",
    "睡眠趋势报告",
    "睡眠改善计划",
    "升级线性马达"
   ],
   "health": [
    "全天心率监测",
    "全天血氧饱和度监测",
    "全天压力监测",
    "女性健康追踪"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "xiaomi-smart-band-9",
   "category": "watch",
   "brand": "Xiaomi",
   "model": "Smart Band 9",
   "launch_my": null,
   "price_myr": 159,
   "status": "在售",
   "image": "img/watch/xiaomi-smart-band-9.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.62,
    "display_type": "AMOLED, 192 x 490",
    "brightness_nits": 1200,
    "battery_mah": 233,
    "battery_days": 21,
    "weight_g": 15.8,
    "water": "5ATM"
   },
   "features": [
    "睡眠周期监测",
    "睡眠质量监测",
    "睡眠动物数据分析",
    "睡眠建议",
    "细腻振动"
   ],
   "health": [
    "全天心率监测",
    "全天血氧饱和度监测",
    "全天压力监测",
    "呼吸训练",
    "女性健康管理"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "xiaomi-smart-band-9-active",
   "category": "watch",
   "brand": "Xiaomi",
   "model": "Smart Band 9 Active",
   "launch_my": null,
   "price_myr": 99,
   "status": "在售",
   "image": "img/watch/xiaomi-smart-band-9-active.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.47,
    "display_type": "TFT, 172 x 320, 247 PPI",
    "battery_mah": 300,
    "battery_days": 18,
    "weight_g": 16.5,
    "water": "5ATM"
   },
   "features": [
    "超轻设计",
    "可更换表框",
    "睡眠动物",
    "增强芯片",
    "事件",
    "音乐控制",
    "天气",
    "50+ 运动模式",
    "100+ 表盘"
   ],
   "health": [
    "全天心率监测",
    "全天血氧饱和度监测",
    "科学睡眠监测",
    "压力测量",
    "女性健康管理"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "xiaomi-smart-band-9-pro",
   "category": "watch",
   "brand": "Xiaomi",
   "model": "Smart Band 9 Pro",
   "launch_my": null,
   "price_myr": 199,
   "status": "在售",
   "image": "img/watch/xiaomi-smart-band-9-pro.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.74,
    "display_type": "AMOLED, 336 x 480",
    "brightness_nits": 1200,
    "battery_mah": 350,
    "battery_days": 21,
    "weight_g": 24.5,
    "water": "5ATM",
    "gps": "独立 GNSS 五星 定位, BeiDou, GPS"
   },
   "features": [
    "丰富新表盘",
    "升级 AFE 芯片",
    "睡眠评分",
    "睡眠动物",
    "睡眠分析",
    "全新线性马达",
    "每日活动记录"
   ],
   "health": [
    "高级睡眠追踪",
    "全天心率监测",
    "全天血氧饱和度监测",
    "女性健康管理",
    "全天压力监测",
    "呼吸训练"
   ],
   "ai_features": [],
   "sources": [],
   "price_old": 339,
   "price_date": "2026-11-26"
  },
  {
   "id": "xiaomi-smart-kids-watch",
   "category": "watch",
   "brand": "Xiaomi",
   "model": "Smart Kids Watch",
   "launch_my": null,
   "price_myr": 299,
   "status": "在售",
   "image": "img/watch/xiaomi-smart-kids-watch.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.4,
    "brightness_nits": 279,
    "battery_mah": 900,
    "battery_days": 5.5,
    "weight_g": 52,
    "water": "2ATM",
    "gps": "GPS 精准定位"
   },
   "features": [
    "视频通话与家庭群聊",
    "随时查看孩子实时位置",
    "严格隐私保护",
    "专属系统",
    "本地数据加密",
    "数据传输加密",
    "便捷语音消息",
    "勿扰模式",
    "小米儿童应用"
   ],
   "health": [],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "xiaomi-watch-2",
   "category": "watch",
   "brand": "Xiaomi",
   "model": "Watch 2",
   "launch_my": null,
   "price_myr": 669,
   "status": "在售",
   "image": "img/watch/xiaomi-watch-2.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.43,
    "display_type": "AMOLED",
    "brightness_nits": 600,
    "battery_mah": 495,
    "battery_days": 3,
    "weight_g": 36.8,
    "water": "5ATM",
    "gps": "✅"
   },
   "features": [
    "兼容 200+ 第三方应用",
    "NFC",
    "160+ 运动模式",
    "30+ 表盘"
   ],
   "health": [
    "心率",
    "血氧",
    "睡眠模式"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "xiaomi-watch-2-pro",
   "category": "watch",
   "brand": "Xiaomi",
   "model": "Watch 2 Pro",
   "launch_my": null,
   "price_myr": 859,
   "status": "在售",
   "image": "img/watch/xiaomi-watch-2-pro.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.43,
    "display_type": "AMOLED, 466 × 466, PPI 326",
    "brightness_nits": 600,
    "chipset": "Snapdragon W5+ Gen 1",
    "storage_gb": 2,
    "battery_mah": 495,
    "battery_days": 3,
    "weight_g": 55,
    "water": "5ATM",
    "lte": false,
    "gps": "五星 dual-band GNSS"
   },
   "features": [
    "Wear OS by Google",
    "经典旋转表冠 · 双侧键",
    "Google 钱包",
    "Google 地图",
    "通知同步",
    "远程预览与拍照",
    "Google 助理",
    "NFC",
    "150+ 运动模式",
    "20 款内置表盘"
   ],
   "health": [
    "身体成分测量",
    "睡眠监测",
    "全天血氧监测",
    "经期追踪",
    "全天压力监测",
    "呼吸引导",
    "全天候心率监测"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "xiaomi-watch-2-pro-lte",
   "category": "watch",
   "brand": "Xiaomi",
   "model": "Watch 2 Pro LTE",
   "launch_my": null,
   "price_myr": 899,
   "status": "在售",
   "image": "img/watch/xiaomi-watch-2-pro-lte.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.43,
    "display_type": "AMOLED, 466 × 466, PPI 326",
    "brightness_nits": 600,
    "chipset": "Snapdragon W5+ Gen 1",
    "storage_gb": 2,
    "battery_mah": 495,
    "battery_days": 3,
    "weight_g": 55,
    "water": "5ATM",
    "lte": true,
    "gps": "五星 dual-band GNSS"
   },
   "features": [
    "Wear OS by Google",
    "经典旋转表冠 · 双侧键",
    "Google 钱包",
    "Google 地图",
    "通知同步",
    "远程预览与拍照",
    "Google 助理",
    "NFC",
    "150+ 运动模式",
    "20 款内置表盘"
   ],
   "health": [
    "身体成分测量",
    "睡眠监测",
    "全天血氧监测",
    "经期追踪",
    "全天压力监测",
    "呼吸引导",
    "全天候心率监测"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "xiaomi-watch-s3",
   "category": "watch",
   "brand": "Xiaomi",
   "model": "Watch S3",
   "launch_my": null,
   "price_myr": 549,
   "status": "在售",
   "image": "img/watch/xiaomi-watch-s3.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.43,
    "display_type": "AMOLED, 326 PPI, 466 × 466",
    "brightness_nits": 600,
    "chipset": "BES 2700BP",
    "storage_gb": 4,
    "battery_mah": 486,
    "battery_days": 15,
    "weight_g": 44,
    "water": "5ATM",
    "gps": "L1+L5 dual-band GNSS 五星 定位, BeiDou, GPS"
   },
   "features": [
    "多变表圈自由定制",
    "可换表圈设计",
    "巴黎钉纹饰",
    "专业滑雪模式",
    "专业数据与轨迹地图",
    "全新睡眠算法",
    "紧急情况求助",
    "跌倒后自动求助",
    "医疗急救卡",
    "快捷手势控制",
    "NFC",
    "全新人像表盘"
   ],
   "health": [
    "12 通道心率监测",
    "全天心率监测",
    "全天血氧饱和度监测",
    "全天压力监测",
    "呼吸练习",
    "女性健康管理"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "xiaomi-watch-s4",
   "category": "watch",
   "brand": "Xiaomi",
   "model": "Watch S4",
   "launch_my": null,
   "price_myr": 559,
   "status": "在售",
   "image": "img/watch/xiaomi-watch-s4.png",
   "price_note": "",
   "variants": [
    {
     "label": null,
     "price_myr": 559,
     "price_old": 699,
     "price_date": "2026-09-28"
    },
    {
     "label": "41mm",
     "price_myr": 599,
     "price_old": 699,
     "price_date": "2026-09-28",
     "specs": {
      "case_mm": 41,
      "display_size_in": 1.32,
      "display_type": "466 × 466, PPI 352, AMOLED",
      "brightness_nits": 1500,
      "battery_mah": 320,
      "battery_days": 8,
      "gps": "GPS | Galileo | Glonass | BeiDou | QZSS, 5-system L1+L5 GNSS"
     }
    }
   ],
   "specs": {
    "display_size_in": 1.43,
    "display_type": "AMOLED",
    "brightness_nits": 2200,
    "battery_mah": 486,
    "battery_days": 15,
    "weight_g": 44.5,
    "water": "5ATM",
    "gps": "✅"
   },
   "features": [
    "NFC",
    "150+ 运动模式",
    "单麦克风",
    "蓝牙通话",
    "萌宠动物表盘",
    "萌宠乐园",
    "游泳模式实时心率",
    "蓝牙心率广播",
    "睡眠趋势报告",
    "睡眠改善计划",
    "一键健康洞察",
    "呼吸练习",
    "150+ 运动模式"
   ],
   "health": [
    "心率",
    "血氧",
    "睡眠模式",
    "压力模式",
    "全面升级健康监测",
    "高级睡眠监测",
    "皮肤温度监测",
    "皮肤温度测量",
    "过热提醒",
    "增强女性周期预测",
    "全天血氧饱和度监测",
    "全天压力监测"
   ],
   "ai_features": [],
   "sources": []
  },
  {
   "id": "honor-pad-x7b",
   "category": "tablet",
   "brand": "Honor",
   "model": "Pad X7b",
   "launch_my": "2026-10-30",
   "price_myr": 699,
   "status": "在售",
   "image": "img/tablet/honor-pad-x7b.png",
   "price_note": "首发送原价 RM159 的翻盖保护套；官网已恢复有货",
   "variants": [
    {
     "label": "4+128GB · Wi-Fi",
     "ram_gb": 4,
     "storage_gb": 128,
     "price_myr": 699,
     "price_date": "2026-11-13",
     "specs": {
      "cellular": false,
      "weight_g": 449
     }
    },
    {
     "label": "4+128GB · LTE",
     "ram_gb": 4,
     "storage_gb": 128,
     "price_myr": 799,
     "price_date": "2026-11-13",
     "specs": {
      "cellular": true,
      "weight_g": 447
     }
    }
   ],
   "specs": {
    "display_size_in": 9.7,
    "display_type": "LCD",
    "resolution": "2052×1152",
    "refresh_hz": 90,
    "brightness_nits": 500,
    "chipset": "Snapdragon 685",
    "ram_gb": 4,
    "storage_gb": 128,
    "rear_mp": 5,
    "front_mp": 5,
    "battery_mah": 8000,
    "weight_g": 449,
    "thickness_mm": 8.48,
    "cellular": true,
    "os": "MagicOS 10 (Android 16)",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": "SGS 五星抗摔认证 · MIL-STD-810H 军规抗摔 · TÜV 莱茵低蓝光 · TÜV 莱茵无频闪"
   },
   "features": [
    "荣耀儿童模式 (Honor Kids)",
    "电子书模式",
    "动态调光",
    "软件低蓝光",
    "金属一体机身",
    "82 天超长待机",
    "4GB RAM Turbo 内存扩展"
   ],
   "ai_features": [],
   "sources": [
    "https://www.honor.com/my/tablets/honor-pad-x7b/",
    "https://www.honor.com/my/tablets/honor-pad-x7b/spec/",
    "https://www.honor.com/my/tablets/honor-pad-x7b/buy/",
    "https://soyacincau.com/2026/11/03/honor-pad-x7b-malaysia-tablet-launch-price-specs/"
   ]
  },
  {
   "id": "honor-watch-6",
   "category": "watch",
   "brand": "Honor",
   "model": "Watch 6",
   "launch_my": "2026-08",
   "price_myr": 699,
   "status": "在售",
   "image": "img/watch/honor-watch-6.png",
   "price_note": "",
   "variants": [
    {
     "label": "幻影黑 · 氟橡胶表带",
     "label_en": "Shadow Black · Fluoroelastomer strap",
     "price_myr": 699,
     "price_date": "2026-11-13"
    },
    {
     "label": "暮光棕 · 复合表带",
     "label_en": "Twilight Brown · Composite strap",
     "price_myr": 799,
     "price_date": "2026-11-13",
     "specs": {
      "weight_g": 50
     }
    }
   ],
   "specs": {
    "display_size_in": 1.46,
    "case_mm": 46.5,
    "display_type": "AMOLED, 464×464, 317 PPI",
    "battery_mah": 980,
    "battery_days": 35,
    "weight_g": 41,
    "water": "5 ATM, IP69",
    "health_sensors": "光学心率、加速度计、陀螺仪、磁力计、气压计、环境光"
   },
   "features": [
    "专业羽毛球模式",
    "专业足球模式",
    "NFC 门禁卡",
    "120+ 种运动模式",
    "手表蓝牙通话（扬声器 + 麦克风）",
    "旋转表冠"
   ],
   "health": [
    "血压趋势监测",
    "全天候心率监测",
    "睡眠健康监测"
   ],
   "ai_features": [],
   "sources": [
    "https://www.honor.com/my/wearables/honor-watch-6/",
    "https://www.honor.com/my/wearables/honor-watch-6/spec/",
    "https://soyacincau.com/2026/08/07/honor-watch-6-malaysia-35-day-battery-professional-badminton-mode-priced-from-rm699/"
   ]
  },
  {
   "id": "honor-choice-t10",
   "category": "phone",
   "brand": "Honor",
   "model": "CHOICE T10",
   "launch_my": "2026-11",
   "price_myr": 549,
   "status": "即将上市",
   "image": "img/phone/honor-choice-t10.png",
   "price_note": "官网已上架、标价 RM549，目前显示「到货通知」，尚未开卖",
   "variants": [
    {
     "label": "4+64GB",
     "ram_gb": 4,
     "storage_gb": 64,
     "price_myr": 549,
     "price_date": "2026-11-13"
    }
   ],
   "specs": {
    "display_size_in": 6.75,
    "display_type": "IPS LCD",
    "resolution": "1600×720",
    "chipset": "八核处理器",
    "ram_gb": 4,
    "storage_gb": 64,
    "main_cam_mp": 13,
    "front_mp": 5,
    "battery_mah": 5000,
    "wired_w": 10,
    "thickness_mm": 8.8,
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "离线多语种翻译（58 种文字互译）",
    "双麦克风通话降噪",
    "RAM Turbo 内存扩展",
    "双 Nano SIM + microSD",
    "最长 10 天待机"
   ],
   "ai_features": [
    "AI 同声传译（78 种语言）",
    "AI 语音翻译（15 种语言）",
    "AI 图片翻译（32 种语言）",
    "AI 口语练习（78 个场景）"
   ],
   "sources": [
    "https://www.honor.com/my/honor-choice/t10/",
    "https://www.honor.com/my/honor-choice/t10/buy/"
   ]
  },
  {
   "id": "honor-choice-watch-2-epic",
   "category": "watch",
   "brand": "Honor",
   "model": "CHOICE Watch 2 Epic",
   "launch_my": "2026-04",
   "price_myr": 499,
   "status": "在售",
   "image": "img/watch/honor-choice-watch-2-epic.png",
   "price_note": "",
   "specs": {
    "display_size_in": 1.32,
    "case_mm": 46,
    "display_type": "AMOLED, 466×466, 352 PPI",
    "battery_days": 15,
    "weight_g": 55,
    "water": "5 ATM",
    "gps": "GNSS",
    "health_sensors": "气压计、指南针"
   },
   "features": [
    "双表壳设计（运动 / 时尚可换）",
    "气压计 + 指南针 + GPS",
    "120+ 种运动模式",
    "手表蓝牙通话",
    "远程相机控制",
    "一键 SOS 紧急联系人",
    "快拆表带"
   ],
   "health": [
    "全天候健康监测"
   ],
   "ai_features": [],
   "sources": [
    "https://www.honor.com/my/honor-choice/watch-2-epic/",
    "https://www.honor.com/my/honor-choice/watch-2-epic/buy/",
    "https://technave.com/gadget/HONOR-CHOICE-MouseBuds-Pro-Earbuds-and-Watches-Malaysia-release-AIoT-Lineup-Expanded-starting-price-at-RM199-46370.html"
   ]
  },
  {
   "id": "vivo-v80-fe",
   "category": "phone",
   "brand": "vivo",
   "model": "V80 FE",
   "launch_my": "2026-12",
   "price_myr": 2399,
   "status": "在售",
   "image": "img/phone/vivo-v80-fe.png",
   "price_note": "vivo 官网 E-Store 12 月 8 日起可直接下单：6+256GB RM2,399（金 / 绿 / 黑三色）；未见官方发布消息",
   "specs": {
    "display_size_in": 6.59,
    "display_type": "AMOLED",
    "resolution": "2750×1260",
    "refresh_hz": 120,
    "brightness_nits": 3000,
    "chipset": "Dimensity 7400 Turbo",
    "antutu": 990000,
    "ram_gb": 6,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "ultrawide_mp": 50,
    "tele_mp": null,
    "zoom_x": null,
    "front_mp": 50,
    "battery_mah": 7000,
    "wired_w": 90,
    "wireless_w": null,
    "weight_g": 201,
    "thickness_mm": 7.8,
    "ip": "IP68 / IP69",
    "os": "OriginOS 7 (Android 17)",
    "update_years": null,
    "dimming": null,
    "cooling": "VC 均热板 4,666mm²",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "50MP OIS 主摄",
    "50MP 前置摄像头",
    "前后 4K 录像",
    "屏下光学指纹",
    "90W 闪充 · 反向有线充电 · 旁路充电",
    "红外遥控",
    "NFC"
   ],
   "ai_features": [
    "AI 萌宠桌面伙伴 (AI Pet Pals)",
    "AI 柔光环人像 2.0 (AI Aura Light Portrait)",
    "AI 创意相机",
    "AI 录音转写与摘要 (AI Recorder)"
   ],
   "sources": [
    "https://shop.vivo.com/my/product/2790",
    "https://www.lowyat.net/2026/409056/vivo-v80-fe-sirim-approval/",
    "https://technave.com/gadget/vivo-V80-FE-Price-in-Malaysia-Specs-47798.html",
    "https://nanoreview.net/en/phone/vivo-v80-fe",
    "https://www.vivo.com/my/products/v80-fe"
   ],
   "variants": [
    {
     "label": "6+256GB",
     "ram_gb": 6,
     "storage_gb": 256,
     "price_myr": 2399,
     "price_date": "2026-12-08"
    }
   ]
  },
  {
   "id": "vivo-v80-5g",
   "category": "phone",
   "brand": "vivo",
   "model": "V80 5G",
   "launch_my": "2026-11-28",
   "price_myr": 2499,
   "status": "在售",
   "image": "img/phone/vivo-v80-5g.png",
   "price_note": "vivo 官网现价 RM2,499（8+128GB，原价 RM2,599） / RM2,799（8+256GB，原价 RM2,899） / RM3,399（8+512GB，原价 RM3,499）",
   "specs": {
    "refresh_hz": 144,
    "tele_mp": 50,
    "battery_mah": 7200,
    "wired_w": 90,
    "dimming": null,
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": "SGS 整机抗摔认证",
    "display_size_in": 6.59,
    "display_type": "AMOLED",
    "resolution": "2750×1260",
    "brightness_nits": 5000,
    "chipset": "Snapdragon 7 Gen 4",
    "antutu": 1400432,
    "ram_gb": 8,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "zoom_x": 3,
    "front_mp": 50,
    "weight_g": 203,
    "thickness_mm": 7.69,
    "ip": "IP68 / IP69",
    "os": "OriginOS 7 (Android 17)"
   },
   "features": [
    "3D 星河设计（星愿紫）",
    "50MP 蔡司 OIS 主摄（LYTIA 700V）",
    "50MP 蔡司潜望长焦（3 倍光学变焦）",
    "蔡司人像镜头（85mm / 100mm）",
    "前后 4K 60fps 录像",
    "超声波屏下指纹",
    "Snap Note 拍照转文档",
    "vivo Office Kit 跨设备互联",
    "Apple Watch 健康与通知同步",
    "72 个月流畅 · 6 年安全更新",
    "NFC"
   ],
   "ai_features": [
    "AI 最佳表情 (AI Best Face)",
    "AI 创意相机",
    "AI 修图 (AI Retouch)",
    "AI 录音转写与摘要 (AI Recorder)",
    "Google Gemini"
   ],
   "sources": [
    "https://www.vivo.com/my/products/param/v80",
    "https://shop.vivo.com/my/",
    "https://www.lowyat.net/2026/410029/vivo-v80-malaysia-launch/",
    "https://nanoreview.net/en/phone/vivo-v80"
   ],
   "variants": [
    {
     "label": "8+128GB",
     "ram_gb": 8,
     "storage_gb": 128,
     "price_myr": 2499,
     "price_old": 2599,
     "price_date": "2026-11-28"
    },
    {
     "label": "8+256GB",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_myr": 2799,
     "price_old": 2899,
     "price_date": "2026-11-28"
    },
    {
     "label": "8+512GB",
     "ram_gb": 8,
     "storage_gb": 512,
     "price_myr": 3399,
     "price_old": 3499,
     "price_date": "2026-11-28"
    }
   ]
  },
  {
   "id": "infinix-xpad-30-pro",
   "category": "tablet",
   "brand": "Infinix",
   "model": "XPAD 30 Pro",
   "launch_my": "2026-11-10",
   "price_myr": 1199,
   "status": "在售",
   "image": "img/tablet/infinix-xpad-30-pro.png",
   "price_note": "附送 X Pencil 20 手写笔与 X KeyBoard 11 键盘（送完即止）",
   "variants": [
    {
     "label": "8+128GB · LTE",
     "ram_gb": 8,
     "storage_gb": 128,
     "price_myr": 1199,
     "price_date": "2026-11-13"
    }
   ],
   "specs": {
    "display_size_in": 11,
    "display_type": "TFT LCD",
    "refresh_hz": 90,
    "brightness_nits": 550,
    "chipset": "Helio G200 Ultimate",
    "ram_gb": 8,
    "storage_gb": 128,
    "rear_mp": 8,
    "front_mp": 8,
    "battery_mah": 8200,
    "wired_w": 18,
    "stylus": true,
    "cellular": true,
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": null
   },
   "features": [
    "11 吋 2.5K 屏",
    "湿手触控 (Wet Touch)",
    "附送 X Pencil 20 手写笔",
    "附送 X KeyBoard 11 键盘",
    "4G LTE"
   ],
   "ai_features": [
    "AI 学习工具"
   ],
   "sources": [
    "https://soyacincau.com/2026/11/05/infinix-xpad-30-pro-malaysia-launch-price-specs/",
    "https://www.lowyat.net/2026/409046/infinix-xpad-30-pro-malaysia/",
    "https://www.thestar.com.my/tech/tech-news/2026/11/04/infinix-unveils-xpad-30-pro-tablet-at-rm1199-featuring-an-11in-screen"
   ]
  },
  {
   "id": "infinix-smart-20e",
   "category": "phone",
   "brand": "Infinix",
   "model": "Smart 20e",
   "launch_my": "2026-10",
   "price_myr": 499,
   "status": "在售",
   "image": "img/phone/infinix-smart-20e.png",
   "price_note": "",
   "variants": [
    {
     "label": "4+64GB",
     "ram_gb": 4,
     "storage_gb": 64,
     "price_myr": 499,
     "price_date": "2026-11-13"
    },
    {
     "label": "4+128GB",
     "ram_gb": 4,
     "storage_gb": 128,
     "price_myr": 549,
     "price_date": "2026-11-13"
    }
   ],
   "specs": {
    "refresh_hz": 120,
    "brightness_nits": 700,
    "chipset": "Unisoc T7250",
    "ram_gb": 4,
    "storage_gb": 128,
    "main_cam_mp": 8,
    "ip": "IP64",
    "dimming": null,
    "cooling": null,
    "speakers": null,
    "certs": "MIL-STD-810H 军规抗摔"
   },
   "features": [
    "NFC",
    "200% 音量增强",
    "IP64 防尘防泼溅"
   ],
   "ai_features": [],
   "sources": [
    "https://soyacincau.com/2026/10/09/infinix-smart-20e-malaysia-launch-spec-features/",
    "https://productnation.co/my/32079/infinix-smart-20e-malaysia/"
   ]
  },
  {
   "id": "nothing-cmf-buds-neo",
   "category": "earbuds",
   "brand": "Nothing",
   "model": "CMF Buds Neo",
   "launch_my": "2026-10-19",
   "price_myr": 109,
   "status": "在售",
   "image": "img/earbuds/nothing-cmf-buds-neo.png",
   "price_note": "年终优惠价 RM109 至 2027 年 1 月 10 日，原价 RM129（据媒体报道，Nothing 官网商店未列出此款）",
   "specs": {
    "anc": true,
    "anc_db": 35,
    "driver": "12.4mm 动圈单元（钛涂层 PET 振膜）",
    "spatial_audio": true,
    "battery_buds_h": 11,
    "battery_total_h": 52,
    "ip": "IP54"
   },
   "features": [
    "自适应降噪（3 档）",
    "4 麦克风 Clear Voice 通话降噪",
    "6 种 EQ 预设",
    "Nothing X 应用自定义 EQ",
    "两档低音增强"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lowyat.net/2026/407735/cmf-clip-pro-buds-neo-malaysia/",
    "https://soyacincau.com/2026/10/19/cmf-buds-neo-and-clips-pro-malaysia-up-to-52-hours-battery-life-and-hybrid-anc-from-rm129/",
    "https://newswav.com/article/nothing-and-cmf-extend-malaysia-new-year-deals-until-10-january-2027-A2612_GqXE9U"
   ],
   "price_old": 129,
   "price_date": "2026-12-30",
   "promo_until": "2027-01-10"
  },
  {
   "id": "nothing-cmf-clip-pro",
   "category": "earbuds",
   "brand": "Nothing",
   "model": "CMF Clip Pro",
   "launch_my": "2026-10-19",
   "price_myr": 300,
   "status": "在售",
   "image": "img/earbuds/nothing-cmf-clip-pro.png",
   "price_note": "Nothing 官网年终优惠延长至 2027 年 1 月 10 日；原价 RM359",
   "specs": {
    "anc": false,
    "driver": "10.8mm 双磁动圈单元",
    "codecs": "LDAC, AAC, SBC",
    "bt_version": 5.4,
    "battery_buds_h": 10,
    "battery_total_h": 32.5,
    "bud_weight_g": 5.9,
    "ip": "IP54"
   },
   "features": [
    "耳夹式开放设计（三点支撑）",
    "Hi-Res Audio 认证",
    "充电盒旋钮控制",
    "4 麦克风 Clear Voice 通话降噪",
    "Sound Seal 防漏音",
    "低延迟模式"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lowyat.net/2026/407735/cmf-clip-pro-buds-neo-malaysia/",
    "https://technave.com/gadget/CMF-Clip-Pro-and-Buds-Neo-Malaysia-launch-starting-price-at-RM129-47667.html",
    "https://my.nothing.tech/collections/sale",
    "https://newswav.com/article/nothing-and-cmf-extend-malaysia-new-year-deals-until-10-january-2027-A2612_GqXE9U"
   ],
   "price_old": 359,
   "price_date": "2026-12-01",
   "promo_until": "2027-01-10"
  },
  {
   "id": "xiaomi-18-pro",
   "category": "phone",
   "brand": "Xiaomi",
   "model": "Xiaomi 18 Pro",
   "launch_my": "2026-11-27",
   "price_myr": 4299,
   "status": "在售",
   "image": "img/phone/xiaomi-18-pro.png",
   "price_note": "11 月 27 日起正式开卖；mi.com 现价 RM4,299（12+256GB）/ RM4,999（12+512GB），原价 RM4,799 / RM5,299，优惠结束日期未公布；部分颜色缺货",
   "variants": [
    {
     "label": "12+256GB",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_myr": 4299,
     "price_old": 4799,
     "price_date": "2026-11-27"
    },
    {
     "label": "12+512GB",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_myr": 4999,
     "price_old": 5299,
     "price_date": "2026-11-27"
    }
   ],
   "specs": {
    "display_size_in": 6.4,
    "display_type": "LTPO · Xiaomi HyperRGB 2.0",
    "resolution": "2436×1120",
    "refresh_hz": 120,
    "brightness_nits": 4000,
    "chipset": "Snapdragon 8 Elite Gen 6",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 200,
    "ultrawide_mp": 50,
    "tele_mp": 200,
    "zoom_x": null,
    "front_mp": 50,
    "battery_mah": 6000,
    "wired_w": 90,
    "wireless_w": 50,
    "weight_g": 198,
    "thickness_mm": 8.46,
    "ip": "IP68",
    "os": "Xiaomi HyperOS 4",
    "update_years": null,
    "dimming": "DC 调光",
    "cooling": "Xiaomi 3D IceLoop 散热系统",
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵低蓝光（硬件级）· TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好 · TÜV 莱茵屏幕防窥认证"
   },
   "features": [
    "2.7 吋 AMOLED 背屏（912×596，1–120Hz）",
    "Xiaomi Privacy Display 硬件防窥屏",
    "防窥模式与防偷看提醒",
    "超声波屏下指纹",
    "红外遥控",
    "徕卡影像风格",
    "8K 30fps 视频",
    "4K 120fps Dolby Vision 视频",
    "Wi-Fi 7",
    "双卡（支持 eSIM）"
   ],
   "ai_features": [
    "AI 写作",
    "AI 语音识别",
    "AI 同声传译",
    "AI 搜索",
    "AI 动态壁纸",
    "AI 创作助手",
    "背屏 GenAI 小应用",
    "Google Gemini",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://www.mi.com/my/product/xiaomi-18-pro/buy/",
    "https://www.mi.com/my/product/xiaomi-18-pro/specs/",
    "https://soyacincau.com/2026/11/18/xiaomi-18-pro-and-18-pro-max-malaysia-launch-price-specs/"
   ]
  },
  {
   "id": "xiaomi-18-pro-max",
   "category": "phone",
   "brand": "Xiaomi",
   "model": "Xiaomi 18 Pro Max",
   "launch_my": "2026-11-27",
   "price_myr": 5499,
   "status": "在售",
   "image": "img/phone/xiaomi-18-pro-max.png",
   "price_note": "mi.com 现价 RM5,499（12+256GB）/ RM5,999（12+512GB）/ RM6,999（16+1TB，早鸟回扣 RM1,000，至 2027 年 1 月 31 日），原价 RM5,999 / RM6,499 / RM7,999，其余两个版本的优惠结束日期未公布；16+1TB 仅在 Xiaomi Store 与 mi.com 发售，12+512GB 部分颜色缺货",
   "variants": [
    {
     "label": "12+256GB",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_myr": 5499,
     "price_old": 5999,
     "price_date": "2026-11-27"
    },
    {
     "label": "12+512GB",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_myr": 5999,
     "price_old": 6499,
     "price_date": "2026-11-27"
    },
    {
     "label": "16+1TB",
     "ram_gb": 16,
     "storage_gb": 1024,
     "price_myr": 6999,
     "price_old": 7999,
     "price_date": "2026-12-24",
     "launch_my": "2026-12-23",
     "promo_until": "2027-01-31"
    }
   ],
   "specs": {
    "display_size_in": 6.9,
    "display_type": "LTPO · Xiaomi HyperRGB 2.0",
    "resolution": "2624×1208",
    "refresh_hz": 120,
    "brightness_nits": 4000,
    "chipset": "Snapdragon 8 Elite Extreme Gen 6",
    "ram_gb": 16,
    "storage_gb": 1024,
    "main_cam_mp": 200,
    "ultrawide_mp": 50,
    "tele_mp": 200,
    "zoom_x": null,
    "front_mp": 50,
    "battery_mah": 7050,
    "wired_w": 100,
    "wireless_w": 50,
    "weight_g": 229,
    "thickness_mm": 8.39,
    "ip": "IP68",
    "os": "Xiaomi HyperOS 4",
    "update_years": null,
    "dimming": "DC 调光",
    "cooling": "Xiaomi 3D IceLoop 散热系统",
    "speakers": "三扬声器 · Dolby Atmos",
    "certs": "TÜV 莱茵低蓝光（硬件级）· TÜV 莱茵无频闪 · TÜV 莱茵昼夜节律友好 · TÜV 莱茵屏幕防窥认证"
   },
   "features": [
    "2.9 吋 AMOLED 背屏（976×596，1–120Hz）",
    "Xiaomi Privacy Display 硬件防窥屏",
    "防窥模式与防偷看提醒",
    "超声波屏下指纹",
    "红外遥控",
    "徕卡影像风格",
    "8K 30fps 视频",
    "4K 120fps Dolby Vision 视频",
    "Wi-Fi 7",
    "双卡（支持 eSIM）"
   ],
   "ai_features": [
    "AI 写作",
    "AI 语音识别",
    "AI 同声传译",
    "AI 搜索",
    "AI 动态壁纸",
    "AI 创作助手",
    "背屏 GenAI 小应用",
    "Google Gemini",
    "圈选即搜 (Circle to Search)"
   ],
   "sources": [
    "https://www.mi.com/my/product/xiaomi-18-pro-max/buy/",
    "https://www.mi.com/my/product/xiaomi-18-pro-max/specs/",
    "https://soyacincau.com/2026/11/18/xiaomi-18-pro-and-18-pro-max-malaysia-launch-price-specs/",
    "https://soyacincau.com/2026/12/23/xiaomi-18-pro-max-16gb-1tb-storage-malaysia-price-specs/",
    "https://productnation.co/my/32533/xiaomi-18-pro-max-1tb-malaysia-price-lIdG/"
   ]
  },
  {
   "id": "xiaomi-smart-band-11",
   "category": "watch",
   "brand": "Xiaomi",
   "model": "Smart Band 11",
   "launch_my": "2026-11",
   "price_myr": 199,
   "status": "在售",
   "image": "img/watch/xiaomi-smart-band-11.png",
   "price_note": "mi.com 售价 RM199（标价 RM249）；陶瓷版 RM299（标价 RM349）；未见官方发布消息",
   "variants": [
    {
     "label": "标准版",
     "label_en": "Standard",
     "price_myr": 199,
     "price_old": 249,
     "price_date": "2026-11-19"
    },
    {
     "label": "陶瓷版",
     "label_en": "Ceramic Edition",
     "price_myr": 299,
     "price_old": 349,
     "price_date": "2026-11-19"
    }
   ],
   "specs": {
    "display_size_in": 1.72,
    "display_type": "AMOLED · 212×520",
    "brightness_nits": 1500,
    "battery_mah": 233,
    "battery_days": 21,
    "weight_g": 15.58,
    "water": "5ATM",
    "gps": null,
    "lte": null,
    "health_sensors": "光学心率与血氧传感器、加速度计、陀螺仪、电子罗盘、环境光传感器"
   },
   "features": [
    "9.99mm 轻薄机身",
    "铝合金框架（陶瓷版为陶瓷框架）",
    "150+ 运动模式",
    "蓝牙 5.4",
    "线性马达",
    "磁吸充电约 90 分钟"
   ],
   "health": [
    "双 LED 双 PD 高精度心率监测",
    "血氧监测",
    "睡眠管理助手与睡眠洞察",
    "行为记录"
   ],
   "ai_features": [],
   "sources": [
    "https://www.mi.com/my/product/xiaomi-smart-band-11/buy/",
    "https://www.mi.com/my/product/xiaomi-smart-band-11/specs/",
    "https://www.mi.com/my/event/xiaomi-new-smart-devices/"
   ]
  },
  {
   "id": "xiaomi-watch-s5-41mm",
   "category": "watch",
   "brand": "Xiaomi",
   "model": "Watch S5 41mm",
   "launch_my": "2026-11",
   "price_myr": 739,
   "status": "在售",
   "image": "img/watch/xiaomi-watch-s5-41mm.png",
   "price_note": "mi.com 现价 RM739（标价 RM899）；陶瓷白 RM839（标价 RM999），未注明截止日期；未见官方发布消息",
   "variants": [
    {
     "label": "41mm 不锈钢",
     "label_en": "41mm stainless steel",
     "price_myr": 739,
     "price_old": 899,
     "price_date": "2026-12-15",
     "specs": {
      "case_mm": 41
     }
    },
    {
     "label": "41mm 陶瓷白",
     "label_en": "41mm Ceramic White",
     "price_myr": 839,
     "price_old": 999,
     "price_date": "2026-12-15",
     "specs": {
      "case_mm": 41
     }
    }
   ],
   "specs": {
    "display_size_in": 1.32,
    "case_mm": 41,
    "display_type": "AMOLED · 466×466",
    "brightness_nits": 3000,
    "battery_mah": 590,
    "battery_days": 14,
    "weight_g": 36,
    "water": "5ATM",
    "gps": "GPS | Galileo | Glonass | BeiDou | QZSS",
    "lte": null,
    "os": "Xiaomi HyperOS 4",
    "health_sensors": "心率与血氧传感器、加速度计、陀螺仪、环境光传感器、电子罗盘、气压计、温度传感器"
   },
   "features": [
    "不锈钢机身与悬浮表耳",
    "NFC 支付（Xiaomi Pay / Google Wallet）",
    "支持扬声器与麦克风",
    "双模蓝牙 BLE / BT 5.4",
    "150+ 运动模式",
    "互动宠物表盘",
    "60Hz 刷新率"
   ],
   "health": [
    "全新三传感器系统",
    "四 LED 四 PD 心率与血氧监测",
    "压力监测",
    "皮肤温度监测（±0.1°C）",
    "经期预测",
    "睡眠 HRV 指数"
   ],
   "ai_features": [],
   "sources": [
    "https://www.mi.com/my/product/xiaomi-watch-s5-41mm/specs/",
    "https://www.mi.com/my/xiaomi-watch-s5-41mm/",
    "https://www.mi.com/my/event/xiaomi-new-smart-devices/"
   ]
  },
  {
   "id": "xiaomi-clip",
   "category": "earbuds",
   "brand": "Xiaomi",
   "model": "Xiaomi Clip",
   "launch_my": "2026-11",
   "price_myr": 559,
   "price_old": 699,
   "status": "在售",
   "image": "img/earbuds/xiaomi-clip.png",
   "price_note": "mi.com 售价 RM559（标价 RM699），未注明截止日期；未见官方发布消息",
   "specs": {
    "anc": null,
    "driver": null,
    "codecs": "AAC / SBC / LHDC 5.0",
    "bt_version": 5.4,
    "battery_buds_h": 9,
    "battery_total_h": 38,
    "bud_weight_g": 5.5,
    "weight_total_g": 52.44,
    "ip": "IP57"
   },
   "features": [
    "开放式耳夹设计",
    "频响 20Hz–48kHz",
    "充电 10 分钟听 3.5 小时",
    "USB-C 充电"
   ],
   "ai_features": [],
   "sources": [
    "https://www.mi.com/my/product/xiaomi-clip/specs/",
    "https://www.mi.com/my/event/xiaomi-new-smart-devices/"
   ],
   "price_date": "2026-12-15"
  },
  {
   "id": "realme-watch-s5",
   "category": "watch",
   "brand": "realme",
   "model": "Watch S5",
   "launch_my": "2026-11",
   "price_myr": 499,
   "status": "在售",
   "image": "img/watch/realme-watch-s5.png",
   "price_note": "realme Lazada 官方店售价（12 月 29 日查，不含平台优惠）；此前 RM100 店家券优惠已结束",
   "specs": {
    "display_size_in": 1.43,
    "display_type": "AMOLED",
    "brightness_nits": 1500,
    "battery_mah": 460,
    "battery_days": 20,
    "weight_g": 32,
    "water": "5ATM",
    "gps": "独立 GPS · 5 GNSS",
    "lte": null,
    "health_sensors": null
   },
   "features": [
    "三键式设计",
    "110 种运动模式",
    "AOD 息屏显示",
    "智能夜视模式",
    "旋转表冠切换主题色",
    "湿手触控",
    "11.8mm 机身"
   ],
   "health": [
    "心率监测与异常提醒",
    "血氧监测",
    "压力监测",
    "睡眠分析",
    "女性健康",
    "环境噪音提醒"
   ],
   "ai_features": [
    "一键唤醒 Gemini AI 助手"
   ],
   "sources": [
    "https://www.realme.com/my/realme-watch-s5",
    "https://www.lazada.com.my/products/i14930405301.html"
   ],
   "price_date": "2026-12-29"
  },
  {
   "id": "infinix-zclip-2-pro",
   "category": "earbuds",
   "brand": "Infinix",
   "model": "ZCLIP 2 Pro",
   "launch_my": "2026-11-10",
   "price_myr": 399,
   "status": "在售",
   "image": "img/earbuds/infinix-zclip-2-pro.png",
   "price_note": "",
   "specs": {
    "anc": null,
    "driver": "双 11mm 单元",
    "battery_total_h": 35
   },
   "features": [
    "开放式耳夹设计",
    "4 麦克风通话环境降噪 (ENC)",
    "自动左右耳识别",
    "充电盒快充"
   ],
   "ai_features": [
    "AI 实时翻译（160+ 种语言，Folax AI）"
   ],
   "sources": [
    "https://www.lowyat.net/2026/409350/infinix-zclip-2-pro-malaysia/",
    "https://productnation.co/my/32273/infinix-zclip-2-pro-malaysia-rm399-kiP7/"
   ]
  },
  {
   "id": "sony-mdr-3r",
   "category": "earbuds",
   "brand": "Sony",
   "model": "MDR-3R",
   "launch_my": "2026-11",
   "price_myr": 299,
   "status": "即将上市",
   "image": "img/earbuds/sony-mdr-3r.png",
   "price_note": "有线耳机（USB-C）；Sony 大马官网：银色 RM299、另一款 RM399，均显示「Notify Me」，官网标示预计 2027 年 2 月底到货",
   "variants": [
    {
     "label": "银色",
     "label_en": "Silver",
     "price_myr": 299,
     "price_date": "2026-12-05"
    },
    {
     "label": "黑色",
     "label_en": "Black",
     "price_myr": 399,
     "price_date": "2026-12-05"
    }
   ],
   "specs": {
    "anc": false,
    "driver": "23mm 动圈单元",
    "bt_version": null
   },
   "features": [
    "USB-C 有线连接，无需充电或配对",
    "线控与麦克风",
    "复古 Walkman 风格设计",
    "可更换海绵耳垫",
    "超薄金属头梁"
   ],
   "ai_features": [],
   "sources": [
    "https://soyacincau.com/2026/11/06/sony-mdr-3r-retro-headphones-usb-c-price-malaysia/",
    "https://store.sony.com.my/products/mdr-3r"
   ]
  },
  {
   "id": "sony-wh-1000xm4c",
   "category": "earbuds",
   "brand": "Sony",
   "model": "WH-1000XM4C",
   "launch_my": "2026-09-08",
   "price_myr": 1099,
   "price_old": 1399,
   "status": "在售",
   "image": "img/earbuds/sony-wh-1000xm4c.png",
   "price_note": "Sony 大马官网现价 RM1,099（发布建议零售价 RM1,399）；黑、铂银、薰衣草紫三色",
   "specs": {
    "anc": true,
    "anc_db": null,
    "driver": "40mm",
    "codecs": "SBC, AAC, LDAC",
    "bt_version": 6.0,
    "multipoint": true,
    "battery_total_h": 27,
    "weight_total_g": 253,
    "ip": null
   },
   "features": [
    "头戴式主动降噪（个人化降噪优化）",
    "环境声模式与快速注意模式",
    "10 段 EQ",
    "DSEE Extreme 音质提升",
    "多点连接",
    "附 3.5mm 线可有线使用",
    "续航最长 27 小时（降噪开）/ 34 小时（降噪关）",
    "可折叠，附收纳盒"
   ],
   "ai_features": [],
   "sources": [
    "https://www.sony.com.my/headphones/products/wh-1000xm4c/spec",
    "https://www.lowyat.net/2026/403615/sony-launches-three-new-headphones/",
    "https://technave.com/gadget/Sony-WH-1000XM4C-Sony-WH-CH730N-and-Sony-WH-CH530-Malaysia-release-Premium-noise-cancelling-up-to-55-hour-battery-life-and-custom-audio-tuning-for-RM1099-RM599-and-RM229-47419.html"
   ]
  },
  {
   "id": "sony-wh-ch730n",
   "category": "earbuds",
   "brand": "Sony",
   "model": "WH-CH730N",
   "launch_my": "2026-09-08",
   "price_myr": 499,
   "price_old": 649,
   "status": "在售",
   "image": "img/earbuds/sony-wh-ch730n.png",
   "price_note": "Sony 大马官网现价 RM499（原价 RM649）；黑、白、粉、米、蓝五色",
   "specs": {
    "anc": true,
    "anc_db": null,
    "driver": "30mm 动圈单元",
    "codecs": "SBC, AAC, LC3",
    "bt_version": 6.0,
    "multipoint": true,
    "battery_total_h": 50,
    "weight_total_g": 207,
    "ip": null
   },
   "features": [
    "双降噪传感器主动降噪",
    "20 级环境声模式",
    "DSEE 音质提升",
    "LE Audio",
    "多点连接",
    "Google Fast Pair / Microsoft Swift Pair",
    "续航最长 50 小时（降噪开）/ 75 小时（降噪关）",
    "快充 3 分钟听 1 小时",
    "附 3.5mm 线可有线使用"
   ],
   "ai_features": [
    "精准语音拾取技术（波束成形麦克风 + AI 通话降噪）"
   ],
   "sources": [
    "https://www.sony.com.my/headphones/products/wh-ch730n/spec",
    "https://www.lowyat.net/2026/403615/sony-launches-three-new-headphones/",
    "https://technave.com/gadget/Sony-WH-1000XM4C-Sony-WH-CH730N-and-Sony-WH-CH530-Malaysia-release-Premium-noise-cancelling-up-to-55-hour-battery-life-and-custom-audio-tuning-for-RM1099-RM599-and-RM229-47419.html"
   ]
  },
  {
   "id": "sony-wh-ch530",
   "category": "earbuds",
   "brand": "Sony",
   "model": "WH-CH530",
   "launch_my": "2026-09-08",
   "price_myr": 229,
   "price_old": 239,
   "status": "在售",
   "image": "img/earbuds/sony-wh-ch530.png",
   "price_note": "Sony 大马官网现价 RM229（原价 RM239）；黑、钴蓝、白、粉、珊瑚、薄荷六色",
   "specs": {
    "anc": false,
    "driver": "30mm",
    "codecs": "SBC, AAC, LC3",
    "bt_version": 6.0,
    "multipoint": true,
    "battery_total_h": 55,
    "weight_total_g": 150,
    "ip": null
   },
   "features": [
    "贴耳式无线耳机",
    "DSEE 音质提升",
    "LE Audio",
    "多点连接",
    "Google Fast Pair / Microsoft Swift Pair",
    "内置语音助手",
    "5 级音量限制保护听力",
    "续航最长 55 小时",
    "快充 3 分钟听 1.5 小时"
   ],
   "ai_features": [
    "AI 通话降噪"
   ],
   "sources": [
    "https://www.sony.com.my/headphones/products/wh-ch530/spec",
    "https://www.lowyat.net/2026/403615/sony-launches-three-new-headphones/",
    "https://technave.com/gadget/Sony-WH-1000XM4C-Sony-WH-CH730N-and-Sony-WH-CH530-Malaysia-release-Premium-noise-cancelling-up-to-55-hour-battery-life-and-custom-audio-tuning-for-RM1099-RM599-and-RM229-47419.html"
   ]
  },
  {
   "id": "iphone-duo",
   "category": "phone",
   "brand": "Apple",
   "model": "iPhone Duo",
   "launch_my": "2026-10-23",
   "price_myr": 9499,
   "status": "在售",
   "image": "img/phone/iphone-duo.png",
   "price_note": "",
   "variants": [
    {
     "label": "256GB",
     "storage_gb": 256,
     "price_myr": 9499,
     "price_date": "2026-11-19"
    },
    {
     "label": "512GB",
     "storage_gb": 512,
     "price_myr": 10499,
     "price_date": "2026-11-19"
    },
    {
     "label": "1TB",
     "storage_gb": 1024,
     "price_myr": 12499,
     "price_date": "2026-11-19"
    },
    {
     "label": "2TB",
     "storage_gb": 2048,
     "price_myr": 15499,
     "price_date": "2026-11-19"
    }
   ],
   "specs": {
    "display_size_in": 7.6,
    "display_type": "Super Retina XDR OLED",
    "resolution": "2670×1878",
    "cover_size_in": 5.4,
    "cover_type": "Super Retina XDR OLED · 2034×1398",
    "refresh_hz": 120,
    "brightness_nits": 3000,
    "chipset": "A20 Pro",
    "ram_gb": null,
    "storage_gb": 2048,
    "main_cam_mp": 48,
    "ultrawide_mp": 48,
    "tele_mp": null,
    "zoom_x": null,
    "front_mp": 12,
    "battery_mah": null,
    "wired_w": null,
    "wireless_w": 25,
    "weight_g": 254,
    "thickness_mm": null,
    "thickness_folded_mm": 11.3,
    "thickness_unfolded_mm": 5.2,
    "ip": "IP68",
    "os": "iOS 27",
    "update_years": null,
    "dimming": null,
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "钛金属折叠设计",
    "侧键 Touch ID",
    "双 eSIM（不支持实体 SIM）",
    "支持 Apple Pencil (USB-C)",
    "MagSafe / Qi2 25W 无线充电",
    "相机控制键",
    "Wi-Fi 7",
    "卫星紧急 SOS 与车祸检测"
   ],
   "ai_features": [
    "Apple Intelligence",
    "Siri AI"
   ],
   "sources": [
    "https://www.apple.com/my/iphone-duo/specs/",
    "https://www.apple.com/my/shop/buy-iphone/iphone-duo",
    "https://soyacincau.com/2026/09/10/apple-iphone-duo-launched-malaysia-price-spec-features-rm9499/",
    "https://soyacincau.com/2026/10/23/iphone-duo-now-in-malaysia-apple-store-trx-launch-day-queue/"
   ]
  },
  {
   "id": "lenovo-yoga-tab-gen2",
   "category": "tablet",
   "brand": "Lenovo",
   "model": "Yoga Tab Gen 2",
   "launch_my": "2026-11-03",
   "price_myr": 2659,
   "status": "在售",
   "image": "img/tablet/lenovo-yoga-tab-gen2.png",
   "price_note": "联想官网 New Year Sale：结账用 eCoupon NYSALE 现价 RM2,659（含二合一键盘套装与 Tab Pen Pro 2），此前 RM2,899；官网参考价 RM3,899，未注明截止日期",
   "specs": {
    "display_size_in": 11,
    "display_type": "PureSight Pro",
    "resolution": "4K",
    "refresh_hz": 144,
    "brightness_nits": 1100,
    "chipset": "Dimensity 9500s",
    "ram_gb": 12,
    "storage_gb": 512,
    "rear_mp": 13,
    "front_mp": 8,
    "battery_mah": 11000,
    "wired_w": null,
    "weight_g": 480,
    "thickness_mm": null,
    "stylus": "Tab Pen Pro 2",
    "cellular": null,
    "os": null,
    "dimming": null,
    "cooling": null,
    "speakers": "四扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "可拆卸二合一键盘",
    "microSD 扩展至 2TB",
    "双麦克风"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lowyat.net/2026/409005/lenovo-yoga-tab-plus-gen-2-malaysia/",
    "https://pokde.net/gadget/tablet/lenovo-tablet-lineup-malaysia-launch",
    "https://www.lenovo.com/my/en/tablets/"
   ],
   "price_date": "2026-12-20",
   "price_old": 2899
  },
  {
   "id": "lenovo-idea-tab-pro-gen2",
   "category": "tablet",
   "brand": "Lenovo",
   "model": "Idea Tab Pro Gen 2",
   "launch_my": "2026-11-03",
   "price_myr": 1999,
   "status": "在售",
   "image": "img/tablet/lenovo-idea-tab-pro-gen2.png",
   "price_note": "联想官网 New Year Sale：结账用 eCoupon NYSALE 现价 RM1,999（含二合一键盘与 Tab Pen Plus），此前 RM2,299；官网参考价 RM2,499，未注明截止日期",
   "specs": {
    "display_size_in": 13,
    "display_type": "PureSight Pro · Dolby Vision",
    "resolution": "3.5K",
    "refresh_hz": null,
    "brightness_nits": null,
    "chipset": "Snapdragon 8s Gen 4",
    "ram_gb": 12,
    "storage_gb": 512,
    "rear_mp": 13,
    "front_mp": 8,
    "battery_mah": 10200,
    "wired_w": 45,
    "weight_g": 600,
    "thickness_mm": 6.2,
    "stylus": null,
    "cellular": null,
    "os": null,
    "dimming": null,
    "cooling": null,
    "speakers": "JBL 四扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "可选哑光防眩光屏",
    "键盘 Smart Key 快捷键",
    "Smarter Reader 阅读应用"
   ],
   "ai_features": [
    "Qira AI 助手（今年稍后推送）",
    "AI 实时转写",
    "AI 摘要",
    "Smart Key 一键 AI 文本生成"
   ],
   "sources": [
    "https://www.lowyat.net/2026/409005/lenovo-yoga-tab-plus-gen-2-malaysia/",
    "https://pokde.net/gadget/tablet/lenovo-tablet-lineup-malaysia-launch",
    "https://www.lenovo.com/my/en/tablets/"
   ],
   "price_date": "2026-12-20",
   "price_old": 2299
  },
  {
   "id": "lenovo-tab-plus-gen2",
   "category": "tablet",
   "brand": "Lenovo",
   "model": "Tab Plus Gen 2",
   "launch_my": "2026-06",
   "price_myr": 1929,
   "status": "在售",
   "image": "img/tablet/lenovo-tab-plus-gen2.png",
   "price_note": "联想官网 New Year Sale：结账用 eCoupon NYSALE 现价 RM1,929（附带肩带收纳包），此前 RM2,299；官网参考价 RM2,799，未注明截止日期",
   "specs": {
    "display_size_in": 12.1,
    "display_type": "LCD · Dolby Vision · HDR10",
    "resolution": "2.5K",
    "refresh_hz": null,
    "brightness_nits": 800,
    "chipset": "Dimensity 7400",
    "ram_gb": 12,
    "storage_gb": 256,
    "rear_mp": 13,
    "front_mp": 8,
    "battery_mah": 10200,
    "wired_w": 45,
    "weight_g": null,
    "thickness_mm": null,
    "stylus": null,
    "cellular": null,
    "os": null,
    "dimming": null,
    "cooling": null,
    "speakers": "JBL 九单元扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "360° 旋转支架",
    "蓝牙音箱模式",
    "microSD 扩展至 2TB"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lowyat.net/2026/409005/lenovo-yoga-tab-plus-gen-2-malaysia/",
    "https://pokde.net/gadget/tablet/lenovo-tablet-lineup-malaysia-launch",
    "https://www.lenovo.com/my/en/tablets/"
   ],
   "price_date": "2026-12-20",
   "price_old": 2299
  },
  {
   "id": "oppo-watch-5",
   "category": "watch",
   "brand": "OPPO",
   "model": "Watch 5",
   "launch_my": "2026-12-05",
   "price_myr": 599,
   "status": "在售",
   "image": "img/watch/oppo-watch-5.png",
   "price_note": "OPPO 大马官网售价：薄荷绿 / 酷黑 RM599，闪耀紫（Luster-Silk 珠光工艺）RM699；首卖送 Pingu 限量保温杯（价值 RM159，送完即止）",
   "specs": {
    "display_size_in": 1.85,
    "display_type": "AMOLED, 390 × 450, 322 PPI",
    "brightness_nits": 3000,
    "storage_gb": 4,
    "battery_mah": 351,
    "battery_days": 10,
    "water": "5ATM, IP69, IP69K",
    "gps": "Bluetooth 5.2, Beidou, GPS, Galileo, GLONASS, QZSS",
    "weight_g": 25,
    "os": "ColorOS Watch 17",
    "chipset": "BES2710IBP"
   },
   "features": [
    "铝合金表壳与表圈",
    "GG5 玻璃",
    "氟橡胶表带 + 不锈钢表扣",
    "蓝牙接听",
    "蓝牙拨号",
    "蓝牙通话",
    "NFC",
    "400+ 表盘",
    "流体云",
    "相机遥控",
    "ColorOS Watch 17"
   ],
   "health": [
    "睡眠追踪与睡眠评分",
    "睡眠呼吸率",
    "心率监测与高低心率提醒",
    "全天血氧监测与低血氧提醒",
    "呼吸训练",
    "生理周期追踪",
    "手腕温度",
    "UltraBurn 燃脂模式",
    "100+ 运动模式",
    "跑步教练指导"
   ],
   "ai_features": [],
   "sources": [
    "https://www.oppo.com/my/product/oppo-watch-5.P.P1101405",
    "https://www.oppo.com/en/accessories/watch-5/specs/",
    "https://www.lowyat.net/2026/410548/oppo-watch-5-pre-orders-malaysia/",
    "https://www.oppo.com/my/product/oppo-watch-5-deal-pack.P.P1101403",
    "https://www.oppo.com/my/accessories/watch-5/",
    "https://soyacincau.com/2026/12/05/oppo-watch-5-malaysia-launch-price-specs/"
   ],
   "variants": [
    {
     "label": "薄荷绿 / 酷黑",
     "label_en": "Mint Green / Cool Black",
     "price_myr": 599,
     "price_date": "2026-12-06"
    },
    {
     "label": "闪耀紫",
     "label_en": "Twinkle Purple",
     "price_myr": 699,
     "price_date": "2026-12-06"
    }
   ]
  },
  {
   "id": "lenovo-tab-one",
   "category": "tablet",
   "brand": "Lenovo",
   "model": "Tab One",
   "launch_my": "2026-12",
   "price_myr": null,
   "status": "即将上市",
   "price_note": "联想大马官网已上架、显示 Coming Soon，马来西亚售价尚未公布；未见官方发布消息",
   "variants": [
    {
     "label": "4+64GB",
     "ram_gb": 4,
     "storage_gb": 64,
     "price_myr": null,
     "price_date": "2026-12-01"
    }
   ],
   "specs": {
    "display_size_in": 8.7,
    "display_type": "LCD",
    "resolution": "1340 × 800",
    "refresh_hz": 60,
    "brightness_nits": 480,
    "chipset": "Helio G85",
    "ram_gb": 4,
    "storage_gb": 64,
    "rear_mp": null,
    "front_mp": 2,
    "battery_mah": 5100,
    "wired_w": 15,
    "weight_g": 320,
    "thickness_mm": 8.5,
    "stylus": null,
    "cellular": null,
    "os": "Android 14（可升级至 Android 15）",
    "dimming": "无 PWM 频闪",
    "cooling": null,
    "speakers": "立体声双扬声器 · Dolby Atmos",
    "certs": null
   },
   "features": [
    "microSD 扩展",
    "3.5mm 耳机孔",
    "可选三款保护套"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lenovo.com/my/en/p/tablets/android-tablets/lenovo-tab-series/lenovo-tab-one/len103l0027",
    "https://nanoreview.net/en/tablet/lenovo-tab-one"
   ],
   "image": "img/tablet/lenovo-tab-one.png"
  },
  {
   "id": "huawei-watch-air",
   "category": "watch",
   "brand": "Huawei",
   "model": "WATCH Air",
   "launch_my": "2027-01-06",
   "price_myr": null,
   "status": "预购",
   "image": "img/watch/huawei-watch-air.png",
   "price_note": "华为大马官网 12 月 17 日开放预购（至 2027 年 1 月 5 日），1 月 6 日正式发布；预购享 RM100 回扣及赠品（另购表带、Health+ 会员、1 年 Worry-Free Care 等）；马来西亚售价尚未公布",
   "specs": {
    "display_size_in": 1.92,
    "display_type": "LTPO 2.0 AMOLED, 480 × 408, PPI 328",
    "brightness_nits": 3500,
    "battery_days": 5,
    "weight_g": 27,
    "water": "5 ATM, IP69",
    "gps": "GPS (L1 + L5 双频)/GLONASS/BeiDou (B1I + B1C + B2a 三频)/Galileo (E1 + E5a 双频)/QZSS/NavIC"
   },
   "features": [
    "钛合金一体机身、蓝宝石玻璃",
    "机身厚 6.9mm、约 27g（不含表带）",
    "110+ 运动模式（含高尔夫、跑步、骑行、球拍运动）",
    "蓝牙通话（扬声器 + 麦克风）",
    "NFC",
    "蓝牙 6.0",
    "无线快充",
    "兼容 Android 与 iOS"
   ],
   "health": [
    "30 秒健康快测（11 项指标）",
    "身体准备度评分",
    "进阶睡眠分析",
    "心电图（ECG）分析",
    "脉搏波心律分析",
    "动脉硬化评估",
    "糖尿病风险研究",
    "心率",
    "睡眠监测",
    "压力监测"
   ],
   "ai_features": [
    "AI 运动分析"
   ],
   "sources": [
    "https://consumer.huawei.com/my/offer/Wearables/watch-air-buy/",
    "https://consumer.huawei.com/my/wearables/watch-air/specs/",
    "https://www.lowyat.net/2026/411854/huawei-pura-x-max-watch-air-msia-date/"
   ]
  },
  {
   "id": "huawei-watch-d3",
   "category": "watch",
   "brand": "Huawei",
   "model": "WATCH D3",
   "launch_my": "2026-12-15",
   "price_myr": 1999,
   "status": "在售",
   "image": "img/watch/huawei-watch-d3.png",
   "price_note": "华为官网 12 月 15 日开卖：RM1,999（三款表带同价），购买送 FreeBuds SE 2 等赠品",
   "specs": {
    "display_size_in": 1.92,
    "display_type": "AMOLED, 408 × 480, PPI 328",
    "brightness_nits": 3000,
    "battery_days": 6,
    "weight_g": 40,
    "water": null,
    "gps": null
   },
   "features": [
    "气囊式腕部血压测量",
    "蓝牙通话",
    "100+ 运动模式",
    "NFC",
    "蓝牙 6.0",
    "无线充电"
   ],
   "health": [
    "24 小时动态血压监测（ABPM）",
    "运动前后血压测量",
    "心电图（ECG）",
    "脉搏波心律分析",
    "糖尿病风险研究",
    "心率",
    "血氧",
    "睡眠监测",
    "压力监测"
   ],
   "ai_features": [],
   "sources": [
    "https://consumer.huawei.com/my/offer/Wearables/watch-d3-buy/",
    "https://consumer.huawei.com/my/wearables/watch-d3/",
    "https://consumer.huawei.com/my/wearables/watch-d3/specs/",
    "https://pokde.net/gadget/wearable/huawei-watch-d3-malaysia-launch"
   ],
   "price_date": "2026-12-16"
  },
  {
   "id": "huawei-pura-x-max",
   "category": "phone",
   "brand": "Huawei",
   "model": "Pura X Max",
   "launch_my": "2026-12",
   "price_myr": null,
   "status": "预购",
   "image": "img/phone/huawei-pura-x-max.png",
   "price_note": "华为大马官网 12 月 10 日开放预售：订金 RM100、可享 RM1,000 回扣（至 2027 年 1 月 6 日 14:59），1 月 6–20 日付尾款，预计 1 月 9 日前发货；华为确认 2027 年 1 月 6 日在马来西亚正式发布，马来西亚售价尚未公布",
   "variants": [
    {
     "label": "12+256GB",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_myr": null,
     "price_date": "2026-12-12"
    },
    {
     "label": "12+512GB",
     "ram_gb": 12,
     "storage_gb": 512,
     "price_myr": null,
     "price_date": "2026-12-12"
    }
   ],
   "specs": {
    "display_size_in": 7.7,
    "display_type": "LTPO OLED",
    "resolution": "2584×1828",
    "refresh_hz": 120,
    "chipset": "Kirin 9030 Pro",
    "ram_gb": 12,
    "storage_gb": 512,
    "main_cam_mp": 50,
    "ultrawide_mp": 12.5,
    "tele_mp": 50,
    "front_mp": 8,
    "zoom_x": 3.5,
    "battery_mah": 5300,
    "wired_w": 66,
    "wireless_w": 50,
    "weight_g": 229,
    "thickness_mm": null,
    "ip": "IP58/IP59",
    "os": "EMUI 16",
    "cover_size_in": 5.4,
    "cover_type": "LTPO OLED · 1848×1264",
    "thickness_folded_mm": 11.2,
    "thickness_unfolded_mm": 5.2,
    "thickness_note": "折叠厚度不含镜头模组",
    "dimming": "PWM 1440Hz",
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "1440Hz PWM 调光",
    "50W 无线快充",
    "RYYB 可变光圈主摄（F1.4–F4.0）",
    "3.5 倍光学变焦",
    "红枫原色摄像头",
    "内外屏均为 120Hz LTPO",
    "NFC"
   ],
   "ai_features": [
    "AI 姿势建议 (AI Pose Ideas)",
    "AI 构图 (AI Composition)",
    "AI 动态照片 (AI Moving Picture)"
   ],
   "sources": [
    "https://consumer.huawei.com/my/phones/pura-x-max/specs/",
    "https://consumer.huawei.com/my/offer/phones/pura-x-max-buy/",
    "https://www.lowyat.net/2026/411396/huawei-pura-x-max-gets-global-launch/",
    "https://www.lowyat.net/2026/411854/huawei-pura-x-max-watch-air-msia-date/",
    "https://soyacincau.com/2026/12/14/huawei-pura-x-max-malaysia-pre-sale-booking-fee-specs/"
   ]
  },
  {
   "id": "nubia-neo-5-gt-aquacore-cooling-edition",
   "category": "phone",
   "brand": "nubia",
   "model": "Neo 5 GT 5G AquaCore Cooling Edition",
   "launch_my": "2026-12-11",
   "price_myr": 1799,
   "status": "预购",
   "image": "img/phone/nubia-neo-5-gt-aquacore-cooling-edition.png",
   "price_note": "nubia 官网商店预购价现为 RM1,799（官网划线价 RM2,049），早鸟价 RM1,699 已结束；仍为预购，约 30 天发货",
   "variants": [
    {
     "label": "12+256GB",
     "ram_gb": 12,
     "storage_gb": 256,
     "price_myr": 1799,
     "price_old": 2049,
     "price_date": "2026-12-18"
    }
   ],
   "specs": {
    "display_size_in": 6.8,
    "display_type": "AMOLED",
    "resolution": null,
    "refresh_hz": 144,
    "brightness_nits": 4500,
    "chipset": "Dimensity 7400",
    "ram_gb": 12,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "ultrawide_mp": null,
    "tele_mp": null,
    "zoom_x": null,
    "front_mp": 16,
    "battery_mah": 6210,
    "wired_w": 80,
    "wireless_w": null,
    "weight_g": null,
    "thickness_mm": 8.4,
    "ip": "IP64",
    "os": "MyOS 16",
    "update_years": 5,
    "dimming": null,
    "cooling": "AquaCore 液冷（压电微泵）+ 内置散热风扇 + VC 均热板",
    "speakers": "立体声双扬声器 · DTS:X Ultra",
    "certs": null
   },
   "features": [
    "AquaCore 液冷 + 风冷双主动散热",
    "背壳透明设计可见冷却液",
    "550Hz 游戏肩键（延迟低于 5.5ms）",
    "旁路充电",
    "风道为 IP54"
   ],
   "ai_features": [
    "AI 游戏助手 Demi 2.0 (AI Copilot Demi 2.0)"
   ],
   "sources": [
    "https://mys.nubia.com/products/nubia-neo-5-gt-cooling-edition",
    "https://www.lowyat.net/2026/411454/nubia-neo-5-gt-5g-aquacore-cooling/"
   ]
  },
  {
   "id": "nubia-pad-se",
   "category": "tablet",
   "brand": "nubia",
   "model": "nubia Pad SE",
   "launch_my": "2026-12-24",
   "price_myr": 699,
   "status": "预购",
   "image": "img/tablet/nubia-pad-se.png",
   "price_note": "nubia 官网商店预购价 RM699（12 月 24 日晚 8 点至 1 月 13 日），附送蓝牙键盘保护套；1 月 7 日起发货，1 月 8 日首销",
   "variants": [
    {
     "label": "4+128GB",
     "price_myr": 699,
     "price_old": null,
     "price_date": "2026-12-25",
     "ram_gb": 4,
     "storage_gb": 128
    }
   ],
   "specs": {
    "display_size_in": 10.1,
    "display_type": "IPS LCD",
    "resolution": "1280×800",
    "refresh_hz": null,
    "brightness_nits": null,
    "chipset": "Unisoc T310",
    "ram_gb": 4,
    "storage_gb": 128,
    "rear_mp": 8,
    "front_mp": 5,
    "battery_mah": 6500,
    "wired_w": null,
    "weight_g": 547.5,
    "thickness_mm": 8.9,
    "cellular": true,
    "os": "Android 16",
    "dimming": null,
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "附送蓝牙键盘保护套",
    "金属机身",
    "分屏多任务",
    "microSD 扩展（最高 2TB）",
    "护眼模式",
    "4G LTE",
    "人脸解锁"
   ],
   "ai_features": [],
   "sources": [
    "https://mys.nubia.com/products/nubia-pad-se",
    "https://pokde.net/gadget/tablet/nubia-pad-se-opens-for-pre-order",
    "https://xiaomitoday.com/nubia-launches-pad-se-tablet-in-malaysia-with-10-1-inch-display-unisoc-t310-and-4g-lte/"
   ]
  },
  {
   "id": "infinix-note-60-5g",
   "category": "phone",
   "brand": "Infinix",
   "model": "Note 60 5G",
   "launch_my": null,
   "price_myr": null,
   "status": "即将上市",
   "image": "img/phone/infinix-note-60-5g.png",
   "price_note": "Infinix Lazada 官方店已上架、标示 Coming Soon，马来西亚售价尚未公布；未见官方发布消息",
   "variants": [
    {
     "label": "8+256GB",
     "ram_gb": 8,
     "storage_gb": 256,
     "price_myr": null,
     "price_date": "2026-12-25"
    }
   ],
   "specs": {
    "display_size_in": 6.78,
    "display_type": "AMOLED",
    "resolution": "2644×1208",
    "refresh_hz": 144,
    "brightness_nits": 4500,
    "chipset": "Dimensity 7400 Ultimate",
    "antutu": 977113,
    "ram_gb": 8,
    "storage_gb": 256,
    "main_cam_mp": 50,
    "ultrawide_mp": 8,
    "front_mp": 13,
    "battery_mah": 6500,
    "wired_w": 45,
    "wireless_w": 30,
    "weight_g": 199,
    "thickness_mm": 7.5,
    "ip": "IP64",
    "os": "Android 16 · XOS 16",
    "dimming": "DC 调光",
    "cooling": "VC 均热板",
    "speakers": "立体声双扬声器",
    "certs": null
   },
   "features": [
    "无线充电",
    "旁路充电",
    "NFC",
    "红外遥控",
    "屏下指纹",
    "附送 3 个月 Google AI Plus"
   ],
   "ai_features": [],
   "sources": [
    "https://www.lazada.com.my/products/pdp-i15039497654.html",
    "https://nanoreview.net/en/phone/infinix-note-60"
   ]
  },
  {
   "id": "infinix-xpad-30",
   "category": "tablet",
   "brand": "Infinix",
   "model": "XPAD 30",
   "launch_my": null,
   "price_myr": null,
   "status": "即将上市",
   "image": "img/tablet/infinix-xpad-30.png",
   "price_note": "Infinix Lazada 官方店已上架、标示 Coming Soon，附送保护套；马来西亚售价尚未公布，未见官方发布消息",
   "variants": [
    {
     "label": "4+128GB · LTE",
     "ram_gb": 4,
     "storage_gb": 128,
     "price_myr": null,
     "price_date": "2026-12-25"
    }
   ],
   "specs": {
    "display_size_in": 11,
    "display_type": null,
    "resolution": "1920×1200",
    "refresh_hz": 90,
    "brightness_nits": 450,
    "chipset": "Helio G88",
    "ram_gb": 4,
    "storage_gb": 128,
    "rear_mp": 8,
    "front_mp": 8,
    "battery_mah": 7200,
    "wired_w": 18,
    "cellular": true,
    "os": "Android 16 · XOS 16",
    "dimming": null,
    "cooling": null,
    "speakers": "立体声双扬声器",
    "certs": "TÜV 莱茵双重护眼认证"
   },
   "features": [
    "个性化学习中心（36 万+ 免费教育资源）",
    "家长远程管控",
    "microSD 扩展（最高 1TB）",
    "4G LTE",
    "附送保护套"
   ],
   "ai_features": [
    "Infinix AI",
    "拍照搜题 (Snap for Answers)",
    "一键问屏 (One-Tap Ask Screen)",
    "AI 写作"
   ],
   "sources": [
    "https://www.lazada.com.my/products/pdp-i15042178018.html",
    "https://www.notebookcheck.net/Infinix-launches-affordable-tablet-with-11-inch-90Hz-display-and-1TB-microSD-support.1446841.0.html"
   ]
  }
 ],
 "news": [
  {
   "id": "2027-01-02-samsung-galaxy-a-price-up-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2027-01-02",
   "source": "Samsung Malaysia",
   "url": "https://www.samsung.com/my/smartphones/galaxy-a/galaxy-a08-green-128gb-sm-a085fzghxme/",
   "title": "三星大马官网调高 Galaxy A 系列售价：A07 5G 涨 RM300，A08 涨到 RM1,099",
   "summary": "A18 涨到 RM1,069（4+64GB）/ RM1,409（6+128GB），A07s RM679，A57 512GB RM3,519，与昨天官网标价相比涨 RM70 至 RM320。未见三星说明原因。",
   "device_ids": [
    "samsung-galaxy-a08",
    "samsung-galaxy-a07-5g",
    "samsung-galaxy-a18",
    "samsung-galaxy-a07s",
    "samsung-galaxy-a57-5g"
   ]
  },
  {
   "id": "2027-01-02-poco-prices-cut-again-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2027-01-02",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/poco/",
   "title": "POCO 手机昨天涨、今天又降：F8 Pro 回到 RM2,399，X8 Pro Max 回到 RM2,399",
   "summary": "F9 Ultra 降至 RM3,499 起，X8 RM1,499 起，C71 RM589 起。Xiaomi 17T 256GB 为 RM2,099，Xiaomi Pad 8 128GB 为 RM1,699。官网未标明截止日期。",
   "device_ids": [
    "poco-f8-pro",
    "poco-x8-pro-max",
    "poco-f9-ultra",
    "poco-f9-pro",
    "poco-f8-ultra",
    "poco-x8-pro",
    "poco-x8",
    "poco-c95-pro",
    "poco-c81-pro",
    "poco-c71",
    "poco-pad-c1",
    "xiaomi-17t",
    "xiaomi-pad-8"
   ]
  },
  {
   "id": "2027-01-02-redmi-pad-2-promo-ends-my",
   "region": "MY",
   "category": "tablet",
   "kind": "价格",
   "date": "2027-01-02",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/product/redmi-pad-2/buy/",
   "title": "Redmi Pad 2 系列优惠结束：Pad 2 恢复 RM899 起，Pad 2 Pro 恢复 RM1,399 起",
   "summary": "Redmi Pad 2 4+128GB、Pad 2 Pro 6+128GB 各涨 RM100，Pad 2 9.7 4+64GB 涨 RM50 至 RM649。",
   "device_ids": [
    "redmi-pad-2",
    "redmi-pad-2-pro",
    "redmi-pad-2-9-7"
   ]
  },
  {
   "id": "2027-01-02-yoga-tab-plus-gen-2-rm4799-my",
   "region": "MY",
   "category": "tablet",
   "kind": "价格",
   "date": "2027-01-02",
   "source": "Lenovo Malaysia",
   "url": "https://www.lenovo.com/my/en/p/tablets/android-tablets/yoga-tab-series/lenovo-yoga-tab-plus-gen-2/zahx0137my",
   "title": "联想 Yoga Tab Plus Gen 2 官网优惠券消失，价格由 RM3,699 回到 RM4,799",
   "summary": "其他型号如 Idea Tab Pro Gen 2（RM1,999）和 Legion Tab Gen 5（RM3,599）仍可用 NYSALE 优惠券，价格不变。",
   "device_ids": [
    "yoga-tab-plus-gen2"
   ],
   "related_ids": [
    "lenovo-idea-tab-pro-gen2",
    "legion-tab-gen5"
   ]
  },
  {
   "id": "2027-01-02-pixel-11-us-price-rise",
   "region": "INTL",
   "category": "phone",
   "kind": "价格",
   "date": "2027-01-02",
   "source": "9to5Google",
   "url": "https://9to5google.com/2027/01/01/google-raises-pixel-11-prices-to-start-2027/",
   "title": "Google 新年调高 Pixel 11 系列美国售价，最多加 350 美元",
   "summary": "涨价主要落在大容量版本，Pixel 11 基本款仍为 899 美元，Pixel 11 Pro 与 Pro Fold 起步价各加 100 美元。未见马来西亚调价消息。",
   "device_ids": [
    "pixel-11-pro",
    "google-pixel-11-pro-fold",
    "google-pixel-11-pro-xl",
    "pixel-11"
   ]
  },
  {
   "id": "2027-01-01-huawei-matepad-pro-12-on-sale-my",
   "region": "MY",
   "category": "tablet",
   "kind": "上市",
   "date": "2027-01-01",
   "source": "HUAWEI Malaysia",
   "url": "https://consumer.huawei.com/my/offer/tablets/matepad-pro-12-buy/",
   "title": "华为 MatePad Pro 12 在大马官网开卖：12+512GB 附键盘 RM5,499",
   "summary": "官网只列出 12+512GB 柔光版，可直接加入购物车。机身厚 4.7mm、重 454g，电池 10,400mAh；未见官方发布消息。",
   "device_ids": [
    "huawei-matepad-pro-12"
   ]
  },
  {
   "id": "2027-01-01-samsung-s26-ultra-fold8-cut-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2027-01-01",
   "source": "Samsung Malaysia",
   "url": "https://www.samsung.com/my/smartphones/galaxy-s26-ultra/buy/",
   "title": "三星大马官网新年再降价：Galaxy S26 Ultra RM4,999 起，Z Fold8 RM6,399 起",
   "summary": "S26 Ultra 比昨天再便宜 RM300，Z Fold8 与 Z Fold8 Ultra（RM7,199 起）再便宜 RM400，S26 FE 256GB 降至 RM2,999。S26+ 256GB 则恢复 RM5,399。官网未标明截止日期。",
   "device_ids": [
    "galaxy-s26-ultra",
    "galaxy-z-fold8",
    "samsung-galaxy-z-fold8-ultra",
    "samsung-galaxy-s26-fe",
    "samsung-galaxy-s26plus"
   ]
  },
  {
   "id": "2027-01-01-huawei-offers-extended-31-jan-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2027-01-01",
   "source": "HUAWEI Malaysia",
   "url": "https://consumer.huawei.com/my/offer/phones/",
   "title": "华为大马官网年底优惠延长到 1 月 31 日，Mate X7 仍售 RM6,688",
   "summary": "Pura 90s Pro（RM2,999 起）、nova 16s（RM1,999）、Watch GT 7（RM999）和 FreeClip 2（RM699）等价格不变。Watch GT 6 41mm 的优惠已结束，恢复 RM1,099。",
   "device_ids": [
    "huawei-mate-x7",
    "huawei-pura-90s-pro",
    "huawei-pura-90s-pro-max",
    "huawei-nova-16s",
    "huawei-nova-16s-pro",
    "huawei-watch-gt-7",
    "huawei-freeclip-2",
    "huawei-watch-gt-6"
   ]
  },
  {
   "id": "2027-01-01-poco-xiaomi-prices-up-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2027-01-01",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/poco/",
   "title": "小米大马官网年底优惠缩水：POCO F9 Pro 回升到 RM2,899，F8 Pro 回升到 RM2,699",
   "summary": "多款 POCO 手机比昨天贵 RM20 至 RM300，但大多仍低于原价。Xiaomi 17T 256GB 回升到 RM2,199，Xiaomi Pad 8 128GB 恢复原价 RM1,799。",
   "device_ids": [
    "poco-f9-pro",
    "poco-f8-pro",
    "poco-f9-ultra",
    "poco-f8-ultra",
    "poco-x8-pro-max",
    "poco-x8-pro",
    "poco-x8",
    "poco-x8s",
    "poco-c95-pro",
    "xiaomi-17t",
    "xiaomi-pad-8",
    "xiaomi-pad-7-pro"
   ]
  },
  {
   "id": "2027-01-01-oppo-1212-prices-end-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2027-01-01",
   "source": "OPPO Malaysia",
   "url": "https://www.oppo.com/my/smartphones/",
   "title": "OPPO 大马官网 12.12 价格结束：A7 Pro 恢复 RM1,699 起，Watch S 恢复 RM699",
   "summary": "A7 Pro Max 恢复 RM2,499，Enco Clip2 由 RM599 升到 RM699。Reno16 与 Reno16 F 售价不变，但多个版本的划线原价调低了 RM100 至 RM400。",
   "device_ids": [
    "oppo-a7-pro-5g",
    "oppo-a7-pro-max-5g",
    "oppo-watch-s",
    "oppo-enco-clip2-open-earbuds",
    "oppo-enco-buds3s",
    "oppo-reno16-5g",
    "oppo-reno16-f-5g",
    "oppo-reno16-f-5g-eco-edition"
   ]
  },
  {
   "id": "2027-01-01-honor-pad-20-rm1799-my",
   "region": "MY",
   "category": "tablet",
   "kind": "优惠",
   "date": "2027-01-01",
   "source": "HONOR Malaysia",
   "url": "https://www.honor.com/my/tablets/honor-pad-20/buy/",
   "title": "荣耀 Pad 20 Wi-Fi 版降至 RM1,799，Magic V6 优惠延长到 1 月 31 日",
   "summary": "Pad 20 Wi-Fi 版减 RM200，到 1 月 31 日。Magic V6（RM6,999 起）、Pad 10 与 Watch 5 的优惠同样延长；Earbuds 5e、X10 Lite 和 Watch X5 Play 已恢复原价。",
   "device_ids": [
    "honor-pad-20",
    "honor-magic-v6",
    "honor-pad-10",
    "honor-watch-5",
    "honor-earbuds-5e",
    "honor-earbuds-x10-lite",
    "honor-watch-x5-play"
   ]
  },
  {
   "id": "2027-01-01-honor-wide-foldable-mwc-2027",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2027-01-01",
   "source": "9to5Google",
   "url": "https://9to5google.com/2026/12/31/honor-confirms-its-wide-foldable-will-debut-at-mwc-2027/",
   "title": "荣耀确认首款阔折叠手机将在 MWC 2027 亮相，预计命名 Magic V7",
   "summary": "荣耀 CEO 李健在微博预告，新机继续与 ARRI 合作。型号名称和上市日期尚未公布。",
   "device_ids": [],
   "related_ids": [
    "honor-magic-v6"
   ]
  },
  {
   "id": "2027-01-01-galaxy-fit4-21-january",
   "region": "INTL",
   "category": "watch",
   "kind": "传闻",
   "date": "2027-01-01",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/31/galaxy-fit4-tipped-for-january-21-launch-with-larger-display-bigger-battery/",
   "title": "传三星 Galaxy Fit4 手环 1 月 21 日发布：1.7 英寸屏、237mAh 电池",
   "summary": "爆料称屏幕与电池都比 Fit3 大，峰值亮度 600 尼特，续航最长 15 天，仍没有内置 GPS。三星尚未公布。",
   "device_ids": [],
   "related_ids": [
    "samsung-fit3"
   ]
  },
  {
   "id": "2027-01-01-nubia-watch-gt-pro-china",
   "region": "INTL",
   "category": "watch",
   "kind": "上市",
   "date": "2027-01-01",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/31/nubia-watch-gt-pro-launches-in-china-with-amoled-display-up-to-30-day-battery-life/",
   "title": "nubia Watch GT Pro 在中国开卖：1.43 英寸 AMOLED 屏，优惠价 649 元",
   "summary": "配 450mAh 电池，标称最长续航 30 天（经典模式 12 天），支持蓝牙通话与 IP68 防护。是否来马未见说明。",
   "device_ids": []
  },
  {
   "id": "2027-01-01-oppo-pad-6-f-lite-europe",
   "region": "INTL",
   "category": "tablet",
   "kind": "上市",
   "date": "2027-01-01",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/31/oppo-pad-6-f-lite-edition-expands-across-europe-with-12-6-inch-display-11000mah-battery/",
   "title": "OPPO Pad 6 F Lite Edition 登陆英法德：12.6 英寸屏、11,000mAh 电池",
   "summary": "采用 Helio G200-Ultra，只有 4+128GB Wi-Fi 版，支持 45W 充电和手写笔（另售）。是否来马未见说明。",
   "device_ids": []
  },
  {
   "id": "2026-12-31-huawei-matepad-pro-12-listed-my",
   "region": "MY",
   "category": "tablet",
   "kind": "上市",
   "date": "2026-12-31",
   "source": "HUAWEI Malaysia",
   "url": "https://consumer.huawei.com/my/tablets/matepad-pro-12/",
   "title": "华为 MatePad Pro 12 悄悄上架大马官网：4.7mm 机身、10,400mAh 电池",
   "summary": "12 英寸 3K 144Hz 柔光 OLED 屏，重 454g，商店系统已录入 12+512GB 键盘套装 RM5,499，但购买页尚未开放，开卖日期未公布，也未见官方发布消息。",
   "device_ids": [
    "huawei-matepad-pro-12"
   ]
  },
  {
   "id": "2026-12-31-huawei-band-11-fit-4-deals-my",
   "region": "MY",
   "category": "watch",
   "kind": "优惠",
   "date": "2026-12-31",
   "source": "HUAWEI Malaysia",
   "url": "https://consumer.huawei.com/my/offer/Wearables/",
   "title": "华为大马官网新一轮优惠：Band 11 RM139 起，Watch FIT 4 RM449 起",
   "summary": "Band 11 与 Band 11 Pro（RM229）优惠到 1 月 5 日。Watch FIT 5 降至 RM599 起、MatePad 12 X RM2,199、MatePad SE 11 RM899，到 12 月 31 日。MatePad Pro Max 则由 RM4,999 调高到 RM5,499。",
   "device_ids": [
    "huawei-band-11",
    "huawei-band-11-pro",
    "huawei-watch-fit-4",
    "huawei-watch-fit-4-nfc",
    "huawei-watch-fit-5",
    "huawei-matepad-12-x-papermatte-edition",
    "huawei-matepad-se-11",
    "huawei-matepad-pro-max"
   ]
  },
  {
   "id": "2026-12-31-galaxy-watch-hrv-bug",
   "region": "INTL",
   "category": "watch",
   "kind": "系统",
   "date": "2026-12-31",
   "source": "9to5Google",
   "url": "https://9to5google.com/2026/12/30/galaxy-watch-reading-incorrect-hrv-for-some-because-of-a-confirmed-bug-fix-coming/",
   "title": "三星确认 Galaxy Watch 心率变异度（HRV）读数异常，将以更新修复",
   "summary": "部分手表升级 One UI 9 Watch 后，夜间 HRV 读数无故大跌约五成。三星未说明修复时间，这段期间的读数不宜当真。",
   "device_ids": [
    "galaxy-watch9"
   ]
  },
  {
   "id": "2026-12-31-honor-800-magic-v7-images",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-31",
   "source": "9to5Google",
   "url": "https://9to5google.com/2026/12/30/the-honor-800-and-honor-magic-v7-leak-and-both-are-looking-nice-and-wide/",
   "title": "荣耀 Honor 800 与 Magic V7 外形曝光，两款都走宽屏路线",
   "summary": "传 Magic V7 有三颗后摄、约 7,000mAh 电池，3 月 MWC 亮相，6 至 7 月全球发布。Honor 800 传有背面小屏与 8,000mAh 电池。荣耀尚未公布。",
   "device_ids": [],
   "related_ids": [
    "honor-magic-v6",
    "honor-600"
   ]
  },
  {
   "id": "2026-12-31-huawei-nova-17-super-edition-teaser",
   "region": "INTL",
   "category": "phone",
   "kind": "上市",
   "date": "2026-12-31",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/31/huawei-nova-17-super-edition-12100mah-battery-design/",
   "title": "华为官方预热 nova 17 Super Edition：12,100mAh 电池，1 月初在中国发布",
   "summary": "海报展示深红色机身与横向后摄模组，主打续航与耐用。是否来马未见说明。",
   "device_ids": [],
   "related_ids": [
    "huawei-nova-16s-pro",
    "huawei-nova-16s"
   ]
  },
  {
   "id": "2026-12-31-iphone-20-pro-curved-glass",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-31",
   "source": "MacRumors",
   "url": "https://www.macrumors.com/2026/12/31/iphone-20-pro-could-use-optical-trick/",
   "title": "传 iPhone 20 Pro 用特殊弧形玻璃，让屏幕看起来几乎没有边框",
   "summary": "消息来自爆料人 Ice Universe，指玻璃边缘有类似透镜的折射效果。苹果尚未公布，预计 2027 年发布。",
   "device_ids": [],
   "related_ids": [
    "iphone-18-pro"
   ]
  },
  {
   "id": "2026-12-30-sony-wf-c510-rm213-my",
   "region": "MY",
   "category": "earbuds",
   "kind": "价格",
   "date": "2026-12-30",
   "source": "Sony Malaysia",
   "url": "https://www.sony.com.my/headphones/products/wf-c510",
   "title": "Sony WF-C510 大马官网价由 RM209 微调至 RM213",
   "summary": "仍低于原价 RM299，官网未注明优惠截止日期。",
   "device_ids": [
    "sony-wf-c510"
   ]
  },
  {
   "id": "2026-12-30-galaxy-buds-hearing-aid-fda",
   "region": "INTL",
   "category": "earbuds",
   "kind": "系统",
   "date": "2026-12-30",
   "source": "Android Authority",
   "url": "https://www.androidauthority.com/galaxy-buds-hearing-aid-3750746/",
   "title": "三星 Galaxy Buds4 Pro 与 Buds3 Pro 可当助听器用，已获美国 FDA 许可",
   "summary": "适用于轻度至中度听力损失。Galaxy Store 新增的 Hearing Care 应用提供助听、听力测试和听力保护功能，助听功能须搭配 Android 17 的 Galaxy 手机。大马是否开放未见说明。",
   "device_ids": [
    "galaxy-buds4-pro"
   ]
  },
  {
   "id": "2026-12-30-galaxy-s27-ultra-3x-crop",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-30",
   "source": "9to5Google",
   "url": "https://9to5google.com/2026/12/29/samsung-galaxy-s27-ultra-3x-telephoto-camera-leak/",
   "title": "传 Galaxy S27 Ultra 取消 3 倍长焦，改用主摄裁切，画质或不如前代",
   "summary": "爆料人 Ice Universe 称，新 2 亿像素主摄裁切出的 3 倍照片比前代 1,000 万像素 3 倍镜头更差。三星尚未公布新机。",
   "device_ids": [],
   "related_ids": [
    "galaxy-s26-ultra"
   ]
  },
  {
   "id": "2026-12-30-vivo-x500-pro-max-dxomark-170-my",
   "region": "MY",
   "category": "phone",
   "kind": "评测",
   "date": "2026-12-30",
   "source": "KLGadgetGuy",
   "url": "https://klgadgetguy.com/vivo-x500-pro-max-scores-170-dxomark-camera-test/",
   "title": "vivo X500 Pro Max 在 DXOMARK 相机测试拿下 170 分",
   "summary": "照片 171 分、视频 169 分，长焦细节保留得好。弱点是强逆光人像偏平、弱光视频暗部细节流失。",
   "device_ids": [
    "vivo-x500-pro-max"
   ]
  },
  {
   "id": "2026-12-30-nothing-headphone-1-pro-review-my",
   "region": "MY",
   "category": "earbuds",
   "kind": "评测",
   "date": "2026-12-30",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/412340/nothing-headphone-1-pro-review/",
   "title": "Lowyat 评测 Nothing Headphone (1) Pro：三单元音质出色，Flat EQ 开关位置不顺手",
   "summary": "人声清晰、乐器分离度好，Flat EQ 可一键关掉所有音效处理。缺点是开关藏在左耳罩内侧、空间音频效果一般，硬壳收纳盒也偏重。",
   "device_ids": [
    "nothing-headphone-1-pro"
   ]
  },
  {
   "id": "2026-12-30-galaxy-s27-17-february",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-30",
   "source": "Android Authority",
   "url": "https://www.androidauthority.com/samsung-galaxy-s27-series-leaked-launch-date-3750964/",
   "title": "传三星 2 月 17 日发布 Galaxy S27 系列，比上一代早约一周",
   "summary": "消息来自 X 平台爆料人 SPYGO19726，预计有四款机型，新增 S27 Pro。三星尚未公布日期。",
   "device_ids": [],
   "related_ids": [
    "galaxy-s26",
    "galaxy-s26-ultra"
   ]
  },
  {
   "id": "2026-12-30-pixel-camera-coach-removed",
   "region": "INTL",
   "category": "phone",
   "kind": "系统",
   "date": "2026-12-30",
   "source": "9to5Google",
   "url": "https://9to5google.com/2026/12/29/pixel-10-11-camera-coach/",
   "title": "Google 将从 Pixel 10 与 Pixel 11 移除 Camera Coach 拍照指导功能",
   "summary": "1 月 31 日起停用，原因是使用的人不多。Google 正以电邮通知机主，拍照技巧仍可在 My Pixel 应用查看。",
   "device_ids": [
    "pixel-11",
    "pixel-11-pro",
    "google-pixel-11-pro-xl",
    "google-pixel-10",
    "google-pixel-10-pro",
    "google-pixel-10-pro-xl",
    "google-pixel-10a-5g"
   ]
  },
  {
   "id": "2026-12-30-iqoo-16r-official-teaser",
   "region": "INTL",
   "category": "phone",
   "kind": "上市",
   "date": "2026-12-30",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/30/iqoo-16r-official-teaser-rumored-specifications/",
   "title": "iQOO 16R 官方预热开始，主打影像与性能，中国已开放预订礼包",
   "summary": "官方海报未露出颜色与后摄。传配 6.59 英寸 185Hz 屏与 9,100mAh 电池，是否来马未见说明。",
   "device_ids": [],
   "related_ids": [
    "iqoo-16s",
    "iqoo-16"
   ]
  },
  {
   "id": "2026-12-29-vivo-x-fold6-iqoo-15-promo-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-12-29",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2749",
   "title": "vivo X Fold6 官网降至 RM8,299，iQOO 15 降至 RM3,799，到 12 月 31 日",
   "summary": "X Fold6（12+512GB）减 RM400，iQOO 15（12+256GB）减 RM200。同时 iQOO Z11（8+256GB）由 RM1,599 调高到 RM1,899，重新有货。未见官方公告。",
   "device_ids": [
    "vivo-x-fold6",
    "iqoo-15",
    "iqoo-z11-5g"
   ]
  },
  {
   "id": "2026-12-29-realme-watch-s5-rm499-my",
   "region": "MY",
   "category": "watch",
   "kind": "价格",
   "date": "2026-12-29",
   "source": "realme Malaysia (Lazada)",
   "url": "https://www.lazada.com.my/products/pdp-i14930405301.html",
   "title": "realme Watch S5 店家券优惠结束，官方 Lazada 店回到 RM499",
   "summary": "12 月 25 日扣除 RM100 店家券后为 RM399，现在店内直接标价 RM499。平台优惠未计算在内。",
   "device_ids": [
    "realme-watch-s5"
   ]
  },
  {
   "id": "2026-12-29-honor-wide-foldable-7000mah",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-29",
   "source": "9to5Google",
   "url": "https://9to5google.com/2026/12/28/honors-upcoming-wide-foldable-reportedly-has-a-50-larger-battery-than-the-iphone-duo/",
   "title": "传荣耀阔折叠手机配约 7,000mAh 电池，比 iPhone Duo 多约五成",
   "summary": "爆料人数码闲聊站引述监管备案，电池由两块电芯组成。另传配 2 亿像素主摄、5,000 万像素超广角和潜望长焦。iPhone Duo 为 4,883mAh。荣耀尚未公布。",
   "device_ids": [],
   "related_ids": [
    "honor-magic-v6",
    "iphone-duo"
   ]
  },
  {
   "id": "2026-12-29-galaxy-s27-series-nbtc-oman",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-29",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/28/galaxy-s27-s27-s27-pro-and-s27-ultra-surface-in-new-regulatory-filings/",
   "title": "Galaxy S27 系列四款型号现身泰国与阿曼监管名单",
   "summary": "阿曼名单列出 S27、S27+、S27 Pro 与 S27 Ultra，泰国 NBTC 则有 Pro 与 Ultra 的国际版。文件没有规格，新机预计 1 月底至 2 月发布。",
   "device_ids": [],
   "related_ids": [
    "galaxy-s26",
    "galaxy-s26-ultra"
   ]
  },
  {
   "id": "2026-12-29-honor-x90-pro-max-13500mah",
   "region": "INTL",
   "category": "phone",
   "kind": "上市",
   "date": "2026-12-29",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/29/honor-x90-pro-max-13500mah-battery-90w-charging/",
   "title": "荣耀 X90 Pro Max 确认配 13,500mAh 电池，1 月 4 日在中国发布",
   "summary": "支持 90W 有线充电与最高 30W 反向充电，配 7 英寸 1.5K 120Hz 屏。中国商城已开放预订，最高 12GB 内存与 512GB 存储，售价未公布。",
   "device_ids": []
  },
  {
   "id": "2026-12-29-iphone-18e-camera-control",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-29",
   "source": "MacRumors",
   "url": "https://www.macrumors.com/2026/12/29/iphone-18e-camera-control-rumor/",
   "title": "传 iPhone 18e 首次加入相机控制按钮，外壳重新设计",
   "summary": "消息来自数码闲聊站。iPhone 16e 与 17e 都没有这个按钮；屏幕是否改为高刷新率仍不清楚。预计 2027 年春季推出。",
   "device_ids": [],
   "related_ids": [
    "iphone-17"
   ]
  },
  {
   "id": "2026-12-29-airpods-pro-3-storage-bug",
   "region": "INTL",
   "category": "earbuds",
   "kind": "系统",
   "date": "2026-12-29",
   "source": "MacRumors",
   "url": "https://www.macrumors.com/2026/12/28/airpods-pro-3-storage-bug/",
   "title": "AirPods Pro 3 固件漏洞会占满 iPhone 储存空间，暂无修复",
   "summary": "iPhone 会反复下载同一份固件，部分用户的“系统数据”涨到 130GB 以上，也有人不受影响。在蓝牙设置里忽略耳机可先止住，重新连接后会再出现。",
   "device_ids": [
    "airpods-pro-3"
   ]
  },
  {
   "id": "2026-12-28-nothing-phone-4c-launch-india",
   "region": "INTL",
   "category": "phone",
   "kind": "上市",
   "date": "2026-12-28",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/412293/nothing-phone-4c-official/",
   "title": "Nothing Phone (4c) 在印度发布：天玑 6300、只有 4+128GB，售 23,999 卢比",
   "summary": "5,200mAh 电池，支持 18W 充电与 7.5W 反向充电；5,000 万像素主摄，可插最大 2TB 存储卡，取消透明背板和 Glyph 灯。23,999 卢比约合 258 美元。",
   "device_ids": [],
   "related_ids": [
    "nothing-phone-4b"
   ]
  },
  {
   "id": "2026-12-28-nothing-3a-4a-battery-drain",
   "region": "INTL",
   "category": "phone",
   "kind": "系统",
   "date": "2026-12-28",
   "source": "Android Authority",
   "url": "https://www.androidauthority.com/nothing-phone-3a-4a-battery-drain-3750087/",
   "title": "Nothing 调查 Phone (3a)、(4a) 夜间异常耗电，请用户协助测试",
   "summary": "CEO Carl Pei 请受影响的用户做三晚测试，比较不同移动网络设置下的耗电。投诉已持续数月，Nothing 尚未确认原因，也没有公布修复时间。",
   "device_ids": [
    "nothing-phone-4a",
    "nothing-phone-3a"
   ]
  },
  {
   "id": "2026-12-28-vivo-y700-pro-max-jan-5",
   "region": "INTL",
   "category": "phone",
   "kind": "上市",
   "date": "2026-12-28",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/28/vivo-y700-pro-max-january-5-launch-12300mah-battery/",
   "title": "vivo Y700 Pro Max 定于 1 月 5 日在中国发布：12,300mAh 电池，主打耐用",
   "summary": "vivo 称这是其续航最长的手机，采用加厚微晶玻璃、航空铝中框和防水结构，后置带手电筒与橙色 FLARE 键。防护等级、完整规格和售价留待发布会公布。",
   "device_ids": []
  },
  {
   "id": "2026-12-28-iphone-18-18e-air-2-march-10",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-28",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/27/iphone-18-18e-and-air-2-launch-date-tipped/",
   "title": "传 iPhone 18、18e 与 Air 2 将在 3 月 10 日登场",
   "summary": "消息来自 X 账号 @earlyappleleaks，可信度有限，也没说明是发布还是开卖。彭博记者 Gurman 此前指 iPhone 18 与 18e 在 2 至 3 月推出，Air 2 可能稍晚。",
   "device_ids": [],
   "related_ids": [
    "iphone-17",
    "iphone-18-pro"
   ]
  },
  {
   "id": "2026-12-28-galaxy-buds-active-studio-images",
   "region": "INTL",
   "category": "earbuds",
   "kind": "传闻",
   "date": "2026-12-28",
   "source": "Android Authority",
   "url": "https://www.androidauthority.com/samsung-galaxy-buds-active-studio-colors-leak-3750160/",
   "title": "三星 Galaxy Buds Active 与 Galaxy Studio 清晰图曝光，或随 S27 系列发布",
   "summary": "Buds Active 采用耳挂设计，有黑色和白/米色，传支持 IP68；Galaxy Studio 头戴耳机也有相近配色。另有报道指 Buds Active 充电盒可能不支持无线充电。三星尚未证实。",
   "device_ids": [],
   "related_ids": [
    "galaxy-buds4-pro",
    "galaxy-buds4"
   ]
  },
  {
   "id": "2026-12-27-vivo-x500-series-promo-until-3-jan-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-12-27",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2742",
   "title": "vivo X500 系列官网限时降价至 1 月 3 日，X500 RM4,499 起",
   "summary": "X500 减 RM200，售 RM4,499 / RM5,099；X500 Pro 售 RM5,399；X500 Pro Max 售 RM5,799 / RM6,399，后两款比昨天再低 RM400。未见官方公告。",
   "device_ids": [
    "vivo-x500",
    "vivo-x500-pro",
    "vivo-x500-pro-max"
   ]
  },
  {
   "id": "2026-12-27-honor-800-pro-max-imei",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-27",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/27/honor-800-and-honor-800-pro-max-show-up-in-imei-database/",
   "title": "荣耀 Honor 800 与 800 Pro Max 现身 IMEI 数据库，疑似国际版",
   "summary": "型号为 LIN-NX9 与 LNP-NX9，NX9 结尾通常是荣耀国际版；数据库没有列出规格，荣耀也尚未公布。",
   "device_ids": [],
   "related_ids": [
    "honor-600-pro"
   ]
  },
  {
   "id": "2026-12-27-galaxy-s27-ultra-colours",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-27",
   "source": "9to5Google",
   "url": "https://9to5google.com/2026/12/26/samsung-galaxy-s27-ultra-colors-leak/",
   "title": "传 Galaxy S27 Ultra 有五种颜色，发布会在 2 月举行",
   "summary": "爆料人 Evan Blass 列出 Aqua Blue、Blue Black、Cream、Pink Vanilla 与 Raspberry 五色；三星尚未证实颜色和日期。",
   "device_ids": [],
   "related_ids": [
    "galaxy-s26-ultra"
   ]
  },
  {
   "id": "2026-12-27-nothing-phone-4c-tcl-60r",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-27",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/26/nothing-phone-4c-appears-surprisingly-similar-to-e119-tcl-phone-from-2025/",
   "title": "网友指 Nothing Phone (4c) 与 119 欧元的 TCL 60R 5G 规格相近",
   "summary": "两者传闻规格都是 6.7 英寸 HD+ 120Hz LCD、天玑 6300 与 5,200mAh 电池，但 4c 传支持 33W 充电（TCL 为 10W）；4c 规格未获 Nothing 证实。",
   "device_ids": [],
   "related_ids": [
    "nothing-phone-4b"
   ]
  },
  {
   "id": "2026-12-26-redmagic-12-pro-price-back-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-26",
   "source": "REDMAGIC Malaysia",
   "url": "https://my.redmagic.gg/products/redmagic-12-pro",
   "title": "REDMAGIC 12 Pro 首发优惠结束，大马官网回到 RM4,499 起",
   "summary": "减 RM500 的优惠 12 月 25 日截止，官网现售 RM4,499（12+256GB）、RM4,999（16+512GB）、RM5,899（16+1TB）。",
   "device_ids": [
    "redmagic-12-pro"
   ]
  },
  {
   "id": "2026-12-26-honor-tablet-x10-note-china",
   "region": "INTL",
   "category": "tablet",
   "kind": "上市",
   "date": "2026-12-26",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/25/honor-tablet-x10-note-launches-as-a-smartphone-tablet-hybrid-with-9000mah-battery-and-7-5-inch-display/",
   "title": "荣耀平板 X10 Note 在中国发布：7.5 英寸屏、9,000mAh，可插双卡",
   "summary": "配骁龙 4 Gen 4、120Hz LCD 屏、45W 快充与 IP69K 防护，1,899 元起，12 月 30 日开卖；海外上市未公布。",
   "device_ids": []
  },
  {
   "id": "2026-12-26-galaxy-s27-ocean-mode-video",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-26",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/25/galaxy-s27-series-leak-hints-at-underwater-video-recording-in-samsungs-ocean-mode/",
   "title": "传 Galaxy S27 系列支持水下录像，主摄可拍 4K 60fps",
   "summary": "新版 Expert RAW 的程序代码显示 Ocean Mode 将加入录像功能，并提到 2 亿像素主摄；三星尚未证实。",
   "device_ids": [],
   "related_ids": [
    "galaxy-s26-ultra"
   ]
  },
  {
   "id": "2026-12-26-iqoo-16r-china-telecom-listing",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-26",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/26/iqoo-16r-china-telecom-listing-confirms-design-dimensity-9500m-chip-and-9100mah-battery/",
   "title": "iQOO 16R 现身中国电信：天玑 9500M、9,100mAh，标示 1 月 13 日发布",
   "summary": "页面还显示 6.59 英寸屏、100W 快充与 2 亿像素主摄，与大马在售的 iQOO 16s 是不同机型；iQOO 尚未公布。",
   "device_ids": [],
   "related_ids": [
    "iqoo-16s",
    "iqoo-16"
   ]
  },
  {
   "id": "2026-12-26-apple-2027-18-new-products",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-26",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/26/apple-expected-to-launch-18-new-products-in-2027-including-smart-glasses-camera-equipped-airpods-and-iphone-20-pro/",
   "title": "传苹果 2027 年至少推 18 款新品，含智能眼镜与带摄像头的 AirPods",
   "summary": "名单还包括 iPhone 18、18e、Air 2、20 Pro 与第二代 iPhone Duo，Apple Watch Series 13 可能大改设计；均未获苹果证实。",
   "device_ids": []
  },
  {
   "id": "2026-12-25-xiaomi-watch-s5-rm659-my",
   "region": "MY",
   "category": "watch",
   "kind": "价格",
   "date": "2026-12-25",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/product/xiaomi-watch-s5-46mm/buy/",
   "title": "Xiaomi Watch S5 46mm 官网价由 RM639 调高到 RM659",
   "summary": "mi.com 上黑色与银色版现为 RM659（标价 RM799），绿色与陶瓷蓝版为 RM719（标价 RM899）。",
   "device_ids": [
    "xiaomi-watch-s5"
   ]
  },
  {
   "id": "2026-12-25-huawei-deals-return-until-31-dec-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-12-25",
   "source": "HUAWEI Malaysia",
   "url": "https://consumer.huawei.com/my/offer/phones/mate-x7-buy/",
   "title": "华为官网优惠重启至 12 月 31 日：Mate X7 RM6,688，Pura 90s Pro RM2,999 起",
   "summary": "昨天恢复原价的多款产品今天再度降价：Pura 90s Pro Max RM4,499、MatePad Air RM2,999、MatePad Pro Max RM4,999、WATCH GT 7 RM999、WATCH D2 RM1,499、FreeClip 2 RM699 等，全部至 12 月 31 日。",
   "device_ids": [
    "huawei-pura-90s-pro",
    "huawei-pura-90s-pro-max",
    "huawei-mate-x7",
    "matepad-air-2026",
    "huawei-matepad-pro-max",
    "huawei-matepad-11-5-2025",
    "huawei-matepad-11-5-2025-papermatte-edition",
    "huawei-freebuds-neo",
    "huawei-freeclip-2",
    "huawei-freebuds-7i",
    "huawei-watch-gt-7",
    "huawei-watch-gt-7-pro",
    "huawei-watch-kids-x1-pro",
    "huawei-watch-fit-5-pro",
    "huawei-watch-gt-runner-2",
    "huawei-watch-d2"
   ]
  },
  {
   "id": "2026-12-25-realme-lazada-buds-clip-t200-watch-s5-my",
   "region": "MY",
   "category": "earbuds",
   "kind": "优惠",
   "date": "2026-12-25",
   "source": "realme Malaysia (Lazada)",
   "url": "https://www.lazada.com.my/products/pdp-i4780816036.html",
   "title": "realme 官方 Lazada 店：Buds Clip RM249、Buds T200 RM99、Watch S5 RM399",
   "summary": "以上为扣除店家券后的价格：Buds Clip 标价 RM399、Buds T200 标价 RM199、Watch S5 标价 RM499。店家未标明截止日期，平台优惠未计算在内。",
   "device_ids": [
    "realme-buds-clip",
    "realme-buds-t200",
    "realme-watch-s5"
   ]
  },
  {
   "id": "2026-12-25-infinix-note-60-5g-xpad-30-coming-soon-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-12-25",
   "source": "Infinix Malaysia (Lazada)",
   "url": "https://www.lazada.com.my/products/pdp-i15039497654.html",
   "title": "Infinix NOTE 60 5G 与 XPAD 30 平板悄悄上架大马官方店，即将开卖",
   "summary": "官方 Lazada 店标示 Coming Soon：NOTE 60 5G 为 8+256GB、天玑 7400 Ultimate、144Hz 1.5K 屏与 6,500mAh 电池，支持无线充电；XPAD 30 为 4+128GB、11 英寸 90Hz 屏与 7,200mAh 电池，附送保护套。售价未公布，未见官方发布消息。",
   "device_ids": [
    "infinix-note-60-5g",
    "infinix-xpad-30"
   ]
  },
  {
   "id": "2026-12-25-redmi-turbo-6-pro-max-leak",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-25",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/25/redmi-turbo-6-pro-max-leak-hints-at-over-10000mah-battery-and-7-inch-display/",
   "title": "传 REDMI Turbo 6 Pro Max 配 7 英寸大屏，电池超过 10,000mAh",
   "summary": "爆料人数码闲聊站称它采用天玑 9 系芯片、金属中框与 3D 超声波指纹；预计 2027 年 1 月在中国发布，小米尚未公布。",
   "device_ids": []
  },
  {
   "id": "2026-12-25-oppo-find-n7-7000mah-price-leak",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-25",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/25/oppo-find-n7-leak-with-bigger-battery-higher-price/",
   "title": "传 OPPO Find N7 电池约 7,000mAh，售价或超过 1 万元人民币",
   "summary": "数码闲聊站称它已进入试产，配 7.6 英寸内屏与 5.5 英寸外屏，定价可能是 10,999 元；OPPO 尚未公布。",
   "device_ids": [],
   "related_ids": [
    "oppo-find-n6"
   ]
  },
  {
   "id": "2026-12-25-iphone-20-pro-quad-curved-glass",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-25",
   "source": "9to5Mac",
   "url": "https://9to5mac.com/2026/12/24/iphone-20-pro-quad-curved-leak/",
   "title": "疑似 iPhone 20 Pro 四曲面玻璃盖板曝光，四边都向下弯",
   "summary": "爆料人 Ice Universe 称图片来自富士康；高阶版屏幕传增至 6.4 与 7 英寸，苹果未回应。",
   "device_ids": [],
   "related_ids": [
    "iphone-18-pro"
   ]
  },
  {
   "id": "2026-12-25-pixel-11-india-price-rise",
   "region": "INTL",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-25",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/24/pixel-11-series-getting-costlier-by-up-to-rs-15000-from-january-1/",
   "title": "传 Pixel 11 系列 1 月 1 日起在印度涨价，最多加 15,000 卢比",
   "summary": "渠道通知显示，Pixel 11 256GB 由 89,999 卢比调至 99,999 卢比；报道只涉及印度，未提到大马售价。",
   "device_ids": [
    "pixel-11",
    "pixel-11-pro",
    "google-pixel-11-pro-xl",
    "google-pixel-11-pro-fold"
   ]
  },
  {
   "id": "2026-12-24-huawei-year-end-deals-ended-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-24",
   "source": "HUAWEI Malaysia",
   "url": "https://consumer.huawei.com/my/offer/phones/pura90s-pro-max-buy/",
   "title": "华为官网年终优惠结束：Mate X7 回到 RM8,688，Pura 90s Pro 回到 RM3,699 起",
   "summary": "12 月 23 日截止的优惠已全部恢复原价：Pura 90s Pro Max RM4,899、MatePad Air RM3,999、MatePad Pro Max RM5,999、WATCH GT 7 RM1,199、WATCH D2 RM1,999 等；WATCH FIT 4 / FIT 5 的优惠仍到 12 月 30 日。",
   "device_ids": [
    "huawei-pura-90s-pro",
    "huawei-pura-90s-pro-max",
    "huawei-mate-x7",
    "matepad-air-2026",
    "huawei-matepad-pro-max",
    "huawei-matepad-11-5-2025",
    "huawei-matepad-11-5-2025-papermatte-edition",
    "huawei-freebuds-neo",
    "huawei-freeclip-2",
    "huawei-freebuds-7i",
    "huawei-watch-gt-7",
    "huawei-watch-gt-7-pro",
    "huawei-watch-kids-x1-pro",
    "huawei-watch-fit-5-pro",
    "huawei-watch-gt-runner-2",
    "huawei-watch-d2",
    "huawei-watch-fit-4",
    "huawei-watch-fit-5"
   ]
  },
  {
   "id": "2026-12-24-oppo-watch-s-enco-price-my",
   "region": "MY",
   "category": "watch",
   "kind": "优惠",
   "date": "2026-12-24",
   "source": "OPPO Malaysia",
   "url": "https://www.oppo.com/my/product/oppo-watch-s.P.P1100536",
   "title": "OPPO 官网降价：Watch S RM499 起，Enco Air4 RM149，Enco Buds3s RM129",
   "summary": "Watch S 幻影黑、空气银由 RM599 降至 RM499，银光色由 RM699 降至 RM599；Enco Air4 由 RM249 降至 RM149，Enco Buds3s 由 RM149 降至 RM129。官网未标明截止日期。",
   "device_ids": [
    "oppo-watch-s",
    "oppo-enco-air4",
    "oppo-enco-buds3s"
   ]
  },
  {
   "id": "2026-12-24-oppo-find-n7-wide-foldable-leak",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-24",
   "source": "9to5Google",
   "url": "https://9to5google.com/2026/12/23/oppo-find-n7-launch-date-wide-shape-report/",
   "title": "传 OPPO Find N7 改走阔折叠路线，农历新年后全球发布",
   "summary": "爆料人数码闲聊站称 Find N7 内屏约 7.6 英寸，机身比例接近 Galaxy Z Fold8 与 iPhone Duo；发布时间或在 2 月至 3 月。OPPO 已确认会在全球推出，大马上市时间未公布。",
   "device_ids": [],
   "related_ids": [
    "oppo-find-n6"
   ]
  },
  {
   "id": "2026-12-24-iphone-duo-screen-protector-warning",
   "region": "INTL",
   "category": "phone",
   "kind": "行业",
   "date": "2026-12-24",
   "source": "MacRumors",
   "url": "https://www.macrumors.com/2026/12/23/screen-protectors-damage-iphone-duo-inner-display/",
   "title": "苹果提醒：iPhone Duo 内屏别贴保护膜，可能损坏折叠屏",
   "summary": "苹果新的支持文件说明，贴膜会增加厚度、降低屏幕柔韧性，开合时可能造成损坏；内屏自带的纳米纹理保护层也不要自行撕下。",
   "device_ids": [
    "iphone-duo"
   ]
  },
  {
   "id": "2026-12-24-nubia-pad-se-preorder-rm699-my",
   "region": "MY",
   "category": "tablet",
   "kind": "上市",
   "date": "2026-12-24",
   "source": "Pokde.Net",
   "url": "https://pokde.net/gadget/tablet/nubia-pad-se-opens-for-pre-order",
   "title": "nubia Pad SE 平板在大马开放预购，RM699 附送键盘保护套",
   "summary": "10.1 英寸屏、Unisoc T310、4+128GB、6,500mAh 电池，支持 4G LTE；预购至 1 月 13 日，1 月 8 日首销。",
   "device_ids": [
    "nubia-pad-se"
   ]
  },
  {
   "id": "2026-12-24-nothing-phone-4c-dec-28-launch",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-24",
   "source": "9to5Google",
   "url": "https://9to5google.com/2026/12/24/nothing-phone-4c-official-teaser-date/",
   "title": "Nothing 官宣 Phone (4c) 12 月 28 日在印度发布",
   "summary": "官方称它是「进入 Nothing 的新起点」，设计更简约，采用高尔夫球纹理后盖；价格与完整配置未公布，也未提大马上市。",
   "device_ids": [],
   "related_ids": [
    "nothing-phone-4b"
   ]
  },
  {
   "id": "2026-12-24-samsung-galaxy-fit4-retail-leak",
   "region": "INTL",
   "category": "watch",
   "kind": "传闻",
   "date": "2026-12-24",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/24/samsung-galaxy-fit-4-price-and-full-specs-leak-through-early-retail-listing/",
   "title": "三星 Galaxy Fit 4 遭零售商提前上架：1.7 英寸屏、237mAh 电池",
   "summary": "阿塞拜疆零售商标价 159.99 马纳特（约 94 美元），列出 1.7 英寸 AMOLED 屏、17.4 克与 5ATM 防水；三星尚未公布。",
   "device_ids": [],
   "related_ids": [
    "samsung-fit3"
   ]
  },
  {
   "id": "2026-12-24-oppo-a7-ultra-china-launch",
   "region": "INTL",
   "category": "phone",
   "kind": "上市",
   "date": "2026-12-24",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/24/oppo-a7-ultra-launches-with-a-12000mah-battery-and-tougher-glass/",
   "title": "OPPO A7 Ultra 在中国发布：12,000mAh 电池，主打耐摔",
   "summary": "配天玑 7400 Max、6.78 英寸 1.5K 屏、80W 快充与 IP69K，零售价 3,099 元起；大马上市时间未公布。",
   "device_ids": [],
   "related_ids": [
    "oppo-a7-pro-max-5g"
   ]
  },
  {
   "id": "2026-12-24-iphone-18-18e-air-2-dummies",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-24",
   "source": "MacRumors",
   "url": "https://www.macrumors.com/2026/12/24/leak-shows-iphone-18-18e-and-air-2-designs/",
   "title": "iPhone 18、18e 与 Air 2 机模同框曝光：两款平价机型外观更接近",
   "summary": "爆料人 Sonny Dickson 的图片显示，iPhone 18 的两颗镜头直接从机背凸起，不再有整块平台；iPhone Air 2 多了第二颗镜头。",
   "device_ids": [],
   "related_ids": [
    "iphone-17"
   ]
  },
  {
   "id": "2026-12-24-samsung-malaysia-fake-whatsapp-groups",
   "region": "MY",
   "category": "phone",
   "kind": "行业",
   "date": "2026-12-24",
   "source": "ProductNation",
   "url": "https://productnation.co/my/32539/samsung-malaysia-fake-whatsapp-group-scam-pUUg/",
   "title": "三星大马提醒：以「做任务领佣金」招揽的 WhatsApp 群是假的",
   "summary": "三星大马表示这类群组与公司无关，可能骗钱或套取个人资料；别打开群里的链接、文件或二维码，有疑问可拨 1800 88 9999，已付款请拨 997。",
   "device_ids": []
  },
  {
   "id": "2026-12-24-ipad-air-11-oled-production",
   "region": "INTL",
   "category": "tablet",
   "kind": "传闻",
   "date": "2026-12-24",
   "source": "MacRumors",
   "url": "https://www.macrumors.com/2026/12/24/oled-displays-for-ipad-air-enter-production/",
   "title": "传 11 英寸 iPad Air 的 OLED 屏已开始量产，新机 2027 上半年推出",
   "summary": "ZDNet Korea 报道，京东方已获苹果批准量产 11 英寸面板，三星预计分担 11 英寸订单并供应全部 13 英寸面板。",
   "device_ids": [],
   "related_ids": [
    "ipad-air-m4-11"
   ]
  },
  {
   "id": "2026-12-24-iphone-20-thinner-magsafe",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-24",
   "source": "MacRumors",
   "url": "https://www.macrumors.com/2026/12/24/iphone-20-thinner-with-bigger-battery-and-magsafe/",
   "title": "传标准版 iPhone 20 更轻薄、电池更大，MagSafe 改为双磁环",
   "summary": "爆料人「定焦数码」称设计仍在工程验证阶段，外观大致沿用 iPhone 18，双磁环可让配件吸得更牢。",
   "device_ids": [],
   "related_ids": [
    "iphone-17"
   ]
  },
  {
   "id": "2026-12-24-nothing-2027-laptop-watch-foldable-tease",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-24",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/412196/nothing-laptop-smartwatch-foldable-2027/",
   "title": "Nothing 宣传片暗示 2027 年推出笔电、智能手表与折叠产品",
   "summary": "线索来自 Ear (note) 的最新宣传影片，官方尚未确认任何一款产品。",
   "device_ids": []
  },
  {
   "id": "2026-12-23-huawei-year-end-deals-end-dates-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-12-23",
   "source": "HUAWEI Malaysia",
   "url": "https://consumer.huawei.com/my/offer/phones/pura90s-pro-max-buy/",
   "title": "华为官网多款年终价改为 12 月 23 日截止",
   "summary": "华为大马官网把 Pura 90s Pro（RM2,999 起）、Pura 90s Pro Max（RM4,499）、Mate X7（RM6,688）、MatePad Air、WATCH GT 7 等优惠的截止日由 12 月 31 日改为 12 月 23 日；WATCH FIT 4 / FIT 5 改至 12 月 30 日，价格暂时不变。",
   "device_ids": [
    "huawei-pura-90s-pro",
    "huawei-pura-90s-pro-max",
    "huawei-mate-x7",
    "matepad-air-2026",
    "huawei-matepad-pro-max",
    "huawei-watch-gt-7",
    "huawei-watch-gt-7-pro",
    "huawei-watch-fit-4",
    "huawei-watch-fit-5"
   ]
  },
  {
   "id": "2026-12-23-vivo-y21-5g-rm1599-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-23",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2609",
   "title": "vivo Y21 5G 官网特价结束，8+256GB 回到 RM1,599",
   "summary": "vivo 大马官网 E-Store：Y21 5G 8+256GB 的 12.12 特价 RM1,199 已结束，恢复 RM1,599；6+128GB 仍标 RM799（划线价 RM899）。",
   "device_ids": [
    "vivo-y21-5g"
   ]
  },
  {
   "id": "2026-12-23-xiaomi-18-pro-max-16gb-1tb-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-12-23",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/12/23/xiaomi-18-pro-max-16gb-1tb-storage-malaysia-price-specs/",
   "title": "Xiaomi 18 Pro Max 16GB+1TB 版在大马开卖，早鸟价 RM6,999",
   "summary": "建议零售价 RM7,999，早鸟回扣 RM1,000，另送 Smart Air Purifier 4 Compact（送完即止）；仅在 Xiaomi Store 与 mi.com 发售。",
   "device_ids": [
    "xiaomi-18-pro-max"
   ]
  },
  {
   "id": "2026-12-23-huawei-happy-new-year-campaign-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-12-23",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/12/23/huawei-freeclip-2-color-play-malaysia-pop-art-open-ear-earbuds/",
   "title": "华为大马新年活动至 1 月 31 日：买指定产品送最高 RM5,585 赠品",
   "summary": "活动由 12 月 22 日至 2027 年 1 月 31 日，涵盖 Pura X Max、WATCH D3、WATCH Air 与 FreeClip 2 Color Play 等；服务月同步进行至 1 月 10 日。",
   "device_ids": [
    "huawei-pura-x-max",
    "huawei-watch-d3",
    "huawei-watch-air",
    "huawei-freeclip-2-color-play"
   ]
  },
  {
   "id": "2026-12-23-nothing-phone-4c-leak",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-23",
   "source": "9to5Google",
   "url": "https://9to5google.com/2026/12/23/nothing-phone-4c-ditches-transparent-design-and-sounds-cheap-in-first-leak/",
   "title": "传 Nothing Phone (4c) 取消透明背板，定位更平价",
   "summary": "曝光图显示它采用普通聚碳酸酯实色后盖、药丸形双摄模组，没有品牌标志性的透明设计和灯效；Nothing 尚未证实。",
   "device_ids": [],
   "related_ids": [
    "nothing-phone-4b"
   ]
  },
  {
   "id": "2026-12-23-samsung-exynos-2700-official",
   "region": "INTL",
   "category": "phone",
   "kind": "行业",
   "date": "2026-12-23",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/412141/samsung-exynos-2700-chipset-officially-announced/",
   "title": "三星发布 Exynos 2700：2nm 制程，GPU 性能提升最多 33%",
   "summary": "10 核 CPU 最高 4.24GHz，三星称能效提升 38%，Xclipse 970 GPU 能效提升 40%；外界预计部分地区的 Galaxy S27 系列会采用。",
   "device_ids": []
  },
  {
   "id": "2026-12-23-soyacincau-awards-2026-best-headphones",
   "region": "MY",
   "category": "earbuds",
   "kind": "评测",
   "date": "2026-12-23",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/12/23/best-headphones-to-buy-2026/",
   "title": "SoyaCincau 2026 年度最佳耳机：Galaxy Buds4 Pro 夺金",
   "summary": "银奖为 Nothing Headphone (1) Pro，铜奖为 AirPods Pro 3；评选看重佩戴、功能、续航与音质，只考虑仍在售的型号。",
   "device_ids": [
    "galaxy-buds4-pro",
    "nothing-headphone-1-pro",
    "airpods-pro-3"
   ]
  },
  {
   "id": "2026-12-23-nothing-deals-extended-10-jan-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-12-23",
   "source": "KLGadgetGuy (Newswav)",
   "url": "https://newswav.com/article/nothing-and-cmf-extend-malaysia-new-year-deals-until-10-january-2027-A2612_GqXE9U",
   "title": "Nothing 与 CMF 大马年终优惠延长至 1 月 10 日，最多减 RM200",
   "summary": "原定 12 月 31 日结束。Phone (4a) RM1,999、Phone (3) RM2,399 起、Phone (4b) RM1,449，Ear (3a) RM349；CMF Buds Neo RM109、Watch 3 Pro RM369。",
   "device_ids": [
    "nothing-phone-4a",
    "nothing-phone-3",
    "nothing-phone-4b",
    "nothing-ear-3a",
    "nothing-cmf-buds-neo",
    "cmf-watch-3-pro"
   ]
  },
  {
   "id": "2026-12-22-vivo-x500-pro-rm5799-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-22",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2743",
   "title": "vivo X500 Pro 官网优惠结束，回到 RM5,799",
   "summary": "vivo 大马官网 E-Store：X500 Pro 12+256GB 由 12 月 11 日起的 RM5,099 调回 RM5,799（划线价 RM5,999）；X500 Pro Max 仍为 RM6,199 起。",
   "device_ids": [
    "vivo-x500-pro"
   ]
  },
  {
   "id": "2026-12-22-huawei-freeclip-2-color-play-my",
   "region": "MY",
   "category": "earbuds",
   "kind": "上市",
   "date": "2026-12-22",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/412083/huawei-freeclip-2-color-play-6-jan-2027/",
   "title": "华为 FreeClip 2 Color Play 撞色版 1 月 6 日在大马推出",
   "summary": "红蓝声学球体配亮黄色充电盒，另有红、蓝、黄装饰夹；大马官网已开放 RM50 订金预售，预购赠品最高值 RM149，售价尚未公布。",
   "device_ids": [
    "huawei-freeclip-2-color-play"
   ]
  },
  {
   "id": "2026-12-22-soyacincau-awards-2026-best-tablets",
   "region": "MY",
   "category": "tablet",
   "kind": "评测",
   "date": "2026-12-22",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/12/22/best-tablets-to-buy-malaysia-2026/",
   "title": "SoyaCincau 2026 年度最佳平板：HONOR Pad 20 Pro 夺金奖",
   "summary": "大马科技媒体 SoyaCincau 年度评选：HONOR Pad 20 Pro（RM2,499）金奖，OLED 版 iPad mini 银奖，Xiaomi Pad 8 Pro 铜奖。",
   "device_ids": [
    "honor-pad-20-pro-paperlike-edition",
    "ipad-mini-2026",
    "xiaomi-pad-8-pro"
   ]
  },
  {
   "id": "2026-12-22-redmi-note-18-china-launch",
   "region": "INTL",
   "category": "phone",
   "kind": "上市",
   "date": "2026-12-22",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/22/redmi-note-18-pro-max-launches-with-10080mah-battery-and-dimensity-7550-ultra/",
   "title": "Redmi Note 18 系列在中国发布，Pro Max 电池达 10,080mAh",
   "summary": "Note 18 Pro Max 配天玑 7550-Ultra、6.83 英寸 1.5K 120Hz AMOLED 与 10,080mAh 电池；Note 18 Pro 为 9,350mAh，1,799 元起；Note 18 配 7 英寸屏幕与 8,888mAh 电池，1,499 元起。大马上市时间未公布。",
   "device_ids": []
  },
  {
   "id": "2026-12-22-ios-27-3-1-security-update",
   "region": "INTL",
   "category": "phone",
   "kind": "系统",
   "date": "2026-12-22",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/412078/ios-27-3-1-out-now-fixes-flaw-attacks/",
   "title": "iOS / iPadOS 27.3.1 推送：修补可能已被利用的漏洞，建议尽快更新",
   "summary": "苹果发布安全更新，修补一个可能已被用于针对特定人士攻击的漏洞，并修复 WebKit 在开启 Private Relay 时仍可能泄露 IP 地址的问题。",
   "device_ids": []
  },
  {
   "id": "2026-12-22-nothing-phone-5a-lite-leak",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-22",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/412105/nothing-phone-5a-lite-leak/",
   "title": "传 Nothing Phone (5a) Lite 将至：配置反而比上一代低",
   "summary": "DevCheck 资料显示它用 6.67 英寸 HD+ 120Hz 屏幕、天玑 6300 Apex、4+128GB 与 5,200mAh 电池，且没有 NFC；外媒推测最早明年 1 月底发布，Nothing 尚未证实。",
   "device_ids": [],
   "related_ids": [
    "nothing-phone-3a-lite"
   ]
  },
  {
   "id": "2026-12-21-samsung-buds-active-galaxy-studio-bluetooth-sig",
   "region": "INTL",
   "category": "earbuds",
   "kind": "传闻",
   "date": "2026-12-21",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/411980/samsung-buds-active-studio-bluetooth/",
   "title": "三星 Galaxy Buds Active 与 Galaxy Studio 头戴耳机通过蓝牙认证",
   "summary": "型号 SM-R545 的 Galaxy Buds Active（IP68 运动耳机）与 SM-U700 的 Galaxy Studio 头戴耳机（支持头部追踪、3.5mm 与 USB-C 有线）已通过蓝牙 SIG 认证，离发布更近一步；售价与上市日期未公布。",
   "device_ids": []
  },
  {
   "id": "2026-12-21-soyacincau-awards-2026-best-phones",
   "region": "MY",
   "category": "phone",
   "kind": "评测",
   "date": "2026-12-21",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/12/21/soyacincau-awards-2026-the-best-phones-of-the-year/",
   "title": "SoyaCincau 2026 年度最佳手机：iPhone 18 Pro Max 夺旗舰金奖",
   "summary": "大马科技媒体 SoyaCincau 年度评选：旗舰组 iPhone 18 Pro Max 金奖、OPPO Find X10 Pro Max 银奖、vivo X500 Pro Max 铜奖；折叠屏组 Galaxy Z Fold8 金奖、OPPO Find N6 银奖、HONOR Magic V6 铜奖。",
   "device_ids": [
    "iphone-18-pro-max",
    "oppo-find-x10-pro-max",
    "vivo-x500-pro-max",
    "galaxy-z-fold8",
    "oppo-find-n6",
    "honor-magic-v6"
   ]
  },
  {
   "id": "2026-12-20-vivo-xfold5-iqoo-z11x-price-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-20",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2536",
   "title": "vivo 官网调价：X Fold5 回到 RM5,999，iQOO Z11x 再降至 RM1,199",
   "summary": "vivo 大马官网 E-Store：X Fold5 16+512GB 由 RM4,999 调至 RM5,999（划线价 RM6,999）；iQOO Z11x 8+128GB 再降至 RM1,199，Z11 8+256GB 标 RM1,599（目前缺货）；Y31s 5G 6+128GB 闪购结束，现价 RM1,099。",
   "device_ids": [
    "vivo-x-fold5",
    "iqoo-z11x-5g",
    "iqoo-z11-5g",
    "vivo-y31s-5g"
   ]
  },
  {
   "id": "2026-12-20-lenovo-new-year-sale-tablets-my",
   "region": "MY",
   "category": "tablet",
   "kind": "优惠",
   "date": "2026-12-20",
   "source": "Lenovo Malaysia",
   "url": "https://www.lenovo.com/my/en/tablets/",
   "title": "联想官网新年优惠：Yoga Tab Plus Gen 2 套装 RM3,699，Tab Plus Gen 2 RM1,929",
   "summary": "联想大马官网 New Year Sale 平板套装结账用 eCoupon NYSALE：Yoga Tab Plus Gen 2 RM3,699、Yoga Tab Gen 2 RM2,659、Idea Tab Pro Gen 2 RM1,999、Tab Plus Gen 2 RM1,929；Legion Tab Gen 5 恢复供货，现价 RM3,599；未注明截止日期。",
   "device_ids": [
    "yoga-tab-plus-gen2",
    "lenovo-yoga-tab-gen2",
    "lenovo-idea-tab-pro-gen2",
    "lenovo-tab-plus-gen2",
    "legion-tab-gen5"
   ]
  },
  {
   "id": "2026-12-20-honor-600-pro-molly-price-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-20",
   "source": "HONOR Malaysia",
   "url": "https://www.honor.com/my/phones/honor-600-pro-molly/buy/",
   "title": "HONOR 600 Pro MOLLY 限量版官网价为 RM3,999",
   "summary": "HONOR 大马官网的 MOLLY 限量版只有 12+512GB 一个版本，现价 RM3,999；RM3,099 / RM3,299 是普通版 HONOR 600 Pro（12+256GB / 12+512GB）的官网价。",
   "device_ids": [
    "honor-600-pro-molly-limited-edition",
    "honor-600-pro"
   ]
  },
  {
   "id": "2026-12-19-iqoo-z11-buds-air-price-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-19",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2638",
   "title": "iQOO Z11 / Z11x 官网降价结束，恢复 RM1,999 / RM1,499 起",
   "summary": "vivo 大马官网 E-Store 的 iQOO Z11 8+256GB 由 RM1,599 回到 RM1,999，Z11x 回到 RM1,499（8+128GB）/ RM1,599（8+256GB）；iQOO Buds Air 现价 RM79（原价 RM129）。",
   "device_ids": [
    "iqoo-z11-5g",
    "iqoo-z11x-5g",
    "iqoo-buds-air"
   ]
  },
  {
   "id": "2026-12-19-oppo-enco-price-my",
   "region": "MY",
   "category": "earbuds",
   "kind": "价格",
   "date": "2026-12-19",
   "source": "OPPO Malaysia Store",
   "url": "https://www.oppo.com/my/audio/",
   "title": "OPPO 官网耳机优惠收窄：Enco Buds3s RM149、Enco Air4 恢复 RM249",
   "summary": "OPPO 大马官网 Enco Buds3s 由 RM129 调为 RM149（划线价 RM249），Enco Air4 的 RM149 优惠价结束，恢复 RM249。",
   "device_ids": [
    "oppo-enco-buds3s",
    "oppo-enco-air4"
   ]
  },
  {
   "id": "2026-12-19-apple-micron-memory-partnership",
   "region": "INTL",
   "category": "phone",
   "kind": "行业",
   "date": "2026-12-19",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/411964/apple-and-micron-enter-partnership-with-us8-5-billion-investment-into-us-made-chips/",
   "title": "苹果与美光扩大合作，约 85 亿美元在美国生产内存",
   "summary": "苹果与美光宣布扩大合作，预计共投入约 85 亿美元，在美光弗吉尼亚州工厂生产苹果首批 LPDDR5X 内存，计划 2028 至 2030 年生产，以减少对涨价中的内存市场的依赖。",
   "device_ids": []
  },
  {
   "id": "2026-12-18-nubia-aquacore-preorder-rm1799-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-18",
   "source": "nubia Malaysia Store",
   "url": "https://mys.nubia.com/products/nubia-neo-5-gt-cooling-edition",
   "title": "nubia Neo 5 GT AquaCore 早鸟价结束，官网预购价调至 RM1,799",
   "summary": "nubia 大马官网商店的 Neo 5 GT 5G AquaCore 液冷版（12+256GB）预购价由早鸟 RM1,699 调为 RM1,799，建议零售价 RM1,985，仍为预购、约 30 天发货。",
   "device_ids": [
    "nubia-neo-5-gt-aquacore-cooling-edition"
   ]
  },
  {
   "id": "2026-12-18-iqoo-16-launch-price-extended-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-12-18",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2787",
   "title": "iQOO 16 / 16s 首发价延长：官网仍卖 RM5,499 / RM2,999 起",
   "summary": "原定 12 月 17 日结束的 vivo 官网首发价在 12 月 18 日仍有效：iQOO 16 RM5,499 起（原价 RM5,799），iQOO 16s RM2,999 起（原价 RM3,199），官网未标新的截止日期。",
   "device_ids": [
    "iqoo-16",
    "iqoo-16s"
   ]
  },
  {
   "id": "2026-12-18-redmi-pad-2-8-256-rm999-my",
   "region": "MY",
   "category": "tablet",
   "kind": "价格",
   "date": "2026-12-18",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/product/redmi-pad-2/buy/",
   "title": "Redmi Pad 2 8+256GB 官网降至 RM999",
   "summary": "mi.com 上 Redmi Pad 2（Wi-Fi）8+256GB 由 RM1,099 降至 RM999（石墨灰仍标 RM1,099），与 4+256GB 同价；4G 版价格不变。",
   "device_ids": [
    "redmi-pad-2"
   ]
  },
  {
   "id": "2026-12-18-galaxy-z-trifold-2-rumour",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-18",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/411918/samsung-galaxy-z-trifold-2-display/",
   "title": "传三星 Galaxy Z TriFold 2 屏幕更大，保留内折设计",
   "summary": "据 The Elec 报道，Galaxy Z TriFold 2 主屏将更宽更矮、尺寸略增，三星放弃 Z 字形折叠方案；背板或用碳纤维或钛金属，计划生产约 4 万台。",
   "device_ids": []
  },
  {
   "id": "2026-12-18-redmi-pad-3-china-launch",
   "region": "INTL",
   "category": "tablet",
   "kind": "上市",
   "date": "2026-12-18",
   "source": "GSMArena",
   "url": "https://www.gsmarena.com/redmi_pad_3_arrives_with_familiar_looks_and_larger_battery_-news-75974.php",
   "title": "Redmi Pad 3 在中国发布：电池升级至 10,000mAh",
   "summary": "Redmi Pad 3 延续 Pad 2 的 11 英寸 2.5K 90Hz 屏和 Helio G100 Ultra，主要升级为 10,000mAh 电池（18W 充电），最高 8+256GB，保留 3.5mm 耳机孔。",
   "device_ids": [],
   "related_ids": [
    "redmi-pad-2"
   ]
  },
  {
   "id": "2026-12-18-nubia-z90-global-date-leak",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-18",
   "source": "GSMArena",
   "url": "https://www.gsmarena.com/nubia_z90_leak_reveals_colors_and_specs_global_launch_date_tipped-news-75957.php",
   "title": "传 nubia Z90 将于 1 月 14 日全球发布",
   "summary": "泄露资料显示 nubia Z90 搭载骁龙 8 Elite Gen 5、200MP 主摄与 64MP 3 倍潜望长焦、7,100mAh 电池、80W 有线 / 50W 无线充电，机身 7.62mm、IP68/IP69。",
   "device_ids": [],
   "related_ids": [
    "nubia-z80-ultra"
   ]
  },
  {
   "id": "2026-12-17-poco-year-end-price-cut-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-17",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/product/poco-f9-pro/buy/",
   "title": "小米官网 POCO 多款再降价：F9 Pro RM2,699 起、F8 Pro RM2,399 起",
   "summary": "12.12 价结束一天后，mi.com 又下调 POCO F9 Pro / F9 Ultra / F8 Pro / F8 Ultra / X8 Pro / X8 Pro Max 等售价，Xiaomi 17T、Pad 8 与 Pad 7 Pro 也降价；官网未标明截止日期。",
   "device_ids": [
    "poco-f9-pro",
    "poco-f9-ultra",
    "poco-f8-pro",
    "poco-f8-ultra",
    "poco-x8-pro",
    "poco-x8-pro-max",
    "poco-x8",
    "poco-x8s",
    "xiaomi-17t",
    "xiaomi-pad-8",
    "xiaomi-pad-7-pro"
   ]
  },
  {
   "id": "2026-12-17-oppo-enco-earbuds-price-my",
   "region": "MY",
   "category": "earbuds",
   "kind": "价格",
   "date": "2026-12-17",
   "source": "OPPO Malaysia",
   "url": "https://www.oppo.com/my/audio/",
   "title": "OPPO 官网耳机降价：Enco Buds3s RM129、Enco Air4 RM149",
   "summary": "OPPO 大马官网 Enco Buds3s 降至 RM129、Enco Air4 降至 RM149（划线价均为 RM249），未标明截止日期。",
   "device_ids": [
    "oppo-enco-buds3s",
    "oppo-enco-air4"
   ]
  },
  {
   "id": "2026-12-17-honor-600-pro-molly-price-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-17",
   "source": "HONOR Malaysia",
   "url": "https://www.honor.com/my/phones/honor-600-pro-molly/buy/",
   "title": "HONOR 600 Pro MOLLY 限量版官网降至 RM3,299，新增 12+256GB RM3,099",
   "summary": "HONOR 大马官网 600 Pro MOLLY 限量版 12+512GB 标价 RM3,299（此前 RM3,999），并新增 12+256GB 版本 RM3,099；结账另可用优惠码减 RM200。",
   "device_ids": [
    "honor-600-pro-molly-limited-edition"
   ]
  },
  {
   "id": "2026-12-17-huawei-pura-x-max-watch-air-my-date",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-12-17",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/411854/huawei-pura-x-max-watch-air-msia-date/",
   "title": "华为 Pura X Max 与 WATCH Air 确定 1 月 6 日在马来西亚发布，现已开放预购",
   "summary": "华为确认 Pura X Max 与 WATCH Air 于 2027 年 1 月 6 日在大马发布；Pura X Max 付订金送最高 RM6,585 礼品，WATCH Air 12 月 17 日至 1 月 5 日预购享 RM100 回扣及赠品，售价尚未公布。",
   "device_ids": [
    "huawei-pura-x-max",
    "huawei-watch-air"
   ]
  },
  {
   "id": "2026-12-17-oneplus-turbo-7-china-launch",
   "region": "INTL",
   "category": "phone",
   "kind": "上市",
   "date": "2026-12-17",
   "source": "GSMArena",
   "url": "https://www.gsmarena.com/oneplus_turbo_7_is_official_with_a_10000mah_battery-news-75960.php",
   "title": "OnePlus Turbo 7 系列在中国发布，标准版配 10,000mAh 电池",
   "summary": "Turbo 7 是一加首款 10,000mAh 电池手机，6.78 英寸 165Hz AMOLED、80W 快充、50MP 主摄 + 8MP 超广角；Turbo 7 Pro 搭载骁龙 8 Gen 5 与 200MP 主摄。",
   "device_ids": []
  },
  {
   "id": "2026-12-16-poco-xiaomi-1212-prices-end-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-16",
   "source": "Xiaomi Malaysia (mi.com)",
   "url": "https://www.mi.com/my/product/poco-f9-pro/buy/",
   "title": "小米官网 12.12 价结束：POCO F9 Pro 回到 RM2,899 起",
   "summary": "mi.com 大马官网的 12.12 价已结束，多款 POCO 与小米机型价格回调：POCO F9 Pro RM2,899 起、POCO F9 Ultra RM3,599 起、POCO X8 Pro RM1,899 起、POCO F8 Ultra RM3,199 起、Xiaomi 17T RM2,199，Xiaomi Pad 7 Pro 与 Pad mini 也回到 RM2,299 / RM2,199 起。",
   "device_ids": [
    "poco-f9-pro",
    "poco-f9-ultra",
    "poco-x8-pro",
    "poco-x8-pro-max",
    "poco-f8-pro",
    "poco-f8-ultra",
    "poco-x8",
    "poco-x8s",
    "poco-c95-pro",
    "poco-c81-pro",
    "poco-c71",
    "xiaomi-17t",
    "xiaomi-pad-8",
    "xiaomi-pad-7-pro",
    "xiaomi-pad-mini",
    "redmi-pad-2-9-7"
   ]
  },
  {
   "id": "2026-12-16-oppo-1212-sale-ends-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-16",
   "source": "OPPO Malaysia Store",
   "url": "https://www.oppo.com/my/store/",
   "title": "OPPO 12.12 Mega Sale 结束：Reno15 Pro 恢复 RM3,299，多款折扣价仍保留",
   "summary": "OPPO 大马官网的 12.12 优惠已到期：Reno15 Pro 回到 RM3,299、Enco Air4 回到 RM249、Enco Buds3s 调至 RM149、Watch S 回到 RM599 起；Find X10 Pro Max（RM6,699）、Reno16 系列、A7 Pro 系列等仍显示 12.12 价，未标明新截止日期。",
   "device_ids": [
    "oppo-reno15-pro-5g",
    "oppo-enco-air4",
    "oppo-enco-buds3s",
    "oppo-watch-s",
    "oppo-find-x10-pro-max",
    "oppo-reno16-5g",
    "oppo-a7-pro-5g",
    "oppo-a7-pro-max-5g"
   ]
  },
  {
   "id": "2026-12-16-samsung-galaxy-ai-paid-plan-pause",
   "region": "INTL",
   "category": "phone",
   "kind": "行业",
   "date": "2026-12-16",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/411693/samsung-pausing-users-pay-galaxy-ai/",
   "title": "传三星暂缓 Galaxy AI 收费计划",
   "summary": "最新 One UI 测试版移除了 Galaxy AI Premium 付费方案的相关字样，外界认为三星可能暂停或取消向用户收取 Galaxy AI 费用。",
   "device_ids": []
  },
  {
   "id": "2026-12-16-iphone-20-pro-esim-only",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-16",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/411680/iphone-20-pro-lineup-physical-sim/",
   "title": "传 iPhone 20 Pro 全系取消实体 SIM 卡槽",
   "summary": "微博爆料称苹果 20 周年的 iPhone 20 Pro 系列将在全球所有地区只支持 eSIM，不再提供实体 SIM 卡槽。",
   "device_ids": []
  },
  {
   "id": "2026-12-15-huawei-year-end-wearables-price-my",
   "region": "MY",
   "category": "earbuds",
   "kind": "优惠",
   "date": "2026-12-15",
   "source": "HUAWEI Malaysia Store",
   "url": "https://consumer.huawei.com/my/offer/audios/freebuds-se-4-anc-buy/",
   "title": "华为官网换上年终价：FreeBuds SE 4 ANC 只要 RM109",
   "summary": "12 月 14 日的限时价结束后，华为大马官网换上新一轮至 12 月 31 日的价格：FreeBuds SE 4 ANC RM109、FreeBuds SE 5 Max RM189、WATCH FIT 4 RM499 起、WATCH FIT 5 RM649、MatePad SE 11 RM949；Band 11 与 Band 11 Pro 恢复原价 RM189 / RM269。",
   "device_ids": [
    "huawei-freebuds-se-4-anc",
    "huawei-freebuds-se-5-max",
    "huawei-watch-fit-4",
    "huawei-watch-fit-4-nfc",
    "huawei-watch-fit-5",
    "huawei-matepad-se-11",
    "huawei-band-11",
    "huawei-band-11-pro"
   ]
  },
  {
   "id": "2026-12-15-xiaomi-wearables-price-cut-my",
   "region": "MY",
   "category": "watch",
   "kind": "价格",
   "date": "2026-12-15",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/product/xiaomi-watch-s5-41mm/buy/",
   "title": "小米官网穿戴降价：Watch S5 41mm RM739、Xiaomi Clip RM559",
   "summary": "mi.com 大马官网下调多款穿戴价格：Xiaomi Watch S5 41mm 降至 RM739（陶瓷白 RM839），Xiaomi Clip 开放式耳机 RM559，REDMI Watch 6 Lite RM219；未注明截止日期。",
   "device_ids": [
    "xiaomi-watch-s5-41mm",
    "xiaomi-clip",
    "redmi-watch-6-lite"
   ]
  },
  {
   "id": "2026-12-15-lenovo-tablets-back-to-rrp-my",
   "region": "MY",
   "category": "tablet",
   "kind": "价格",
   "date": "2026-12-15",
   "source": "Lenovo Malaysia",
   "url": "https://www.lenovo.com/my/en/tablets/",
   "title": "联想 12.12 优惠结束，平板官网恢复原价",
   "summary": "联想大马官网的平板 12.12 优惠已结束：Tab Plus Gen 2 与 Idea Tab Pro Gen 2 回到 RM2,299，Yoga Tab Gen 2 RM2,899，Yoga Tab Plus Gen 2 RM3,999，Legion Tab Gen 5 RM3,399（后两款目前缺货）。",
   "device_ids": [
    "lenovo-tab-plus-gen2",
    "lenovo-idea-tab-pro-gen2",
    "lenovo-yoga-tab-gen2",
    "yoga-tab-plus-gen2",
    "legion-tab-gen5"
   ]
  },
  {
   "id": "2026-12-15-huawei-watch-d3-on-sale-my",
   "region": "MY",
   "category": "watch",
   "kind": "上市",
   "date": "2026-12-15",
   "source": "HUAWEI Malaysia Store",
   "url": "https://consumer.huawei.com/my/offer/Wearables/watch-d3-buy/",
   "title": "华为 WATCH D3 大马开卖，官网售价 RM1,999",
   "summary": "12 月 8 日起订金预售的华为 WATCH D3 于 12 月 15 日在大马正式开卖，华为官网售价 RM1,999（摩卡金复合皮表带、金色复合皮表带、黑色氟橡胶表带同价），购买送 FreeBuds SE 2 等赠品。",
   "device_ids": [
    "huawei-watch-d3"
   ]
  },
  {
   "id": "2026-12-15-ios-27-3-siri-ai",
   "region": "INTL",
   "category": "phone",
   "kind": "系统",
   "date": "2026-12-15",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/411589/apple-ios-ipados-27-3-siri-ai/",
   "title": "iOS / iPadOS 27.3 推送：Siri AI 能处理更复杂的跨应用指令",
   "summary": "iOS 27.3 让 Siri 可一次处理整理邮件、管理照片和控制多个智能家居等复杂请求，并为 iPhone Duo 加入面部解锁等新功能，健康 App 也有改版。",
   "device_ids": [
    "iphone-duo",
    "iphone-18-pro",
    "iphone-18-pro-max",
    "iphone-17"
   ]
  },
  {
   "id": "2026-12-14-sony-inzone-buds-rm699-my",
   "region": "MY",
   "category": "earbuds",
   "kind": "价格",
   "date": "2026-12-14",
   "source": "Sony Malaysia",
   "url": "https://www.sony.com.my/gaming-gear/products/inzone-buds",
   "title": "Sony INZONE Buds 大马官网降至 RM699",
   "summary": "Sony 大马官网把 INZONE Buds 游戏耳机（WF-G700N）标价降至 RM699，原价 RM899；未注明截止日期。",
   "device_ids": [
    "sony-inzone-buds"
   ]
  },
  {
   "id": "2026-12-14-nubia-store-price-adjust-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-14",
   "source": "nubia Malaysia Store",
   "url": "https://mys.nubia.com/",
   "title": "nubia 大马官网商店多款 Neo 与 V80 Max 标价下调",
   "summary": "nubia 大马官网商店现标：Neo 5 GT RM1,799 起、Neo 5 RM1,199、Neo 3 RM899、Neo 3 GT RM1,099 起、V80 Max RM749 起；这些机型目前都显示缺货。",
   "device_ids": [
    "nubia-neo-5-gt",
    "nubia-neo-5-5g",
    "nubia-neo-3-5g",
    "nubia-neo-3-gt",
    "nubia-v80-max"
   ]
  },
  {
   "id": "2026-12-14-oppo-store-removes-older-models-my",
   "region": "MY",
   "category": "phone",
   "kind": "行业",
   "date": "2026-12-14",
   "source": "OPPO Malaysia Store",
   "url": "https://www.oppo.com/my/smartphones/",
   "title": "OPPO 大马官网商店下架 Reno15、Find X9 Pro 等旧款",
   "summary": "OPPO 大马官网商店的 Reno15、Reno15 F、Reno14 Pro、Find X9 Pro、A6x、Pad 3 Pro、Enco X3s 与 OnePlus 15 购买页显示“已下架”，各机型的官网介绍页仍在。",
   "device_ids": [
    "oppo-reno15-5g",
    "oppo-reno15-f-5g",
    "oppo-reno14-pro-5g",
    "oppo-find-x9-pro",
    "oppo-a6x",
    "oppo-pad-3-pro",
    "oppo-enco-x3s",
    "oneplus-15"
   ]
  },
  {
   "id": "2026-12-14-realme-17-ultra-coming-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-12-14",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/12/14/realme-17-ultra-flagship-gaming-phone-coming-soon-malaysia/",
   "title": "realme 17 Ultra 即将登陆大马，官方公布外观",
   "summary": "realme 马来西亚预告首款数字系列 Ultra 机型 realme 17 Ultra，主打游戏，有 Ultra Red 与 Ultra Silver 两色和环形呼吸灯；售价与发布日期未公布。",
   "device_ids": []
  },
  {
   "id": "2026-12-14-apple-iphone-18-18e-q1-2027",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-14",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/411552/apple-iphone-18-18e-macbook-neo-air-q1/",
   "title": "Gurman：iPhone 18 与 iPhone 18e 将在 2027 年第一季度发布",
   "summary": "彭博社 Mark Gurman 称苹果将在 2027 年 3 月前推出 iPhone 18、iPhone 18e 及新款 MacBook，上半年还会推出三款 iPad。",
   "device_ids": []
  },
  {
   "id": "2026-12-14-infinix-festive-deals-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-12-14",
   "source": "Product Nation",
   "url": "https://productnation.co/my/32476/infinix-christmas-gift-deals-malaysia-373M/",
   "title": "Infinix 佳节优惠至 1 月 9 日：GT 50 Pro RM1,899 起，NOTE 60 Ultra RM2,999",
   "summary": "12 月 12 日至 2027 年 1 月 9 日，Infinix 品牌店与 Shopee / TikTok Shop 官方店：NOTE 60 Pro RM1,499 起、NOTE Edge RM1,099、XPAD Edge RM1,499、XPAD 30E RM699 起、GT Watch 5 Pro RM299。",
   "device_ids": [
    "infinix-gt-50-pro",
    "infinix-note-60-ultra",
    "infinix-note-60-pro",
    "infinix-note-edge",
    "infinix-xpad-edge",
    "infinix-xpad-30e",
    "infinix-gtwatch-5-pro"
   ]
  },
  {
   "id": "2026-12-13-iqoo-z11-z11x-price-cut-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-13",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2638",
   "title": "iQOO Z11 与 Z11x 官网降价，Z11x 8+128GB 只要 RM1,199",
   "summary": "vivo 大马官网 E-Store 把 iQOO Z11（8+256GB）降至 RM1,599（划线价 RM1,999），Z11x 8+128GB 降至 RM1,199、8+256GB 标 RM1,399；未注明截止日期。",
   "device_ids": [
    "iqoo-z11-5g",
    "iqoo-z11x-5g"
   ]
  },
  {
   "id": "2026-12-13-vivo-x-fold5-rm4999-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-13",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2536",
   "title": "vivo X Fold5 官网降至 RM4,999",
   "summary": "vivo 大马官网 E-Store 把 X Fold5（16+512GB）标为 RM4,999，划线价 RM6,999，比之前的 RM5,999 再便宜 RM1,000；未注明截止日期。",
   "device_ids": [
    "vivo-x-fold5"
   ]
  },
  {
   "id": "2026-12-13-huawei-watch-gt-6-41mm-rm499-my",
   "region": "MY",
   "category": "watch",
   "kind": "价格",
   "date": "2026-12-13",
   "source": "HUAWEI Malaysia Store",
   "url": "https://consumer.huawei.com/my/wearables/watch-gt6/buy/",
   "title": "华为 WATCH GT 6 41mm 官网低至 RM499",
   "summary": "华为大马官网把 WATCH GT 6 41mm 黑色氟橡胶表带版标为 RM499（棕色复合皮表带 RM599），46mm 仍是 RM549，原价均 RM1,099；未写截止日期。",
   "device_ids": [
    "huawei-watch-gt-6"
   ]
  },
  {
   "id": "2026-12-13-xiaomi-18-pro-max-1tb-teaser-my",
   "region": "MY",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-13",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/12/13/xiaomi-18-pro-max-with-16gb-ram-and-1tb-storage-is-coming-to-malaysia-soon/",
   "title": "小米大马预热 Xiaomi 18 Pro Max 16+1TB 新版本",
   "summary": "Xiaomi Malaysia 以「16+1」暗示将推出 Xiaomi 18 Pro Max 16GB+1TB 版本，目前大马只有 12+256GB / 12+512GB；售价与开卖日期未公布，mi.com 尚未上架。",
   "device_ids": [
    "xiaomi-18-pro-max"
   ]
  },
  {
   "id": "2026-12-12-nubia-neo-5-gt-aquacore-preorder-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-12-12",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/411454/nubia-neo-5-gt-5g-aquacore-cooling/",
   "title": "nubia Neo 5 GT AquaCore 液冷版大马开放预购，官网早鸟价 RM1,699",
   "summary": "Neo 5 GT 新增液冷版，加入压电微泵液冷并保留风扇，规格与标准版相同（Dimensity 7400、12+256GB、6,210mAh）。nubia 官网商店早鸟价 RM1,699（建议零售价 RM1,985），预购至 2027 年 1 月 9 日。",
   "device_ids": [
    "nubia-neo-5-gt-aquacore-cooling-edition",
    "nubia-neo-5-gt"
   ]
  },
  {
   "id": "2026-12-12-huawei-watch-gt-6-promo-my",
   "region": "MY",
   "category": "watch",
   "kind": "优惠",
   "date": "2026-12-12",
   "source": "HUAWEI Store Malaysia",
   "url": "https://consumer.huawei.com/my/offer/Wearables/watch-gt6-buy/",
   "title": "华为 WATCH GT 6 官网限时价 RM549 起",
   "summary": "华为大马官网把 WATCH GT 6 46mm 标为 RM549、41mm 标为 RM599，原价均为 RM1,099；未写截止日期。",
   "device_ids": [
    "huawei-watch-gt-6"
   ]
  },
  {
   "id": "2026-12-12-huawei-matepad-11-5-s-price-my",
   "region": "MY",
   "category": "tablet",
   "kind": "价格",
   "date": "2026-12-12",
   "source": "HUAWEI Store Malaysia",
   "url": "https://consumer.huawei.com/my/offer/tablets/matepad-11-5-s-2026-buy/",
   "title": "华为 MatePad 11.5 S 2026 官网降至 RM1,599",
   "summary": "华为大马官网的 MatePad 11.5 S 2026 柔光版（12+256GB，附键盘）现价 RM1,599，比原价 RM2,199 便宜 RM600；未写截止日期。",
   "device_ids": [
    "huawei-matepad-11-5-s-2026"
   ]
  },
  {
   "id": "2026-12-12-iqoo-buds-air-price-my",
   "region": "MY",
   "category": "earbuds",
   "kind": "价格",
   "date": "2026-12-12",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/products/accessories",
   "title": "iQOO Buds Air 官网降至 RM69",
   "summary": "vivo 大马官网 E-Store 的 iQOO Buds Air 现价 RM69（原价 RM129），比之前的 RM79 再便宜 RM10；未写截止日期。",
   "device_ids": [
    "iqoo-buds-air"
   ]
  },
  {
   "id": "2026-12-11-vivo-x500-pro-rm5099-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-11",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2743?skuId=9701",
   "title": "vivo X500 Pro 官网再降价，12+256GB 只要 RM5,099",
   "summary": "vivo 大马官网 E-Store 把 X500 Pro（12+256GB）标为 RM5,099，划线价 RM5,999，比本周初的 RM5,799 再便宜 RM700；未注明截止日期。",
   "device_ids": [
    "vivo-x500-pro"
   ]
  },
  {
   "id": "2026-12-11-vivo-y-series-1212-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-12-11",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2699?skuId=9659",
   "title": "vivo Y31s 5G 限时 RM999，Y21 5G 8+256GB 降至 RM1,199",
   "summary": "vivo 官网 Flash Deals：Y31s 5G 6+128GB 紫 / 黑两色 RM999（原价 RM1,299），倒计时至 12 月 18 日；12.12 特价 Y21 5G 8+256GB RM1,199（原价 RM1,599）。",
   "device_ids": [
    "vivo-y31s-5g",
    "vivo-y21-5g"
   ]
  },
  {
   "id": "2026-12-11-huawei-wearables-price-my",
   "region": "MY",
   "category": "watch",
   "kind": "价格",
   "date": "2026-12-11",
   "source": "HUAWEI Malaysia Store",
   "url": "https://consumer.huawei.com/my/offer/Wearables/",
   "title": "华为官网穿戴调价：WATCH FIT 4 RM449、Band 11 RM139，GT 6 Pro 回到 RM1,299",
   "summary": "华为大马官网：WATCH FIT 4 降至 RM449（NFC 版 RM499）、WATCH FIT 5 RM599 起、Band 11 RM139、Band 11 Pro RM229；WATCH GT 6 41mm 限时价结束回到 RM1,099，GT 6 Pro 标价 RM1,299 起。",
   "device_ids": [
    "huawei-watch-fit-4",
    "huawei-watch-fit-4-nfc",
    "huawei-watch-fit-5",
    "huawei-band-11",
    "huawei-band-11-pro",
    "huawei-watch-gt-6",
    "huawei-watch-gt6-pro"
   ]
  },
  {
   "id": "2026-12-11-huawei-pura-x-max-presale-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-12-11",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/411396/huawei-pura-x-max-gets-global-launch/",
   "title": "华为 Pura X Max 全球发布，大马官网开放 RM100 订金预售",
   "summary": "书本式折叠屏 Pura X Max 已全球发布，7.7 英寸内屏、5.4 英寸外屏、5,300mAh 电池。华为大马官网已开放 RM100 订金预售（至 2027 年 1 月 6 日），售价尚未公布。",
   "device_ids": [
    "huawei-pura-x-max"
   ]
  },
  {
   "id": "2026-12-11-xiaomi-18-china-launch",
   "region": "INTL",
   "category": "phone",
   "kind": "上市",
   "date": "2026-12-11",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/411373/xiaomi-18-officially-launches-in-china/",
   "title": "小米 18 在中国正式发布，人民币 5,499 元起",
   "summary": "小米 18 搭载骁龙 8 Elite Gen 6、6.4 英寸 LTPO 屏和 7,250mAh 电池，配 2 亿像素主摄与 2 亿像素潜望长焦。中国售价人民币 5,499 元起，国际版尚未公布。",
   "device_ids": []
  },
  {
   "id": "2026-12-10-oppo-find-x10-rebate-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-12-10",
   "source": "OPPO Malaysia Store",
   "url": "https://www.oppo.com/my/product/oppo-find-x10-pro-max.P.P1101241",
   "title": "OPPO Find X10 系列官网降价：Pro Max 回扣 RM300",
   "summary": "OPPO 大马官网 12.12 Mega Sale：Find X10 Pro Max（16+512GB）RM6,699（原价 RM6,999，至 12 月 15 日）；Find X10 降至 RM4,799（12+256GB）/ RM5,299（12+512GB）。",
   "device_ids": [
    "oppo-find-x10-pro-max",
    "oppo-find-x10"
   ]
  },
  {
   "id": "2026-12-10-huawei-matepad-se-11-price-my",
   "region": "MY",
   "category": "tablet",
   "kind": "价格",
   "date": "2026-12-10",
   "source": "HUAWEI Store Malaysia",
   "url": "https://consumer.huawei.com/my/offer/tablets/matepad-se-11-buy/",
   "title": "华为 MatePad SE 11 官网降至 RM899",
   "summary": "华为大马官网 MatePad SE 11（4+128GB Wi-Fi）由 RM949 再降至 RM899（原价 RM1,099），并送 M-Pen lite 手写笔；8+128GB 维持 RM1,199。",
   "device_ids": [
    "huawei-matepad-se-11"
   ]
  },
  {
   "id": "2026-12-09-oppo-1212-exclusive-deals-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-12-09",
   "source": "OPPO Malaysia Store",
   "url": "https://www.oppo.com/my/store/events/12-12-mega-sale-2026",
   "title": "OPPO 官网 12.12 专属优惠：Reno15 Pro 降至 RM2,499",
   "summary": "OPPO 大马官网 12 月 9–15 日 12.12 专属优惠：Reno15 Pro 5G（12+512GB）RM2,499（原价 RM3,299），Watch S 低至 RM499，Enco Buds3s RM129；12 月 12 日晚 8 点另有 Enco Air4 RM122 限量秒杀。",
   "device_ids": [
    "oppo-reno15-pro-5g",
    "oppo-watch-s",
    "oppo-enco-buds3s",
    "oppo-enco-air4"
   ]
  },
  {
   "id": "2026-12-09-nothing-ear-note-launch",
   "region": "INTL",
   "category": "earbuds",
   "kind": "上市",
   "date": "2026-12-09",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/12/09/nothing-ear-note-wireless-earbuds-ai-recorder-notetaker/",
   "title": "Nothing Ear (note) 发布：充电盒兼 AI 录音笔",
   "summary": "Nothing 发布 Ear (note) 无线耳机，充电盒可录下通话与会议并由 AI 整理笔记，售价 199 美元 / 179 英镑；马来西亚上市详情将另行公布。",
   "device_ids": []
  },
  {
   "id": "2026-12-08-vivo-v80-fe-on-sale-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-12-08",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2790",
   "title": "vivo V80 FE 在官网开卖，RM2,399",
   "summary": "vivo 大马官网 E-Store 已可直接下单 vivo V80 FE，6+256GB 售价 RM2,399，有金、绿、黑三色；此前页面显示 Coming Soon，未见官方发布消息。",
   "device_ids": [
    "vivo-v80-fe"
   ]
  },
  {
   "id": "2026-12-08-huawei-watch-d3-presale-my",
   "region": "MY",
   "category": "watch",
   "kind": "上市",
   "date": "2026-12-08",
   "source": "HUAWEI Malaysia",
   "url": "https://consumer.huawei.com/my/offer/Wearables/watch-d3-buy/",
   "title": "华为 WATCH D3 大马官网开放 RM100 订金预售",
   "summary": "华为大马官网上架 WATCH D3 血压手表，12 月 8 日至 15 日付 RM100 订金，12 月 15–31 日付尾款，预计 1 月 6 日前发货；售价尚未公布，未见官方发布消息。",
   "device_ids": [
    "huawei-watch-d3"
   ]
  },
  {
   "id": "2026-12-08-iqoo-15-price-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-08",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2585",
   "title": "iQOO 15 官网售价回到 RM3,999",
   "summary": "vivo 大马官网 E-Store 目前标价 iQOO 15 12+256GB RM3,999，不再显示此前的 RM3,299 优惠价；16+1TB 版本未在官网商店列出。",
   "device_ids": [
    "iqoo-15"
   ]
  },
  {
   "id": "2026-12-08-vivo-y31s-flash-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-12-08",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2699",
   "title": "vivo Y31s 5G 紫色 6+128GB 限时 RM1,099",
   "summary": "vivo 大马官网 E-Store 的 Y31s 5G 6+128GB 紫色降至 RM1,099（原价 RM1,299），限时至 12 月 14 日；黑色仍为 RM1,199。",
   "device_ids": [
    "vivo-y31s-5g"
   ]
  },
  {
   "id": "2026-12-08-huawei-watch-gt-6-price-my",
   "region": "MY",
   "category": "watch",
   "kind": "价格",
   "date": "2026-12-08",
   "source": "HUAWEI Malaysia",
   "url": "https://consumer.huawei.com/my/offer/Wearables/watch-gt6-buy/",
   "title": "华为 WATCH GT 6 41mm 限时 RM599，46mm 恢复 RM1,099",
   "summary": "华为大马官网 WATCH GT 6 41mm 棕色复合皮表带款限时 RM599 至 12 月 10 日，其他 41mm 款 RM899；46mm 优惠结束，回到 RM1,099。",
   "device_ids": [
    "huawei-watch-gt-6"
   ]
  },
  {
   "id": "2026-12-08-iqoo-16-series-launch-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-12-08",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/411198/iqoo-16-series-launches-in-malaysia-retails-from-rm3099/",
   "title": "iQOO 16 / 16s 大马发布，预购价 RM2,999 起",
   "summary": "iQOO 16（骁龙 8 Elite Extreme Gen 6、8,300mAh）与 iQOO 16s（骁龙 8s Gen 4、7,650mAh）12 月 8 日在大马发布，预购期至 12 月 17 日、16 日起发货；vivo 官网 E-Store 预购价 iQOO 16 RM5,499 起（原价 RM5,799），iQOO 16s RM2,999 起（原价 RM3,199），并送 iQOO Buds 等赠品。",
   "device_ids": [
    "iqoo-16",
    "iqoo-16s"
   ]
  },
  {
   "id": "2026-12-08-redmagic-12-pro-promo-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-12-08",
   "source": "REDMAGIC Malaysia",
   "url": "https://my.redmagic.gg/products/redmagic-12-pro",
   "title": "RedMagic 12 Pro 首发优惠回归，减 RM500",
   "summary": "REDMAGIC 大马官方商店 12 月 8–25 日 RedMagic 12 Pro 减 RM500：12+256GB RM3,999、16+512GB RM4,499、16+1TB RM5,399（原价 RM4,499 / RM4,999 / RM5,899）。",
   "device_ids": [
    "redmagic-12-pro"
   ]
  },
  {
   "id": "2026-12-08-samsung-dynamic-island-leak",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-08",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/411209/leakster-shows-samsung-dynamic-island/",
   "title": "爆料：三星在 One UI 9.5 测试类似“灵动岛”的功能",
   "summary": "爆料人 Ice Universe 在 Galaxy S26 Ultra 上展示了从 One UI 9.5 测试版代码中挖出的前摄区域实时活动界面，可同时显示媒体播放和秒表等，左右滑动切换、点击展开。三星尚未官宣。",
   "device_ids": [
    "galaxy-s26-ultra"
   ]
  },
  {
   "id": "2026-12-08-galaxy-a58-design-leak",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-08",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/411168/samsung-galaxy-a58-leak/",
   "title": "Galaxy A58 渲染图曝光：取消按键凸台",
   "summary": "OnLeaks 根据 CAD 文件制作的 Galaxy A58 渲染图显示，整体延续平直边框与竖排药丸形相机模组，但取消了电源键和音量键周围的凸起“Key Island”，边框更厚；最终设计可能有变。",
   "device_ids": []
  },
  {
   "id": "2026-12-07-iqoo-15r-price-up-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-07",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2603",
   "title": "iQOO 15R 官网售价调高至 RM3,199 起",
   "summary": "vivo 大马官网 E-Store 目前标价 iQOO 15R 12+256GB RM3,199、12+512GB RM3,499（暂时缺货），不再显示此前 RM2,499 / RM2,999 的价格；未见官方说明。",
   "device_ids": [
    "iqoo-15r"
   ]
  },
  {
   "id": "2026-12-07-vivo-x500-pro-price-cut-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-12-07",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2744",
   "title": "vivo X500 Pro 与 X500 Pro Max 官网降价 RM200",
   "summary": "vivo 大马官网：X500 Pro 12+256GB RM5,799（原 RM5,999）；X500 Pro Max RM6,199（12+256GB）/ RM6,799（12+512GB），原价 RM6,399 / RM6,999。截止日期未注明，X500 标准版价格不变。",
   "device_ids": [
    "vivo-x500-pro",
    "vivo-x500-pro-max"
   ]
  },
  {
   "id": "2026-12-07-sony-linkbuds-price-cut-my",
   "region": "MY",
   "category": "earbuds",
   "kind": "优惠",
   "date": "2026-12-07",
   "source": "Sony Malaysia",
   "url": "https://www.sony.com.my/headphones/products/linkbuds-fit",
   "title": "Sony LinkBuds Fit 降至 RM499、LinkBuds Open 降至 RM599",
   "summary": "Sony 大马官网商店：LinkBuds Fit 现价 RM499、LinkBuds Open 现价 RM599，原价均为 RM999；截止日期未注明。",
   "device_ids": [
    "sony-linkbuds-fit",
    "sony-linkbuds-open"
   ]
  },
  {
   "id": "2026-12-07-nubia-neo-5-max-price-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-07",
   "source": "nubia Malaysia Store",
   "url": "https://mys.nubia.com/products/nubia-neo-5-max",
   "title": "nubia Neo 5 Max 官网商店售价 RM1,399 起",
   "summary": "nubia 大马官网商店现售 Neo 5 Max 8+256GB RM1,399、8+512GB RM1,599，比此前记录的 RM1,599 / RM1,799 各低 RM200。",
   "device_ids": [
    "nubia-neo-5-max"
   ]
  },
  {
   "id": "2026-12-07-realme-12-12-sale-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-12-07",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/12/07/realme-12-12-sale-smartphones-accessories-2026/",
   "title": "realme 12.12 大促：Shopee、Lazada、TikTok Shop 最高 60% 折扣",
   "summary": "realme 大马 12.12 期间在三大平台促销（价格含平台优惠券）：Shopee 12 月 9–12 日 P4x RM781、16 Pro+ 8+256GB RM2,299；Lazada 12 月 8 日晚 8 点至 14 日 P4 Power 5G RM1,799、16 Pro 12+512GB RM2,049；TikTok Shop 至 12 月 12 日 P4 Lite RM499、Note 80 RM579。",
   "device_ids": [
    "realme-p4x",
    "realme-16-pro-plus",
    "realme-c100-5g",
    "realme-p4-power-5g",
    "realme-16-pro-5g",
    "realme-c100i",
    "realme-p4-lite",
    "realme-note-80"
   ]
  },
  {
   "id": "2026-12-07-xiaomi-18-china-launch",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-07",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/411022/xiaomi-18-launch-china/",
   "title": "Xiaomi 18 本周在中国发布，配双 2 亿像素徕卡镜头",
   "summary": "小米确认标准版 Xiaomi 18 将于本周在中国发布，搭载两颗 2 亿像素徕卡相机；国际版上市时间尚未公布。",
   "device_ids": []
  },
  {
   "id": "2026-12-06-nothing-year-end-deals-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-12-06",
   "source": "ProductNation",
   "url": "https://productnation.co/my/32403/nothing-phone-4a-cmf-year-end-deals-malaysia-K7yr/",
   "title": "Nothing 大马年终优惠至 12 月 31 日：Phone (4a) RM1,999、Phone (3) RM2,399 起",
   "summary": "Nothing 与 CMF 年终优惠从 12 月 1 日起在官网进行至 12 月 31 日：Phone (4a) RM1,999（原价 RM2,199）、Phone (4b) RM1,449、Phone (3) RM2,399 起，Ear (3)、Headphone (1) Pro 等耳机同步降价；手机优惠不适用于 Shopee、Lazada 和 TikTok Shop。",
   "device_ids": [
    "nothing-phone-4a",
    "nothing-phone-4b",
    "nothing-phone-3",
    "nothing-phone-3a",
    "nothing-phone-3a-lite",
    "nothing-ear-3",
    "nothing-headphone-1-pro"
   ]
  },
  {
   "id": "2026-12-06-vivo-x-fold6-rebate-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-12-06",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/12/06/vivo-x-fold-6-malaysia-launch-price-specs/",
   "title": "vivo X Fold6 大马推 RM400 现金回扣，折后 RM8,299",
   "summary": "据 SoyaCincau，vivo X Fold6（12+512GB）在 RM8,699 售价之外提供 RM400 现金回扣，并送价值 RM3,760 的创作者礼包和 3 个月 Google AI Pro；vivo 官网标价仍为 RM8,699。",
   "device_ids": [
    "vivo-x-fold6"
   ]
  },
  {
   "id": "2026-12-06-tecno-future-lens-concepts",
   "region": "INTL",
   "category": "phone",
   "kind": "行业",
   "date": "2026-12-06",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/410958/tecno-smartphone-photography-concepts/",
   "title": "Tecno 展示概念相机：一颗 200MP 传感器配三支可旋转镜头",
   "summary": "Tecno 在 Future Lens 活动上展示三款影像概念，其中「单传感器全焦段」方案用一颗 200MP 1/1.56 英寸传感器，配 15mm、23mm、70mm 三支镜头，由压电马达旋转切换。",
   "device_ids": []
  },
  {
   "id": "2026-12-06-galaxy-s27-february-launch",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-06",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/410965/samsung-galaxy-s27-series-february-2027/",
   "title": "传 Galaxy S27 系列 2027 年 2 月发布、月底开卖",
   "summary": "据希腊媒体 Techmaniacs，S27 系列四款新机 2 月发布；S27 Ultra 传用 6.9 英寸屏、骁龙 8 Elite Extreme Gen 6、5,700mAh 电池与 60W 快充，主摄 200MP。",
   "device_ids": []
  },
  {
   "id": "2026-12-05-oppo-watch-5-on-sale-my",
   "region": "MY",
   "category": "watch",
   "kind": "上市",
   "date": "2026-12-05",
   "source": "OPPO Malaysia Store",
   "url": "https://www.oppo.com/my/product/oppo-watch-5.P.P1101405",
   "title": "OPPO Watch 5 今天在大马开卖，官网售价 RM599 起",
   "summary": "盲订结束后，OPPO Watch 5 于 12 月 5 日在 OPPO 大马官网开卖：薄荷绿、酷黑 RM599，珠光工艺的闪耀紫 RM699，首卖送 Pingu 限量保温杯（价值 RM159）。",
   "device_ids": [
    "oppo-watch-5"
   ]
  },
  {
   "id": "2026-12-05-vivo-v80-fe-listed-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-12-05",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2790",
   "title": "vivo V80 FE 悄悄上架大马官网，显示 Coming Soon",
   "summary": "vivo 官网 E-Store 已出现 V80 FE 页面，列出 6+256GB 版本与金、绿、黑三色，但尚未标价、图片为 Coming Soon；目前未见 vivo 大马官方发布消息，售价与开卖日期待公布。",
   "device_ids": [
    "vivo-v80-fe"
   ]
  },
  {
   "id": "2026-12-05-vivo-y31s-price-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-05",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2699",
   "title": "vivo Y31s 5G 6+128GB 闪购价结束，官网回到 RM1,199",
   "summary": "vivo 官网 E-Store 上 Y31s 5G 6+128GB 的 RM939 闪购价已结束，现为 RM1,199（原价 RM1,299）；6+256GB RM1,299、8+256GB RM1,499 不变。",
   "device_ids": [
    "vivo-y31s-5g"
   ]
  },
  {
   "id": "2026-12-05-huawei-matepad-pura-promo-my",
   "region": "MY",
   "category": "tablet",
   "kind": "优惠",
   "date": "2026-12-05",
   "source": "HUAWEI Malaysia Store",
   "url": "https://consumer.huawei.com/my/offer/tablets/",
   "title": "华为官网年底优惠：MatePad 11.5 PaperMatte 降至 RM1,599，多款优惠至 12 月 31 日",
   "summary": "华为大马官网 MatePad 11.5 (2025) PaperMatte 版限时 RM1,599（原价 RM1,899）；Pura 90s Pro 12+256GB RM2,999、12+512GB RM3,299；官网显示 nova 16s 系列、Mate X7、MatePad 与多款手表耳机优惠至 12 月 31 日，Watch Fit 4 至 12 月 10 日。",
   "device_ids": [
    "huawei-matepad-11-5-2025-papermatte-edition",
    "huawei-pura-90s-pro",
    "huawei-nova-16s",
    "huawei-mate-x7",
    "huawei-watch-fit-4"
   ]
  },
  {
   "id": "2026-12-05-redmagic-astra-2-price-down-my",
   "region": "MY",
   "category": "tablet",
   "kind": "价格",
   "date": "2026-12-05",
   "source": "REDMAGIC Malaysia",
   "url": "https://my.redmagic.gg/products/redmagic-astra-2-gaming-tablet",
   "title": "REDMAGIC Astra 2 官网价回落 RM300：RM3,599 起",
   "summary": "12 月 4 日刚涨价的 REDMAGIC Astra 2 游戏平板，大马官网又回到 12+256GB RM3,599、16+512GB RM4,399（划线价 RM4,599 / RM5,399）。",
   "device_ids": [
    "redmagic-astra-2"
   ]
  },
  {
   "id": "2026-12-05-huawei-dec-10-global-launch",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-05",
   "source": "Huawei Central",
   "url": "https://www.huaweicentral.com/huawei-global-foldable-mobile-launch-december-10/amp/",
   "title": "华为 12 月 10 日伊斯坦布尔全球发布会：Pura X Max、Watch Air、FreeBuds 7 等八款新品",
   "summary": "华为将于 12 月 10 日在伊斯坦布尔举行全球新品发布会，预计推出宽折叠 Pura X Max、6.9mm 超薄 Watch Air 与 FreeBuds 7 等八款产品；海外售价与大马上市安排尚未公布。",
   "device_ids": []
  },
  {
   "id": "2026-12-05-nothing-ear-note-dec-8",
   "region": "INTL",
   "category": "earbuds",
   "kind": "传闻",
   "date": "2026-12-05",
   "source": "9to5Google",
   "url": "https://9to5google.com/2026/11/24/nothing-ear-note-ai-recorder-teaser/",
   "title": "Nothing Ear (note) 12 月 8 日发布：充电盒可录会议的 AI 笔记耳机",
   "summary": "Nothing 确认 12 月 8 日发布 Ear (note)，铝制充电盒带 TALK / RECORD 实体键，耳机录通话、充电盒麦克风录现场会议并由 AI 整理笔记；售价、发售市场尚未公布，可能另有订阅服务。",
   "device_ids": []
  },
  {
   "id": "2026-12-05-honor-x10-note-phablet",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-05",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/05/honor-x10-note-7-5-inch-phablet-8800mah-battery-specs-image-leak/",
   "title": "传 HONOR 新 X 系列手机 X10 Note 配 7.5 英寸大屏与 8,800mAh 电池",
   "summary": "规格与图片外泄，显示 HONOR 下一款 X 系列机型可能是 7.5 英寸大屏手机，电池 8,800mAh。",
   "device_ids": []
  },
  {
   "id": "2026-12-04-honor-magic9-pro-max-on-sale-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-12-04",
   "source": "HONOR Malaysia",
   "url": "https://www.honor.com/my/phones/honor-magic9-pro-max/buy/",
   "title": "HONOR Magic9 Pro Max 今起开卖，官网 RM300 回扣码仍可用",
   "summary": "HONOR Magic9 Pro Max 12 月 4 日起在大马开卖，官网标价 RM5,999（12+512GB），结账输入 RM300 回扣码后为 RM5,699，官网未写截止日期，并附送保护壳与延长保修等赠品。",
   "device_ids": [
    "honor-magic9-pro-max"
   ]
  },
  {
   "id": "2026-12-04-redmagic-astra-2-price-up-my",
   "region": "MY",
   "category": "tablet",
   "kind": "价格",
   "date": "2026-12-04",
   "source": "REDMAGIC Malaysia",
   "url": "https://my.redmagic.gg/products/redmagic-astra-2-gaming-tablet",
   "title": "REDMAGIC Astra 2 官网涨价 RM300：RM3,899 起",
   "summary": "REDMAGIC 大马官网把 Astra 2 游戏平板 12+256GB 从 RM3,599 调至 RM3,899，16+512GB 从 RM4,399 调至 RM4,699，划线价仍为 RM4,599 / RM5,399。",
   "device_ids": [
    "redmagic-astra-2"
   ]
  },
  {
   "id": "2026-12-04-galaxy-s27-privacy-display",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-04",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/410859/samsung-galaxy-s27-pro-privacy-display/",
   "title": "传 Galaxy S27 Pro 与 S27 Ultra 都有防窥屏，但 Ultra 用新一代",
   "summary": "爆料者称 Galaxy S27 Pro 将沿用 S26 Ultra 的防窥屏技术，S27 Ultra 则改用新一代方案，以改善开启后画面发灰、亮度下降等问题。",
   "device_ids": []
  },
  {
   "id": "2026-12-04-realme-17-ultra-sd8gen5",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-12-04",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/12/04/realme-17-ultra-is-getting-snapdragon-8-gen-5-12gb-ram-onboard/",
   "title": "传 realme 17 Ultra 搭载骁龙 8 Gen 5、12GB 内存",
   "summary": "跑分资料显示 realme 17 Ultra 将使用骁龙 8 Gen 5 芯片并配 12GB 内存。",
   "device_ids": []
  },
  {
   "id": "2026-12-03-xiaomi-18-revealed",
   "region": "INTL",
   "category": "phone",
   "kind": "上市",
   "date": "2026-12-03",
   "source": "Android Central",
   "url": "https://www.androidcentral.com/phones/xiaomi/xiaomi-18-revealed-with-camera-specs-to-match-the-pro-minus-the-rear-screen",
   "title": "小米 18 标准版亮相：相机规格向 Pro 看齐，取消背屏",
   "summary": "小米 12 月 3 日公布小米 18 标准版，据报道配 2 亿像素主摄、取消 Pro 的背部副屏；12 月在中国发布，更多市场预计明年上市。",
   "device_ids": []
  },
  {
   "id": "2026-12-03-xiaomi-pad-8-pro-price-up-my",
   "region": "MY",
   "category": "tablet",
   "kind": "价格",
   "date": "2026-12-03",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/product/xiaomi-pad-8-pro/buy/",
   "title": "小米 Pad 8 Pro 12+512GB 官网涨至 RM3,299",
   "summary": "mi.com 大马官网把 Xiaomi Pad 8 Pro 12+512GB 标价从 RM2,999 调至 RM3,299（目前缺货）；8+256GB 仍为 RM2,699（划线 RM2,799）。",
   "device_ids": [
    "xiaomi-pad-8-pro"
   ]
  },
  {
   "id": "2026-12-03-vivo-iqoo-prices-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-03",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2730",
   "title": "vivo 官网调价：V80 Lite 8+256GB 降至 RM1,899，Y21 5G 高配恢复原价",
   "summary": "vivo 大马 E-Store：V80 Lite 8+256GB 降至 RM1,899（原价 RM1,999）；iQOO Z11 8+256GB 现价 RM1,979（原价 RM1,999）；Y21 5G 8+256GB 优惠结束，回到 RM1,599。",
   "device_ids": [
    "vivo-v80-lite-5g",
    "iqoo-z11-5g",
    "vivo-y21-5g"
   ]
  },
  {
   "id": "2026-12-03-sony-wf-1000xm5-deal-my",
   "region": "MY",
   "category": "earbuds",
   "kind": "优惠",
   "date": "2026-12-03",
   "source": "Sony Malaysia",
   "url": "https://www.sony.com.my/headphones/products/wf-1000xm5",
   "title": "Sony WF-1000XM5 官网降至 RM699，WF-C510 RM209",
   "summary": "Sony 大马官网 WF-1000XM5 现售 RM699（原价 RM1,399），WF-C510 现售 RM209（原价 RM299），未注明截止日期。",
   "device_ids": [
    "sony-wf-1000xm5",
    "sony-wf-c510"
   ]
  },
  {
   "id": "2026-12-03-galaxy-watch8-one-ui-9-watch",
   "region": "INTL",
   "category": "watch",
   "kind": "系统",
   "date": "2026-12-03",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/410803/samsung-galaxy-watch8-one-ui-9-watch/",
   "title": "Galaxy Watch8 系列开始推送 One UI 9 Watch，新增 Vitals 等健康功能",
   "summary": "三星开始为 Galaxy Watch8 系列推送 One UI 9 Watch，旧款手表也能用上 Vitals 夜间五项指标监测、心脏健康评分、每日心肺负荷和体能指数等新健康功能。",
   "device_ids": [
    "samsung-galaxy-watch8"
   ]
  },
  {
   "id": "2026-12-03-iphone-duo-parts-shortage",
   "region": "INTL",
   "category": "phone",
   "kind": "行业",
   "date": "2026-12-03",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/410795/apple-iphone-duo-parts-shortage/",
   "title": "传苹果 iPhone Duo 维修零件短缺，屏幕备件吃紧",
   "summary": "据彭博社 Mark Gurman，受铰链导致的屏幕问题影响，苹果 iPhone Duo 的屏幕等维修零件出现短缺，门店可为用户订购零件、请其等候或直接换新机，苹果称问题将很快解决。",
   "device_ids": [
    "iphone-duo"
   ]
  },
  {
   "id": "2026-12-02-honor-year-end-special-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-12-02",
   "source": "HONOR Malaysia",
   "url": "https://www.honor.com/my/phones/honor-magic-v6/buy/",
   "title": "HONOR 官网年底限时特价：Magic V6 减 RM700，至 12 月 31 日",
   "summary": "HONOR 大马官网新一轮「Limited Time Special」至 12 月 31 日：Magic V6 RM6,999 起（减 RM700）、500 Smart 5G RM999、Pad X9a LTE RM1,199、Pad 10 RM1,899 起、Watch 5 RM499，多款耳机手表同步降价。",
   "device_ids": [
    "honor-magic-v6",
    "honor-500-smart-5g",
    "honor-pad-x9a",
    "honor-pad-10",
    "honor-watch-5",
    "honor-watch-fit"
   ]
  },
  {
   "id": "2026-12-02-oppo-1212-mega-sale-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-12-02",
   "source": "OPPO Malaysia Store",
   "url": "https://www.oppo.com/my/store/",
   "title": "OPPO 官网 12.12 Mega Sale 开跑（至 12 月 15 日）：Reno16 RM2,399 起",
   "summary": "OPPO 大马官网 12.12 Mega Sale 于 12 月 1–15 日举行：Reno16 5G RM2,399 起、Reno16 F RM1,799 起、A7 Pro 5G RM1,599 起、Pad 3 柔光版 RM1,599，Watch X3、Enco Clip2 等也有折扣。",
   "device_ids": [
    "oppo-reno16-5g",
    "oppo-reno16-f-5g",
    "oppo-a7-pro-5g",
    "oppo-pad-3-matte-display-edition",
    "oppo-watch-x3",
    "oppo-enco-clip2-open-earbuds"
   ]
  },
  {
   "id": "2026-12-02-poco-price-cuts-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-02",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/product/poco-f8-pro/buy/",
   "title": "POCO 官网大降价：F8 Pro RM2,399 起、F9 Ultra RM3,399 起",
   "summary": "小米大马官网 POCO 全线下调：F8 Pro RM2,399 起、F8 Ultra RM2,999 起、F9 Pro RM2,699 起、F9 Ultra RM3,399 起、X8 Pro RM1,799 起、X8 RM1,499 起；Xiaomi Pad 7 Pro、Pad 8、Pad mini 与 17T 也降价，未标明截止日期。",
   "device_ids": [
    "poco-f8-pro",
    "poco-f8-ultra",
    "poco-f9-pro",
    "poco-f9-ultra",
    "poco-x8-pro",
    "poco-x8",
    "xiaomi-pad-7-pro",
    "xiaomi-17t"
   ]
  },
  {
   "id": "2026-12-02-redmi-pad-2-9-7-price-up-my",
   "region": "MY",
   "category": "tablet",
   "kind": "价格",
   "date": "2026-12-02",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/product/redmi-pad-2-9-7-inch/buy/",
   "title": "Redmi Pad 2 9.7 英寸官网涨价：Wi-Fi 版 RM599 起",
   "summary": "小米大马官网 Redmi Pad 2 9.7 英寸售价上调：Wi-Fi 版 4+64GB RM599、4+128GB RM749，4G 版 RM699 / RM849（此前 RM569–RM699）。",
   "device_ids": [
    "redmi-pad-2-9-7"
   ]
  },
  {
   "id": "2026-12-02-sony-mdr-3r-reprice-my",
   "region": "MY",
   "category": "earbuds",
   "kind": "价格",
   "date": "2026-12-02",
   "source": "Sony Store Malaysia",
   "url": "https://store.sony.com.my/products/mdr-3r",
   "title": "Sony MDR-3R 官网改价：银色 RM299、黑色 RM399",
   "summary": "Sony 大马官网 12 月 2 日更新 MDR-3R 有线耳机标价：银色 RM299、黑色 RM399（此前标 RM259），仍显示 Notify Me，尚未开卖。",
   "device_ids": [
    "sony-mdr-3r"
   ]
  },
  {
   "id": "2026-12-01-lenovo-tab-one-listed-my",
   "region": "MY",
   "category": "tablet",
   "kind": "上市",
   "date": "2026-12-01",
   "source": "Lenovo Malaysia",
   "url": "https://www.lenovo.com/my/en/p/tablets/android-tablets/lenovo-tab-series/lenovo-tab-one/len103l0027",
   "title": "联想 Tab One 上架大马官网，显示 Coming Soon",
   "summary": "联想大马官网已上架 8.7 英寸 Tab One（Helio G85、4+64GB、5100mAh、Dolby Atmos 双扬声器），目前显示 Coming Soon，未标价；未见官方发布消息。",
   "device_ids": [
    "lenovo-tab-one"
   ]
  },
  {
   "id": "2026-12-01-honor-promos-ended-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-01",
   "source": "HONOR Malaysia",
   "url": "https://www.honor.com/my/phones/honor-magic-v6/buy/",
   "title": "HONOR 官网 11 月限时价结束：Magic V6 回到 RM7,699",
   "summary": "11 月 30 日后 HONOR 大马官网恢复原价：Magic V6 RM7,699 / RM8,899、Magic V5 RM6,999、Pad 10 RM1,999 起、500 Smart RM1,299、Band 10 RM199、Watch 5 RM599。",
   "device_ids": [
    "honor-magic-v6",
    "honor-magic-v5",
    "honor-pad-10",
    "honor-500-smart-5g",
    "honor-band-10",
    "honor-watch-5"
   ]
  },
  {
   "id": "2026-12-01-oppo-promos-ended-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-01",
   "source": "OPPO Malaysia Store",
   "url": "https://www.oppo.com/my/product/oppo-reno16-5g.P.P1100967",
   "title": "OPPO 官网黑五价结束：Reno16 回到 RM2,699 起",
   "summary": "OPPO 大马官网恢复原价：Reno16 5G RM2,699 起、Reno16 F RM1,999 起、A7 Pro 5G RM1,699 起、Reno15 Pro RM3,299，Enco Buds3s 回到 RM249。",
   "device_ids": [
    "oppo-reno16-5g",
    "oppo-reno16-f-5g",
    "oppo-a7-pro-5g",
    "oppo-reno15-pro-5g",
    "oppo-enco-buds3s"
   ]
  },
  {
   "id": "2026-12-01-vivo-x-promos-ended-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-01",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/products/phone",
   "title": "vivo X 系列官网优惠结束：X500 Pro Max 回到 RM6,399",
   "summary": "vivo 大马官网恢复原价：X500 Pro Max RM6,399 / RM6,999、X500 Pro RM5,999、X300 Ultra RM6,799 / RM7,799、X Fold6 RM8,699。",
   "device_ids": [
    "vivo-x500-pro-max",
    "vivo-x500-pro",
    "vivo-x300-ultra",
    "vivo-x-fold6"
   ]
  },
  {
   "id": "2026-12-01-huawei-pura-90s-pro-price-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-01",
   "source": "HUAWEI Malaysia",
   "url": "https://consumer.huawei.com/my/phones/",
   "title": "华为 Pura 90s Pro 官网降至 RM2,999；MatePad 优惠部分结束",
   "summary": "华为大马官网 Pura 90s Pro 现价 RM2,999（划线 RM3,699）；MatePad 11.5 S、MatePad 12 X、MatePad mini 柔光版恢复原价，Mate X7 等优惠则延续。",
   "device_ids": [
    "huawei-pura-90s-pro",
    "huawei-matepad-11-5-s-2026",
    "huawei-matepad-12-x-papermatte-edition",
    "huawei-matepad-mini-papermatte-edition",
    "huawei-mate-x7"
   ]
  },
  {
   "id": "2026-12-01-poco-prices-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-12-01",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/product/poco-f9-pro/buy/",
   "title": "POCO F9 Pro 降至 RM2,899；多款 POCO / 小米优惠结束",
   "summary": "mi.com 上 POCO F9 Pro 现价 RM2,899 起、POCO F8 Ultra RM3,199 起；POCO F8 Pro、X8、C95 Pro、Xiaomi Pad 8 等优惠结束，价格回升。",
   "device_ids": [
    "poco-f9-pro",
    "poco-f8-ultra",
    "poco-f8-pro",
    "poco-x8",
    "poco-c95-pro",
    "xiaomi-pad-8"
   ]
  },
  {
   "id": "2026-12-01-samsung-foldables-deal-extended-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-12-01",
   "source": "Samsung Malaysia",
   "url": "https://www.samsung.com/my/smartphones/all-smartphones/",
   "title": "三星 Z Fold8 / Flip8 黑五优惠价延续",
   "summary": "11 月 30 日后三星大马官网仍以优惠价销售：Galaxy Z Fold8 RM6,799 起、Z Fold8 Ultra RM7,599 起、Z Flip8 RM4,899 起，新的截止日期未公布。",
   "device_ids": [
    "galaxy-z-fold8",
    "samsung-galaxy-z-fold8-ultra",
    "galaxy-z-flip8"
   ]
  },
  {
   "id": "2026-12-01-lenovo-cyber-monday-ended-my",
   "region": "MY",
   "category": "tablet",
   "kind": "价格",
   "date": "2026-12-01",
   "source": "Lenovo Malaysia",
   "url": "https://www.lenovo.com/my/en/tablets/",
   "title": "联想平板 Cyber Monday 价结束，各款回升 RM100",
   "summary": "联想大马官网现价：Idea Tab Pro Gen 2 RM1,949、Tab Plus Gen 2 RM1,929、Yoga Tab Gen 2 RM2,659、Yoga Tab Plus Gen 2 RM3,699、Legion Tab Gen 5 RM3,279。",
   "device_ids": [
    "lenovo-idea-tab-pro-gen2",
    "lenovo-tab-plus-gen2",
    "lenovo-yoga-tab-gen2",
    "yoga-tab-plus-gen2",
    "legion-tab-gen5"
   ]
  },
  {
   "id": "2026-12-01-apple-red-collection-my",
   "region": "MY",
   "category": "watch",
   "kind": "上市",
   "date": "2026-12-01",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/410624/apple-new-red-lineup-homepod-mini-2/",
   "title": "苹果推出 (RED) 系列：Watch Series 12 钛金属 (RED) RM3,299 起",
   "summary": "为纪念与 (RED) 合作 20 周年，苹果在大马推出 (RED) 版 Apple Watch Series 12（仅 42/46mm 钛金属，RM3,299 起）、AirPods Max 2（RM2,299）、附腕带的 AirPods Pro 3（RM1,099 起）等，规格与原版相同。",
   "device_ids": [
    "apple-watch-series-12",
    "airpods-pro-3"
   ]
  },
  {
   "id": "2026-11-30-lenovo-idea-tab-pro-gen2-price-my",
   "region": "MY",
   "category": "tablet",
   "kind": "价格",
   "date": "2026-11-30",
   "source": "Lenovo Malaysia",
   "url": "https://www.lenovo.com/my/en/tablets/",
   "title": "联想 Idea Tab Pro Gen 2 官网再降：Cyber Monday 套装 RM1,849 起",
   "summary": "联想大马官网 Cyber Monday 价：Idea Tab Pro Gen 2 入门套装 RM1,849（此前 RM1,949，标价 RM2,299）、高配套装 RM2,459（此前 RM2,559），均含二合一键盘与 Tab Pen Plus。",
   "device_ids": [
    "lenovo-idea-tab-pro-gen2"
   ]
  },
  {
   "id": "2026-11-30-xiaomi-watch-s5-price-my",
   "region": "MY",
   "category": "watch",
   "kind": "价格",
   "date": "2026-11-30",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/product/xiaomi-watch-s5-46mm/buy/",
   "title": "Xiaomi Watch S5 46mm 黑 / 银色降至 RM659",
   "summary": "mi.com 上 Xiaomi Watch S5（46mm）黑色与银色现价 RM659（划线 RM799），陶瓷蓝与丛林绿仍为 RM719（划线 RM899）。",
   "device_ids": [
    "xiaomi-watch-s5"
   ]
  },
  {
   "id": "2026-11-30-huawei-promos-end-my",
   "region": "MY",
   "category": "watch",
   "kind": "优惠",
   "date": "2026-11-30",
   "source": "HUAWEI Malaysia",
   "url": "https://consumer.huawei.com/my/",
   "title": "华为官网多款平板、耳机、手表优惠今天（11 月 30 日）截止",
   "summary": "华为大马官网 Mate X7 RM6,688、MatePad Mini RM1,999、WATCH D2 RM1,499、WATCH GT Runner 2 RM1,099、FreeClip RM459 等优惠价均标明 11 月 30 日结束，之后恢复原价。",
   "device_ids": [
    "huawei-mate-x7",
    "huawei-matepad-mini-papermatte-edition",
    "huawei-watch-d2",
    "huawei-watch-gt-runner-2",
    "huawei-freeclip",
    "huawei-matepad-11-5-s-2026"
   ]
  },
  {
   "id": "2026-11-30-honor-promos-end-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-11-30",
   "source": "HONOR Malaysia",
   "url": "https://www.honor.com/my/phones/honor-magic-v5/buy/",
   "title": "荣耀官网限时价今天截止：Magic V5 RM4,999、Magic V6 RM6,999 起",
   "summary": "荣耀大马官网限时价 11 月 30 日结束：Magic V5 RM4,999（原价 RM6,999）、Magic V6 RM6,999 / RM8,199（原价 RM7,699 / RM8,899）、HONOR Pad 10 RM1,699 起、500 Smart 5G RM999、Band 10 RM99、Watch 5 RM499。",
   "device_ids": [
    "honor-magic-v5",
    "honor-magic-v6",
    "honor-pad-10",
    "honor-500-smart-5g",
    "honor-band-10",
    "honor-watch-5"
   ]
  },
  {
   "id": "2026-11-30-oppo-watch-5-launch-date-my",
   "region": "MY",
   "category": "watch",
   "kind": "上市",
   "date": "2026-11-30",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/11/30/oppo-watch-5-malaysia-smartwatch-lauching-5-december/",
   "title": "OPPO Watch 5 定档 12 月 5 日大马发布",
   "summary": "OPPO Watch 5 将于 12 月 5 日在马来西亚发布：1.85 英寸 3,000 尼特 AMOLED 屏、最长 10 天续航；RM50 盲订至 12 月 4 日，售价届时公布。",
   "device_ids": [
    "oppo-watch-5"
   ]
  },
  {
   "id": "2026-11-29-telegram-ios-update-warning",
   "region": "INTL",
   "category": "phone",
   "kind": "系统",
   "date": "2026-11-29",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/410573/telegram-iphone-outdated-ios-versions/",
   "title": "Telegram 提醒 iPhone 用户尽快更新 iOS，防范大规模入侵",
   "summary": "Telegram 因担心针对旧版 iOS 的大规模入侵，呼吁仍在使用过时系统的 iPhone 用户尽快更新到最新 iOS。",
   "device_ids": []
  },
  {
   "id": "2026-11-28-vivo-v80-open-sale-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-28",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2768",
   "title": "vivo V80 预购结束，大马官网开卖 RM2,499 起",
   "summary": "vivo V80 5G 11 月 28 日起在 vivo 官网现货开卖：8+128GB RM2,499、8+256GB RM2,799、8+512GB RM3,399（划线价 RM2,599 / RM2,899 / RM3,499），比预购价各高 RM100。",
   "device_ids": [
    "vivo-v80-5g"
   ]
  },
  {
   "id": "2026-11-28-oppo-watch-5-prebook-my",
   "region": "MY",
   "category": "watch",
   "kind": "上市",
   "date": "2026-11-28",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/410548/oppo-watch-5-pre-orders-malaysia/",
   "title": "OPPO Watch 5 即将登陆大马，RM50 盲订开放",
   "summary": "OPPO Watch 5（1.85 吋 AMOLED、IP69、最长 10 天续航）大马售价尚未公布，现可付 RM50 订金盲订，送 Pingu 保温杯与 RM50 回扣，预订期至 12 月 4 日。",
   "device_ids": [
    "oppo-watch-5"
   ]
  },
  {
   "id": "2026-11-28-nothing-black-friday-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-11-28",
   "source": "Nothing Malaysia",
   "url": "https://my.nothing.tech/collections/sale",
   "title": "Nothing 大马官网黑五优惠：Phone (4a) RM1,999、Phone (3) RM2,399 起",
   "summary": "Nothing 官网黑色星期五降价：Phone (4a) RM1,999、Phone (4b) RM1,449、Phone (3) RM2,399 起、Headphone (1) RM899、Ear (3) RM629、CMF Buds 2 RM149 等，官网未注明截止日期。",
   "device_ids": [
    "nothing-phone-4a",
    "nothing-phone-4b",
    "nothing-phone-3",
    "nothing-phone-3a",
    "nothing-phone-3a-lite",
    "nothing-headphone-1-pro",
    "nothing-headphone-1",
    "nothing-headphone-a",
    "nothing-ear-3",
    "nothing-ear-3a",
    "nothing-cmf-buds-2",
    "cmf-watch-3-pro"
   ]
  },
  {
   "id": "2026-11-28-huawei-matepad-11-5-price-my",
   "region": "MY",
   "category": "tablet",
   "kind": "价格",
   "date": "2026-11-28",
   "source": "HUAWEI Malaysia",
   "url": "https://consumer.huawei.com/my/offer/tablets/matepad-11-5-2025-buy/",
   "title": "华为 MatePad 11.5 (2025) 官网降价 RM300，RM1,299 起",
   "summary": "华为官网 MatePad 11.5 (2025) 标准版 8+128GB 现价 RM1,299（原 RM1,599）、柔光版 8+256GB RM1,599（原 RM1,899），均含键盘；Watch Kids X1 Pro 也降至 RM1,299。",
   "device_ids": [
    "huawei-matepad-11-5-2025",
    "huawei-matepad-11-5-2025-papermatte-edition",
    "huawei-watch-kids-x1-pro"
   ]
  },
  {
   "id": "2026-11-28-lenovo-yoga-tabs-price-my",
   "region": "MY",
   "category": "tablet",
   "kind": "价格",
   "date": "2026-11-28",
   "source": "Lenovo Malaysia",
   "url": "https://www.lenovo.com/my/en/tablets/",
   "title": "联想 Yoga Tab 系列官网再降 RM100",
   "summary": "联想大马官网 Yoga Tab Plus Gen 2 套装现价 RM3,599（标价 RM3,999）、Yoga Tab Gen 2 套装 RM2,559（标价 RM2,899），均比上周再低 RM100。",
   "device_ids": [
    "yoga-tab-plus-gen2",
    "lenovo-yoga-tab-gen2"
   ]
  },
  {
   "id": "2026-11-27-galaxy-s27-cases-video",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-11-27",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/410501/hands-on-video-cases-samsung-galaxy-s27/",
   "title": "Galaxy S27 系列保护壳上手视频曝光",
   "summary": "配件品牌 Thinborne 在 X 上发布疑似 Galaxy S27 系列保护壳的实拍视频，外观与 8 月流出的渲染图一致；S27 系列预计明年初发布。",
   "device_ids": []
  },
  {
   "id": "2026-11-27-xiaomi-18-pro-open-sale-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-27",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/product/xiaomi-18-pro/buy/",
   "title": "小米 18 Pro / 18 Pro Max 今日正式开卖，18 Pro 起价 RM4,299",
   "summary": "预购期结束后，小米 18 Pro 系列于 11 月 27 日在马来西亚开卖：mi.com 18 Pro 12+256GB 现价 RM4,299（原价 RM4,799），12+512GB RM4,999；18 Pro Max RM5,499 / RM5,999，优惠结束日期未公布。",
   "device_ids": [
    "xiaomi-18-pro",
    "xiaomi-18-pro-max"
   ]
  },
  {
   "id": "2026-11-27-poco-x8s-price-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-11-27",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/product/poco-x8s/buy/",
   "title": "POCO X8s 官网价格调整为 RM1,599 起",
   "summary": "mi.com 上 POCO X8s 8+256GB 由 RM1,399 调至 RM1,599，12+512GB 由 RM1,699 调至 RM1,799；多数颜色目前缺货。",
   "device_ids": [
    "poco-x8s"
   ]
  },
  {
   "id": "2026-11-27-samsung-a27-256gb-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-27",
   "source": "Samsung Malaysia",
   "url": "https://www.samsung.com/my/smartphones/galaxy-a/galaxy-a27-5g-blue-256gb-sm-a276bzbhxme/",
   "title": "三星官网上架 Galaxy A27 5G 8+256GB 版，售价 RM1,699",
   "summary": "Samsung.com 马来西亚新增 Galaxy A27 5G 8+256GB 版本，三色均有货，售价 RM1,699；原 8+128GB 版目前缺货。未见官方发布消息。",
   "device_ids": [
    "samsung-galaxy-a27-5g"
   ]
  },
  {
   "id": "2026-11-27-vivo-iqoo-price-changes-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-11-27",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/",
   "title": "vivo 官网：iQOO Z11x 闪购价调整，vivo Y11d 恢复原价",
   "summary": "vivo E-Store 上 iQOO Z11x 8+128GB 闪购价由 RM999 调为 RM1,399（至 11 月 30 日）；vivo Y11d 6+128GB 优惠结束，恢复 RM899。",
   "device_ids": [
    "iqoo-z11x-5g",
    "vivo-y11d"
   ]
  },
  {
   "id": "2026-11-27-redmi-pad-2-pro-price-my",
   "region": "MY",
   "category": "tablet",
   "kind": "价格",
   "date": "2026-11-27",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/product/redmi-pad-2-pro/buy/",
   "title": "Redmi Pad 2 Pro 8+256GB 优惠结束，恢复 RM1,599",
   "summary": "mi.com 上 Redmi Pad 2 Pro 8+256GB（含键盘套装）由 RM1,399 恢复为 RM1,599；6+128GB 仍为 RM1,299。",
   "device_ids": [
    "redmi-pad-2-pro"
   ]
  },
  {
   "id": "2026-11-27-lenovo-tablets-price-cut-my",
   "region": "MY",
   "category": "tablet",
   "kind": "优惠",
   "date": "2026-11-27",
   "source": "Lenovo Malaysia",
   "url": "https://www.lenovo.com/my/en/tablets/",
   "title": "联想官网再降价：Tab Plus Gen 2 RM1,829、Legion Tab Gen 5 RM3,179",
   "summary": "联想马来西亚官网 Lenovo Tab Plus Gen 2（附肩带收纳包）降至 RM1,829，Legion Tab Gen 5（含保护套与贴膜）降至 RM3,179，较此前再便宜 RM100；截止日期未公布。",
   "device_ids": [
    "lenovo-tab-plus-gen2",
    "legion-tab-gen5"
   ]
  },
  {
   "id": "2026-11-27-huawei-wearables-price-my",
   "region": "MY",
   "category": "watch",
   "kind": "价格",
   "date": "2026-11-27",
   "source": "Huawei Store Malaysia",
   "url": "https://consumer.huawei.com/my/offer/Wearables/band11-buy/",
   "title": "华为官网 Band 11 / Band 11 Pro 价格调整",
   "summary": "华为马来西亚官网 HUAWEI Band 11 现价 RM189、Band 11 Pro RM269；FreeBuds 6i 标价 RM399，目前缺货。",
   "device_ids": [
    "huawei-band-11",
    "huawei-band-11-pro",
    "huawei-freebuds-6i"
   ]
  },
  {
   "id": "2026-11-27-honor-earbuds-x7e-price-my",
   "region": "MY",
   "category": "earbuds",
   "kind": "价格",
   "date": "2026-11-27",
   "source": "HONOR Malaysia",
   "url": "https://www.honor.com/my/honor-choice/earbuds-x7e/buy/",
   "title": "HONOR CHOICE Earbuds X7e 官网价回到 RM199",
   "summary": "HONOR 马来西亚官网 HONOR CHOICE Earbuds X7e 现标价 RM199（此前 RM99），目前缺货。",
   "device_ids": [
    "honor-choice-earbuds-x7e"
   ]
  },
  {
   "id": "2026-11-26-iqoo-16-series-prebook-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-26",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2786",
   "title": "iQOO 16 与 iQOO 16s 在 vivo 官网开放 RM1 预订",
   "summary": "vivo 官网 E-Store 已上架 iQOO 16（12+256GB / 12+512GB / 16+512GB）与新机 iQOO 16s（8+256GB / 12+256GB），可付 RM1 预订；售价与开卖日期尚未公布，也未见官方发布消息。",
   "device_ids": [
    "iqoo-16",
    "iqoo-16s"
   ]
  },
  {
   "id": "2026-11-26-poco-prices-up-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-11-26",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/",
   "title": "多款 POCO 机型 mi.com 优惠结束，价格回调",
   "summary": "mi.com 现价：POCO X8 Pro RM1,899 起（原 RM1,699）、X8 Pro Max RM2,549 起（原 RM2,299）、F8 Pro RM2,499 起、F8 Ultra RM3,299 起、M8s 5G RM1,099 起；Xiaomi 17T 12+256GB 调至 RM2,199。",
   "device_ids": [
    "poco-x8-pro",
    "poco-x8-pro-max",
    "poco-f8-pro",
    "poco-f8-ultra",
    "poco-m8s-5g",
    "xiaomi-17t"
   ]
  },
  {
   "id": "2026-11-26-samsung-foldables-black-friday-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-11-26",
   "source": "Samsung Malaysia",
   "url": "https://www.samsung.com/my/offer/black-friday",
   "title": "三星官网 Black Friday：Galaxy Z Fold8 RM6,799 起、Z Flip8 RM4,899 起",
   "summary": "三星官网 Black Friday（至 11 月 30 日）现价：Z Fold8 12+256GB RM6,799（原价 RM7,299）、Z Flip8 12+256GB RM4,899（原价 RM5,399）、Z Fold8 Ultra 12+256GB RM7,599（原价 RM8,099）；1TB 版本则比上周略贵。",
   "device_ids": [
    "galaxy-z-fold8",
    "galaxy-z-flip8",
    "samsung-galaxy-z-fold8-ultra"
   ]
  },
  {
   "id": "2026-11-26-samsung-price-changes-my",
   "region": "MY",
   "category": "tablet",
   "kind": "价格",
   "date": "2026-11-26",
   "source": "Samsung Malaysia",
   "url": "https://www.samsung.com/my/tablets/all-tablets/",
   "title": "三星官网 Galaxy Tab S12 系列与多款 A 系列手机价格上调",
   "summary": "Galaxy Tab S12 Ultra Wi-Fi 现为 RM6,799、Tab S12+ Wi-Fi 为 RM5,599；Galaxy A07 5G、A07 LTE 与 A17 LTE（8+256GB）分别调至 RM1,399 / RM1,299 / RM1,299；Galaxy A18 新增 4+64GB 版 RM899（原价 RM999）。",
   "device_ids": [
    "samsung-galaxy-tab-s12-ultra",
    "samsung-galaxy-tab-s12plus",
    "samsung-galaxy-a07-5g",
    "samsung-galaxy-a07-lte",
    "samsung-galaxy-a17-lte",
    "samsung-galaxy-a18"
   ]
  },
  {
   "id": "2026-11-26-oppo-reno16-f-128gb-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-11-26",
   "source": "OPPO Malaysia",
   "url": "https://www.oppo.com/my/product/oppo-reno16-f-5g.P.P1100968",
   "title": "OPPO Reno16 F 5G 新增 8+128GB 版，官网 RM1,799",
   "summary": "OPPO 官网新增 Reno16 F 5G 8+128GB 版，现价 RM1,799（原价 RM1,999）；Reno16 5G 12+512GB 调至 RM3,199，OPPO Pad SE LTE 版为 RM1,199。",
   "device_ids": [
    "oppo-reno16-f-5g",
    "oppo-reno16-5g",
    "oppo-pad-se"
   ]
  },
  {
   "id": "2026-11-25-redmagic-12-pro-price-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-11-25",
   "source": "REDMAGIC Malaysia",
   "url": "https://my.redmagic.gg/products/redmagic-12-pro",
   "title": "REDMAGIC 12 Pro 大马优惠结束，恢复 RM4,499 起",
   "summary": "REDMAGIC 大马官方商店已撤下 11.11 起的优惠价：12+256GB RM4,499、16+512GB RM4,999、16+1TB RM5,899（此前分别为 RM3,999 / RM4,499 / RM5,399）；16+512GB 现货，其余版本预购约 21 个工作日发货。",
   "device_ids": [
    "redmagic-12-pro"
   ]
  },
  {
   "id": "2026-11-25-poco-f9-promo-end-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-11-25",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/product/poco-f9-pro/buy/",
   "title": "POCO F9 Pro / F9 Ultra 优惠结束，mi.com 恢复原价",
   "summary": "mi.com 上 POCO F9 Pro 恢复 RM3,299 / RM3,499（此前 RM2,699 / RM2,899），F9 Ultra 恢复 RM3,599 / RM3,999 / RM4,799（此前 RM3,199 起）；F9 Ultra 12+256GB 与 16+1TB 暂缺货。",
   "device_ids": [
    "poco-f9-pro",
    "poco-f9-ultra"
   ]
  },
  {
   "id": "2026-11-25-poco-x8-price-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-11-25",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/product/poco-x8/buy/",
   "title": "POCO X8 8+256GB 在 mi.com 调至 RM1,459",
   "summary": "POCO X8 8+256GB 在 mi.com 的现价由 RM1,299 调至 RM1,459（标价 RM1,499）；12+256GB 仍为 RM1,599。",
   "device_ids": [
    "poco-x8"
   ]
  },
  {
   "id": "2026-11-25-sony-mdr-3r-delay-my",
   "region": "MY",
   "category": "earbuds",
   "kind": "上市",
   "date": "2026-11-25",
   "source": "Sony Malaysia",
   "url": "https://www.sony.com.my/headphones/products/mdr-3r",
   "title": "Sony MDR-3R 大马到货推迟至 2027 年 1 月",
   "summary": "Sony 大马官网 MDR-3R USB-C 有线耳机（RM259）现显示「Available soon」，预计 2027 年 1 月到货，原定 11 月中旬发货。",
   "device_ids": [
    "sony-mdr-3r"
   ]
  },
  {
   "id": "2026-11-24-oppo-black-friday-flash-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-11-24",
   "source": "OPPO Malaysia Store",
   "url": "https://www.oppo.com/my/store/",
   "title": "OPPO 大马官网黑五闪购：Reno15 Pro 降至 RM2,499，Enco Buds3s 仅 RM129",
   "summary": "OPPO 官网「Black Friday Flash Sale」：Reno15 Pro 5G RM2,499（原 RM3,299）、Pad 3 柔光版 RM1,599（原 RM1,999）、Enco Clip2 RM699、Enco Buds3s RM129（原 RM249），截止日期未公布。",
   "device_ids": [
    "oppo-reno15-pro-5g",
    "oppo-pad-3-matte-display-edition",
    "oppo-enco-clip2-open-earbuds",
    "oppo-enco-buds3s"
   ]
  },
  {
   "id": "2026-11-24-huawei-mate-x8-china",
   "region": "INTL",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-24",
   "source": "Huawei Central",
   "url": "https://www.huaweicentral.com/huawei-mate-x8-check-full-specifications-and-price-details/",
   "title": "华为 Mate X8 在中国发布：麒麟 9050 Pro，¥12,999 起",
   "summary": "Mate X8 配 8.2 英寸内屏、6.54 英寸外屏、50MP 主摄 + 40MP 超广角 + 50MP 3.5 倍潜望长焦与 6,200mAh 电池，12 月 4 日在中国开卖；暂未公布大马上市计划。",
   "device_ids": []
  },
  {
   "id": "2026-11-24-honor-pad-x9b-max-my",
   "region": "MY",
   "category": "tablet",
   "kind": "上市",
   "date": "2026-11-24",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/410338/honor-pad-x9b-max-malaysia/",
   "title": "荣耀 Pad X9b Max 在马发布：13 英寸大屏，RM1,499",
   "summary": "13 英寸 2.5K 120Hz LCD、骁龙 6s 4G Gen 2、8+256GB、10,100mAh 电池与 45W 快充、四扬声器与 IMAX Enhanced 认证；单一灰色版本，送键盘与 Magic-Pencil 4s（总值 RM598）。",
   "device_ids": [
    "honor-pad-x9b-max"
   ]
  },
  {
   "id": "2026-11-24-honor-magic9-pro-max-launch-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-24",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/11/24/honor-magic-9-pro-max-malaysia-launch-preorder-pricing-specs/",
   "title": "荣耀 Magic9 Pro Max 在马发布：RM5,999，预购期 RM5,699",
   "summary": "单一 12+512GB 版本售 RM5,999，11 月 24 日至 12 月 3 日预购享 RM300 回扣（RM5,699）及总值最高 RM4,009 礼品，12 月 4 日开卖；双 200MP ARRI 影像、骁龙 8 Elite Extreme Gen 6、8,000mAh 电池。",
   "device_ids": [
    "honor-magic9-pro-max"
   ]
  },
  {
   "id": "2026-11-23-iqoo-16s-sirim-my",
   "region": "MY",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-11-23",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/410173/iqoo-16s-sirim-snapdragon-8s-gen-4-soc/",
   "title": "iQOO 16s 现身 SIRIM 认证，传搭载骁龙 8s Gen 4",
   "summary": "型号 I2606 的 iQOO 16s 于 11 月 5 日通过 SIRIM 认证，预示即将在马推出；Geekbench 显示骁龙 8s Gen 4、12GB 内存与 Android 17。iQOO 16 本身仍未在马正式发布。",
   "device_ids": [
    "iqoo-16"
   ]
  },
  {
   "id": "2026-11-23-samsung-skip-galaxy-watch-2027",
   "region": "INTL",
   "category": "watch",
   "kind": "传闻",
   "date": "2026-11-23",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/410175/samsung-skipping-galaxy-watch-2027/",
   "title": "传三星 2027 年不推新 Galaxy Watch，改为两年一更",
   "summary": "韩媒 ETNews 称三星为控制成本，Galaxy Watch 改为两年一更，2027 年以新款 Galaxy Fit 手环为主，并以软件更新弥补；Galaxy A 系列产量也将削减约 20%。",
   "device_ids": [
    "galaxy-watch9"
   ]
  },
  {
   "id": "2026-11-23-mysiren-test-my",
   "region": "MY",
   "category": "phone",
   "kind": "行业",
   "date": "2026-11-23",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/11/23/malaysias-emergency-alert-system-is-now-called-mysiren-nationwide-test-on-29-november/",
   "title": "大马手机紧急警报系统定名 MySiren，11 月 29 日全国测试",
   "summary": "政府的手机早期预警系统正式命名为 MySiren，将于 11 月 29 日进行全国测试；兼容的手机需更新到最新系统才能收到蜂窝广播警报。",
   "device_ids": []
  },
  {
   "id": "2026-11-23-lenovo-black-friday-tablets-my",
   "region": "MY",
   "category": "tablet",
   "kind": "优惠",
   "date": "2026-11-23",
   "source": "Lenovo Malaysia",
   "url": "https://www.lenovo.com/my/en/tablets/",
   "title": "联想大马官网黑五平板优惠：Legion Tab Gen 5 RM3,279、Yoga Tab Plus Gen 2 RM3,699",
   "summary": "联想官网黑色星期五平板降价：Tab Plus Gen 2 RM1,929（原 RM2,299）、Idea Tab Pro Gen 2 RM1,949 起、Yoga Tab Gen 2 RM2,659、Yoga Tab Plus Gen 2 RM3,699、Legion Tab Gen 5 RM3,279，截止日期未公布。",
   "device_ids": [
    "legion-tab-gen5",
    "yoga-tab-plus-gen2",
    "lenovo-yoga-tab-gen2",
    "lenovo-idea-tab-pro-gen2",
    "lenovo-tab-plus-gen2"
   ]
  },
  {
   "id": "2026-11-23-samsung-a57-a37-prices-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-11-23",
   "source": "Samsung Malaysia",
   "url": "https://www.samsung.com/my/smartphones/galaxy-a57/buy/",
   "title": "三星官网 Galaxy A57 5G 新增 8+256GB 版 RM2,299，12GB 版本标价上调",
   "summary": "Samsung.com 现列 Galaxy A57 5G 8+256GB RM2,299、12+256GB RM2,799（此前 RM2,399）、12+512GB RM3,199（此前 RM2,899）；Galaxy A37 5G 为 8+256GB RM2,199、12+256GB RM2,399。",
   "device_ids": [
    "samsung-galaxy-a57-5g",
    "samsung-galaxy-a37-5g"
   ]
  },
  {
   "id": "2026-11-22-oppo-reno16-f-eco-price-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-11-22",
   "source": "OPPO Malaysia Store",
   "url": "https://www.oppo.com/my/product/oppo-reno16-f-5g-eco-edition.P.P1100969",
   "title": "OPPO Reno16 F 5G 环保版官网售价调至 RM1,699",
   "summary": "OPPO 大马官网 Reno16 F 5G Eco Edition（8+128GB）现价 RM1,699（原价 RM1,899），较早前的 RM1,549 上调 RM150；Reno16 F 5G 仍为 RM1,999，两款限时优惠均至 11 月 30 日。",
   "device_ids": [
    "oppo-reno16-f-5g-eco-edition",
    "oppo-reno16-f-5g"
   ]
  },
  {
   "id": "2026-11-22-mcmc-ews-phone-update-my",
   "region": "MY",
   "category": "phone",
   "kind": "行业",
   "date": "2026-11-22",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/410169/mcmc-urges-smartphone-updates-for-ews/",
   "title": "MCMC 呼吁更新手机系统以接收早期预警系统（EWS）灾害警报",
   "summary": "新 EWS 通过蜂窝广播发送警报，最低要求 iPhone 11 及以上并运行 iOS 27.2、Android 12 或 EMUI 16 以上；不兼容的旧手机仍可通过 NADMA 短信接收警报。",
   "device_ids": []
  },
  {
   "id": "2026-11-22-samsung-new-mx-chief",
   "region": "INTL",
   "category": "phone",
   "kind": "行业",
   "date": "2026-11-22",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/11/22/samsung-won-joon-choi-new-mobile-mx-chief-succeeds-tm-roh/",
   "title": "三星任命崔元俊（Won-Joon Choi）为移动业务（MX）新负责人，接替卢泰文",
   "summary": "三星 11 月 20 日宣布，曾主导 Galaxy S26 与 Z Fold8 发布的 MX 首席运营官崔元俊升任 MX 业务负责人；卢泰文继续担任 DX 部门负责人兼联席 CEO。",
   "device_ids": [],
   "related_ids": [
    "galaxy-s26",
    "galaxy-z-fold8"
   ]
  },
  {
   "id": "2026-11-22-iphone-air-2-dummies",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-11-21",
   "source": "PC Guide",
   "url": "https://www.pcguide.com/news/iphone-air-2-dummy-model-reveals-dual-rear-cameras-and-an-even-thinner-design-than-the-original/",
   "title": "iPhone Air 2 与 iPhone 18 模型机曝光：Air 2 改为双摄",
   "summary": "网传铝制模型机显示 iPhone Air 2 保留横向镜头平台但改为两颗镜头（传闻新增 4,800 万像素超广角），iPhone 18 外观与上代几乎相同；两款预计 2027 年春季推出，厚度与电池容量未知。",
   "device_ids": []
  },
  {
   "id": "2026-11-21-xperia-10-viii-hello-kitty-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-21",
   "source": "Sony Store Malaysia",
   "url": "https://store.sony.com.my/products/xperia10viii-sanrio",
   "title": "Xperia 10 VIII Hello Kitty 版悄悄上架 Sony 大马官网，RM3,399",
   "summary": "Sony 大马官网上架 Xperia 10 VIII Sanrio Hello Kitty 版，灰、薰衣草紫、白三色，售价 RM3,399（标准版 RM2,999）；未见官方发布消息。",
   "device_ids": [
    "sony-xperia-10-viii"
   ]
  },
  {
   "id": "2026-11-21-samsung-black-friday-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-11-21",
   "source": "Samsung Malaysia",
   "url": "https://www.samsung.com/my/offer/black-friday",
   "title": "三星大马黑色星期五优惠进行中，持续到 11 月 30 日",
   "summary": "Samsung.com 黑五活动主推 Galaxy S26 Ultra、S26+、Z Fold8 与 Z Flip8；用 CIMB、Maybank 或 RHB 卡结账最高回扣 RM800，另有最高 RM400 Samsung Rewards 积分加码与以旧换新。",
   "device_ids": [
    "galaxy-s26-ultra",
    "samsung-galaxy-s26plus",
    "galaxy-z-fold8",
    "galaxy-z-flip8"
   ]
  },
  {
   "id": "2026-11-21-galaxy-buds-active-leak",
   "region": "INTL",
   "category": "earbuds",
   "kind": "传闻",
   "date": "2026-11-21",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/410148/samsung-galaxy-buds-active-leak/",
   "title": "传三星将推耳挂式运动耳机 Galaxy Buds Active，支持 IP68",
   "summary": "One UI 9.5 测试版中发现 Galaxy Buds Active 资料：入耳式加耳挂设计，附两种耳塞套，耳机本体 IP68 防尘防水，支持常规触控操作；尚未正式发布。",
   "device_ids": []
  },
  {
   "id": "2026-11-20-vivo-v80-preorder-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-20",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/410029/vivo-v80-malaysia-launch/",
   "title": "vivo V80 在马发布并开放预购，RM2,399 起",
   "summary": "骁龙 7 Gen 4、6.59 吋 144Hz 屏、50MP 蔡司主摄 + 50MP 3 倍潜望长焦、7200mAh 电池与 90W 快充；预购至 11 月 27 日，官网 RM2,399 / RM2,699 / RM3,299。",
   "device_ids": [
    "vivo-v80-5g"
   ]
  },
  {
   "id": "2026-11-20-sony-wf-1000xm6-price-my",
   "region": "MY",
   "category": "earbuds",
   "kind": "价格",
   "date": "2026-11-20",
   "source": "Sony Store Malaysia",
   "url": "https://store.sony.com.my/products/wf-1000xm6",
   "title": "Sony WF-1000XM6 官网降至 RM1,199",
   "summary": "Sony Store Malaysia 现以 RM1,199 出售 WF-1000XM6，比原价 RM1,599 便宜 RM400，未注明优惠截止日期。",
   "device_ids": [
    "sony-wf-1000xm6"
   ]
  },
  {
   "id": "2026-11-20-realme-watch-s5-lazada-my",
   "region": "MY",
   "category": "watch",
   "kind": "上市",
   "date": "2026-11-20",
   "source": "realme Malaysia",
   "url": "https://www.realme.com/my/realme-watch-s5",
   "title": "realme Watch S5 悄悄开卖，官方 Lazada 店标价 RM499",
   "summary": "大马官网的「Buy Now」已链接到 realme 官方 Lazada 店，标价 RM499，目前显示缺货；未见官方发布消息。",
   "device_ids": [
    "realme-watch-s5"
   ]
  },
  {
   "id": "2026-11-20-huawei-osta-sub-brand",
   "region": "INTL",
   "category": "phone",
   "kind": "行业",
   "date": "2026-11-20",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/409895/huawei-osta-o1-pro-wide-screen-revealed/",
   "title": "华为新子品牌 OSTA 今日在中国亮相，首发宽屏 O1 Pro",
   "summary": "余承东确认子品牌（中文名「星芒」）11 月 20 日发布；O1 Pro 为宽屏手机，最高 16GB+1TB，已在中国开放预订，暂无海外上市消息。",
   "device_ids": []
  },
  {
   "id": "2026-11-20-huawei-nova-16s-on-sale-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-20",
   "source": "HUAWEI Malaysia",
   "url": "https://consumer.huawei.com/my/offer/phones/nova16s-buy/",
   "title": "华为 nova 16s 系列在马开卖，回扣后 RM1,999 起",
   "summary": "nova 16s 12+256GB 原价 RM2,599、回扣后 RM1,999；nova 16s Pro 12+512GB 原价 RM3,299、回扣后 RM2,899，另送最高值 RM1,956 赠品。",
   "device_ids": [
    "huawei-nova-16s",
    "huawei-nova-16s-pro"
   ]
  },
  {
   "id": "2026-11-20-honor-price-changes-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-11-20",
   "source": "HONOR Malaysia",
   "url": "https://www.honor.com/my/phones/honor-x9e-pro/buy/",
   "title": "荣耀官网调价：X9e Pro 涨 RM100，600s 5G 回到 RM1,299",
   "summary": "X9e Pro 8+256GB 由 RM1,799 调至 RM1,899、8+512GB 调至 RM2,399；600s 5G 4+256GB 由 RM1,199 调至 RM1,299；X5d Plus 恢复 RM599 且暂时缺货。",
   "device_ids": [
    "honor-x9e-pro-5g",
    "honor-600s-5g",
    "honor-x5d-plus"
   ]
  },
  {
   "id": "2026-11-20-honor-magic9-pro-max-deposit-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-20",
   "source": "ProductNation",
   "url": "https://productnation.co/my/32333/honor-magic9-pro-max-malaysia-rm300-deposit-early-bird-oe2E/",
   "title": "荣耀 Magic9 Pro Max 开放 RM300 订金早鸟预订",
   "summary": "订金预订开放至 11 月 23 日，赠品总值 RM5,006（含 VVIP Magic Care+）；手机将于 11 月 24 日发布，届时公布售价。",
   "device_ids": [
    "honor-magic9-pro-max"
   ]
  },
  {
   "id": "2026-11-20-android-developer-verification-2027",
   "region": "INTL",
   "category": "phone",
   "kind": "系统",
   "date": "2026-11-20",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/410137/google-android-sideloading-restrictions/",
   "title": "谷歌：Android 开发者验证（侧载限制）将于 2027 年 1 月全球推行",
   "summary": "开发者即使不上架 Google Play 也须验证身份并登记应用，第三方应用商店与独立 APK 同样适用；谷歌与 Google Play、Galaxy Store、HONOR、OPPO、小米、传音和 vivo 合作推行。",
   "device_ids": []
  },
  {
   "id": "2026-11-19-xiaomi-wearables-quiet-my",
   "region": "MY",
   "category": "watch",
   "kind": "上市",
   "date": "2026-11-19",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/event/xiaomi-new-smart-devices/",
   "title": "小米手环 11、Watch S5 41mm 与 Xiaomi Clip 悄悄在马开卖",
   "summary": "mi.com 新品页已上架并可下单：小米手环 11 RM199（原价 RM249）、Watch S5 41mm RM799（原价 RM899）、Xiaomi Clip 耳夹耳机 RM599（原价 RM699）；未见官方发布消息。",
   "device_ids": [
    "xiaomi-smart-band-11",
    "xiaomi-watch-s5-41mm",
    "xiaomi-clip"
   ]
  },
  {
   "id": "2026-11-19-vivo-flash-deals-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-11-19",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/",
   "title": "vivo 官网闪购至 11 月 30 日：iQOO Z11x RM999、Y31s 5G RM939",
   "summary": "闪购价限指定颜色：iQOO Z11x 5G 8+128GB 银色 RM999（原价 RM1,499），vivo Y31s 5G 6+128GB 紫色 RM939（原价 RM1,299），另有 Y21 5G 8+256GB RM1,099。",
   "device_ids": [
    "iqoo-z11x-5g",
    "vivo-y31s-5g",
    "vivo-y21-5g"
   ]
  },
  {
   "id": "2026-11-19-redmi-note-17-prices-back-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-11-19",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/product/redmi-note-17-pro-max-5g/buy/",
   "title": "Redmi Note 17 系列 11.11 优惠结束，mi.com 价格回升",
   "summary": "Note 17 Pro Max 5G 恢复 RM1,999 / RM2,299，Note 17 5G 恢复 RM1,099 / RM1,299，Note 17 Pro 5G 8+256GB / 8+512GB 回到 RM1,599 / RM1,899，Note 17 4+128GB 现为 RM779。",
   "device_ids": [
    "redmi-note-17-pro-max-5g",
    "redmi-note-17-pro-5g",
    "redmi-note-17-5g",
    "redmi-note-17"
   ]
  },
  {
   "id": "2026-11-19-redmagic-12-pro-sale-continues-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-11-19",
   "source": "REDMAGIC Malaysia",
   "url": "https://my.redmagic.gg/products/redmagic-12-pro",
   "title": "RedMagic 12 Pro 官网优惠价延续，仍是 RM3,999 起",
   "summary": "原定 11 月 11 日结束的减 RM500 优惠仍在官方商店生效：12+256GB RM3,999、16+512GB RM4,499、16+1TB RM5,399；目前为预购，约 30 个工作日发货。",
   "device_ids": [
    "redmagic-12-pro"
   ]
  },
  {
   "id": "2026-11-19-realme-watch-s5-listed-my",
   "region": "MY",
   "category": "watch",
   "kind": "上市",
   "date": "2026-11-19",
   "source": "realme Malaysia",
   "url": "https://www.realme.com/my/realme-watch-s5",
   "title": "realme Watch S5 悄悄上架大马官网，售价未公布",
   "summary": "官网介绍页显示 1.43 吋 AMOLED、1500 尼特、20 天续航、独立 GPS 与 5ATM，可一键唤醒 Gemini；暂未标价、未开放购买，未见官方发布消息。",
   "device_ids": [
    "realme-watch-s5"
   ]
  },
  {
   "id": "2026-11-19-honor-magic-v7-rumour",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-11-19",
   "source": "PhoneWorld",
   "url": "https://www.phoneworld.com.pk/honor-magic-v7-may-launch-as-a-wide-foldable-phone-in-2027/",
   "title": "传荣耀 Magic V7 将是宽屏折叠屏，2027 年推出",
   "summary": "爆料称荣耀正准备以 Magic V7 之名推出宽屏折叠手机；荣耀尚未确认名称、规格、售价与发布时间。",
   "device_ids": []
  },
  {
   "id": "2026-11-18-xiaomi-18-pro-series-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-18",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/11/18/xiaomi-18-pro-and-18-pro-max-malaysia-launch-price-specs/",
   "title": "小米 18 Pro / 18 Pro Max 在马开放预购，预购价 RM3,999 起",
   "summary": "双 200MP 徕卡主摄与长焦、背屏和硬件防窥屏；预购优惠至 11 月 26 日：18 Pro RM3,999 / RM4,999，18 Pro Max RM5,499 / RM5,999（原价 RM4,799–RM6,499）。",
   "device_ids": [
    "xiaomi-18-pro",
    "xiaomi-18-pro-max"
   ]
  },
  {
   "id": "2026-11-17-honor-magic9-pro-max-launch-date-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-17",
   "source": "ProductNation",
   "url": "https://productnation.co/my/32313/honor-magic9-pro-max-malaysia-launch-date-vwFs/",
   "title": "荣耀 Magic9 Pro Max 定档 11 月 24 日在马发布",
   "summary": "荣耀确认 Magic9 Pro Max 将于 11 月 24 日下午 3 点在大马发布，并在官方 Facebook 直播，是 Magic9 系列唯一登陆大马的机型，售价尚未公布。",
   "device_ids": [
    "honor-magic9-pro-max"
   ]
  },
  {
   "id": "2026-11-16-samsung-s26-rebate-extended-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-11-16",
   "source": "Samsung Malaysia",
   "url": "https://www.samsung.com/my/smartphones/galaxy-s26-ultra/buy/",
   "title": "Galaxy S26 系列回扣价过了 11 月 15 日仍在继续，S26 FE 已恢复原价",
   "summary": "Samsung 官网 11 月 16 日仍以回扣价出售 S26（RM4,399 起）、S26+（RM5,099 起）和 S26 Ultra（RM5,299 起），新的结束日期未公布；S26 FE 已恢复原价 RM2,899 / RM3,299 / RM4,099。",
   "device_ids": [
    "galaxy-s26",
    "samsung-galaxy-s26plus",
    "galaxy-s26-ultra",
    "samsung-galaxy-s26-fe"
   ]
  },
  {
   "id": "2026-11-16-oppo-reno17-china-launch",
   "region": "INTL",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-16",
   "source": "GSMArena",
   "url": "https://gsmarena.com/oppo_reno17_series_officially_confirmed_to_arrive_in_a_few_days-news-75360.php",
   "title": "OPPO Reno17 系列今晚在中国发布，同场还有 Watch 5 与 Pad Air 6",
   "summary": "OPPO 确认 Reno17 与 Reno17 Pro 于 11 月 16 日晚 7 点在中国发布；按往年节奏，国际版（含大马）通常要到明年初才推出。",
   "device_ids": []
  },
  {
   "id": "2026-11-16-honor-play20a-listed-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-16",
   "source": "HONOR Malaysia",
   "url": "https://www.honor.com/my/phones/honor-play20-a/buy/",
   "title": "荣耀 Play20A 悄悄上架大马官网，标价 RM549 起",
   "summary": "官网列出 4+64GB RM549、4+128GB RM649 两个版本，6.9 吋 90Hz 屏、Helio G81、6,000mAh 电池并带背部副屏；目前显示「到货通知」，未见官方发布消息。",
   "device_ids": [
    "honor-play20a"
   ]
  },
  {
   "id": "2026-11-15-xiaomi-17t-price-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-11-15",
   "source": "Xiaomi Malaysia",
   "url": "https://www.mi.com/my/product/xiaomi-17t/buy/",
   "title": "Xiaomi 17T 12+256GB 官网标价降至 RM1,999，但暂时缺货",
   "summary": "11.11 大促结束后，mi.com 上 Xiaomi 17T 12+256GB 标 RM1,999（原价 RM2,399），目前显示「到货通知」；12+512GB 仍为 RM2,499 可购买。",
   "device_ids": [
    "xiaomi-17t"
   ]
  },
  {
   "id": "2026-11-15-vivo-estore-price-changes-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-11-15",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/",
   "title": "vivo 官网调价：X500 Pro Max 优惠缩水 RM100，Y31s 5G 多版本降价",
   "summary": "X500 Pro Max 12+256GB 由 RM6,099 调至 RM6,199、12+512GB 调至 RM6,799；Y31s 5G 6+256GB 降至 RM1,299、8+256GB 降至 RM1,499；iQOO Z11x 8+128GB 现售 RM1,269，vivo Y21 5G 4+128GB 降至 RM899。",
   "device_ids": [
    "vivo-x500-pro-max",
    "vivo-y31s-5g",
    "iqoo-z11x-5g",
    "vivo-y21-5g",
    "iqoo-z11-5g"
   ]
  },
  {
   "id": "2026-11-13-vivo-audio-on-sale-my",
   "region": "MY",
   "category": "earbuds",
   "kind": "上市",
   "date": "2026-11-13",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/products/accessories",
   "title": "vivo Buds Ultra、Buds Clip、Headphones Studio 已在大马官网开卖",
   "summary": "三款新耳机已在 vivo 官方商城开卖：Buds Ultra RM999、Buds Clip RM799、Headphones Studio RM599；搭配 X500 系列加购另有折扣。",
   "device_ids": [
    "vivo-buds-ultra",
    "vivo-buds-clip",
    "vivo-headphones-studio"
   ]
  },
  {
   "id": "2026-11-13-honor-choice-t10-listed-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-13",
   "source": "HONOR Malaysia",
   "url": "https://www.honor.com/my/honor-choice/t10/",
   "title": "荣耀 CHOICE T10 悄悄上架大马官网，标价 RM549",
   "summary": "主打 AI 同声传译的 4G 手机：6.75 吋屏、5000mAh 电池，4+64GB 标价 RM549；官网目前显示「到货通知」，尚未开卖，也未见官方发布。",
   "device_ids": [
    "honor-choice-t10"
   ]
  },
  {
   "id": "2026-11-12-oppo-reno17-china",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-11-12",
   "source": "Unbox PH",
   "url": "https://unbox.ph/?p=270233",
   "title": "OPPO Reno17 系列定档 11 月 16 日中国发布",
   "summary": "OPPO 将于 11 月 16 日晚 7 点在中国发布 Reno17 与 Reno17 Pro，售价及海外上市时间未公布。",
   "device_ids": []
  },
  {
   "id": "2026-11-12-huawei-nova-16s-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-12",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/409635/huawei-nova-16s-launch-malaysia/",
   "title": "华为 nova 16s 系列 11 月 19 日在马发布，现开放 RM100 订金预订",
   "summary": "nova 16s（Kirin 8020、6.68 吋）与 nova 16s Pro（Kirin 9010S、200MP RYYB 主摄）均配 7,000mAh 电池与 100W 快充；订金预订享最高 RM600 回扣和最高值 RM1,956 赠品，售价发布会公布。",
   "device_ids": [
    "huawei-nova-16s",
    "huawei-nova-16s-pro"
   ]
  },
  {
   "id": "2026-11-10-xiaomi-18-pro-my-launch-date",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-10",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/11/10/xiaomi-18-pro-series-malaysia-launch-17-november/",
   "title": "Xiaomi 18 Pro 系列确认 11 月 17 日晚 9 点在马发布",
   "summary": "Xiaomi 马来西亚确认 18 Pro 与 18 Pro Max 两款机型，登记预约可得 1,000 Mi Points；大马售价与开卖日期将在发布会公布（中国版 ¥5,999 起）。",
   "device_ids": []
  },
  {
   "id": "2026-11-10-vivo-v80-5g-prebook-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-10",
   "source": "vivo Malaysia E-Store",
   "url": "https://shop.vivo.com/my/product/2780?skuId=9784",
   "title": "vivo V80 5G 开放 RM5 预订，11 月 19 日起正式预购",
   "summary": "官网 11 月 10–18 日接受 RM5 预订（送 RM10 购机券与抽奖），11 月 19–27 日正式预购；主打 50MP 蔡司人像镜头、7200mAh 电池与 90W 闪充，售价尚未公布。",
   "device_ids": [
    "vivo-v80-5g"
   ]
  },
  {
   "id": "2026-11-10-redmagic-12-pro-on-sale-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-11-10",
   "source": "ProductNation",
   "url": "https://productnation.co/my/32286/redmagic-12-pro-malaysia-price-7SCF/",
   "title": "RedMagic 12 Pro 在马开卖，11.11 促销价 RM3,999 起",
   "summary": "11 月 10 日晚 8 点起在 REDMAGIC 官网与 Shopee 官方店开卖；11.11 促销至 11 月 11 日，三个版本分别 RM3,999、RM4,499、RM5,399（原价 RM4,499 / RM4,999 / RM5,899）。",
   "device_ids": [
    "redmagic-12-pro"
   ]
  },
  {
   "id": "2026-11-10-poco-x8s-on-sale-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-11-10",
   "source": "ProductNation",
   "url": "https://productnation.co/my/32282/poco-x8s-malaysia-price-pp5N/",
   "title": "POCO X8s 今起在马开卖，首发价 RM1,399 至 11 月 25 日",
   "summary": "8+256GB 原价 RM1,899，11 月 10–25 日首发价 RM1,399，比原价便宜 RM500；mi.com 与官方 Shopee、Lazada、TikTok Shop 有售。",
   "device_ids": [
    "poco-x8s"
   ]
  },
  {
   "id": "2026-11-10-infinix-xpad-30-pro-my",
   "region": "MY",
   "category": "tablet",
   "kind": "上市",
   "date": "2026-11-10",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/11/05/infinix-xpad-30-pro-malaysia-launch-price-specs/",
   "title": "Infinix XPAD 30 Pro 在马开卖，RM1,199 附送手写笔与键盘",
   "summary": "11 吋 2.5K 90Hz 屏、Helio G200 Ultimate、8200mAh 电池并支持 4G LTE；8+128GB 售 RM1,199，附送 X Pencil 20 与 X KeyBoard 11。",
   "device_ids": [
    "infinix-xpad-30-pro"
   ]
  },
  {
   "id": "2026-11-10-nubia-a57-launch-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-10",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/409472/nubia-a57-official-malaysia/",
   "title": "nubia A57 在马来西亚上市，RM549",
   "summary": "nubia A57（4+128GB）11 月 9 日起在大马开卖，售价 RM549，配 6.75 吋 120Hz 屏、Unisoc T7250 Plus、5000mAh 电池与 IP64，并支持 LinkFree 离网通话；经 nubia 官方网店与 CelcomDigi 发售。",
   "device_ids": [
    "nubia-a57"
   ]
  },
  {
   "id": "2026-11-09-iphone-galaxy-list-price-rise-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-11-09",
   "source": "ProductNation",
   "url": "https://productnation.co/my/32295/apple-samsung-phone-price-increase-malaysia-6p7A/",
   "title": "大马 iPhone 与 Galaxy S26 标价：20 个版本中 11 个自 9 月起上涨",
   "summary": "对比官网存档，Galaxy S26 256GB 标价由 RM4,399 涨至 RM4,699、512GB 涨至 RM5,499，S26 Ultra 1TB 涨至 RM8,399；iPhone 16/17e/17/Air 各涨 RM300 起，无一降价。",
   "device_ids": [
    "galaxy-s26",
    "galaxy-s26-ultra",
    "iphone-17"
   ]
  },
  {
   "id": "2026-11-07-xiaomi-18-pro-global-nov17",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-11-07",
   "source": "The Tech Outlook",
   "url": "https://www.thetechoutlook.com/new-release/gadgets-release/mobile/xiaomi-18-pro-series-global-launch-hinted-for-17-november-by-xu-fei-vp-and-cmo-of-xiaomi-group/",
   "title": "Xiaomi 18 Pro 系列全球发布会疑定 11 月 17 日",
   "summary": "小米已确认 18 Pro 系列 11 月走向全球；高管预热帖暗示发布日为 11 月 17 日，但官方尚未正式公布日期与售价。大马已确认在列。",
   "device_ids": []
  },
  {
   "id": "2026-11-07-xiaomi-1111-sale-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-11-07",
   "source": "ProductNation",
   "url": "https://productnation.co/my/32285/xiaomi-1111-sale-malaysia-deals-gWJr/",
   "title": "Xiaomi 11.11 大促：Xiaomi 17T 12+256GB 减至 RM2,099",
   "summary": "小米大马 11.11 促销 11 月 7 日晚 8 点至 13 日；Xiaomi 17T 12+256GB 由 RM2,399 降至 RM2,099，POCO C81 Pro RM429 为最便宜手机，新机 POCO X8s 不参与。",
   "device_ids": [
    "xiaomi-17t",
    "poco-c81-pro"
   ]
  },
  {
   "id": "2026-11-07-memory-price-rumor",
   "region": "INTL",
   "category": "industry",
   "kind": "传闻",
   "date": "2026-11-07",
   "source": "Sammy Fans",
   "url": "https://www.sammyfans.com/2026/11/07/smartphone-prices-may-rise-again-in-november-2026/",
   "title": "传内存芯片涨价，多品牌手机售价或再上调",
   "summary": "有爆料称未来 10 至 15 天内多个品牌可能调涨手机售价，原因是内存成本上升。消息尚未证实。",
   "device_ids": []
  },
  {
   "id": "2026-11-06-sony-mdr-3r-my",
   "region": "MY",
   "category": "earbuds",
   "kind": "上市",
   "date": "2026-11-06",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/11/06/sony-mdr-3r-retro-headphones-usb-c-price-malaysia/",
   "title": "Sony MDR-3R 复古有线耳机登陆大马，RM259 起",
   "summary": "Walkman 风格的 USB-C 有线头戴耳机，23mm 单元，Sony 官网开放预购，11 月中旬发货；Stranger Things 联名版 RM299。",
   "device_ids": [
    "sony-mdr-3r"
   ]
  },
  {
   "id": "2026-11-06-redmagic-12-pro-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-06",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/409366/redmagic-12-pro-malaysia-10-november/",
   "title": "RedMagic 12 Pro 11 月 10 日在马开卖，RM4,499 起",
   "summary": "Snapdragon 8 Elite Extreme Gen 6、8,400mAh 电池加内置风扇。三个版本 RM4,499 / RM4,999 / RM5,899，11.11 期间全系减 RM500。",
   "device_ids": [
    "redmagic-12-pro"
   ]
  },
  {
   "id": "2026-11-06-poco-x8s-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-06",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/409362/poco-x8s-malaysia-snapdragon-7-gen-4/",
   "title": "POCO X8s 登陆大马：6.35 吋小屏，首发 RM1,399",
   "summary": "Snapdragon 7 Gen 4、6,330mAh、100W 快充。建议零售价 RM1,899 起，首发优惠 RM1,399（8+256GB）与 RM1,699（12+512GB）。",
   "device_ids": [
    "poco-x8s"
   ]
  },
  {
   "id": "2026-11-06-infinix-zclip-2-pro-my",
   "region": "MY",
   "category": "earbuds",
   "kind": "上市",
   "date": "2026-11-06",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/409350/infinix-zclip-2-pro-malaysia/",
   "title": "Infinix ZCLIP 2 Pro 耳夹式耳机在马推出，售价 RM399",
   "summary": "开放式耳夹设计，双 11mm 单元，连充电盒续航 35 小时，支持 160+ 种语言 AI 实时翻译；11 月 10 日起在官方门店、Shopee 与 TikTok Shop 开卖。",
   "device_ids": [
    "infinix-zclip-2-pro"
   ]
  },
  {
   "id": "2026-11-06-galaxy-a18-launch-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-06",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/409306/samsung-galaxy-a18-available-for-rm1199/",
   "title": "Samsung Galaxy A18 在马开卖，RM1,199",
   "summary": "4G 入门机 Galaxy A18 官方售价 RM1,199，比涨价后的 A17 贵 RM50；12 月 31 日前购买减 RM100 并送 25W 充电头，承诺 6 年系统与安全更新。",
   "device_ids": [
    "samsung-galaxy-a18"
   ]
  },
  {
   "id": "2026-11-05-november-flagships",
   "region": "INTL",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-11-05",
   "source": "Gizmochina",
   "url": "https://www.gizmochina.com/2026/11/05/upcoming-phones-november-2026/",
   "title": "11 月新机前瞻：iQOO 16、Xiaomi 18 Pro、vivo X500 系列",
   "summary": "多款旗舰预计本月陆续发布；OPPO Reno 17、Honor 700、vivo S70 系列也排在中国市场本月登场。",
   "device_ids": []
  },
  {
   "id": "2026-11-05-motorola-signature-27",
   "region": "INTL",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-05",
   "source": "Tech Insider",
   "url": "https://tech-insider.org/november-2026-smartphone-launches-motorola-signature-27-iqoo-16-2026/",
   "title": "Motorola Signature 27 全球发布，首发 Snapdragon 8 Elite Extreme Gen 6",
   "summary": "11 月 5 日全球发布；美国 11 月 19 日上市，预购价 US$1,599。",
   "device_ids": []
  },
  {
   "id": "2026-11-05-iqoo-16-sirim-my",
   "region": "MY",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-11-05",
   "source": "91mobiles",
   "url": "https://www.91mobiles.com/hub/iqoo-16r-16s-spotted-malaysian-certification-site/",
   "title": "iQOO 新机现身大马 SIRIM 认证，11 月 5 日获批",
   "summary": "报道称大马 SIRIM 认证列表出现 iQOO 新机，批准日期为 11 月 5 日，型号名称各方说法不一；iQOO 16 已确认 11 月在马发布，售价未公布。",
   "device_ids": [
    "iqoo-16"
   ]
  },
  {
   "id": "2026-11-05-huawei-watch-6-my",
   "region": "MY",
   "category": "watch",
   "kind": "上市",
   "date": "2026-11-05",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/11/05/huawei-watch-6-series-malaysia-launch-price-specs/",
   "title": "Huawei Watch 6 系列在马开卖，RM1,799 起",
   "summary": "42mm 与 46mm 同价 RM1,799，Pro 陶瓷版与太空版 RM2,699；新增 X-Tap 多重感知与 60 秒健康速览。",
   "device_ids": [
    "huawei-watch-6",
    "huawei-watch-6-pro",
    "huawei-freebuds-se-5-max"
   ]
  },
  {
   "id": "2026-11-05-honor-magic9-teaser-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-05",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/?p=453831",
   "title": "荣耀大马开始预热 Magic9 Pro Max，发布或在未来几周",
   "summary": "荣耀大马推出问答加订阅活动，订阅电邮或 WhatsApp 可解锁奖励；官方仍未公布发布日期与售价。",
   "device_ids": [
    "honor-magic9-pro-max"
   ]
  },
  {
   "id": "2026-11-04-xiaomi-18-pro-my-reservation",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-04",
   "source": "TechRepublic",
   "url": "https://www.techrepublic.com/article/news-xiaomi-18-pro-apac-southeast-asia/",
   "title": "Xiaomi 18 Pro 系列 11 月全球上市，大马开放预约",
   "summary": "小米 11 月 2 日确认 18 Pro 与 18 Pro Max 本月全球开卖；大马同日开放预约，送 1,000 Mi Points 与加购优惠。大马售价与开卖日期未公布。",
   "device_ids": []
  },
  {
   "id": "2026-11-04-realme-1111-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-11-04",
   "source": "ProductNation",
   "url": "https://productnation.co/my/32259/realme-1111-sale-malaysia-deals/",
   "title": "realme 11.11 大促：TikTok Shop、Shopee、Lazada 最高 55% 折扣",
   "summary": "活动至 11 月 11 日；Shopee 上 realme P4x（4+256GB）RM729（原价 RM899），Lazada 上 C100 5G（4+128GB）RM899，TikTok Shop 上 P4 Lite RM499。",
   "device_ids": [
    "realme-p4x",
    "realme-c100-5g",
    "realme-p4-lite",
    "realme-pad-2"
   ]
  },
  {
   "id": "2026-11-04-honor-magic9-pro-max-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-11-04",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/409208/honor-magic9-pro-max-malaysia/",
   "title": "荣耀 Magic9 Pro Max 确认登陆大马",
   "summary": "中国版 ¥6,499 起，搭载骁龙 8 Elite Extreme Gen 6 与 8,800mAh 电池；大马上市日期、规格与售价待公布。",
   "device_ids": [
    "honor-magic9-pro-max"
   ]
  },
  {
   "id": "2026-11-04-galaxy-s26-rebate-my",
   "region": "MY",
   "category": "phone",
   "kind": "优惠",
   "date": "2026-11-04",
   "source": "ProductNation",
   "url": "https://productnation.co/my/32260/samsung-galaxy-s26-rebate-november-malaysia/",
   "title": "Galaxy S26 系列大马回扣最高 RM700，至 11 月 15 日",
   "summary": "S26 Ultra 256GB 回扣后 RM5,299、S26 256GB RM4,399、S26+ 256GB RM5,099、S26 FE 128GB RM2,499；官网、体验店与授权经销商均适用，售完即止。",
   "device_ids": [
    "galaxy-s26",
    "samsung-galaxy-s26plus",
    "galaxy-s26-ultra",
    "samsung-galaxy-s26-fe"
   ]
  },
  {
   "id": "2026-11-03-lenovo-tablets-my",
   "region": "MY",
   "category": "tablet",
   "kind": "上市",
   "date": "2026-11-03",
   "source": "GadgetMTech",
   "url": "https://gadgetmtech.com/lenovo-launches-new-tablet-line-up-in-malaysia",
   "title": "Lenovo 平板新阵容登陆大马，RM2,299 起",
   "summary": "Yoga Tab Plus Gen 2（RM3,999）、Yoga Tab Gen 2 与 Idea Tab Pro Gen 2（RM2,899）、Tab Plus Gen 2（RM2,299），以及 8.8 吋电竞平板 Legion Tab（RM3,399）。",
   "device_ids": [
    "yoga-tab-plus-gen2",
    "legion-tab-gen5",
    "lenovo-yoga-tab-gen2",
    "lenovo-idea-tab-pro-gen2",
    "lenovo-tab-plus-gen2"
   ]
  },
  {
   "id": "2026-11-02-xperia-10-viii-my",
   "region": "MY",
   "category": "phone",
   "kind": "价格",
   "date": "2026-11-02",
   "source": "My Mobile India",
   "url": "https://www.mymobileindia.com/sony-xperia-10-viii-malaysia-price-rises-by-rm800-despite-minimal-upgrades/",
   "title": "Sony Xperia 10 VIII 在马发售 RM2,999，比上代贵 RM800",
   "summary": "8GB+128GB 单一版本 11 月 2 日开卖，规格升级不多，售价明显提高。",
   "device_ids": [
    "sony-xperia-10-viii"
   ]
  },
  {
   "id": "2026-10-30-honor-pad-x7b-earbuds-my",
   "region": "MY",
   "category": "tablet",
   "kind": "上市",
   "date": "2026-10-30",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/11/03/honor-pad-x7b-malaysia-tablet-launch-price-specs/",
   "title": "荣耀 Pad X7b、Earbuds 5e、Earbuds X10 Play 在马开卖",
   "summary": "Pad X7b 有 9.7 吋 2K 屏与 8000mAh 电池，Wi-Fi 版 RM699、LTE 版 RM799；Earbuds 5e 原价 RM149、X10 Play 原价 RM59，官网目前限时价 RM99 / RM49 至 11 月 30 日。",
   "device_ids": [
    "honor-pad-x7b",
    "honor-earbuds-5e",
    "honor-earbuds-x10-play"
   ]
  },
  {
   "id": "2026-10-28-vivo-x-fold6-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-10-28",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/408574/vivo-x-fold6-malaysia-launch/",
   "title": "vivo X Fold6 低调在马开卖，12+512GB 单一版本",
   "summary": "官方价 RM8,699，vivo 官网优惠价 RM8,299；Dimensity 9500 系列芯片、8.02 吋内屏与 6,900mAh 电池。",
   "device_ids": [
    "vivo-x-fold6"
   ]
  },
  {
   "id": "2026-10-27-vivo-x500-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-10-27",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/408514/vivo-x500-series-launch-malaysia/",
   "title": "vivo X500 系列在马发布，RM4,699 起",
   "summary": "X500 RM4,699、X500 Pro RM5,699 起，11 月 3 日开卖；全系 IP68 / IP69、OriginOS 7。",
   "device_ids": [
    "vivo-x500",
    "vivo-x500-pro"
   ]
  },
  {
   "id": "2026-10-26-ipad-mini-2026-my",
   "region": "MY",
   "category": "tablet",
   "kind": "上市",
   "date": "2026-10-26",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/10/26/ipad-mini-2026-malaysia-a20-pro-official-price-specs/",
   "title": "iPad mini 改用 OLED 与 A20 Pro，大马 RM2,999 起",
   "summary": "首次支持 IP67 防尘防水，比上代贵 RM800。10 月 29 日预购，11 月 6 日开卖。",
   "device_ids": [
    "ipad-mini-2026"
   ]
  },
  {
   "id": "2026-10-23-iphone-duo-on-sale-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-10-23",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/10/23/iphone-duo-now-in-malaysia-apple-store-trx-launch-day-queue/",
   "title": "iPhone Duo 折叠屏在马开卖，RM9,499 起",
   "summary": "苹果首款折叠屏手机 10 月 23 日起在大马发售：7.6 吋内屏、5.4 吋外屏、A20 Pro，256GB RM9,499 至 2TB RM15,499；首批供货紧张。",
   "device_ids": [
    "iphone-duo"
   ]
  },
  {
   "id": "2026-10-19-cmf-clip-pro-buds-neo-my",
   "region": "MY",
   "category": "earbuds",
   "kind": "上市",
   "date": "2026-10-19",
   "source": "Lowyat.NET",
   "url": "https://www.lowyat.net/2026/407735/cmf-clip-pro-buds-neo-malaysia/",
   "title": "CMF Clip Pro、Buds Neo 在马开卖，RM129 起",
   "summary": "Clip Pro 是 CMF 首款耳夹式开放耳机，Hi-Res 认证、总续航 32.5 小时，售 RM359；Buds Neo 支持 35dB 降噪、总续航 52 小时，售 RM129。",
   "device_ids": [
    "nothing-cmf-clip-pro",
    "nothing-cmf-buds-neo"
   ]
  },
  {
   "id": "2026-10-09-infinix-smart-20e-my",
   "region": "MY",
   "category": "phone",
   "kind": "上市",
   "date": "2026-10-09",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/10/09/infinix-smart-20e-malaysia-launch-spec-features/",
   "title": "Infinix Smart 20e 在马推出，RM499 起",
   "summary": "120Hz 屏、IP64 防尘防泼溅与 MIL-STD-810H 军规抗摔，并支持 NFC；4+64GB RM499、4+128GB RM549。",
   "device_ids": [
    "infinix-smart-20e"
   ]
  },
  {
   "id": "2026-10-05-iqoo-16-my",
   "region": "MY",
   "category": "phone",
   "kind": "传闻",
   "date": "2026-10-05",
   "source": "SoyaCincau",
   "url": "https://soyacincau.com/2026/10/05/iqoo-16-launch-this-november-will-this-be-malaysias-first-snapdragon-8-elite-gen-6-smartphone/",
   "title": "iQOO 16 预计 11 月在马发布",
   "summary": "8,400mAh 电池、165Hz 屏幕、100W 有线 + 40W 无线快充；大马售价未公布，上代 iQOO 15 为 RM3,699 起。",
   "device_ids": [
    "iqoo-16",
    "iqoo-15"
   ]
  }
 ],
 "hist": {
  "from": "2026-11-28",
  "d": {
   "poco-x8s": {
    "8+256GB": "2026-11-28=1599 2026-12-02=1499 2026-12-16=1599 2026-12-17=1499 2027-01-01=1599"
   },
   "redmagic-12-pro": {
    "12+256GB": "2026-11-28=4499 2026-12-09=3999 2026-12-26=4499",
    "16+512GB": "2026-11-28=4999 2026-12-09=4499 2026-12-26=4999",
    "16+1TB": "2026-11-28=5899 2026-12-09=5399 2026-12-26=5899"
   },
   "iqoo-16": {
    "12+256GB": "2026-12-09=5499",
    "12+512GB": "2026-12-09=5899",
    "16+512GB": "2026-12-09=6399 2027-01-01=6599"
   },
   "iqoo-16s": {
    "8+256GB": "2026-12-09=2999",
    "12+256GB": "2026-12-09=3399"
   },
   "vivo-x500-pro": {
    "12+256GB": "2026-11-28=5799 2026-12-01=5999 2026-12-07=5799 2026-12-11=5099 2026-12-22=5799 2026-12-27=5399"
   },
   "vivo-x500": {
    "12+256GB": "2026-11-28=4699 2026-12-27=4499",
    "12+512GB": "2026-11-28=5299 2026-12-27=5099"
   },
   "oppo-find-x10": {
    "12+256GB": "2026-11-28=4999 2026-12-10=4799",
    "12+512GB": "2026-11-28=5599 2026-12-10=5299"
   },
   "oppo-find-x10-pro-max": {
    "16+512GB": "2026-11-28=6999 2026-12-10=6699"
   },
   "poco-c95-pro": {
    "6+128GB": "2026-12-01=829 2026-12-02=799 2026-12-16=829 2026-12-17=799 2027-01-01=829 2027-01-02=799",
    "8+256GB": "2026-12-01=999 2026-12-02=979 2026-12-16=999 2026-12-17=979 2027-01-01=999 2027-01-02=979"
   },
   "redmi-17c-5g": {
    "4+128GB": "2026-12-01=849"
   },
   "samsung-galaxy-a18": {
    "6+128GB": "2026-11-28=1099 2027-01-02=1409",
    "4+64GB": "2026-11-28=899 2027-01-02=1069"
   },
   "vivo-x-fold6": {
    "12+512GB": "2026-11-28=8299 2026-12-01=8699 2026-12-29=8299"
   },
   "vivo-x500-pro-max": {
    "12+256GB": "2026-11-28=6199 2026-12-01=6399 2026-12-07=6199 2026-12-27=5799",
    "12+512GB": "2026-11-28=6799 2026-12-01=6999 2026-12-07=6799 2026-12-27=6399"
   },
   "oppo-a6x-5g": {
    "4+128GB": "2026-11-28=999 2026-12-01=1099 2026-12-02=999"
   },
   "oppo-a7-pro-5g": {
    "6+256GB": "2026-11-28=1599 2026-12-01=1699 2026-12-02=1599 2027-01-01=1699",
    "8+256GB": "2026-11-28=1799 2026-12-01=1899 2026-12-02=1799 2027-01-01=1899"
   },
   "oppo-a7-pro-max-5g": {
    "8+256GB": "2026-11-28=2299 2026-12-01=2499 2026-12-02=2299 2027-01-01=2499"
   },
   "poco-f9-pro": {
    "12+256GB": "2026-11-28=3299 2026-12-01=2899 2026-12-02=2699 2026-12-16=2899 2026-12-17=2699 2027-01-01=2899",
    "12+512GB": "2026-11-28=3499 2026-12-01=3299 2026-12-02=2999 2026-12-16=3299 2026-12-17=2999 2027-01-01=3299 2027-01-02=3099"
   },
   "poco-f9-ultra": {
    "12+256GB": "2026-12-02=3399 2026-12-16=3599 2026-12-17=3399 2027-01-01=3599 2027-01-02=3499",
    "16+512GB": "2026-12-02=3899 2026-12-16=3999 2026-12-17=3899 2027-01-01=3999 2027-01-02=3899",
    "16+1TB": "2026-12-02=4599 2026-12-16=4799 2026-12-17=4599 2027-01-01=4799 2027-01-02=4699"
   },
   "poco-x8": {
    "8+256GB": "2026-12-01=1559 2026-12-02=1499 2026-12-16=1559 2026-12-17=1499 2027-01-01=1559 2027-01-02=1499",
    "12+256GB": "2026-12-01=1749 2026-12-02=1699 2026-12-16=1749 2026-12-17=1699 2027-01-01=1749 2027-01-02=1699"
   },
   "samsung-galaxy-a07s": {
    "4+64GB": "2026-11-28=599 2027-01-02=679"
   },
   "samsung-galaxy-a08": {
    "6+128GB": "2026-11-28=899 2027-01-02=1099"
   },
   "samsung-galaxy-s26-fe": {
    "8+256GB": "2026-11-28=3299 2027-01-01=2999",
    "8+512GB": "2026-11-28=4099 2027-01-01=3799"
   },
   "vivo-v80-lite-5g": {
    "8+256GB": "2026-11-28=1899 2026-12-01=1999 2026-12-03=1899"
   },
   "galaxy-z-fold8": {
    "12+256GB": "2026-11-28=6799 2027-01-01=6399",
    "12+512GB": "2026-11-28=7599 2027-01-01=7199",
    "16+1TB": "2026-11-28=9199 2027-01-01=8799"
   },
   "nubia-neo-5-max": {
    "8+256GB": "2026-12-07=1399",
    "8+512GB": "2026-12-07=1599"
   },
   "huawei-pura-90s-pro": {
    "12+256GB": "2026-12-05=2999 2026-12-24=3699 2026-12-25=2999",
    "12+512GB": "2026-12-01=2999 2026-12-05=3299 2026-12-24=3999 2026-12-25=3299"
   },
   "huawei-pura-90s-pro-max": {
    "12+512GB": "2026-11-28=4499 2026-12-24=4899 2026-12-25=4499"
   },
   "oppo-reno16-5g": {
    "8+256GB": "2026-11-28=2399 2026-12-01=2699 2026-12-02=2399",
    "12+256GB": "2026-11-28=2599 2026-12-01=2999 2026-12-02=2599",
    "12+512GB": "2026-11-28=3199 2026-12-01=3499 2026-12-02=3199"
   },
   "oppo-reno16-f-5g": {
    "8+256GB": "2026-11-28=1999 2026-12-01=2299 2026-12-02=1999",
    "8+128GB": "2026-11-28=1799 2026-12-01=1999 2026-12-02=1799"
   },
   "oppo-reno16-f-5g-eco-edition": {
    "8+128GB": "2026-11-28=1699 2026-12-01=1899 2026-12-02=1699"
   },
   "samsung-galaxy-z-fold8-ultra": {
    "12+256GB": "2026-11-28=7599 2027-01-01=7199",
    "12+512GB": "2026-11-28=8399 2027-01-01=7999"
   },
   "honor-600-pro-molly-limited-edition": {
    "12+512GB": "2026-12-17=3299 2026-12-20=3999"
   },
   "honor-magic-v6": {
    "16+512GB": "2026-11-28=6999 2026-12-01=7699 2026-12-02=6999",
    "16+1TB": "2026-11-28=8199 2026-12-01=8899 2026-12-02=8199"
   },
   "realme-p4-power-5g": {
    "12+256GB": "2026-12-25=1799"
   },
   "vivo-y31s-5g": {
    "6+128GB": "2026-11-28=939 2026-12-05=1199 2026-12-08=1099 2026-12-11=999 2026-12-20=1099",
    "6+256GB": "2026-11-28=1299 2027-01-01=1499"
   },
   "xiaomi-17t": {
    "12+256GB": "2026-11-28=2199 2026-12-02=2099 2026-12-16=2199 2026-12-17=2099 2027-01-01=2199 2027-01-02=2099"
   },
   "infinix-gt-50-pro": {
    "12+256GB": "2026-12-23=1899",
    "12+512GB": "2026-12-25=2559"
   },
   "iqoo-z11-5g": {
    "8+256GB": "2026-12-03=1979 2026-12-13=1599 2026-12-19=1999 2026-12-20=1599 2026-12-29=1899"
   },
   "iqoo-z11x-5g": {
    "8+128GB": "2026-11-28=1399 2026-12-13=1199 2026-12-19=1499 2026-12-20=1199",
    "8+256GB": "2026-11-28=1299 2026-12-13=1399 2026-12-19=1599"
   },
   "poco-c81-pro": {
    "4+64GB": "2026-12-05=449",
    "4+128GB": "2026-11-28=599 2026-12-01=699 2026-12-02=679 2026-12-16=699 2026-12-17=679 2027-01-01=699 2027-01-02=649",
    "4+256GB": "2026-11-28=689 2026-12-01=799 2026-12-02=759 2026-12-16=799 2026-12-17=759 2027-01-01=799 2027-01-02=759"
   },
   "vivo-x300-ultra": {
    "16+512GB": "2026-11-28=6099 2026-12-01=6799",
    "16+1TB": "2026-11-28=7099 2026-12-01=7799"
   },
   "realme-16-pro-plus": {
    "8+256GB": "2026-12-25=2299"
   },
   "honor-500-smart-5g": {
    "8+256GB": "2026-11-28=999 2026-12-01=1299 2026-12-02=999"
   },
   "nubia-neo-5-gt": {
    "12+256GB": "2026-12-14=1799",
    "12+512GB": "2026-12-14=1999"
   },
   "realme-c100-5g": {
    "4+256GB": "2026-12-25=999"
   },
   "realme-c100i": {
    "4+128GB": "2026-12-25=569"
   },
   "samsung-galaxy-a57-5g": {
    "12+512GB": "2026-11-28=3199 2027-01-02=3519"
   },
   "vivo-v70-fe-5g": {
    "8+512GB": "2026-11-28=1899 2027-01-01=1999"
   },
   "infinix-note-60-ultra": {
    "12+512GB": "2026-12-23=2999"
   },
   "infinix-note-60-pro": {
    "8+256GB": "2026-12-23=1499",
    "12+256GB": "2026-12-25=1799"
   },
   "iqoo-15r": {
    "12+256GB": "2026-12-07=3199",
    "12+512GB": "2026-12-07=3499"
   },
   "poco-x8-pro": {
    "8+256GB": "2026-11-28=1899 2026-12-02=1799 2026-12-16=1899 2026-12-17=1799 2027-01-01=1899 2027-01-02=1849",
    "8+512GB": "2026-11-28=2199 2026-12-02=2059 2026-12-16=2199 2026-12-17=2059 2027-01-01=2199 2027-01-02=2099",
    "12+512GB": "2026-11-28=2299 2026-12-02=2199 2026-12-16=2299 2026-12-17=2199 2027-01-01=2299"
   },
   "poco-x8-pro-max": {
    "12+256GB": "2026-11-28=2549 2026-12-02=2399 2026-12-16=2549 2026-12-17=2399 2027-01-01=2549 2027-01-02=2399",
    "12+512GB": "2026-11-28=2799 2026-12-02=2599 2026-12-16=2799 2026-12-17=2599 2027-01-01=2799 2027-01-02=2599"
   },
   "realme-16-pro-5g": {
    "12+512GB": "2026-12-25=2049"
   },
   "realme-note-80": {
    "4+64GB": "2026-12-25=549"
   },
   "galaxy-s26-ultra": {
    "12+256GB": "2026-11-28=5299 2027-01-01=4999",
    "12+512GB": "2026-11-28=6099 2027-01-01=5799"
   },
   "samsung-galaxy-s26plus": {
    "12+256GB": "2026-11-28=5099 2027-01-01=5399"
   },
   "vivo-y21-5g": {
    "4+128GB": "2026-11-28=899 2026-12-01=999",
    "8+256GB": "2026-11-28=1099 2026-12-03=1599 2026-12-11=1199 2026-12-23=1599",
    "4+256GB": "2026-11-28=1099 2026-12-01=1199"
   },
   "infinix-note-edge": {
    "8+256GB": "2026-12-23=1099"
   },
   "huawei-mate-x7": {
    "16+512GB": "2026-11-28=6688 2026-12-24=8688 2026-12-25=6688"
   },
   "samsung-galaxy-a07-5g": {
    "8+256GB": "2026-11-28=1399 2027-01-02=1699"
   },
   "iqoo-15": {
    "12+256GB": "2026-11-28=3299 2026-12-08=3999 2026-12-29=3799 2027-01-01=3999"
   },
   "poco-f8-pro": {
    "12+256GB": "2026-11-28=2499 2026-12-01=2699 2026-12-02=2399 2026-12-16=2699 2026-12-17=2399 2027-01-01=2699 2027-01-02=2399",
    "12+512GB": "2026-11-28=2699 2026-12-01=2799 2026-12-02=2599 2026-12-16=2799 2026-12-17=2599 2027-01-01=2799 2027-01-02=2599"
   },
   "poco-f8-ultra": {
    "12+256GB": "2026-11-28=3299 2026-12-01=3199 2026-12-02=2999 2026-12-16=3199 2026-12-17=2999 2027-01-01=3199",
    "16+512GB": "2026-11-28=3599 2026-12-01=3549 2026-12-02=3299 2026-12-16=3549 2026-12-17=3299 2027-01-01=3549 2027-01-02=3399"
   },
   "honor-magic-v5": {
    "16+512GB": "2026-11-28=4999 2026-12-01=6999"
   },
   "infinix-hot-70": {
    "6+128GB": "2026-12-25=919"
   },
   "infinix-note-50-proplus-5g": {
    "12+256GB": "2026-12-25=1799"
   },
   "infinix-smart-20": {
    "4+64GB": "2026-12-25=579",
    "4+128GB": "2026-12-25=639"
   },
   "nothing-phone-3a": {
    "12+256GB": "2026-11-28=1349 2026-12-01=1399"
   },
   "nothing-phone-3a-lite": {
    "8+256GB": "2026-11-28=1070 2026-12-01=1109"
   },
   "nubia-a57": {
    "4+128GB": "2026-12-11=549"
   },
   "nubia-a77-5g": {
    "6+128GB": "2026-12-11=1099"
   },
   "nubia-neo-3-5g": {
    "8+256GB": "2026-11-28=999 2026-12-14=899"
   },
   "nubia-neo-3-gt": {
    "12+256GB": "2026-12-14=1099"
   },
   "nubia-neo-5-5g": {
    "8+256GB": "2026-12-14=1199"
   },
   "nubia-v80-max": {
    "8+128GB": "2026-12-14=749",
    "8+256GB": "2026-11-28=899 2026-12-14=999"
   },
   "oppo-reno15-pro-5g": {
    "12+512GB": "2026-11-28=2499 2026-12-01=3299 2026-12-09=2499 2026-12-16=3299"
   },
   "poco-c71": {
    "4+64GB": "2026-11-28=579 2026-12-01=659 2026-12-02=629 2026-12-16=659 2026-12-17=629 2027-01-01=659 2027-01-02=589",
    "4+128GB": "2026-11-28=659 2026-12-01=699 2026-12-02=679 2026-12-16=699 2026-12-17=679 2027-01-01=699 2027-01-02=659"
   },
   "poco-m7": {
    "6+128GB": "2026-11-28=859 2026-12-01=899",
    "8+256GB": "2026-11-28=959 2026-12-01=1099"
   },
   "vivo-v60-lite-5g": {
    "8+256GB": "2026-11-28=1199 2026-12-14=1499"
   },
   "vivo-x-fold5": {
    "16+512GB": "2026-12-13=4999 2026-12-20=5999"
   },
   "yoga-tab-plus-gen2": {
    "": "2026-12-01=3699 2026-12-15=3999 2026-12-20=3699 2027-01-02=4799"
   },
   "legion-tab-gen5": {
    "": "2026-11-28=3179 2026-12-01=3279 2026-12-15=3399 2026-12-20=3599"
   },
   "honor-pad-20": {
    "6+256GB": "2026-11-28=1999 2027-01-01=1799"
   },
   "redmagic-astra-2": {
    "12+256GB": "2026-12-04=3899 2026-12-05=3599",
    "16+512GB": "2026-12-04=4699 2026-12-05=4399"
   },
   "matepad-air-2026": {
    "8+256GB": "2026-11-28=2999 2026-12-24=3999 2026-12-25=2999"
   },
   "huawei-matepad-pro-max": {
    "12+512GB": "2026-11-28=4999 2026-12-24=5999 2026-12-25=4999 2026-12-31=5499"
   },
   "poco-pad-c1": {
    "4+64GB": "2026-11-28=579 2026-12-01=699 2027-01-02=649",
    "6+128GB": "2026-12-01=849 2027-01-02=799"
   },
   "huawei-matepad-11-5-s-2026": {
    "12+256GB": "2026-11-28=1999 2026-12-01=2199 2026-12-12=1599 2027-01-01=2199"
   },
   "huawei-matepad-mini-papermatte-edition": {
    "12+256GB": "2026-11-28=1999 2026-12-01=2399"
   },
   "redmi-pad-2-9-7": {
    "4+64GB": "2026-12-02=599 2026-12-16=649 2026-12-17=599 2027-01-02=649",
    "4+128GB": "2026-12-02=749",
    "4+64GB · 4G": "2026-12-02=699 2026-12-16=749 2026-12-17=699 2027-01-02=749",
    "4+128GB · 4G": "2026-12-02=849"
   },
   "xiaomi-pad-8-pro": {
    "8+256GB": "2026-11-28=2799 2026-12-01=2699",
    "12+512GB": "2026-11-28=2999 2026-12-03=3299"
   },
   "xiaomi-pad-8": {
    "8+128GB": "2026-11-28=1699 2026-12-01=1799 2026-12-02=1699 2026-12-16=1799 2026-12-17=1699 2027-01-01=1799 2027-01-02=1699"
   },
   "redmi-pad-2-pro": {
    "6+128GB": "2026-11-28=1299 2027-01-02=1399"
   },
   "honor-pad-10": {
    "8+256GB · Wi-Fi": "2026-11-28=1699 2026-12-01=1999 2026-12-02=1899",
    "8+256GB · 5G": "2026-11-28=2099 2026-12-01=2199 2026-12-02=2099"
   },
   "honor-pad-x9a": {
    "8+256GB · LTE": "2026-11-28=1499 2026-12-01=1699 2026-12-02=1199"
   },
   "huawei-matepad-11-5-2025": {
    "8+128GB": "2026-11-28=1299 2026-12-24=1599 2026-12-25=1299"
   },
   "huawei-matepad-11-5-2025-papermatte-edition": {
    "8+256GB": "2026-11-28=1599 2026-12-01=1899 2026-12-05=1599 2026-12-24=1899 2026-12-25=1599"
   },
   "huawei-matepad-12-x-papermatte-edition": {
    "12+256GB": "2026-11-28=2199 2026-12-01=2499 2026-12-31=2199"
   },
   "huawei-matepad-se-11": {
    "4+128GB · Wi-Fi": "2026-11-28=999 2026-12-01=949 2026-12-10=899 2026-12-15=949 2026-12-31=899",
    "8+128GB · Wi-Fi": "2026-11-28=1199 2027-01-01=1299"
   },
   "huawei-matepad-pro-12": {
    "12+512GB": "2026-12-31=5499"
   },
   "infinix-xpad-30e": {
    "4+128GB": "2026-12-23=699",
    "8+256GB": "2026-12-25=1159"
   },
   "infinix-xpad-edge": {
    "8+256GB": "2026-12-23=1499"
   },
   "infinix-xpad-gt": {
    "8+256GB": "2026-12-25=1899"
   },
   "oppo-pad-3-matte-display-edition": {
    "8+256GB": "2026-11-28=1599 2026-12-01=1999 2026-12-02=1599"
   },
   "redmi-pad-2": {
    "4+128GB": "2026-11-28=799 2027-01-02=899",
    "4+128GB · 4G": "2026-11-28=899 2027-01-02=999",
    "8+256GB": "2026-12-18=999"
   },
   "xiaomi-pad-7": {
    "8+256GB": "2026-11-28=1599 2026-12-02=1499"
   },
   "xiaomi-pad-7-pro": {
    "8+256GB": "2026-11-28=2499 2026-12-01=2299 2026-12-02=2199 2026-12-16=2299 2026-12-17=2199 2027-01-01=2299",
    "12+512GB": "2026-11-28=2699 2026-12-02=2299 2026-12-16=2599 2026-12-17=2499 2027-01-01=2599"
   },
   "xiaomi-pad-mini": {
    "12+512GB": "2026-12-02=2099 2026-12-16=2199"
   },
   "honor-earbuds-5e": {
    "": "2026-11-28=99 2026-12-01=149 2026-12-02=119 2027-01-01=149"
   },
   "honor-earbuds-x10-play": {
    "": "2026-11-28=49 2026-12-01=59 2026-12-02=49 2027-01-01=59"
   },
   "huawei-freebuds-se-5-max": {
    "": "2026-12-01=144 2026-12-15=189"
   },
   "nothing-headphone-1-pro": {
    "": "2026-11-28=1399 2026-12-01=1349"
   },
   "huawei-freebuds-neo": {
    "": "2026-11-28=399 2026-12-24=499 2026-12-25=399"
   },
   "nothing-ear-3a": {
    "": "2026-11-28=339 2026-12-01=349"
   },
   "oppo-enco-buds3s": {
    "": "2026-11-28=129 2026-12-01=249 2026-12-02=149 2026-12-09=129 2026-12-16=149 2026-12-17=129 2026-12-19=149 2026-12-24=129 2027-01-01=149"
   },
   "oppo-enco-air5s": {
    "": "2026-12-01=299 2026-12-02=249"
   },
   "honor-earbuds-x10-lite": {
    "": "2026-11-28=99 2026-12-02=79 2027-01-01=99"
   },
   "nothing-headphone-a": {
    "": "2026-11-28=599 2026-12-01=659"
   },
   "oppo-enco-clip2-open-earbuds": {
    "": "2026-11-28=699 2026-12-01=799 2026-12-02=599 2027-01-01=699"
   },
   "huawei-freeclip-2": {
    "": "2026-11-28=699 2026-12-24=749 2026-12-25=699"
   },
   "huawei-freebuds-7i": {
    "": "2026-11-28=299 2026-12-24=329 2026-12-25=299"
   },
   "huawei-freebuds-se-4-anc": {
    "": "2026-11-28=159 2026-12-15=109"
   },
   "huawei-freeclip": {
    "": "2026-11-28=459 2027-01-01=899"
   },
   "infinix-ai-buds": {
    "": "2026-12-25=399"
   },
   "infinix-gt-buds-5": {
    "": "2026-12-25=169"
   },
   "infinix-xbuds-h5": {
    "": "2026-12-25=59"
   },
   "infinix-zclip": {
    "": "2026-12-25=189"
   },
   "iqoo-buds-air": {
    "": "2026-11-28=79 2026-12-12=69 2026-12-19=79 2027-01-01=99"
   },
   "nothing-cmf-buds-2": {
    "": "2026-11-28=149 2026-12-02=299"
   },
   "nothing-cmf-buds-pro-2": {
    "": "2026-11-28=299 2026-12-01=249"
   },
   "nothing-cmf-headphone-pro": {
    "": "2026-11-28=359 2026-12-01=389"
   },
   "nothing-headphone-1": {
    "": "2026-11-28=899 2026-12-02=1099"
   },
   "oppo-enco-air4": {
    "": "2026-11-28=149 2026-12-01=249 2026-12-09=149 2026-12-16=249 2026-12-17=149 2026-12-19=249 2026-12-24=149"
   },
   "oppo-enco-buds3": {
    "": "2026-11-28=99 2026-12-01=129 2026-12-02=99"
   },
   "realme-buds-air8": {
    "": "2026-12-25=299"
   },
   "realme-buds-clip": {
    "": "2026-11-28=399 2026-12-25=249"
   },
   "realme-buds-t200": {
    "": "2026-11-28=199 2026-12-25=99"
   },
   "realme-buds-t200-lite": {
    "": "2026-12-25=69"
   },
   "redmi-buds-5-pro": {
    "": "2026-12-01=179"
   },
   "sony-inzone-buds": {
    "": "2026-11-28=899 2026-12-14=699"
   },
   "sony-linkbuds-fit": {
    "": "2026-12-07=499"
   },
   "sony-linkbuds-open": {
    "": "2026-12-07=599"
   },
   "sony-wf-1000xm5": {
    "": "2026-12-03=699"
   },
   "sony-wf-c510": {
    "": "2026-12-03=209 2026-12-30=213"
   },
   "techlife-studio-h1": {
    "": "2026-12-25=199"
   },
   "xiaomi-openwear-stereo": {
    "": "2026-12-01=375"
   },
   "honor-watch-x5-play": {
    "": "2026-11-28=159 2026-12-02=129 2027-01-01=159"
   },
   "huawei-watch-gt-7": {
    "": "2026-11-28=1099 2026-12-24=1199 2026-12-25=999"
   },
   "huawei-watch-gt-7-pro": {
    "": "2026-11-28=1399 2026-12-24=1499 2026-12-25=1299"
   },
   "redmi-watch-6-lite": {
    "": "2026-12-01=219 2026-12-02=249 2026-12-15=219"
   },
   "huawei-watch-kids-x1-pro": {
    "": "2026-11-28=1299 2026-12-24=1599 2026-12-25=1299"
   },
   "xiaomi-watch-s5": {
    "46mm": "2026-11-30=659 2026-12-01=639 2026-12-25=659"
   },
   "huawei-watch-fit-5": {
    "": "2026-11-28=649 2026-12-11=599 2026-12-15=649 2026-12-31=599"
   },
   "huawei-watch-fit-5-pro": {
    "": "2026-11-28=899 2026-12-24=1099 2026-12-25=899"
   },
   "huawei-watch-gt-runner-2": {
    "43mm": "2026-11-28=1099 2026-12-24=1499 2026-12-25=1099"
   },
   "oppo-watch-x3": {
    "雾钛色": "2026-12-03=1499",
    "曜石黑": "2026-12-03=1399"
   },
   "huawei-band-11": {
    "": "2026-11-28=189 2026-12-11=139 2026-12-15=189 2026-12-31=139"
   },
   "huawei-band-11-pro": {
    "": "2026-11-28=269 2026-12-11=229 2026-12-15=269 2026-12-31=229"
   },
   "cmf-watch-3-pro": {
    "": "2026-11-28=349 2026-12-01=369"
   },
   "huawei-watch-gt6-pro": {
    "": "2026-12-11=1299"
   },
   "honor-band-10": {
    "": "2026-11-28=99 2026-12-01=199"
   },
   "honor-watch-5": {
    "": "2026-11-28=499 2026-12-01=599 2026-12-02=499"
   },
   "honor-watch-fit": {
    "": "2026-11-28=399 2026-12-02=319 2027-01-01=399"
   },
   "huawei-watch-d2": {
    "": "2026-11-28=1499 2026-12-24=1999 2026-12-25=1499"
   },
   "huawei-watch-fit-4": {
    "": "2026-11-28=499 2026-12-11=449 2026-12-15=499 2026-12-31=449"
   },
   "huawei-watch-fit-4-nfc": {
    "": "2026-12-11=499 2026-12-15=549 2026-12-31=499"
   },
   "huawei-watch-gt-6": {
    "41mm": "2026-12-08=599 2026-12-11=1099 2026-12-12=599 2026-12-13=499 2026-12-19=599 2027-01-01=1099",
    "46mm": "2026-11-28=899 2026-12-08=1099 2026-12-12=549 2027-01-01=1099"
   },
   "infinix-gtwatch-5-pro": {
    "": "2026-11-28=340 2026-12-23=299"
   },
   "infinix-xband": {
    "": "2026-12-25=169"
   },
   "oppo-watch-s": {
    "银光色": "2026-12-03=699 2026-12-09=599 2026-12-16=699 2026-12-24=599 2027-01-01=699",
    "幻影黑": "2026-12-03=599 2026-12-09=499 2026-12-16=599 2026-12-24=499 2027-01-01=699",
    "空气银": "2026-12-03=599 2026-12-09=499 2026-12-16=599 2026-12-24=499 2027-01-01=699"
   },
   "redmi-watch-5-lite": {
    "": "2026-12-01=199"
   },
   "vivo-v80-fe": {
    "6+256GB": "2026-12-08=2399"
   },
   "nothing-cmf-buds-neo": {
    "": "2026-11-28=129 2026-12-30=109"
   },
   "nothing-cmf-clip-pro": {
    "": "2026-11-28=290 2026-12-01=300"
   },
   "xiaomi-18-pro-max": {
    "16+1TB": "2026-12-24=6999"
   },
   "xiaomi-watch-s5-41mm": {
    "41mm 不锈钢": "2026-12-15=739",
    "41mm 陶瓷白": "2026-12-15=839"
   },
   "xiaomi-clip": {
    "": "2026-12-15=559"
   },
   "realme-watch-s5": {
    "": "2026-11-28=499 2026-12-25=399 2026-12-29=499"
   },
   "sony-mdr-3r": {
    "银色": "2026-12-05=299",
    "黑色": "2026-12-05=399"
   },
   "lenovo-yoga-tab-gen2": {
    "": "2026-12-01=2659 2026-12-15=2899 2026-12-20=2659"
   },
   "lenovo-idea-tab-pro-gen2": {
    "": "2026-11-30=1849 2026-12-01=1949 2026-12-15=2299 2026-12-20=1999"
   },
   "lenovo-tab-plus-gen2": {
    "": "2026-11-28=1829 2026-12-01=1929 2026-12-15=2299 2026-12-20=1929"
   },
   "oppo-watch-5": {
    "薄荷绿 / 酷黑": "2026-12-06=599",
    "闪耀紫": "2026-12-06=699"
   },
   "huawei-watch-d3": {
    "": "2026-12-16=1999"
   },
   "nubia-neo-5-gt-aquacore-cooling-edition": {
    "12+256GB": "2026-12-12=1699 2026-12-18=1799"
   },
   "nubia-pad-se": {
    "4+128GB": "2026-12-25=699"
   }
  }
 }
};
