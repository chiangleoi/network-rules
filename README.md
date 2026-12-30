# 两端共用的直连规则

将这四个文件放在公开仓库 network-rules 的 main 分支根目录。模板已配置为 chiangleoi/network-rules。只有 direct.list 需要持续维护。公开文件会展示域名，内部主机名可单独写在设备本地。花云节点订阅留在客户端。

## 添加域名

每行一条。DOMAIN-SUFFIX,example.com 匹配根域和子域，DOMAIN,app.example.com 只匹配该主机。清单内省略策略，两端引用时指定 DIRECT。直连优先于广告拒绝，其余流量继续匹配原配置。公司内网依赖的 DNS 和网络路由需要设备本身可用。

## Shadowrocket

全局路由选“配置”。将 shadowrocket.txt 的两行放在当前配置 [Rule] 最前面，已有的同一条秋风规则移动到第二行即可。若另有同类秋风模块，停用重复模块。保存后更新远程规则集。此文件是片段，不能替换整份配置。

## Clash Verge Rev

在花云订阅的扩展脚本中粘贴 verge.js，保存并启用规则模式。如果已有脚本，将这里的 main 改名为 applyPersonalRules，保留原脚本，在原 main 最后对处理后的配置调用 return applyPersonalRules(config)。脚本由本地执行，远程规则每 86400 秒检查一次。

## 验证

更新规则后分别打开飞书和公司网站，在连接记录中检查域名命中 DIRECT。修改清单后可手动刷新两端规则集以立即检查。若内网域名解析失败，检查公司 DNS 和内网连接。

广告规则直接引用 [秋风 Only.Ads](https://github.com/TG-Twilight/AWAvenue-Ads-Rule)，由上游维护。
