# Loon 插件（最终方案）

个人自用的 Loon 插件仓库，只保留最终可用版本。所有插件通过 GitHub Pages 分发，避免 raw.githubusercontent.com 下载失败。

一键导入：在 iPhone Safari 打开对应链接即可导入 Loon。

# 插件

## 起点读书签到

- 插件文件：`qdreader.loon.plugin`，签到脚本：`qdreader.js`（镜像自上游 Yuheng0101/X，插件内已改走 CDN）
- 一键导入：https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fhewuan666.github.io%2Floon-plugins%2Fqdreader.loon.plugin
- 使用：启用插件并开启抓取重写，打开起点读书进「我的 → 福利中心」抓取 Cookie；默认每天 02:11 自动签到。Cookie 过期后重新进福利中心抓一次。

## 酷安去广告（优化版）

- 插件文件：`CoolApk_remove_ads.lpx`，首页过滤脚本：`CoolApk_index.js`
- 一键导入：https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fhewuan666.github.io%2Floon-plugins%2FCoolApk_remove_ads.lpx
- 说明：基于可莉原版优化，修复首页过滤、酷安域名强制直连；主页顶部轮播图横幅保留。不要与原版同时启用。

## 淘宝去广告（优化版）

- 插件文件：`Taobao_remove_ads.lpx`
- 一键导入：https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fhewuan666.github.io%2Floon-plugins%2FTaobao_remove_ads.lpx

## 番茄小说去广告（优化版）

- 插件文件：`DragonRead_remove_ads.lpx`
- 一键导入：https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fhewuan666.github.io%2Floon-plugins%2FDragonRead_remove_ads.lpx

## 什么值得买去广告（优化版）

- 插件文件：`smzdm_remove_ads.lpx`
- 一键导入：https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fhewuan666.github.io%2Floon-plugins%2Fsmzdm_remove_ads.lpx

## 高德地图去广告（优化版）

- 插件文件：`Amap_remove_ads.lpx`，过滤文件：`Amap_updatable.jq`、`Amap_search_poi_detail.jq`
- 一键导入：https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fhewuan666.github.io%2Floon-plugins%2FAmap_remove_ads.lpx

## 12306 去广告（优化版）

- 插件文件：`12306_remove_ads.lpx`，脚本：`12306_remove_ads.js`
- 一键导入：https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fhewuan666.github.io%2Floon-plugins%2F12306_remove_ads.lpx

## 中国联通（优化版）

- 插件文件：`Unicom.lpx`，脚本：`unicom-ad-clean.js`（去广告）、`unicom_sign.js`（每日 08:15 自动签到）
- 一键导入：https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fhewuan666.github.io%2Floon-plugins%2FUnicom.lpx
- 说明：由 Tag36 的 Surge 模块转换而来。

## 百度贴吧去广告（优化版）

- 插件文件：`Tieba_remove_ads.lpx`，脚本：`tieba-proto.js`
- 一键导入：https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fhewuan666.github.io%2Floon-plugins%2FTieba_remove_ads.lpx
- 说明：贴吧/百度图片域名强制直连。不要与可莉原版同时启用。

## General（镜像版）

- 插件文件：`General.lpx`
- 一键导入：https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fhewuan666.github.io%2Floon-plugins%2FGeneral.lpx
- 说明：镜像自上游，避免 raw.githubusercontent.com 下载失败。不要与原版同时启用。

## 抖音直连

- 插件文件：`Douyin_direct.lpx`，规则列表：`Douyin_direct.list`
- 一键导入：https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fhewuan666.github.io%2Floon-plugins%2FDouyin_direct.lpx
- 说明：抖音域名强制直连，避免 IP 属地变成节点位置。规则列表可单独作为远程规则订阅。

## GitHub 安装包列表修复（优化版）

- 插件文件：`GitHub_assets_fix.lpx`，脚本：`github-assets.js`
- 一键导入：https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fhewuan666.github.io%2Floon-plugins%2FGitHub_assets_fix.lpx
- 说明：修复旧版 iOS Safari 打开 GitHub Release 页面时安装包列表一直转圈的问题。

# 规则

远程规则订阅，在 Loon「规则 → 远程规则」里添加，策略选 DIRECT。

## 哔哩哔哩直连

- 规则文件：`Bilibili_direct.list`
- 订阅地址：https://hewuan666.github.io/loon-plugins/Bilibili_direct.list

## 抖音直连（规则列表）

- 规则文件：`Douyin_direct.list`（与上方「抖音直连」插件二选一，规则版不受节点波动影响）
- 订阅地址：https://hewuan666.github.io/loon-plugins/Douyin_direct.list

## 注意

- 插件导入链接不要带 `?v=` 之类的查询参数，Loon 不认。
- 优化版/镜像版不要与原版插件同时启用。
- 国内流量直连靠本地规则：局域网 IP-CIDR + `GEOIP,CN,DIRECT` 放在 FINAL 之前，不要只依赖远程规则。
