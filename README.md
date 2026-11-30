# Loon 插件

针对抖音、微博、KOOK 和酷安的 Loon 插件。把需要的订阅地址添加到 Loon 的插件列表；使用需要 HTTPS 复写的插件时，启用 MITM 并信任 Loon 的 CA 证书。

```text
https://ghproxy.net/https://raw.githubusercontent.com/qiuyue0/loon-plugins/main/Plugins/douyin.lpx, enabled=true
https://ghproxy.net/https://raw.githubusercontent.com/qiuyue0/loon-plugins/main/Plugins/weibo.lpx, enabled=true
https://ghproxy.net/https://raw.githubusercontent.com/qiuyue0/loon-plugins/main/Plugins/KOOK_ad_cache_fix.lpx, enabled=true
https://ghproxy.net/https://raw.githubusercontent.com/qiuyue0/loon-plugins/main/Plugins/coolapk.lpx, enabled=true
```

- **抖音**：过滤推荐流中符合已观察到的直播、拍同款、部分广告和小游戏结构的整条内容。规则根据有限样本推断，可能漏掉或误过滤。
- **微博**：拦截部分开屏广告域名，并过滤部分接口中的广告条目和推广卡片。
- **KOOK**：调整广告配置与部分精选页内容；已缓存的广告可能不会立即消失。
- **酷安**：尝试通过全局拦截第三方广告 SDK 域名过滤开屏广告，无需 MITM。规则不只影响酷安，其他应用如有异常可关闭插件；效果和开屏等待时间尚需实际验证。

插件使用 Loon 的新版脚本和复写语法；抖音插件需要 Loon 3.5.1 (983) 或更新版本。MITM 仅对各插件指定的域名启用。抖音脚本也通过 ghproxy.net 下载，无需另行手动安装。

## 抖音过滤范围

插件针对 `aweme.snssdk.com` 的 `/aweme/v2/feed/` 信息流响应，尝试过滤整条视频或卡片，而不是只隐藏按钮。当前条件基于抓包中的 Protobuf 字段推断，并非已确认的官方协议：

- **拍同款**：带有观察到的 `415` 字段即过滤，不再要求同时存在其他辅助字段。范围扩大后可能误筛带有同一字段的其他视频，也可能漏掉不同格式的拍同款。
- **直播和部分广告**：分别依据观察到的 `126`、`238` 等字段组合过滤，未覆盖的卡片结构可能仍会出现。
- **小游戏**：在部分字段中匹配小游戏标记，并以“黑洞入侵”名称作为兜底；可能漏掉其他结构，也可能误筛提及该名称的普通视频。

脚本尝试请求未压缩响应；若服务器仍返回无法识别的格式，或解析失败，脚本会保留原始响应。离线样本通过不等于手机实际生效；已有缓存或其他接口的数据也可能不受影响。出现误筛或加载异常时，可关闭抖音插件恢复，再提供样本以便调整。

本仓库的订阅版抖音插件从 `ghproxy.net` 加载脚本。如果使用 iCloud 本地版，应在 `Loon/Plugins` 放置引用本地 `douyin-filter.js` 的插件，并在 `Loon/Scripts` 放置同名脚本；配置中使用 `douyin.lpx, enabled=true`。更新后需要让 Loon 同步并重新加载脚本。

酷安开屏广告域名参考：[Loon 社区酷安插件](https://github.com/Thelongdarkorg/loon-plugins/blob/main/coolapk_splash_ad_block.plugin)。

抓包脱敏、分析和规则生成的可复用提示词见 [抓包分析提示词](docs/capture-analysis-prompt.md)。
