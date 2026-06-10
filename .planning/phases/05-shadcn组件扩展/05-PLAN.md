---
phase: 5
plan: 01
wave: 1
requirements: [EXP-01, EXP-02, EXP-03, EXP-04, EXP-05]
---

# Phase 5 Plan — shadcn-ui 组件扩展

## Wave 1: Input 组件

### Task 1: 创建 Input 组件目录结构

**Description:** 创建 design-systems/shadcn-input/ 目录

**Files Created:**
- `design-systems/shadcn-input/` (directory)

**Commit:** `feat: create shadcn-input directory`

---

### Task 2: 创建 Input 组件 manifest.json

**Description:** 创建插件清单文件

**Files Created:**
- `design-systems/shadcn-input/manifest.json`

**Commit:** `feat: add shadcn-input manifest`

---

### Task 3: 创建 Input 组件 DESIGN.md

**Description:** 编写 Input 组件设计文档

**Files Created:**
- `design-systems/shadcn-input/DESIGN.md`

**Commit:** `feat: add shadcn-input DESIGN.md`

---

### Task 4: 创建 Input 组件 tokens.css

**Description:** 定义 Input 组件 CSS 变量

**Files Created:**
- `design-systems/shadcn-input/tokens.css`

**Commit:** `feat: add shadcn-input tokens`

---

### Task 5: 创建 Input 组件 design-tokens.json

**Description:** 定义 Input 组件 JSON token

**Files Created:**
- `design-systems/shadcn-input/design-tokens.json`

**Commit:** `feat: add shadcn-input design tokens`

---

### Task 6: 创建 Input 组件 components.html

**Description:** 创建 Input 组件展示页面

**Files Created:**
- `design-systems/shadcn-input/components.html`

**Commit:** `feat: add shadcn-input components`

---

## Wave 2: Textarea 组件

### Task 7: 创建 Textarea 组件

**Description:** 创建完整的 Textarea 组件插件

**Files Created:**
- `design-systems/shadcn-textarea/manifest.json`
- `design-systems/shadcn-textarea/DESIGN.md`
- `design-systems/shadcn-textarea/tokens.css`
- `design-systems/shadcn-textarea/design-tokens.json`
- `design-systems/shadcn-textarea/components.html`

**Commit:** `feat: add shadcn-textarea component`

---

## Wave 3: Select 组件

### Task 8: 创建 Select 组件

**Description:** 创建完整的 Select 组件插件

**Files Created:**
- `design-systems/shadcn-select/manifest.json`
- `design-systems/shadcn-select/DESIGN.md`
- `design-systems/shadcn-select/tokens.css`
- `design-systems/shadcn-select/design-tokens.json`
- `design-systems/shadcn-select/components.html`

**Commit:** `feat: add shadcn-select component`

---

## Wave 4: Checkbox 组件

### Task 9: 创建 Checkbox 组件

**Description:** 创建完整的 Checkbox 组件插件

**Files Created:**
- `design-systems/shadcn-checkbox/manifest.json`
- `design-systems/shadcn-checkbox/DESIGN.md`
- `design-systems/shadcn-checkbox/tokens.css`
- `design-systems/shadcn-checkbox/design-tokens.json`
- `design-systems/shadcn-checkbox/components.html`

**Commit:** `feat: add shadcn-checkbox component`

---

## Wave 5: Radio 组件

### Task 10: 创建 Radio 组件

**Description:** 创建完整的 Radio 组件插件

**Files Created:**
- `design-systems/shadcn-radio/manifest.json`
- `design-systems/shadcn-radio/DESIGN.md`
- `design-systems/shadcn-radio/tokens.css`
- `design-systems/shadcn-radio/design-tokens.json`
- `design-systems/shadcn-radio/components.html`

**Commit:** `feat: add shadcn-radio component`

---

## Wave 6: 验证和文档

### Task 11: 更新 USAGE.md 文档

**Description:** 为所有新组件创建使用文档

**Files Created:**
- `design-systems/shadcn-input/USAGE.md`
- `design-systems/shadcn-textarea/USAGE.md`
- `design-systems/shadcn-select/USAGE.md`
- `design-systems/shadcn-checkbox/USAGE.md`
- `design-systems/shadcn-radio/USAGE.md`

**Commit:** `docs: add USAGE.md for all new components`

---

### Task 12: 更新验证脚本

**Description:** 更新验证脚本以支持新组件

**Files Modified:**
- `scripts/validation/check-completeness.sh`

**Commit:** `feat: update validation scripts for new components`

---

## Verification

- [ ] 所有组件目录结构完整
- [ ] 每个组件包含 manifest.json, DESIGN.md, tokens.css, design-tokens.json, components.html
- [ ] CSS 变量命名规范一致
- [ ] 支持暗色模式
- [ ] USAGE.md 文档完整
