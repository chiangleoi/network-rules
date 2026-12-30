# 两端共用的分流规则

[编辑直连名单](https://github.com/chiangleoi/network-rules/edit/main/direct.list) · [编辑拦截名单](https://github.com/chiangleoi/network-rules/edit/main/reject.list)

匹配顺序为个人直连 → 个人拦截 → 秋风广告拦截 → 原配置。直连域名下的子域名也会优先直连。proxy.list 预留，尚未启用。

公开文件会展示域名，内部主机名可单独写在设备本地。花云节点订阅留在客户端。

## 添加域名

每行一条。DOMAIN-SUFFIX,example.com 匹配根域和子域，DOMAIN,app.example.com 只匹配该主机。清单内省略策略，由所在名单决定直连或拦截。首次添加拦截项时可以替换 placeholder.invalid，其余流量继续匹配原配置。公司内网依赖的 DNS 和网络路由需要设备本身可用。

## Shadowrocket

在「配置 → 模块 → 添加模块」中粘贴以下地址，下载并启用「个人直连与秋风去广告」。全局路由选「配置」。

```text
https://raw.githubusercontent.com/chiangleoi/network-rules/main/shadowrocket.module
```

更新已有模块后刷新规则集。确认三份远程规则集已加载后，停用之前单独添加的同一份秋风规则或模块，避免重复匹配。模块先匹配个人直连名单，再依次匹配个人拦截名单和秋风广告名单。其余请求继续使用原配置。shadowrocket.txt 供手动配置时使用，安装模块后无需再添加。

## Clash Verge Rev

在花云订阅的扩展脚本中粘贴新版 [verge.js](verge.js) 的内容，保存并启用规则模式。如果已有脚本，将这里的 main 改名为 applyPersonalRules，保留原脚本，在原 main 最后对处理后的配置调用 return applyPersonalRules(config)。脚本由本地执行，远程规则每 86400 秒检查一次。

## 验证

更新规则后分别打开飞书和公司网站，在连接记录中检查域名命中 DIRECT。修改清单后可手动刷新两端规则集以立即检查。若内网域名解析失败，检查公司 DNS 和内网连接。

广告规则直接引用 [秋风 Only.Ads](https://github.com/TG-Twilight/AWAvenue-Ads-Rule)，由上游维护。
