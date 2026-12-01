# Loon 插件

针对抖音、微博、KOOK 和酷安的 Loon 插件。把需要的订阅地址添加到 Loon 的插件列表；使用需要 HTTPS 复写的插件时，启用 MITM 并信任 Loon 的 CA 证书。

```text
https://ghproxy.net/https://raw.githubusercontent.com/qiuyue0/loon-plugins/main/Plugins/douyin.lpx, enabled=true
https://ghproxy.net/https://raw.githubusercontent.com/qiuyue0/loon-plugins/main/Plugins/weibo.lpx, enabled=true
https://ghproxy.net/https://raw.githubusercontent.com/qiuyue0/loon-plugins/main/Plugins/KOOK_ad_cache_fix.lpx, enabled=true
https://ghproxy.net/https://raw.githubusercontent.com/qiuyue0/loon-plugins/main/Plugins/coolapk.lpx, enabled=true
```

- **抖音**：过滤推荐流中的部分直播、拍同款、广告和小游戏。广告规则包括移除条目元数据中明确标记 `ad_data.is_ads: true` 的整条视频，不按品牌或文案匹配。规则根据有限样本推断，可能漏掉或误过滤；小游戏额外保留“黑洞入侵”的名称匹配。
- **微博**：拦截部分开屏广告域名，并过滤部分接口中的广告条目和推广卡片。
- **KOOK**：调整广告配置与部分精选页内容；已缓存的广告可能不会立即消失。
- **酷安**：在 `/v6/main/init` 响应的 `data[].extraDataArr` 中，将已有的 `SplashAd.onResume` 设为数字 `0`，将已有的 `SplashAd.timeout` 设为字符串 `"500"` 以测试黑屏等待时间，将已有的 `Ad.PRELOAD` 设为字符串 `"0"`，将已有的 `Ad.SPLASH_RETRY_PERIOD` 设为字符串 `"86400"`，移除其他以 `SplashAd.`、`--SplashAd.` 或 `Ad.` 开头的键，保留首页和播放器等设置。启动配置复写需对 `api.coolapk.com` 启用 MITM。`/v6/sponsor/loadAd` 暂时放行，以便抓取服务器的原始响应。第三方广告 SDK 域名拦截无需 MITM，也会影响其他应用。

插件使用 Loon 的新版脚本和复写语法；抖音和酷安插件需要 Loon 3.5.1 (983) 或更新版本。MITM 仅对各插件指定的域名启用。抖音脚本也通过 ghproxy.net 下载，无需另行手动安装。

酷安开屏广告域名参考：[Loon 社区酷安插件](https://github.com/Thelongdarkorg/loon-plugins/blob/main/coolapk_splash_ad_block.plugin)。

抓包脱敏、分析和规则生成的可复用提示词见 [抓包分析提示词](docs/capture-analysis-prompt.md)。
