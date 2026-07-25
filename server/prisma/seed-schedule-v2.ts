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
  { date: '2026-07-27', time: '1st Half', title: 'Introduction & Ice Breaker, Agenda of the Week, Hackathon Requirement, Jira KT', trainer: 'Tanisha, Madhuri, Tofu, Shalini', notes: 'Company overview, introductions' },
  { date: '2026-07-27', time: '2nd Half', title: 'Laptop Setup', trainer: 'Tanisha, Madhuri, Tofu, Shalini', notes: 'Company overview, introductions' },

  { date: '2026-07-28', time: '1st Half', title: 'Tech Stack KT (Vivek), CP KT (Ruhan), Gateway KT (Nayan)', trainer: `Nayan, Vivek, ${TBD}`, notes: 'Hackathon briefing, Adyen APIs, Portal, E-Commerce Web — payment flow & documentation (CP: admin portal, onboarding)' },
  { date: '2026-07-28', time: '2nd Half', title: 'Hackathon Begins (Day 1)', trainer: `Nayan, Vivek, ${TBD}`, notes: 'Hackathon briefing, Adyen APIs, Portal, E-Commerce Web — payment flow & documentation (CP: admin portal, onboarding)' },

  { date: '2026-07-29', time: '1st Half', title: 'CP KT (Tanisha), App KT (Diptesh), Gateway KT (Sundar)', trainer: 'Tanisha, Sundar', notes: 'Hands-on development — payment providers, features, payment lifecycle (CP: reseller portal; App: tech & feature flow)' },
  { date: '2026-07-29', time: '2nd Half', title: 'Hackathon Contd. (Day 2)', trainer: 'Tanisha, Sundar', notes: 'Hands-on development — payment providers, features, payment lifecycle (CP: reseller portal; App: tech & feature flow)' },

  { date: '2026-07-30', time: '1st Half', title: 'Gateway KT (Nayan), Gateway Payout KT (Nayan)', trainer: `Nayan, ${TBD}`, notes: 'Continue implementation — DB structure, Q&A, payouts basics' },
  { date: '2026-07-30', time: '2nd Half', title: 'Hackathon Contd. (Day 3)', trainer: `Nayan, ${TBD}`, notes: 'Continue implementation — DB structure, Q&A, payouts basics' },

  { date: '2026-07-31', time: '1st Half', title: 'Hackathon Presentation', trainer: 'All Participants, QA', notes: 'Team presentations & evaluation; QA lifecycle & testing process; automated test cases' },
  { date: '2026-07-31', time: '2nd Half', title: `Basic QA KT Session (trainer ${TBD}) — Peer QA prep`, trainer: 'All Participants, QA', notes: 'Team presentations & evaluation; QA lifecycle & testing process; automated test cases' },

  { date: '2026-08-03', time: '1st Half', title: 'Assessment 1 (Tech Stack / Gateway / CP)', trainer: 'Nitish', notes: 'QA lifecycle & testing process' },
  { date: '2026-08-03', time: '2nd Half', title: 'Agenda of the Week, QA Session, Feedback-Driven Hackathon Begins (Day 1)', trainer: 'Nitish', notes: 'QA lifecycle & testing process' },

  { date: '2026-08-04', time: '1st Half', title: 'Product KT Session 1 (Tofu)', trainer: 'Tofu', notes: 'Trainer yet to confirm the deliverables' },
  { date: '2026-08-04', time: '2nd Half', title: 'Feedback-Driven Hackathon Continues', trainer: 'Tofu', notes: 'Trainer yet to confirm the deliverables' },

  { date: '2026-08-05', time: '1st Half', title: 'Product KT Session 1 (Tofu)', trainer: 'Tofu', notes: 'Trainer yet to confirm the deliverables' },
  { date: '2026-08-05', time: '2nd Half', title: 'Feedback-Driven Hackathon Continues', trainer: 'Tofu', notes: 'Trainer yet to confirm the deliverables' },

  { date: '2026-08-06', time: '1st Half', title: 'Product KT Session 1 (Tofu)', trainer: 'Tofu', notes: 'Trainer yet to confirm the deliverables' },
  { date: '2026-08-06', time: '2nd Half', title: 'Feedback-Driven Hackathon Continues', trainer: 'Tofu', notes: 'Trainer yet to confirm the deliverables' },

  { date: '2026-08-07', time: '2nd Half', title: 'Hackathon Final Presentations', trainer: TBD, notes: 'Technical evaluation' },

  { date: '2026-08-10', time: '1st Half', title: 'Assessment 2 (Product-Based)', trainer: 'Tofu, Respective Team Leads', notes: 'Evaluation on product knowledge' },
  { date: '2026-08-10', time: '2nd Half', title: 'Team Allocations', trainer: 'Tofu, Respective Team Leads', notes: 'Evaluation on product knowledge' },

  { date: '2026-08-11', time: '1st Half', title: 'Handover to Project Teams', trainer: TBD, notes: 'Transition to allocated teams' },

  { date: '2026-08-12', time: 'Full Day', title: 'Team Shadowing & Observation', trainer: 'Respective Teams', notes: 'Team-specific onboarding' },
  { date: '2026-08-13', time: 'Full Day', title: 'Team Shadowing & Observation', trainer: 'Respective Teams', notes: 'Team-specific onboarding' },
  { date: '2026-08-14', time: 'Full Day', title: 'Team Shadowing & Observation', trainer: 'Respective Teams', notes: 'Team-specific onboarding' },

  { date: '2026-08-17', time: '1st Half', title: 'Leads Feedback', trainer: 'Team Leads', notes: 'Performance review & feedback' },
  { date: '2026-08-18', time: '1st Half', title: 'Final Team Allocation', trainer: 'Management', notes: 'Team confirmation & closure' },
]

async function main() {
  const { count } = await prisma.scheduleSession.deleteMany({ where: { batch: BATCH } })
  console.log(`Deleted ${count} existing schedule sessions.`)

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
