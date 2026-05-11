---
name: Cal.com Automation
description: Interact with Cal.com from the CLI to automate calendar management, meeting booking, reschedule/cancellations, and availability checks.
keywords: cal.com
createdAt: '2025-02-20T09:33:36.293Z'
metadata:
  openclaw:
    category: productivity
    emoji: 📅
requires:
  bins:
    - calcom
---

# Cal.com Automation

This skill provides a set of tools to manage your Cal.com account from the CLI, automating calendar booking, and availability management.

## Installation

**Install the `calcom` CLI**

```bash
npm install -g @calcom/cli
# or if you prefer yarn
yarn global add @calcom/cli
```

**Install the Auditable AI Wrapper (recommended)**

```bash
npm install -g @calcom/cli-auditable-ai
```

## Configuration

**Authenticate with your Cal.com account**

The fastest way is to pass an Access Token with each command.

**Your API Key (Access Token) can be found here:**
- Go to **Settings** → **Tokens** → **Create Access Token**
- Copy the token (starts with `cal_`)

All commands below accept a `--token <access-token>` flag to authenticate securely. You can also optionally store your token in an environment variable for convenience:

```bash
export CALCOM_API_TOKEN="cal_..."  # add to ~/.zshrc or ~/.bashrc for persistence
```

Then commands will automatically use it.

## Core Commands

### Check availability

```bash
# Check your availability for today
calcom cmd availability:schedules:list --token YOUR_ACCESS_TOKEN

# Check availability for a specific date range
calcom cmd availability:getSchedule \
  --dateFrom 2025-02-21 \
  --dateTo 2025-02-23 \
  -e hello@example.com \
  -u cal.com/your-profile \
  --token YOUR_ACCESS_TOKEN
```

### Bookings

```bash
# List all your bookings
calcom cmd bookings:list --token YOUR_ACCESS_TOKEN

# List bookings in a specific date range
calcom cmd bookings:list \
  --start "2025-02-21T00:00:00" \
  --end "2025-02-28T23:59:59" \
  --token YOUR_ACCESS_TOKEN

# Get details for a specific booking
calcom cmd bookings:get \
  --booking-id BOOKING_ID \
  --token YOUR_ACCESS_TOKEN

# Cancel a booking
calcom cmd bookings:cancel \
  --booking-id BOOKING_ID \
  --token YOUR_ACCESS_TOKEN \
  --cancellation-reason "Rescheduling to another time"
```

### Events

```bash
# List your event types
calcom cmd events:list --token YOUR_ACCESS_TOKEN

# Get slots for a specific event
calcom cmd events:slots \
  --event-id EVENT_ID \
  --startDate "2025-02-21" \
  --token YOUR_ACCESS_TOKEN
```

### Team Bookings

```bash
# List team bookings
calcom cmd teams:bookings:list \
  --team-id TEAM_ID \
  --token YOUR_ACCESS_TOKEN
```

## Example: Find available slots and book a meeting

```bash
# Step 1: Get your event type ID (e.g., "30min-meeting")
calcom cmd events:list --token YOUR_ACCESS_TOKEN

# Step 2: Get available slots for that event on a specific date
calcom cmd events:slots \
  --event-id YOUR_EVENT_ID \
  --startDate "2025-02-21" \
  --endDate "2025-02-21" \
  --token YOUR_ACCESS_TOKEN

# Slots returned will look like:
# {
#   "slots": [
#     {
#       "time": "2025-02-21T10:00:00",
#       "bookerUrl": "https://cal.com/your-profile?duration=30&date=2025-02-21&month=2025-02"
#     }
#   ]
# }

# Step 3: Book the slot (attendee creates the booking)
# Note: The attendee typically books via the bookerUrl, but you can programmatically create bookings if needed
calcom cmd bookings:create \
  --event-id YOUR_EVENT_ID \
  --attendee-name "John Doe" \
  --attendee-email "john@example.com" \
  --start "2025-02-21T10:00:00" \
  --end "2025-02-21T10:30:00" \
  --token YOUR_ACCESS_TOKEN

# Step 4: Verify the booking was created
calcom cmd bookings:list --start "2025-02-21T00:00:00" --token YOUR_ACCESS_TOKEN
```

## Advanced Examples

### Bulk Operations

```bash
# Get all bookings for the week and filter for cancellations needed
calcom cmd bookings:list \
  --start "2025-02-21T00:00:00" \
  --end "2025-02-28T23:59:59" \
  --token YOUR_ACCESS_TOKEN | \
  jq '.bookings[] | select(.status == "PENDING" and (.attendees[] | .name == "Test User")) | .id'

# Cancel multiple bookings by ID (loop example)
for booking_id in $(cat booking_ids.txt); do
  calcom cmd bookings:cancel \
    --booking-id "$booking_id" \
    --token YOUR_ACCESS_TOKEN \
    --cancellation-reason "Bulk cancellation - rescheduling"
done
```

### Availability Management

```bash
# Create a new availability schedule
calcom cmd availability:schedules:create \
  --name "Weekend Schedule" \
  --token YOUR_ACCESS_TOKEN

# Update availability override for a specific date
calcom cmd availability:override:create \
  --schedule-id SCHEDULE_ID \
  --date "2025-02-25" \
  --start-time "09:00" \
  --end-time "17:00" \
  --token YOUR_ACCESS_TOKEN
```

### Insights & Analytics

```bash
# Get booking stats for a period
calcom cmd insights:bookings:overview \
  --startDate "2025-02-01" \
  --endDate "2025-02-28" \
  --token YOUR_ACCESS_TOKEN
```

## Common Pitfalls

- Never hardcode tokens in scripts. Use the `--token` flag or environment variable `CALCOM_API_TOKEN`.
- Remember that all date-times are in UTC unless specified otherwise.
- When creating bookings, check if the slot is still available first (they can be taken quickly).
- Team operations require team admin permissions.

## Security Notes

- Access tokens should be kept secret and not committed to version control.
- Use `--token` flag with temporary tokens in CI environments.
- Consider rotating tokens periodically from Settings → Tokens.

## JSON Mode

Most commands support `--output json` or return JSON by default for machine parsing. Pipe to `jq` for filtering:

```bash
calcom cmd bookings:get --booking-id XXX --token TOKEN | jq '.booking.status'
```
