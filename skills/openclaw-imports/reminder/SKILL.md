# Reminder Skill

This skill enables the agent to set reminders for specific dates and configure recurring reminders by leveraging the `apple-reminders` skill (which uses the `remindctl` CLI).

## Description

The "reminder" skill intercepts user requests to be reminded about tasks, events, and recurring habits. Instead of relying on local memory or cron, it delegates the actual reminder storage to Apple Reminders via `remindctl`.

## Capabilities

- **Date-Specific Reminders:** Schedule reminders for exact dates and times.
- **Recurring Reminders:** Configure reminders that repeat (e.g., daily, weekly).
- **Listing and Management:** View pending reminders or complete them as needed.

## Instructions

1.  **Parse Request:** When a user asks to be reminded, extract the task description, the due date/time, and any recurrence patterns.
2.  **Use apple-reminders:** Read the `apple-reminders` `SKILL.md` if you need detailed argument syntax.
3.  **Execute CLI Command:** Use the `exec` tool to run `remindctl add <task> ...` with the appropriate flags (like `--due`, `--notes`, etc.).
4.  **Confirm:** Inform the user once the reminder has been set.
