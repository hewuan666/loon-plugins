# Loon 插件（最终方案）

个人自用的 Loon 插件仓库，只保留最终可用版本。

## 起点读书签到

- 插件文件：`qdreader.loon.plugin`
- 签到脚本：`qdreader.js`（镜像自上游 Yuheng0101/X，插件内已改走 CDN 地址，避免 raw.githubusercontent.com 下载失败）
- 一键导入（iPhone Safari 打开）：

  ```
  https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2Fhewuan666%2Floon-plugins%40main%2Fqdreader.loon.plugin
  ```

- 手动导入直链：

  ```
  https://cdn.jsdelivr.net/gh/hewuan666/loon-plugins@main/qdreader.loon.plugin
  ```

- 使用：启用插件并开启抓取重写，打开起点读书进「我的 → 福利中心」抓取 Cookie；默认每天 02:11 自动签到，其他任务默认关闭，可在插件参数里开启。
- Cookie 过期后重新进福利中心抓一次即可。

## 酷安去广告（优化版）

- 插件文件：`CoolApk_remove_ads.lpx`
- 一键导入（iPhone Safari 打开）：

  ```
  https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fhewuan666.github.io%2Floon-plugins%2FCoolApk_remove_ads.lpx
  ```

- 手动导入直链：

  ```
  https://hewuan666.github.io/loon-plugins/CoolApk_remove_ads.lpx
  ```

- 说明：基于可莉原版优化，修复首页过滤、酷安域名强制直连；主页顶部轮播图横幅保留不动。不要与原版插件同时启用。

## 注意

- 插件导入链接不要带 `?v=` 之类的查询参数，Loon 不认。
- 更新插件文件后，CDN 缓存可能延迟几小时；需要立即生效时可手动刷新 jsDelivr 缓存。
