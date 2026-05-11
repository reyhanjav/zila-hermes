# reminder.js
# This script provides a basic interface to the apple-reminders CLI
# It is intended to be used as an agent skill.
# 
# Usage:
# reminder --help          # Show help message
# reminder list            # List all reminders
# reminder add "Buy groceries" --due "tomorrow 6pm" # Add a reminder
# reminder add "Water plants" --due "every day at 9am" --notes "Don't forget!" # Add recurring reminder
# reminder complete "Buy groceries" # Mark a reminder as complete
# reminder delete "Buy groceries" # Delete a reminder

# Placeholder for command-line argument parsing
# In a real agent, you'd use a library like yargs for robust parsing.
# For this example, we'll use simple checks.

if [ "$1" = "list" ]; then
  /usr/local/bin/remindctl list --json
elif [ "$1" = "add" ]; then
  TASK=$2
  DUE_FLAG=""
  if echo "$3" | grep -q "--due"; then
    DUE_FLAG="--due \"$4\""
    # Adjust index for recurring check if needed
    if echo "$5" | grep -q "--notes"; then
      NOTES=$6
    fi
  elif echo "$3" | grep -q "--notes"; then
    NOTES=$4
  fi

  CMD="/usr/local/bin/remindctl add \"$TASK\""
  if [ -n "$DUE_FLAG" ]; then
    CMD="$CMD $DUE_FLAG"
  fi
  if [ -n "$NOTES" ]; then
    CMD="$CMD --notes \"$NOTES\""
  fi
  eval $CMD # Use eval to handle quoted arguments properly

elif [ "$1" = "complete" ]; then
  TASK_TO_COMPLETE=$2
  /usr/local/bin/remindctl complete "$TASK_TO_COMPLETE"
elif [ "$1" = "delete" ]; then
  TASK_TO_DELETE=$2
  /usr/local/bin/remindctl delete "$TASK_TO_DELETE"
elif [ "$1" = "--help" ]; then
  echo "Usage:"
  echo "  reminder list                  # List all reminders"
  echo "  reminder add \"<task>\" --due \"<date/time>\" [--notes \"<notes>\"] # Add a reminder"
  echo "  reminder complete \"<task>\"     # Mark a reminder as complete"
  echo "  reminder delete \"<task>\"         # Delete a reminder"
else
  echo "Invalid command. Use --help for usage."
  exit 1
fi
