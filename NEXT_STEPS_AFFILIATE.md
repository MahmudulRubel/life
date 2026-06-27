# Automating Impact Affiliate Links

## Setup

1. Log into Impact.com → **Settings > API Credentials**
2. Copy your **Account SID** and **Auth Token**
3. Add to `.env.local`:
```env
IMPACT_ACCOUNT_SID=your_account_sid
IMPACT_AUTH_TOKEN=your_auth_token
```

## How It Works

| File | Purpose |
|------|---------|
| `lib/affiliate/impact.ts` | Core Impact API client — generates tracking links |
| `app/api/affiliate/generate/route.ts` | API endpoint (POST) — called from the admin UI |
| `components/admin/affiliate-link-generator.tsx` | UI component — paste product URL + Campaign ID → get tracked link |

### The Generated Link Includes
- `CampaignId` — your Impact campaign
- `DestinationUrl` — the product page
- `SubId1` — post slug (to track which post converts)
- `SubId2` — category (for analytics grouping)

## Usage

In the admin post editor, paste the product URL and your Campaign ID, then click **Generate Affiliate Link**. The resulting Impact tracking link fills into the post's affiliate field.

## About BrowserBase

**No, BrowserBase is overkill here.** Impact has a proper REST API — you don't need browser automation for affiliate links.

BrowserBase would only help if you're:
- Scraping deal sites to find new deals to write about
- Automating social posting of new reviews
- Building a price tracker for deal sites that block API access

For Impact affiliate links specifically, their REST API is the right tool.
