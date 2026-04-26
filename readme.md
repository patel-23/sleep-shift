# SleepShift 🌙✈️

**Science-based jet lag planner using the Phase Response Curve (PRC) method.**

SleepShift generates a personalized light exposure and sleep schedule to minimize jet lag — the same methodology used by NASA researchers and sports performance teams.

---

## Features

- **PRC-Based Algorithm** — Calculates your Core Body Temperature minimum (CBTmin) and uses the Phase Response Curve to find optimal light exposure windows
- **NOAA Solar Calculations** — Precise sunrise/sunset times for any location using NOAA Julian Date formulas
- **Day-by-Day Plan** — Coverage from 3 days before departure through 5 days after arrival
- **Light Therapy Guidance** — Specific times to seek bright light (outdoors or light box) and avoid light (sunglasses)
- **Sleep Window Recommendations** — Gradually shifting sleep schedule aligned with your circadian phase
- **Flight Lookup** — Optional Aviationstack integration to auto-fill flight details
- **iCalendar Export** — Export the full plan to Apple Calendar, Google Calendar, or Outlook (.ics)
- **Supabase Authentication** — Secure user accounts with Row Level Security
- **Multi-step Trip Form** — Airport autocomplete search across 90+ major airports

---

## How the PRC Algorithm Works

The **Phase Response Curve (PRC)** describes how light affects your circadian clock at different times of day:

1. **Calculate CBTmin**: Your Core Body Temperature minimum typically occurs ~2 hours before your habitual wake time. This is the anchor point of your circadian clock.

2. **Determine shift direction**:
   - Eastward travel (e.g., New York → London): need to **advance** (shift earlier)
   - Westward travel (e.g., New York → Tokyo): need to **delay** (shift later)

3. **PRC zones** (CT = Circadian Time, 0 = CBTmin):
   - **Advance zone** CT ∈ [22h, 30h]: Light here shifts clock earlier (+0.5 h/h × 1.5h block)
   - **Delay zone** CT ∈ [14h, 22h]: Light here shifts clock later
   - **Dead zone** CT ∈ [6h, 14h]: Light has minimal effect

4. **Daily scheduling**: For each day, find the 1.5-hour window that produces the maximum shift in the desired direction, check if it falls during daylight (outdoor vs light box), and recommend the complementary "avoid light" window.

5. **Sleep window**: Set as CBTmin − 5h (bedtime) to CBTmin + 3h (wake time), shifting gradually each day.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router, TypeScript)
- **Styling**: Tailwind CSS
- **Database & Auth**: Supabase (PostgreSQL + Row Level Security)
- **Time handling**: Luxon, Intl API
- **Deployment**: Vercel (recommended)

---

## Setup Instructions

### 1. Clone and install

```bash
git clone https://github.com/patel-23/sleep-shift.git
cd sleep-shift
npm install
```

### 2. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. In the SQL Editor, run the migration:

```sql
-- Copy contents of supabase/migrations/001_initial.sql
```

Or using the Supabase CLI:
```bash
supabase db push
```

### 3. Configure environment variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
# Optional: for automatic flight lookup
AVIATIONSTACK_API_KEY=your-key
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ✅ | Supabase anonymous key |
| `AVIATIONSTACK_API_KEY` | ❌ | Aviationstack API key for flight lookup |

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── layout.tsx            # Root layout with header/footer
│   ├── login/page.tsx        # Auth page
│   ├── trips/
│   │   ├── page.tsx          # Trip list (server component)
│   │   ├── new/page.tsx      # New trip form
│   │   └── [id]/page.tsx     # Trip plan view
│   └── api/
│       ├── trips/route.ts    # Create trip
│       ├── trips/[id]/ics/   # iCalendar export
│       └── flight-lookup/    # Flight info lookup
├── components/
│   ├── AuthProvider.tsx      # Auth context
│   ├── TripForm.tsx          # Multi-step trip creation
│   ├── DayCard.tsx           # Day plan card
│   ├── TimelineBar.tsx       # 24h visual timeline
│   └── DeleteTripButton.tsx  # Delete trip action
└── lib/
    ├── airports.ts           # 90+ airport data
    ├── sun.ts                # NOAA solar calculations
    ├── prc.ts                # PRC jet lag algorithm
    ├── flight.ts             # Flight data providers
    ├── ics.ts                # iCalendar generation
    ├── supabase-browser.ts   # Browser Supabase client
    └── supabase-server.ts    # Server Supabase client
```

---

## Medical Disclaimer

SleepShift provides general circadian rhythm guidance based on published PRC research. It is **not a substitute for medical advice**. Consult a healthcare professional for individual sleep disorders, shift work disorder, or other medical conditions.

---

## References

- Czeisler CA et al. "Bright light induction of strong (Type 0) resetting of the human circadian pacemaker." *Science* 1989.
- Eastman CI & Burgess HJ. "How To Travel the World Without Jet lag." *Sleep Medicine Clinics* 2009.
- NOAA Solar Calculator: https://gml.noaa.gov/grad/solcalc/
