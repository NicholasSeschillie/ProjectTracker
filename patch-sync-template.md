# Project Tracker — Patch Sync Reference

## How It Works

1. Copy the relevant snippet below into a project's `CLAUDE.md`
2. At the end of any session where meaningful work was done, Claude outputs a patch JSON block
3. Copy that block and paste it into **Project Tracker → Apply ChatGPT Patch → Validate → Apply**

The patch only updates fields that actually changed. Everything else stays untouched.

---

## Blank Template

Use this when adding a new project to PT that isn't listed below.
Replace `[EXACT PT PROJECT NAME]` with the project name exactly as it appears in PT.

```
## Project Tracker Sync

**PT name:** `[EXACT PT PROJECT NAME]`

At the end of any session where meaningful work was done — code written, decisions
made, blockers resolved, research completed — output a PT sync patch. Wrap it in
a fenced JSON block so it is easy to copy:

    ```json
    {
      "type": "project_tracker_patch",
      "updates": [
        {
          "matchBy": "name",
          "name": "[EXACT PT PROJECT NAME]",
          "changes": {
            "status": "In Progress",
            "nextStep": "One clear, specific, actionable next step."
          }
        }
      ]
    }
    ```

Rules:
- Only include `changes` fields that actually changed this session
- Valid status values: In Progress · On Hold · Finished · Done
- Valid priority values: High · Medium · Low
- Keep nextStep to one sentence — specific and actionable
- Skip the patch entirely if nothing meaningful happened this session
```

---

## Ready-to-Use Snippets

Copy the block for the relevant project directly into that project's `CLAUDE.md`.

---

### AgentForge

```
## Project Tracker Sync

**PT name:** `AgentForge`

At the end of any session where meaningful work was done, output a PT sync patch:

    ```json
    {
      "type": "project_tracker_patch",
      "updates": [
        {
          "matchBy": "name",
          "name": "AgentForge",
          "changes": {
            "status": "In Progress",
            "nextStep": "One clear, specific, actionable next step."
          }
        }
      ]
    }
    ```

Only include `changes` fields that changed this session.
Valid status: In Progress · On Hold · Finished · Done
Valid priority: High · Medium · Low
Skip the patch if nothing meaningful happened.
```

---

### ORION Desktop AI Assistant

```
## Project Tracker Sync

**PT name:** `ORION Desktop AI Assistant`

At the end of any session where meaningful work was done, output a PT sync patch:

    ```json
    {
      "type": "project_tracker_patch",
      "updates": [
        {
          "matchBy": "name",
          "name": "ORION Desktop AI Assistant",
          "changes": {
            "status": "In Progress",
            "nextStep": "One clear, specific, actionable next step."
          }
        }
      ]
    }
    ```

Only include `changes` fields that changed this session.
Valid status: In Progress · On Hold · Finished · Done
Valid priority: High · Medium · Low
Skip the patch if nothing meaningful happened.
```

---

### Prediction Market / PolyTrade Assistant

```
## Project Tracker Sync

**PT name:** `Prediction Market / PolyTrade Assistant`

At the end of any session where meaningful work was done, output a PT sync patch:

    ```json
    {
      "type": "project_tracker_patch",
      "updates": [
        {
          "matchBy": "name",
          "name": "Prediction Market / PolyTrade Assistant",
          "changes": {
            "status": "In Progress",
            "nextStep": "One clear, specific, actionable next step."
          }
        }
      ]
    }
    ```

Only include `changes` fields that changed this session.
Valid status: In Progress · On Hold · Finished · Done
Valid priority: High · Medium · Low
Skip the patch if nothing meaningful happened.
```

---

### Real-Time Market Intelligence Dashboard

```
## Project Tracker Sync

**PT name:** `Real-Time Market Intelligence Dashboard`

At the end of any session where meaningful work was done, output a PT sync patch:

    ```json
    {
      "type": "project_tracker_patch",
      "updates": [
        {
          "matchBy": "name",
          "name": "Real-Time Market Intelligence Dashboard",
          "changes": {
            "status": "In Progress",
            "nextStep": "One clear, specific, actionable next step."
          }
        }
      ]
    }
    ```

Only include `changes` fields that changed this session.
Valid status: In Progress · On Hold · Finished · Done
Valid priority: High · Medium · Low
Skip the patch if nothing meaningful happened.
```

---

### Local LLM Without Ollama

```
## Project Tracker Sync

**PT name:** `Local LLM Without Ollama`

At the end of any session where meaningful work was done, output a PT sync patch:

    ```json
    {
      "type": "project_tracker_patch",
      "updates": [
        {
          "matchBy": "name",
          "name": "Local LLM Without Ollama",
          "changes": {
            "status": "In Progress",
            "nextStep": "One clear, specific, actionable next step."
          }
        }
      ]
    }
    ```

Only include `changes` fields that changed this session.
Valid status: In Progress · On Hold · Finished · Done
Valid priority: High · Medium · Low
Skip the patch if nothing meaningful happened.
```

---

### AI Consulting for Small Businesses

```
## Project Tracker Sync

**PT name:** `AI Consulting for Small Businesses`

At the end of any session where meaningful work was done, output a PT sync patch:

    ```json
    {
      "type": "project_tracker_patch",
      "updates": [
        {
          "matchBy": "name",
          "name": "AI Consulting for Small Businesses",
          "changes": {
            "status": "In Progress",
            "nextStep": "One clear, specific, actionable next step."
          }
        }
      ]
    }
    ```

Only include `changes` fields that changed this session.
Valid status: In Progress · On Hold · Finished · Done
Valid priority: High · Medium · Low
Skip the patch if nothing meaningful happened.
```

---

### AI Business / Systems Analyst Job Search

```
## Project Tracker Sync

**PT name:** `AI Business / Systems Analyst Job Search`

At the end of any session where meaningful work was done, output a PT sync patch:

    ```json
    {
      "type": "project_tracker_patch",
      "updates": [
        {
          "matchBy": "name",
          "name": "AI Business / Systems Analyst Job Search",
          "changes": {
            "status": "In Progress",
            "nextStep": "One clear, specific, actionable next step."
          }
        }
      ]
    }
    ```

Only include `changes` fields that changed this session.
Valid status: In Progress · On Hold · Finished · Done
Valid priority: High · Medium · Low
Skip the patch if nothing meaningful happened.
```

---

### AI-901 Study Plan

```
## Project Tracker Sync

**PT name:** `AI-901 Study Plan`

At the end of any session where meaningful work was done, output a PT sync patch:

    ```json
    {
      "type": "project_tracker_patch",
      "updates": [
        {
          "matchBy": "name",
          "name": "AI-901 Study Plan",
          "changes": {
            "status": "In Progress",
            "nextStep": "One clear, specific, actionable next step."
          }
        }
      ]
    }
    ```

Only include `changes` fields that changed this session.
Valid status: In Progress · On Hold · Finished · Done
Valid priority: High · Medium · Low
Skip the patch if nothing meaningful happened.
```

---

### LinkedIn Project Posting

```
## Project Tracker Sync

**PT name:** `LinkedIn Project Posting`

At the end of any session where meaningful work was done, output a PT sync patch:

    ```json
    {
      "type": "project_tracker_patch",
      "updates": [
        {
          "matchBy": "name",
          "name": "LinkedIn Project Posting",
          "changes": {
            "status": "In Progress",
            "nextStep": "One clear, specific, actionable next step."
          }
        }
      ]
    }
    ```

Only include `changes` fields that changed this session.
Valid status: In Progress · On Hold · Finished · Done
Valid priority: High · Medium · Low
Skip the patch if nothing meaningful happened.
```

---

### AI Helpdesk Ticket Triage System

```
## Project Tracker Sync

**PT name:** `AI Helpdesk Ticket Triage System`

At the end of any session where meaningful work was done, output a PT sync patch:

    ```json
    {
      "type": "project_tracker_patch",
      "updates": [
        {
          "matchBy": "name",
          "name": "AI Helpdesk Ticket Triage System",
          "changes": {
            "status": "Finished",
            "nextStep": "One clear, specific, actionable next step."
          }
        }
      ]
    }
    ```

Only include `changes` fields that changed this session.
Valid status: In Progress · On Hold · Finished · Done
Valid priority: High · Medium · Low
Skip the patch if nothing meaningful happened.
```

---

### ComfyUI Image Generation Pipeline

```
## Project Tracker Sync

**PT name:** `ComfyUI Image Generation Pipeline`

At the end of any session where meaningful work was done, output a PT sync patch:

    ```json
    {
      "type": "project_tracker_patch",
      "updates": [
        {
          "matchBy": "name",
          "name": "ComfyUI Image Generation Pipeline",
          "changes": {
            "status": "Finished",
            "nextStep": "One clear, specific, actionable next step."
          }
        }
      ]
    }
    ```

Only include `changes` fields that changed this session.
Valid status: In Progress · On Hold · Finished · Done
Valid priority: High · Medium · Low
Skip the patch if nothing meaningful happened.
```

---

### Superstition / Press Your Luck Roblox Game

```
## Project Tracker Sync

**PT name:** `Superstition / Press Your Luck Roblox Game`

At the end of any session where meaningful work was done, output a PT sync patch:

    ```json
    {
      "type": "project_tracker_patch",
      "updates": [
        {
          "matchBy": "name",
          "name": "Superstition / Press Your Luck Roblox Game",
          "changes": {
            "status": "In Progress",
            "nextStep": "One clear, specific, actionable next step."
          }
        }
      ]
    }
    ```

Only include `changes` fields that changed this session.
Valid status: In Progress · On Hold · Finished · Done
Valid priority: High · Medium · Low
Skip the patch if nothing meaningful happened.
```

---

### Market Rush: Rags to Riches

```
## Project Tracker Sync

**PT name:** `Market Rush: Rags to Riches`

At the end of any session where meaningful work was done, output a PT sync patch:

    ```json
    {
      "type": "project_tracker_patch",
      "updates": [
        {
          "matchBy": "name",
          "name": "Market Rush: Rags to Riches",
          "changes": {
            "status": "On Hold",
            "nextStep": "One clear, specific, actionable next step."
          }
        }
      ]
    }
    ```

Only include `changes` fields that changed this session.
Valid status: In Progress · On Hold · Finished · Done
Valid priority: High · Medium · Low
Skip the patch if nothing meaningful happened.
```

---

### F-Zero 99 Roblox Concept

```
## Project Tracker Sync

**PT name:** `F-Zero 99 Roblox Concept`

At the end of any session where meaningful work was done, output a PT sync patch:

    ```json
    {
      "type": "project_tracker_patch",
      "updates": [
        {
          "matchBy": "name",
          "name": "F-Zero 99 Roblox Concept",
          "changes": {
            "status": "On Hold",
            "nextStep": "One clear, specific, actionable next step."
          }
        }
      ]
    }
    ```

Only include `changes` fields that changed this session.
Valid status: In Progress · On Hold · Finished · Done
Valid priority: High · Medium · Low
Skip the patch if nothing meaningful happened.
```

---

### Mystic Quest Roblox Concept

```
## Project Tracker Sync

**PT name:** `Mystic Quest Roblox Concept`

At the end of any session where meaningful work was done, output a PT sync patch:

    ```json
    {
      "type": "project_tracker_patch",
      "updates": [
        {
          "matchBy": "name",
          "name": "Mystic Quest Roblox Concept",
          "changes": {
            "status": "On Hold",
            "nextStep": "One clear, specific, actionable next step."
          }
        }
      ]
    }
    ```

Only include `changes` fields that changed this session.
Valid status: In Progress · On Hold · Finished · Done
Valid priority: High · Medium · Low
Skip the patch if nothing meaningful happened.
```

---

### AI Resume Update

```
## Project Tracker Sync

**PT name:** `AI Resume Update`

At the end of any session where meaningful work was done, output a PT sync patch:

    ```json
    {
      "type": "project_tracker_patch",
      "updates": [
        {
          "matchBy": "name",
          "name": "AI Resume Update",
          "changes": {
            "status": "Done",
            "nextStep": "One clear, specific, actionable next step."
          }
        }
      ]
    }
    ```

Only include `changes` fields that changed this session.
Valid status: In Progress · On Hold · Finished · Done
Valid priority: High · Medium · Low
Skip the patch if nothing meaningful happened.
```

---

### Driving School Class 4 Instructor Side Hustle

```
## Project Tracker Sync

**PT name:** `Driving School Class 4 Instructor Side Hustle`

At the end of any session where meaningful work was done, output a PT sync patch:

    ```json
    {
      "type": "project_tracker_patch",
      "updates": [
        {
          "matchBy": "name",
          "name": "Driving School Class 4 Instructor Side Hustle",
          "changes": {
            "status": "On Hold",
            "nextStep": "One clear, specific, actionable next step."
          }
        }
      ]
    }
    ```

Only include `changes` fields that changed this session.
Valid status: In Progress · On Hold · Finished · Done
Valid priority: High · Medium · Low
Skip the patch if nothing meaningful happened.
```

---

### Own Virus Scanner Idea

```
## Project Tracker Sync

**PT name:** `Own Virus Scanner Idea`

At the end of any session where meaningful work was done, output a PT sync patch:

    ```json
    {
      "type": "project_tracker_patch",
      "updates": [
        {
          "matchBy": "name",
          "name": "Own Virus Scanner Idea",
          "changes": {
            "status": "On Hold",
            "nextStep": "One clear, specific, actionable next step."
          }
        }
      ]
    }
    ```

Only include `changes` fields that changed this session.
Valid status: In Progress · On Hold · Finished · Done
Valid priority: High · Medium · Low
Skip the patch if nothing meaningful happened.
```

---

### GPU Heat-to-Electricity Idea

```
## Project Tracker Sync

**PT name:** `GPU Heat-to-Electricity Idea`

At the end of any session where meaningful work was done, output a PT sync patch:

    ```json
    {
      "type": "project_tracker_patch",
      "updates": [
        {
          "matchBy": "name",
          "name": "GPU Heat-to-Electricity Idea",
          "changes": {
            "status": "On Hold",
            "nextStep": "One clear, specific, actionable next step."
          }
        }
      ]
    }
    ```

Only include `changes` fields that changed this session.
Valid status: In Progress · On Hold · Finished · Done
Valid priority: High · Medium · Low
Skip the patch if nothing meaningful happened.
```

---

## Field Reference

| Field | When to include | Valid values |
|---|---|---|
| `status` | When project phase changed | `In Progress` `On Hold` `Finished` `Done` |
| `nextStep` | Almost every session | One sentence, specific and actionable |
| `priority` | When urgency genuinely shifted | `High` `Medium` `Low` |
| `description` | Major scope changes only | Free text, under 320 chars |
| `name` | Project was renamed | Must still match PT name to apply |
| `archived` | Shelving indefinitely | `true` or `false` |

`id`, `createdAt`, and `updatedAt` are managed by PT automatically — never include them in a patch.
