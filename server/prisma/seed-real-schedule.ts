import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const BATCH = 'Fresher Batch 2026'
const TBD = 'TBD'

interface Row {
  date: string
  time: string
  title: string
  trainer: string
  notes: string | null
}

const ROWS: Row[] = [
  { date: '2026-07-27', time: '09:30 – 13:00', title: 'Introduction & Onboarding', trainer: 'Tanisha, Madhuri', notes: 'Company overview, introductions' },
  { date: '2026-07-28', time: '17:00 – 18:00', title: 'Hackathon Briefing (EOD)', trainer: 'Shaini, Tofu', notes: 'Hackathon briefing, Adyen APIs, Portal, E-Commerce Web' },
  { date: '2026-07-29', time: '09:30 – 18:00', title: 'Hackathon – Day 1', trainer: TBD, notes: 'Hands-on development' },
  { date: '2026-07-30', time: '09:30 – 18:00', title: 'Hackathon – Day 2', trainer: TBD, notes: 'Continue implementation' },

  { date: '2026-07-31', time: '09:30 – 11:00', title: 'Hackathon Presentation', trainer: 'All Participants', notes: 'Team presentations & evaluation (Assessment 1)' },
  { date: '2026-07-31', time: '11:30 – 13:00', title: 'Gateway - Session 1', trainer: 'Nayan', notes: 'Trainer yet to confirm the deliverables' },
  { date: '2026-07-31', time: '14:00 – 15:30', title: 'Tech Stack Overview', trainer: 'Vivek', notes: 'Tech Stack overview' },

  { date: '2026-08-03', time: '09:30 – 11:00', title: 'CP - Session 1', trainer: 'Tanisha', notes: 'CP architecture & workflows' },
  { date: '2026-08-03', time: '11:30 – 13:00', title: 'Gateway - Session 2', trainer: 'Pradeep', notes: 'Trainer yet to confirm the deliverables' },

  { date: '2026-08-04', time: '09:30 – 11:00', title: 'Mobile Application Overview', trainer: 'Anand', notes: 'Mobile architecture & application flow' },
  { date: '2026-08-04', time: '11:30 – 13:00', title: 'Gateway - Session 3', trainer: 'Suraj', notes: 'Trainer yet to confirm the deliverables' },

  { date: '2026-08-05', time: '09:30 – 11:00', title: 'Technical Stack Assessment (Offline)', trainer: TBD, notes: 'Technical evaluation (Assessment 2)' },
  { date: '2026-08-05', time: '11:30 – 13:00', title: 'QA Process', trainer: 'Nitish', notes: 'QA lifecycle & testing process' },
  { date: '2026-08-05', time: '14:00 – 15:30', title: 'TOFU - Session 1', trainer: 'Tofu', notes: 'Product walkthrough' },

  { date: '2026-08-06', time: '09:30 – 11:00', title: 'TOFU - Session 2', trainer: 'Tofu', notes: 'Trainer yet to confirm the deliverables' },
  { date: '2026-08-07', time: '09:30 – 11:00', title: 'TOFU - Session 3', trainer: 'Tofu', notes: 'Trainer yet to confirm the deliverables' },

  { date: '2026-08-10', time: '09:30 – 13:00', title: 'Product Assessment', trainer: TBD, notes: 'Evaluation on product knowledge (Assessment 3)' },
  { date: '2026-08-11', time: '09:30 – 11:00', title: 'Handover to Project Teams', trainer: TBD, notes: 'Transition to allocated teams' },

  { date: '2026-08-12', time: '09:30 – 18:00', title: 'Team Shadowing & Observation', trainer: 'Respective Teams', notes: 'Team-specific onboarding' },
  { date: '2026-08-13', time: '09:30 – 18:00', title: 'Team Shadowing & Observation', trainer: 'Respective Teams', notes: 'Team-specific onboarding' },
  { date: '2026-08-14', time: '09:30 – 18:00', title: 'Team Shadowing & Observation', trainer: 'Respective Teams', notes: 'Team-specific onboarding' },

  { date: '2026-08-17', time: '09:30 – 11:00', title: 'Leads Feedback', trainer: 'Team Leads', notes: 'Performance review & feedback' },
  { date: '2026-08-18', time: '09:30 – 19:00', title: 'Final Team Allocation and Day ends with Dinner', trainer: 'Management', notes: 'Team confirmation & closure' },
]

async function main() {
  for (const row of ROWS) {
    await prisma.scheduleSession.create({
      data: {
        date: new Date(`${row.date}T09:00:00`),
        time: row.time,
        title: row.title,
        batch: BATCH,
        trainer: row.trainer,
        location: TBD,
        notes: row.notes,
        status: 'upcoming',
      },
    })
  }
  console.log(`Seeded ${ROWS.length} schedule sessions.`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
