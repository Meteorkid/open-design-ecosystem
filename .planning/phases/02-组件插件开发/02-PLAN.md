---
phase: 2
plan: 01
type: execute
wave: 1
requirements:
  - COMP-01
  - COMP-02
  - COMP-03
  - COMP-04
---

# Plan: shadcn-ui Button 组件插件

## Objective

将 shadcn-ui Button 组件转换为 Open Design 插件格式，支持 6 种变体（default, destructive, outline, secondary, ghost, link），包含组件预览图。

## Tasks

### Task 1: 创建 Button 组件目录结构

<read_first>
- design-systems/shadcn/manifest.json
- design-systems/shadcn/DESIGN.md
</read_first>

<action>
在 design-systems/ 下创建 shadcn-button/ 目录，包含以下子目录：
- preview/ — 预览页面
- source/ — 源码文件
</action>

<acceptance_criteria>
- design-systems/shadcn-button/ 目录存在
- design-systems/shadcn-button/preview/ 目录存在
- design-systems/shadcn-button/source/ 目录存在
</acceptance_criteria>

### Task 2: 创建 manifest.json

<read_first>
- design-systems/shadcn/manifest.json
</read_first>

<action>
创建 design-systems/shadcn-button/manifest.json，内容：
- schemaVersion: "od-design-system-project/v1"
- id: "shadcn-button"
- name: "Shadcn Button"
- category: "Components"
- description: "shadcn-ui Button component plugin for Open Design"
- files: design, tokens, designTokens, components, preview
- preview.pages: 指向 preview/button.html
</action>

<acceptance_criteria>
- manifest.json 包含正确的 schemaVersion
- manifest.json 包含 id: "shadcn-button"
- manifest.json 包含 files 配置
</acceptance_criteria>

### Task 3: 创建 DESIGN.md

<read_first>
- design-systems/shadcn/DESIGN.md
- .planning/phases/02-组件插件开发/02-CONTEXT.md
</read_first>

<action>
创建 design-systems/shadcn-button/DESIGN.md，包含：
- Visual Theme: shadcn Button 组件设计语言
- Color: 6 种变体的颜色定义
- Typography: 按钮文字样式
- Spacing: 按钮内边距
- Components: Button 组件详细说明（变体、尺寸、状态）
- Motion: 悬停/点击过渡效果
</action>

<acceptance_criteria>
- DESIGN.md 包含 9 个段落
- DESIGN.md 描述了 6 种变体
- DESIGN.md 描述了 3 种尺寸
</acceptance_criteria>

### Task 4: 创建 tokens.css

<read_first>
- design-systems/shadcn/tokens.css
</read_first>

<action>
创建 design-systems/shadcn-button/tokens.css，定义 Button 相关 CSS 变量：
- --button-bg, --button-bg-hover, --button-bg-active
- --button-fg, --button-fg-hover
- --button-border, --button-border-hover
- --button-radius, --button-radius-sm, --button-radius-lg
- --button-height-sm, --button-height-default, --button-height-lg
- --button-padding-sm, --button-padding-default, --button-padding-lg
- 为每种变体定义专属变量（--button-destructive-*, --button-outline-* 等）
</action>

<acceptance_criteria>
- tokens.css 包含所有 Button 相关变量
- 变量命名遵循 --button-{属性} 格式
- 每种变体都有对应的变量集
</acceptance_criteria>

### Task 5: 创建 design-tokens.json

<read_first>
- design-systems/shadcn/design-tokens.json
</read_first>

<action>
创建 design-systems/shadcn-button/design-tokens.json，包含：
- color: 按钮颜色定义（primary, destructive, secondary 等）
- spacing: 按钮内边距
- borderRadius: 按钮圆角
- fontSize: 按钮文字大小
- height: 按钮高度
</action>

<acceptance_criteria>
- design-tokens.json 是有效 JSON
- 包含所有 Button 相关 token
- token 命名与 tokens.css 一致
</acceptance_criteria>

### Task 6: 创建 components.html

<read_first>
- design-systems/shadcn/components.html
</read_first>

<action>
创建 design-systems/shadcn-button/components.html，展示所有 Button 变体：
- 每种变体（default, destructive, outline, secondary, ghost, link）
- 每种尺寸（sm, default, lg）
- 每种状态（default, hover, active, disabled）
- 使用 tokens.css 中的变量
</action>

<acceptance_criteria>
- components.html 包含 6 种变体
- 每种变体展示 3 种尺寸
- 所有元素使用 CSS 变量
</acceptance_criteria>

### Task 7: 创建 components.manifest.json

<read_first>
- design-systems/shadcn/components.manifest.json
</read_first>

<action>
创建 design-systems/shadcn-button/components.manifest.json，包含：
- schemaVersion: 1
- brandId: "shadcn-button"
- source: 指向 components.html 和 tokens.css
- fixture: 组件清单描述
- tokens: 声明的和引用的变量列表
- components: Button 组件定义（变体、尺寸、状态）
</action>

<acceptance_criteria>
- components.manifest.json 包含 Button 组件定义
- 组件定义包含 6 种变体
- 组件定义包含 3 种尺寸
</acceptance_criteria>

### Task 8: 创建预览页面

<read_first>
- design-systems/shadcn/preview/
</read_first>

<action>
创建 design-systems/shadcn-button/preview/button.html，展示：
- 所有 6 种变体的按钮
- 每种变体的 3 种尺寸
- 交互状态演示（悬停、点击）
- 使用 inline CSS 样式
</action>

<acceptance_criteria>
- preview/button.html 存在
- 页面展示所有变体和尺寸
- 页面有交互效果
</acceptance_criteria>

### Task 9: 创建 USAGE.md

<read_first>
- design-systems/shadcn/USAGE.md
</read_first>

<action>
创建 design-systems/shadcn-button/USAGE.md，说明：
- 如何在 Open Design 中使用此插件
- Button 组件的 API（变体、尺寸、属性）
- 示例代码
</action>

<acceptance_criteria>
- USAGE.md 包含使用说明
- USAGE.md 包含组件 API 文档
- USAGE.md 包含示例代码
</acceptance_criteria>

### Task 10: 创建 source 文件

<read_first>
- design-systems/shadcn/source/
</read_first>

<action>
创建 design-systems/shadcn-button/source/ 目录下的文件：
- evidence.md — 组件来源说明
- tokens.source.json — 原始 token 数据
- token-contract.report.json — token 契约报告
</action>

<acceptance_criteria>
- source/evidence.md 存在
- source/tokens.source.json 存在
- source/token-contract.report.json 存在
</acceptance_criteria>

## must_haves

- [ ] manifest.json 包含正确的 schemaVersion 和 id
- [ ] DESIGN.md 包含 9 个段落
- [ ] tokens.css 定义所有 Button 相关变量
- [ ] components.html 展示所有变体和尺寸
- [ ] preview/button.html 有交互效果
- [ ] USAGE.md 包含使用说明

## Verification

1. 检查所有文件是否创建
2. 验证 manifest.json 格式
3. 验证 tokens.css 变量命名
4. 验证 components.html 展示所有变体
5. 验证 preview/button.html 可在浏览器中打开

## Files Modified

- design-systems/shadcn-button/ (新建目录)
- design-systems/shadcn-button/manifest.json
- design-systems/shadcn-button/DESIGN.md
- design-systems/shadcn-button/tokens.css
- design-systems/shadcn-button/design-tokens.json
- design-systems/shadcn-button/components.html
- design-systems/shadcn-button/components.manifest.json
- design-systems/shadcn-button/preview/button.html
- design-systems/shadcn-button/USAGE.md
- design-systems/shadcn-button/source/evidence.md
- design-systems/shadcn-button/source/tokens.source.json
- design-systems/shadcn-button/source/token-contract.report.json
