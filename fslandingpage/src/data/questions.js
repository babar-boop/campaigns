export const questionsData = [
  {
    id: 1,
    title: "What type of property are you buying?",
    subtitle: "Zero commission. Developer-direct prices. Your search starts here.",
    gridCols: "grid-cols-1 sm:grid-cols-2",
    options: [
      {
        id: "apartment",
        label: "Apartment",
        icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4m-4-8a1 1 0 100-2 1 1 0 000 2zm0-4a1 1 0 100-2 1 1 0 000 2zm6 4a1 1 0 100-2 1 1 0 000 2zm0-4a1 1 0 100-2 1 1 0 000 2z"></path></svg>`
      },
      {
        id: "villa",
        label: "Villa",
        icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>`
      },
      {
        id: "townhouse",
        label: "Townhouse",
        icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10l9-7 9 7v11H3V10z"></path></svg>`
      },
      {
        id: "not_sure",
        label: "Not sure, advise me",
        icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>`
      }
    ]
  },
  {
    id: 2,
    title: "Which part of Dubai do you prefer?",
    subtitle: "The right area does the heavy lifting — location drives your return.",
    gridCols: "grid-cols-1 sm:grid-cols-2",
    options: [
      { id: "downtown", label: "Downtown Dubai", emoji: "🏙️" },
      { id: "marina_jbr", label: "Dubai Marina & JBR", emoji: "🌊" },
      { id: "palm", label: "Palm Jumeirah", emoji: "🌴" },
      { id: "hills", label: "Dubai Hills Estate", emoji: "⛳" },
      { id: "business_bay", label: "Business Bay", emoji: "💼" },
      { id: "jvc", label: "JVC (Jumeirah Village Circle)", emoji: "🏠" },
      { id: "creek", label: "Dubai Creek Harbour", emoji: "🌆" },
      { id: "mbr_city", label: "MBR City", emoji: "🌇" },
      { id: "ranches", label: "Arabian Ranches", emoji: "🐎" },
      { id: "best_value", label: "Best value — advise me", emoji: "✨" }
    ]
  },
  {
    id: 3,
    title: "What's your budget?",
    subtitle: "There's a strong option at every budget — from AED 950K (~USD 258K).",
    gridCols: "grid-cols-1 sm:grid-cols-2",
    options: [
      { id: "b1", label: "AED 950K – 1.5M (~USD 258K – 408K)", emoji: "💰" },
      { id: "b2", label: "AED 1.5M – 2.5M (~USD 408K – 680K)", emoji: "💰" },
      { id: "b3", label: "AED 2.5M – 4M (~USD 680K – 1.09M)", emoji: "💰" },
      { id: "b4", label: "AED 4M – 5M (~USD 1.09M – 1.36M)", emoji: "💎" },
      { id: "b5", label: "AED 5M – 10M (~USD 1.36M – 2.72M)", emoji: "💎" },
      { id: "b6", label: "AED 10M – 15M (~USD 2.72M – 4.08M)", emoji: "👑" },
      { id: "b7", label: "AED 15M+ (~USD 4.08M+)", emoji: "👑" },
      { id: "b8", label: "Not sure yet", emoji: "🧭" }
    ]
  },
  {
    id: 4,
    title: "What's the property for?",
    subtitle: "A home, an investment, or both — Dubai rewards all three.",
    gridCols: "grid-cols-1 sm:grid-cols-2",
    options: [
      { id: "p1", label: "A home to live in", emoji: "🏠" },
      { id: "p2", label: "Investment — rental returns", emoji: "📈" },
      { id: "p3", label: "Golden Visa & residency", emoji: "🛂" },
      { id: "p4", label: "A mix of these", emoji: "🎯" }
    ]
  },
  {
    id: 5,
    title: "When are you looking to buy?",
    subtitle: "Early movers get first pick of the best units and payment plans.",
    gridCols: "grid-cols-1 sm:grid-cols-2",
    options: [
      { id: "t1", label: "I'm ready now", emoji: "🚀" },
      { id: "t2", label: "In 1–3 months", emoji: "📅" },
      { id: "t3", label: "In 3–6 months", emoji: "🗓️" },
      { id: "t4", label: "Just exploring", emoji: "🔍" }
    ]
  },
  {
    id: 6,
    title: "How would you prefer to pay?",
    subtitle: "Cash, mortgage or developer plan — there's a flexible route to your keys.",
    gridCols: "grid-cols-1 sm:grid-cols-2",
    options: [
      { id: "pay1", label: "Cash", emoji: "💵" },
      { id: "pay2", label: "Mortgage", emoji: "🏦" },
      { id: "pay3", label: "Developer payment plan", emoji: "📉" },
      { id: "pay4", label: "Not sure — advise me", emoji: "🤔" }
    ]
  }
];
