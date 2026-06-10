# Open Design + Claude Code 集成指南

## 已完成的安装

### ✅ 方案一：贡献技能
- 位置：`~/.claude/skills/od-contribute/`
- 斜杠命令：`/od-contribute`
- 用途：向 Open Design 项目贡献技能、设计系统、翻译、报 bug

### ✅ 方案二：MCP 插件
- 配置：`~/.claude/mcp.json`
- `od` CLI：`~/.local/bin/od`
- 守护进程启动器：`~/.local/bin/od-daemon`

## 使用步骤

### 1. 启动守护进程（每次使用前）

```bash
# 终端 1：启动守护进程
od-daemon

# 或直接运行
/Users/meteor/.local/bin/od daemon --port 7456
```

### 2. 使用 Claude Code

守护进程运行后，重启 Claude Code，即可使用以下 MCP 工具：

| 工具 | 功能 |
|---|---|
| `projects` | 创建、列出、删除设计项目 |
| `files` | 读写设计文件 |
| `skills` | 调用 139+ 设计技能 |
| `preview` | 沙箱预览渲染结果 |
| `design-systems` | 切换品牌设计系统 |

### 3. 使用示例

```
你：帮我设计一个 Landing Page，用 Stripe 的设计风格
Claude：（调用 open-design MCP → 生成 HTML 原型）

你：把这个设计导出为 PDF
Claude：（调用 export 技能 → 生成 PDF）

你：切换到 Linear 设计风格，重新渲染
Claude：（切换 design-system → 重新生成）
```

## 常用命令

```bash
# 启动守护进程
od-daemon

# 查看状态
od status

# 列出设计系统
od design-systems list

# 列出技能
od skills list

# 生成媒体（图片/视频/音频）
od media generate --prompt "..." --output ./output.png
```

## 故障排除

### 守护进程无法启动
- 检查端口 7456 是否被占用：`lsof -i :7456`
- 查看日志：`od daemon --port 7456 --log-level debug`

### MCP 连接失败
- 确认守护进程正在运行
- 检查 `~/.claude/mcp.json` 配置
- 重启 Claude Code

### Node 版本警告
- 当前使用 Node 22，项目推荐 Node 24
- 警告可忽略，功能正常
