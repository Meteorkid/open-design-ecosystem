---
phase: 1
plan: 01
type: execute
wave: 1
depends_on: []
files_modified:
  - design-systems/open-color-*/
  - design-systems/open-color-*/DESIGN.md
autonomous: true
requirements:
  - COLOR-01
  - COLOR-02
  - COLOR-03
  - COLOR-04
---

# Plan 01: open-color → DESIGN.md 转换

## Objective

将 open-color 的 190 色（19 色相 × 10 色阶）转换为 Open Design 的 DESIGN.md 格式，生成 19 个完整的设计系统文件。

## Tasks

### Task 1: 创建 open-color 基础结构

**read_first:**
- design-systems/openai/DESIGN.md
- design-systems/openai/design-tokens.json

**action:**
1. 创建 `design-systems/open-color/` 目录
2. 创建 `design-systems/open-color/manifest.json` 基础文件
3. 定义颜色映射规则

**acceptance_criteria:**
- `design-systems/open-color/` 目录存在
- `manifest.json` 包含项目元数据
- 颜色映射规则文档化

---

### Task 2: 生成 gray 色相 DESIGN.md

**read_first:**
- design-systems/openai/DESIGN.md
- design-systems/openai/tokens.css

**action:**
1. 创建 `design-systems/open-color-gray/DESIGN.md`
2. 包含 gray-0 到 gray-9 共 10 个色阶
3. 定义语义化颜色角色（text, background, border）

**acceptance_criteria:**
- `design-systems/open-color-gray/DESIGN.md` 存在
- 包含 10 个 gray 色阶定义
- 颜色值正确（gray-0: #f8f9fa, gray-9: #212529）
- 每个颜色有用途说明

---

### Task 3: 生成 red 色相 DESIGN.md

**read_first:**
- design-systems/open-color-gray/DESIGN.md（参考 Task 2 格式）

**action:**
1. 创建 `design-systems/open-color-red/DESIGN.md`
2. 包含 red-0 到 red-9 共 10 个色阶
3. 定义语义化颜色角色（error, danger, destructive）

**acceptance_criteria:**
- `design-systems/open-color-red/DESIGN.md` 存在
- 包含 10 个 red 色阶定义
- 颜色值正确（red-0: #fff5f5, red-9: #c92a2a）
- 语义化角色包含 error 和 danger

---

### Task 4: 生成 pink 色相 DESIGN.md

**read_first:**
- design-systems/open-color-red/DESIGN.md（参考格式）

**action:**
1. 创建 `design-systems/open-color-pink/DESIGN.md`
2. 包含 pink-0 到 pink-9 共 10 个色阶

**acceptance_criteria:**
- `design-systems/open-color-pink/DESIGN.md` 存在
- 包含 10 个 pink 色阶定义
- 颜色值正确

---

### Task 5: 生成 grape 色相 DESIGN.md

**read_first:**
- design-systems/open-color-pink/DESIGN.md（参考格式）

**action:**
1. 创建 `design-systems/open-color-grape/DESIGN.md`
2. 包含 grape-0 到 grape-9 共 10 个色阶

**acceptance_criteria:**
- `design-systems/open-color-grape/DESIGN.md` 存在
- 包含 10 个 grape 色阶定义
- 颜色值正确

---

### Task 6: 生成 violet 色相 DESIGN.md

**read_first:**
- design-systems/open-color-grape/DESIGN.md（参考格式）

**action:**
1. 创建 `design-systems/open-color-violet/DESIGN.md`
2. 包含 violet-0 到 violet-9 共 10 个色阶

**acceptance_criteria:**
- `design-systems/open-color-violet/DESIGN.md` 存在
- 包含 10 个 violet 色阶定义
- 颜色值正确

---

### Task 7: 生成 indigo 色相 DESIGN.md

**read_first:**
- design-systems/open-color-violet/DESIGN.md（参考格式）

**action:**
1. 创建 `design-systems/open-color-indigo/DESIGN.md`
2. 包含 indigo-0 到 indigo-9 共 10 个色阶

**acceptance_criteria:**
- `design-systems/open-color-indigo/DESIGN.md` 存在
- 包含 10 个 indigo 色阶定义
- 颜色值正确

---

### Task 8: 生成 blue 色相 DESIGN.md

**read_first:**
- design-systems/open-color-indigo/DESIGN.md（参考格式）

**action:**
1. 创建 `design-systems/open-color-blue/DESIGN.md`
2. 包含 blue-0 到 blue-9 共 10 个色阶
3. 定义语义化颜色角色（primary, link, info）

**acceptance_criteria:**
- `design-systems/open-color-blue/DESIGN.md` 存在
- 包含 10 个 blue 色阶定义
- 颜色值正确
- 语义化角色包含 primary 和 link

---

### Task 9: 生成 cyan 色相 DESIGN.md

**read_first:**
- design-systems/open-color-blue/DESIGN.md（参考格式）

**action:**
1. 创建 `design-systems/open-color-cyan/DESIGN.md`
2. 包含 cyan-0 到 cyan-9 共 10 个色阶

**acceptance_criteria:**
- `design-systems/open-color-cyan/DESIGN.md` 存在
- 包含 10 个 cyan 色阶定义
- 颜色值正确

---

### Task 10: 生成 teal 色相 DESIGN.md

**read_first:**
- design-systems/open-color-cyan/DESIGN.md（参考格式）

**action:**
1. 创建 `design-systems/open-color-teal/DESIGN.md`
2. 包含 teal-0 到 teal-9 共 10 个色阶
3. 定义语义化颜色角色（success, positive）

**acceptance_criteria:**
- `design-systems/open-color-teal/DESIGN.md` 存在
- 包含 10 个 teal 色阶定义
- 颜色值正确
- 语义化角色包含 success

---

### Task 11: 生成 green 色相 DESIGN.md

**read_first:**
- design-systems/open-color-teal/DESIGN.md（参考格式）

**action:**
1. 创建 `design-systems/open-color-green/DESIGN.md`
2. 包含 green-0 到 green-9 共 10 个色阶
3. 定义语义化颜色角色（success, positive）

**acceptance_criteria:**
- `design-systems/open-color-green/DESIGN.md` 存在
- 包含 10 个 green 色阶定义
- 颜色值正确
- 语义化角色包含 success

---

### Task 12: 生成 lime 色相 DESIGN.md

**read_first:**
- design-systems/open-color-green/DESIGN.md（参考格式）

**action:**
1. 创建 `design-systems/open-color-lime/DESIGN.md`
2. 包含 lime-0 到 lime-9 共 10 个色阶

**acceptance_criteria:**
- `design-systems/open-color-lime/DESIGN.md` 存在
- 包含 10 个 lime 色阶定义
- 颜色值正确

---

### Task 13: 生成 yellow 色相 DESIGN.md

**read_first:**
- design-systems/open-color-lime/DESIGN.md（参考格式）

**action:**
1. 创建 `design-systems/open-color-yellow/DESIGN.md`
2. 包含 yellow-0 到 yellow-9 共 10 个色阶
3. 定义语义化颜色角色（warning, caution）

**acceptance_criteria:**
- `design-systems/open-color-yellow/DESIGN.md` 存在
- 包含 10 个 yellow 色阶定义
- 颜色值正确
- 语义化角色包含 warning

---

### Task 14: 生成 orange 色相 DESIGN.md

**read_first:**
- design-systems/open-color-yellow/DESIGN.md（参考格式）

**action:**
1. 创建 `design-systems/open-color-orange/DESIGN.md`
2. 包含 orange-0 到 orange-9 共 10 个色阶
3. 定义语义化颜色角色（warning, attention）

**acceptance_criteria:**
- `design-systems/open-color-orange/DESIGN.md` 存在
- 包含 10 个 orange 色阶定义
- 颜色值正确
- 语义化角色包含 warning

---

### Task 15: 创建主索引文件

**read_first:**
- design-systems/open-color-*/DESIGN.md（所有已创建的设计系统）

**action:**
1. 创建 `design-systems/open-color/INDEX.md`
2. 列出所有 19 个色相的设计系统
3. 提供快速导航和使用说明

**acceptance_criteria:**
- `design-systems/open-color/INDEX.md` 存在
- 列出所有 19 个色相
- 包含使用说明
- 提供 Tailwind CSS 对应关系

---

### Task 16: 创建 tokens.css 统一样式

**read_first:**
- design-systems/openai/tokens.css（参考格式）
- design-systems/open-color-*/DESIGN.md（所有颜色定义）

**action:**
1. 创建 `design-systems/open-color/tokens.css`
2. 定义所有 190 个颜色的 CSS 变量
3. 按色相分组（--oc-gray-0, --oc-red-0 等）

**acceptance_criteria:**
- `design-systems/open-color/tokens.css` 存在
- 包含 190 个 CSS 变量
- 变量命名规范（--oc-{色相}-{色阶}）
- 格式正确可直接使用

---

### Task 17: 创建 design-tokens.json

**read_first:**
- design-systems/openai/design-tokens.json（参考格式）
- design-systems/open-color/tokens.css（CSS 变量定义）

**action:**
1. 创建 `design-systems/open-color/design-tokens.json`
2. 将 CSS 变量转换为 JSON 格式
3. 支持 Open Design 的令牌解析

**acceptance_criteria:**
- `design-systems/open-color/design-tokens.json` 存在
- 包含所有 190 个颜色令牌
- 格式与 Open Design 兼容
- 可被 Open Design 正确解析

---

### Task 18: 验证所有文件

**read_first:**
- 所有已创建的设计系统文件

**action:**
1. 验证所有 19 个 DESIGN.md 文件存在
2. 验证每个文件包含正确的颜色定义
3. 验证 tokens.css 和 design-tokens.json 格式正确

**acceptance_criteria:**
- 19 个 DESIGN.md 文件全部存在
- 每个文件包含 10 个颜色定义
- 颜色值与 open-color 官方一致
- tokens.css 和 design-tokens.json 可正确解析

---

## Verification

1. 检查 `design-systems/open-color-*/` 目录结构
2. 验证每个 DESIGN.md 文件的格式
3. 测试 tokens.css 的 CSS 变量
4. 验证 design-tokens.json 的解析

## Success Criteria

- [ ] 19 个色相的设计系统文件创建完成
- [ ] 每个文件包含 10 个色阶定义
- [ ] 颜色值与 open-color 官方一致
- [ ] 文件格式符合 Open Design 标准
- [ ] tokens.css 和 design-tokens.json 可正常使用
