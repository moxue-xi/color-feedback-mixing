# 颜料与光的反馈混色实验 | Color Feedback Mixing

> 研究草稿 · 2026-12-22 · 未经同行评审，不是正式发表论文。  
> Exploratory computational study; not peer-reviewed.

## 从这里开始

这项实验研究：将同一对颜色分别做颜料混色（Mixbox）与线性 RGB 光混合，然后把两种结果作为下一轮输入，重复计算，会收敛到什么颜色？

| 目录 | 内容 | 适合做什么 |
|---|---|---|
| [paper/](paper/) | 中文研究稿、公式与图表 | 阅读我们的实验结论 |
| [demos/](demos/) | 离线交互网页 | 自己输入两种颜色，观察迭代 |
| [experiments/](experiments/) | Node.js 批量实验脚本 | 复现百万样本统计 |
| [data/](data/) | 实际运行的统计结果 JSON | 核对样本数、阈值和结果 |

**推荐顺序：** 阅读论文 → 下载浮点版网页并用浏览器打开 → 查看数据 → 有 Node.js 时运行脚本。

### 最主要的实验结果

同一批 10,000 对随机颜色，浮点计算，最大通道差阈值为 10⁻⁹（0–255 标度）：

- 恒定总光强（各 50%）：3–6 轮内数值收敛，中位数 5 轮。
- 双满光强（各 100%）：36–58 轮内数值收敛，中位数 42 轮。
- 整数版的另一次 110 万对样本实验中，目标差值均在六轮以内停止变化；这不是全局数学证明。

## Reproduce

1. Download or clone this repository.
2. Open `demos/feedback-float.html` or `demos/feedback-integer.html` in a browser. Both work offline.
3. Run the following from the repository root using Node.js:

```bash
node experiments/integer_reproduction.js
node experiments/float_reproduction.js
```

The scripts use the exact mixing rules in the HTML files, deterministic pseudo-random seeds, and report aggregate results. The large integer test may take a few minutes. See [experiments/README.md](experiments/README.md).

### License and authorship / 许可与署名

Research question and initial observations: 沫若清晨. Implementation, computations and manuscript drafting were AI-assisted. The manuscript is a draft, and the findings concern this specified computational model rather than real pigments in general.

The embedded **Mixbox 2.0** library is by Secret Weapons, Šárka Sochorová and Ondřej Jamriška, subject to **CC BY-NC 4.0** (noncommercial use; see the original license and attribution within the demos). The repository is not granting a new license for the third-party library. [Upstream](https://github.com/scrtwpns/mixbox) · [Paper](https://doi.org/10.1145/3478513.3480549).
