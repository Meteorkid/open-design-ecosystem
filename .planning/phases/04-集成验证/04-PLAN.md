---
phase: 4
plan: 01
wave: 1
requirements: [VAL-01, VAL-02]
---

# Phase 4 Plan — 集成验证

## Wave 1

### Task 1: 创建验证脚本目录

**Description:** 创建 scripts/validation/ 目录结构

**Files Created:**
- `scripts/validation/` (directory)

**Commit:** `chore: create validation scripts directory`

---

### Task 2: 编写文件完整性检查脚本

**Description:** 创建 check-completeness.sh，验证所有必需文件存在

**Files Created:**
- `scripts/validation/check-completeness.sh`

**Commit:** `feat: add file completeness check script`

---

### Task 3: 编写 token 一致性检查脚本

**Description:** 创建 check-tokens.sh，验证 CSS 变量和 JSON token 一致性

**Files Created:**
- `scripts/validation/check-tokens.sh`

**Commit:** `feat: add token consistency check script`

---

### Task 4: 编写 DESIGN.md 格式检查脚本

**Description:** 创建 check-design-format.sh，验证 DESIGN.md 符合 9 段格式

**Files Created:**
- `scripts/validation/check-design-format.sh`

**Commit:** `feat: add DESIGN.md format check script`

---

### Task 5: 创建验证报告模板

**Description:** 创建 validation-report-template.md，定义报告格式

**Files Created:**
- `scripts/validation/validation-report-template.md`

**Commit:** `docs: add validation report template`

---

### Task 6: 执行验证并生成报告

**Description:** 运行所有验证脚本，生成最终报告

**Files Created:**
- `docs/validation-report.md`

**Commit:** `docs: generate validation report`

---

### Task 7: 更新项目 README 添加验证说明

**Description:** 在 README 中添加验证相关说明

**Files Modified:**
- `README.md`

**Commit:** `docs: add validation instructions to README`

---

### Task 8: 创建项目总结文档

**Description:** 创建项目总结，记录所有阶段成果

**Files Created:**
- `docs/project-summary.md`

**Commit:** `docs: add project summary`

---

## Verification

- [ ] 所有验证脚本可执行
- [ ] 验证报告完整
- [ ] README 更新正确
- [ ] 项目总结文档完整
