// 酷安主页 indexV8 广告过滤：只删 sponsorCard，保留顶部轮播图
// 解析失败或数据形状异常时原样放行，绝不拖住主页刷新
try {
  const obj = JSON.parse($response.body);
  if (obj && Array.isArray(obj.data)) {
    obj.data = obj.data.filter(
      (item) => !item || typeof item !== "object" || item.entityTemplate !== "sponsorCard"
    );
    $done({ body: JSON.stringify(obj) });
  } else {
    $done({});
  }
} catch (e) {
  $done({});
}
