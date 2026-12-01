# Loon 插件

针对抖音、微博、KOOK 和酷安的 Loon 插件。把需要的订阅地址添加到 Loon 的插件列表；使用需要 HTTPS 复写的插件时，启用 MITM 并信任 Loon 的 CA 证书。

```text
https://ghproxy.net/https://raw.githubusercontent.com/qiuyue0/loon-plugins/main/Plugins/douyin.lpx, enabled=true
https://ghproxy.net/https://raw.githubusercontent.com/qiuyue0/loon-plugins/main/Plugins/weibo.lpx, enabled=true
https://ghproxy.net/https://raw.githubusercontent.com/qiuyue0/loon-plugins/main/Plugins/KOOK_ad_cache_fix.lpx, enabled=true
https://ghproxy.net/https://raw.githubusercontent.com/qiuyue0/loon-plugins/main/Plugins/coolapk.lpx, enabled=true
```

- **抖音**：过滤推荐流中的部分直播、拍同款、广告和小游戏。广告规则包括移除条目元数据中明确标记 `ad_data.is_ads: true` 的整条视频，不按品牌或文案匹配。规则根据有限样本推断，可能漏掉或误过滤；小游戏额外保留“黑洞入侵”的名称匹配。
  同一插件已集成 [Douyin Lite Plus](https://github.com/k6nfmm7dbr-commits/douyin-lite/blob/main/surge/douyin-lite-plus.sgmodule)：按域名拦截广告 SDK、投放与日志上报（其中 `*ads*-normal.zijieapi.com` 规则需 Loon build 1008+），并对 `aweme.snssdk.com/api/ad/` 和 `zlink.ugsdk.cn/ad/` 下的请求返回 HTTP 200 和空 JSON 对象。域名拦截不需要 MITM，也会作用于其他 App 访问这些域名的请求。
  Plus 的 `api*-normal-*.amemv.com/api/ad/` 路径规则也已保留，但插件默认不解密这组抖音主接口。仅在确认抖音 App 能正常解密某个具体主机时，才把该主机加入 MITM；若出现 `MITM Failed`，撤掉对应的自定义主机条目。不要为此添加 `*.amemv.com`。
- **微博**：拦截部分开屏广告域名，并过滤部分接口中的广告条目和推广卡片。
- **KOOK**：调整广告配置与部分精选页内容；已缓存的广告可能不会立即消失。
- **酷安**：仅复写 `/v6/main/init` 的开屏配置，需对 `api.coolapk.com` 启用 MITM。默认清空三个开屏广告位、将回前台开关及有效期置零、关闭预加载，并把互动方式改为仅点击。四组规则可在插件内分别关闭。不拦截广告 SDK 域名，也不改写 `loadAd`。

插件使用 Loon 的新版脚本和复写语法；抖音和酷安插件需要 Loon 3.5.1 (983) 或更新版本。MITM 仅对各插件指定的域名启用。抖音脚本也通过 ghproxy.net 下载，无需另行手动安装。

酷安开屏规则移植自 [imacte 的 Coolapk-AdBlock.plugin](https://github.com/imacte/Loon-plugins/blob/2def7a0c18b11b0562acffcf9b37f6712f0fb634/plugins/Coolapk-AdBlock.plugin)，其 MIT 许可保留在插件内。

抓包脱敏、分析和规则生成的可复用提示词见 [抓包分析提示词](docs/capture-analysis-prompt.md)。
