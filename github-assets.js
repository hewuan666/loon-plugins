// GitHub Release 安装包列表修复：旧版 Safari 跑不动 GitHub 的 include-fragment 脚本，
// 这里在响应阶段把安装包列表直接注入页面，不再依赖浏览器脚本加载。
(function () {
  var body = $response.body;
  var url = $request.url;
  function done(b) { $done({ body: b }); }
  try {
    if (!body || body.indexOf('expanded_assets') === -1) return done(body);
    var m = url.match(/github\.com\/([^\/]+)\/([^\/]+)\/releases\/tag\/(.+?)(?:[?#]|$)/);
    if (!m) return done(body);
    var assetsUrl = 'https://github.com/' + m[1] + '/' + m[2] + '/releases/expanded_assets/' + m[3];
    $httpClient.get({ url: assetsUrl, timeout: 10000, headers: { 'User-Agent': 'Mozilla/5.0' } }, function (err, resp, data) {
      try {
        if (err || !data) return done(body);
        var replaced = body.replace(/<include-fragment[^>]*expanded_assets[^>]*>[\s\S]*?<\/include-fragment>/, data);
        done(replaced === body ? body : replaced);
      } catch (e) { done(body); }
    });
  } catch (e) { done(body); }
})();
