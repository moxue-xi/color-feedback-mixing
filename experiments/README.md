# 批量复现

在仓库根目录打开终端（需要 Node.js），执行：

```sh
node experiments/integer_reproduction.js
node experiments/float_reproduction.js
```

整数版测试 100 万组随机色及 10 万组边界色，种子 `0xa1b2c3d4`；浮点版测试 1 万组随机色，种子 `45321877`。两者使用网页中相同的计算逻辑。浮点脚本输出 `data/float_results.generated.json`。
