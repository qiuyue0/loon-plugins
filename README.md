# Loon 插件

针对抖音、微博和 KOOK 的 Loon 插件。把需要的订阅地址添加到 Loon 的插件列表，启用插件和 MITM，并信任 Loon 的 CA 证书。

```text
https://ghproxy.net/https://raw.githubusercontent.com/qiuyue0/loon-plugins/main/Plugins/douyin.lpx, enabled=true
https://ghproxy.net/https://raw.githubusercontent.com/qiuyue0/loon-plugins/main/Plugins/weibo.lpx, enabled=true
https://ghproxy.net/https://raw.githubusercontent.com/qiuyue0/loon-plugins/main/Plugins/KOOK_ad_cache_fix.lpx, enabled=true
```

- **抖音**：过滤推荐流中符合已观察到的直播、拍同款视频结构的条目，以及包含“黑洞入侵”的视频。规则根据有限样本推断，可能漏掉或误过滤；黑洞入侵按名称匹配。
- **微博**：拦截部分开屏广告域名，并过滤部分接口中的广告条目和推广卡片。
- **KOOK**：调整广告配置与部分精选页内容；已缓存的广告可能不会立即消失。

插件使用 Loon 的新版脚本和复写语法；抖音插件需要 Loon 3.5.1 (983) 或更新版本。MITM 仅对各插件指定的域名启用。抖音脚本也通过 ghproxy.net 下载，无需另行手动安装。
