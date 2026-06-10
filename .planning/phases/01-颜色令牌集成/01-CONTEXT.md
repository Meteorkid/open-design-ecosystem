# Phase 1: 颜色令牌集成 - Context

**Gathered:** 2026-06-09
**Status:** Ready for planning
**Source:** REQUIREMENTS.md + ROADMAP.md

## Phase Boundary

将 open-color 190 色（19 色相 × 10 色阶）转换为 Open Design 的 DESIGN.md 颜色段格式，使其可直接用于品牌设计系统。

## Implementation Decisions

### 颜色格式
- 使用 Open Design 标准的 9 段式 DESIGN.md 格式
- 颜色定义在 "## 2. Color Palette & Roles" 段
- 每个颜色包含：名称、十六进制值、用途说明

### 分组策略
- 按色相分组（gray, red, pink, grape, violet, indigo, blue, cyan, teal, green, lime, yellow, orange）
- 每组包含 10 个色阶（0-9）
- 提供语义化映射（primary, secondary, success, error）

### 输出格式
- 每个色相生成一个 DESIGN.md 文件
- 文件命名：`open-color-{色相名}.md`
- 可直接放入 Open Design 的 design-systems 目录

## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Open Design 格式
- `design-systems/openai/DESIGN.md` — 参考 DESIGN.md 格式
- `design-systems/openai/design-tokens.json` — 参考 design-tokens 格式

### open-color 源数据
- open-color 官方颜色定义（19 色相 × 10 色阶）

## Specific Ideas

- 每个色相文件包含完整色板
- 提供 Tailwind CSS 对应关系
- 支持暗色模式变体

## Deferred Ideas

- 动态颜色生成（v2）
- 自定义色阶扩展（v2）
- 与 shadcn-ui 集成（Phase 2）

---

*Phase: 01-颜色令牌集成*
*Context gathered: 2026-06-09 via manual creation*
