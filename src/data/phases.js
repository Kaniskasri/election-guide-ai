export const electionPhases = [
  {
    id: 1,
    title: "Voter Registration",
    tagline: "Sign up to participate",
    color: "#e8579a",
    icon: "📋",
    timeline: "6 months before election",
    details: {
      beginner: "To vote, you first need to add your name to the official voter list. You can do this online (NVSP), by visiting your local election office, or through a BLO who comes to your area. It only takes a few minutes! 📋",
      standard: "Eligible citizens register with their local election authority via online portal (NVSP), mail-in form, or in-person visit. Check your region's registration deadline.",
      expert: "Voter enrolment under Section 23 of RPA 1951. Citizens meeting Article 326 criteria (age 18+, citizenship, sound mind) register via Form 6 on NVSP portal or through booth-level officers (BLOs)."
    }
  },
  {
    id: 2,
    title: "Candidate Filing",
    tagline: "Who's running for office?",
    color: "#a78bfa",
    icon: "🙋",
    timeline: "4–5 months before election",
    details: {
      beginner: "People who want to represent you officially declare they are running. Parties announce their candidates, and independent candidates can also apply. The final list of candidates is published publicly. 🙋",
      standard: "Eligible candidates declare intent, pay filing fees or collect nomination signatures. Parties hold primaries. Independent candidates can also file.",
      expert: "Nomination under Sections 33–38 of RPA 1951. Candidates file Form 2B with Returning Officers. Security deposits (₹25,000 for LS) forfeited below 1/6 of votes polled."
    }
  },
  {
    id: 3,
    title: "Campaigning",
    tagline: "Making the case",
    color: "#fb923c",
    icon: "📣",
    timeline: "2–3 months before election",
    details: {
      beginner: "Candidates travel across their constituency explaining their plans and asking for your vote. You can attend rallies, watch debates, and read their manifesto to decide who best represents your interests. 📣",
      standard: "Candidates hold rallies, run ads, and debate opponents. Voters research policies and past records. Media coverage helps voters compare options.",
      expert: "Campaigns regulated by Model Code of Conduct (MCC) from announcement. Expenditure limits under Section 77 of RPA (₹95L for LS). ADR provisions mandate campaign finance disclosures."
    }
  },
  {
    id: 4,
    title: "Voting Day",
    tagline: "Cast your ballot",
    color: "#4fc3f7",
    icon: "🗳️",
    timeline: "Official election date",
    details: {
      beginner: "Go to your assigned polling booth with your Voter ID. A polling officer will verify your identity, then you privately press the button for your chosen candidate on the EVM. Your vote is completely secret. 🗳️",
      standard: "Voters go to their assigned polling station with valid ID. They mark their ballot on an EVM or paper privately. Early voting and mail-in options may be available.",
      expert: "Polling under Section 60 of RPA. Voters present EPIC or alternate ID (Form 17A). EVMs with VVPAT deployed per ECI directives. Postal ballot access extended under Rule 23 to service voters, seniors, and PWDs."
    }
  },
  {
    id: 5,
    title: "Vote Counting",
    tagline: "Every vote tallied",
    color: "#4ade80",
    icon: "🔢",
    timeline: "Election night and days after",
    details: {
      beginner: "After polls close, trained officials count every EVM at designated counting centres. Representatives from each party watch the process. Results are updated live and announced publicly as counting progresses. 🔢",
      standard: "Ballots counted by trained officials with party observers present. Mail-in and provisional ballots counted last. Results updated publicly as counting continues.",
      expert: "Counting under Section 64 of RPA at designated counting centres. VVPAT slips cross-verified per ECI norms. Candidates or agents may file objections. Results declared by Returning Officer under Rule 66."
    }
  },
  {
    id: 6,
    title: "Certification & Transition",
    tagline: "Official results declared",
    color: "#fbbf24",
    icon: "🏆",
    timeline: "Days to weeks after election",
    details: {
      beginner: "The Returning Officer officially declares the winner after verifying all votes. The elected representative is notified, takes an oath of office, and begins serving your constituency. 🏆",
      standard: "Election officials certify results as final. Losing candidates may request recounts in close races. The certified winner prepares to take office.",
      expert: "Certification under Section 73 of RPA. Election petitions within 45 days under Section 80. Gazette notification triggers winner's oath and transition per Oath of Office and Secrecy Schedule."
    }
  }
];
