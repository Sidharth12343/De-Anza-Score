export const NEXT_GAME = {
  opponent: 'Foothill Owls',
  date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5 + 1000 * 60 * 60 * 3),
  venue: 'De Anza Stadium',
}

export const volunteerOps = [
  {
    id: '1',
    name: 'Recycling Relay',
    points: 75,
    date: 'Sat, Apr 19 · 9:00 AM',
    spots: 8,
  },
  {
    id: '2',
    name: 'Donation Drive — Equipment',
    points: 50,
    date: 'Sun, Apr 20 · 11:00 AM',
    spots: 15,
  },
  {
    id: '3',
    name: 'Stadium Cleanup Crew',
    points: 120,
    date: 'Thu, Apr 24 · 4:30 PM',
    spots: 4,
  },
  {
    id: '4',
    name: 'Concourse Greeter Team',
    points: 40,
    date: 'Sat, Apr 26 · 6:00 PM',
    spots: 12,
  },
]

export const volunteerLeaderboard = [
  { rank: 1, name: 'Jordan M.', pts: 1840, role: 'Volunteer Captain' },
  { rank: 2, name: 'Alex R.', pts: 1620, role: 'Sideline Support' },
  { rank: 3, name: 'Sam K.', pts: 1495, role: 'Green Team' },
  { rank: 4, name: 'Taylor L.', pts: 1320, role: 'Stadium Ops' },
  { rank: 5, name: 'Riley P.', pts: 1180, role: 'Community Crew' },
  { rank: 6, name: 'Casey D.', pts: 1050, role: 'Fan Services' },
]

export const rewards = [
  { id: 'r1', title: '10% Team Store', cost: 200, detail: 'Merch discount' },
  { id: 'r2', title: 'VIP Sideline Pass', cost: 1200, detail: 'One home game' },
  { id: 'r3', title: 'Halftime Shoutout', cost: 450, detail: 'PA + board' },
  { id: 'r4', title: 'Parking Pass', cost: 300, detail: 'Lot A' },
  { id: 'r5', title: 'Autographed Mini', cost: 800, detail: 'Collectible' },
  { id: 'r6', title: 'Family Pack Tickets', cost: 1500, detail: '4 seats' },
]

export const recognitionFeed = [
  {
    id: 'f1',
    badge: 'Community Champion',
    name: 'Morgan Chen',
    achievement: 'Organized the spring equipment drive — 3 truckloads donated.',
    points: 250,
  },
  {
    id: 'f2',
    badge: 'Green Hero',
    name: 'Priya N.',
    achievement: 'Led zero-waste sorting at the last home game.',
    points: 180,
  },
  {
    id: 'f3',
    badge: 'Community Champion',
    name: 'Diego V.',
    achievement: '100 hours volunteer time this season.',
    points: 400,
  },
]

export type FanTier = 'Bronze Fan' | 'Silver Fan' | 'Gold Fan' | 'Platinum Fan'

export const profileStats = {
  tier: 'Gold Fan' as FanTier,
  gamesAttended: 6,
  volunteerHours: 42,
  pointsEarned: 2840,
  challengesCompleted: 11,
}
