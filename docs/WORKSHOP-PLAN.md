# 🚗 Welcome

<div align="left">
  <img src="../public/images/hero.png" alt="Brooom!" width="350">
</div>

---

## 👋 Introduction
**Who am I?**

---

## 🛠️ Setup

<div align="left">
  <img src="./content/kata-workshop-cc-qrcode.png" alt="kata workshop QR" width="200">
</div>

### 1. Clone the repository
```bash
git clone git@github.com:TomekGancarczyk/kata-workshop-cc.git
cd kata-workshop-cc
```

### 2. Install & Run

**Option A: Standard (Node.js)**
```bash
npm install
npm run dev
```

**Option B: Docker**
```bash
docker compose up --build
```

> **Success:** Open http://localhost:5173 in your browser. You should see a rotating orange cube.

### 📋 Prerequisites
*(Required if you want to do the exercises)*

*   **Claude Pro subscription** OR **API key from Anthropic Console** (~$10 credits sufficient)
*   **Claude Code CLI** [installed](https://code.claude.com/docs/en/setup)

---

## 🎯 Workshop Goal

> **Build a simple car game from scratch using AI-assisted coding with Claude Code!**

---


<img src="./content/clawd.png" alt="Claude" width="50">

## Why Claude Code (CC)?

*   **State of the Art**: Great [implementation](https://newsletter.pragmaticengineer.com/p/how-claude-code-is-built) of "harness" for Agentic AI by Anthropic.
*   **Vertical Integration**: CC team owns the models.
*   **Refined Prompting**: CC [system prompt](https://cchistory.mariozechner.at/) is fine-tuned over time.
*   **Rich Ecosystem**: CLI, Plugin, Desktop, Web, Headless, Agents SDK, Github/Gitlab actions.

**Why it matters:**
*   **Unix Philosophy**: Modular and integratable.
*   **Competitive Edge**: Currently ahead of the curve.
*   **Transferable Skills**: Concepts apply to other AI tools.

---

## 📚 Workshop Structure

1.  **Working from scratch**: We will start from the beginning and build the game from scratch.
2.  **Concepts**: Learning basic agentic AI workflow.
3.  **Exercises**: Hands-on practice.
4.  **Advanced**: Building on top of exercises.
5.  **Redesign**: Redesign the game mechanics and have fun with it.

---

## 🎓 Takeaways

*   ✅ Strategy for working with agentic AI.
*   ✅ Utilizing context effectively.
*   ✅ Use additional tools and features to help the agent.

---

## 💡 Basic Concepts

**Plan, Iterate, Finalize**

### Strategy
1.  **Plan, plan, plan.**
2.  **AMA (Ask Me Anything):** Sir Claude is here to help.
3.  **Verify:** First shot is rarely perfect.
4.  **Divide and Conquer:** Break problems down.
5.  **Context is King:** Support the agent with relevant files (but don't overflow the context window).

### 🧰 Agent Tools

| Tool | Description |
| :--- | :--- |
| **Search** | Glob patterns, [ripgrep](https://github.com/BurntSushi/ripgrep) |
| **Bash** | Execute shell commands |
| **Read/Write** | File operations |
| **Web** | Web search and content retrieval |
| **Todo** | Task management |
| **MCP** | Complex extensions |
| **Skills** | Additional tools and features to help the agent |

<div align="left">
  <br>
  <img src="./content/workshop_basic_concepts_explained.png" alt="basic concepts" width="450">
  <br><br>
</div>

---

# 🚀 Let's do some exercises!

**First create a new branch:**
`git switch -c "session1-$(whoami)-$(date +%y%m%d-%H%M%S)-$RANDOM"`


## Exercise 0

(setup)
- run Claude Code inside the repo directory
- login if it's your first time
- init Claude Code in the project - /init slash command
- read the claude.md file

**But I'm scared! 😱**<br>
Run the Claude Code in _sandbox_ mode - `/sandbox` slash command. <br>
>Sandbox restricts Claude's actions to your project directory only - it can't access files outside it, 
>connect to unauthorized networks, or use privileged system resources like Docker. 


## Exercise 1

(codebase understanding - summary)
- analyze the existing  scaffolding code and what it does - get the summary
- CC under the hood - Agentic search with `ripgrep` (no indexing)

**Focus:**<br>
Context window and sessions.<br>
Slash commands:  `/context`, `/help`, `/ide`, `/model`, `/status`.

## Exercise 2

>Planning the basic game mechanics

Simple Box driving around, keyboard controls.
Plan/ask/edit - modes, cycle with shift + TAB

**Focus:**<br>
Modes and sessions.

## Exercise 3

>Lets upgrade the core game mechanics
Plan and iterate. Save plan to `PRD.md` file.<br>
Implement: Proper car model, mario like controls, proper camera movement (Top view, camera follows the car), sandbox (ground + walls) and collision detection (walls)

## Exercise 4

>finalize changes

After implementing the feature, lets update supporting context docs.

**Focus:**<br>
`/commit` and `/changelog` slash commands.

## Exercise 5

>MCP and debugging

Install Chrome devtools MCP extension and use it to explore the running application.
Chrome devtools MCP [extension](https://github.com/agentdeskai/chrome-devtools-mcp)<br>
`claude mcp add chrome-devtools --scope user --install npx chrome-devtools-mcp@latest`
<div align="left">
  <img src="./content/chrome-devtools-mcp-qrcode.png" alt="chrome devtools MCP" width="200">
</div>

**Additional:**<br>
Generate game sound using 11Labs MCP

**Focus:**<br>
MCP and debugging.


## Exercise 6

>Lets fix game esthetics

Add plugin to claude `/plugin` slash command.<br>
Update the game esthetics. Use `frontend-design` skill to get the design ideas.

**Focus:**<br>
Plugins and skill.

## Exercise 7

>Lets add some obstacles

Add some obstacles to the game and update the game mechanics to handle them.

**Focus:**<br>
Everything, everywhere, all, at once.

## Bonus Exercise 8

>Code review, CC in CI/CD Github Actions

Make some PR, local code review with `gh` CLI tool and remote code review with CC in Github Actions.

**Focus:**<br>
Agent tools and CC in Github Actions.


## Bonus Exercise 9

>Turn sandbox into a playable game (like Mario Kart)

Checkout to dev branch, create new branch. 
Implement core game logic, scroring points etc.
Create PR, code review with CC in Github Actions.


---


# CC features

Modes: plan/edit/ask

Slash commands

Sandbox mode

Context window and sessions

Agent context

Agent tools

Skills

Plugins

CC headless mode

Hooks

CC in Github Actions

Subagents

Think/Think hard/Ultrathink


# Troubleshooting

## Using CC without a subscription

Create `~/.claude/settings.json` file and add your API key:
```json
{
  "env": {
    "ANTHROPIC_API_KEY": "your-api-key-here"
  },
  "apiKeyHelper": "echo 'your-api-key-here'"
}
```


