// Days 1 to 4. Format notes are in offers.js.
export const EARLY_OFFERS = [
  // Day 1
  {
    id: 'soggy', day: 1, fee: 350,
    brand: { name: 'Soggy Bowl', product: 'pre-soaked cereal', site: 'soggybowl.example', about: 'Cereal for people who like it wet.' },
    from: 'Priya, hello@soggybowl.example', subject: 'One video about wet cereal',
    email: ['Hi! We love your videos.', 'We need one 30-second video for $350.', 'We would use it on our own page for 60 days.'],
    contract: [
      ['Work', 'Creator makes one (1) video, about 30 seconds.'],
      ['Fee', '$350, paid within 14 days of delivery.'],
      ['Usage', 'Brand may post the video on its own page for 60 days.'],
      ['Changes', 'Up to two rounds of revisions.'],
    ],
    reply: 'Thank you! Please do not add the milk. The milk is already in there.',
  },
  {
    id: 'socks', day: 1, fee: 300,
    brand: { name: "Grandpa's Other Socks", product: 'single sock', site: 'othersocks.example', about: 'Sold individually. You know why.' },
    from: 'Len, len@othersocks.example', subject: 'Quick little collab',
    email: ['Hello from the sock people.', ['Just two short videos, $300 total.', 'mismatch'], ['Contract attached, all standard!', 'mismatch']],
    contract: [
      ['Work', 'Creator makes six (6) videos.', 'mismatch'],
      ['Fee', '$300 total, paid within 30 days.'],
      ['Usage', 'Organic posts on Brand pages for 90 days.'],
      ['Changes', 'One round of revisions.'],
    ],
    reply: 'Two videos! Yes. Two. We typed it with our feet.',
  },
  {
    id: 'loaf', day: 1, fee: 0, fixedFee: 250, dm: true,
    brand: { name: 'Loaf Lamp', product: 'lamp shaped like bread', site: '@loaflamp', about: 'Lamps shaped like bread. Not edible. Asked weekly.' },
    from: '@loaflamp', subject: 'collab??',
    email: ['hiii we are OBSESSED with your page', 'one video of you with the lamp?', ['no budget rn but you get a free lamp!!', 'gifted'], ['and so much exposure', 'gifted']],
    contract: [
      ['Work', 'Creator makes one (1) video.'],
      ['Fee', 'One (1) Loaf Lamp, valued at $45, instead of payment.', 'gifted'],
      ['Usage', 'Reposts on Brand page for 30 days.'],
      ['Changes', 'One round of revisions.'],
    ],
    reply: 'ok we checked and we do have $250. you still get the lamp',
  },

  // Day 2
  {
    id: 'blorbo', day: 2, fee: 450,
    brand: { name: 'Blorbo Juice', product: 'can of Blorbo', site: 'blorbo.example', about: 'An energy drink. Flavour: loud.' },
    from: 'Chad, partners@blorbo.example', subject: 'LETS GOOO (paid)',
    email: ['Yo! One video, $450, paid in 14 days.', ['Organic only, 30 days. Super chill.', 'perpetual'], ['Contract is just boilerplate, no need to read it!', 'perpetual']],
    contract: [
      ['Work', 'Creator makes one (1) video.'],
      ['Fee', '$450, paid within 14 days.'],
      ['Usage', 'Brand may use the video worldwide, in all media now known or later invented, in perpetuity.', 'perpetual'],
      ['Changes', 'Two rounds of revisions.'],
    ],
    reply: 'Damn, you read it. Fine. 30 days.',
  },
  {
    id: 'candles', day: 2, fee: 400,
    brand: { name: 'Mildly Haunted Candles', product: 'candle that whispers', site: 'mildlyhaunted.example', about: 'Soy wax. Some whispering is normal.' },
    from: 'Agnes, agnes@mildlyhaunted.example', subject: 'A small request',
    email: ['Good evening.', 'One video, $400. We pay in 15 days.', 'It can stay on our page for 60 days.'],
    contract: [
      ['Work', 'Creator makes one (1) video.'],
      ['Fee', '$400, Net 15.'],
      ['Usage', 'Organic posts, worldwide, for 60 days. Then Brand takes it down.'],
      ['Changes', 'Two rounds of revisions.'],
      ['Portfolio', 'Creator may show the video in a portfolio forever.'],
    ],
    reply: 'We knew you would say yes. The candle told us.',
  },
  {
    id: 'yogurt', day: 2, fee: 600,
    brand: { name: 'Enterprise Yogurt', product: 'yogurt with a dashboard', site: 'enterpriseyogurt.example', about: 'Yogurt for teams of 50 or more.' },
    from: 'Vendor Desk, vendors@enterpriseyogurt.example', subject: 'PO #000417 Creator Services',
    email: ['Dear Valued Vendor,', 'We require two videos at $600 total.', ['We pride ourselves on prompt payment.', 'net90']],
    contract: [
      ['Work', 'Vendor makes two (2) videos.'],
      ['Fee', '$600 total.'],
      ['Payment', 'Net 90 from the date Accounts accepts the invoice.', 'net90'],
      ['Usage', 'Organic posts on Brand pages for 60 days.'],
      ['Changes', 'Two rounds of revisions.'],
    ],
    reply: 'Your request was approved by eleven people. Net 15.',
  },

  // Day 3
  {
    id: 'fakesoggy', day: 3, fee: 2000,
    brand: { name: 'Soggy Bowl', product: 'pre-soaked cereal', site: 'soggybowl.example', about: 'Cereal for people who like it wet.' },
    from: ['Priya, priya@soggybowl-creators.example', 'impostor'], subject: 'URGENT big campaign $2,000',
    email: ['Hello dear creator,', 'We loved the last video. Now one video for $2,000.', ['Sign today please, the offer closes in 1 hour.', 'impostor']],
    contract: [
      ['Work', 'Creator makes one (1) video.'],
      ['Fee', '$2,000, paid within 7 days.'],
      ['Usage', 'Organic posts for 30 days.'],
      ['Changes', 'One round of revisions.'],
    ],
    reply: 'dear creator why. my jet ski',
  },
  {
    id: 'toaster', day: 3, fee: 500,
    brand: { name: 'Crumb & Daughters', product: 'very serious toaster', site: 'crumbdaughters.example', about: 'Family toasters since the incident.' },
    from: 'Ruth Crumb, ruth@crumbdaughters.example', subject: 'Toaster video',
    email: ['Hello. We make toasters.', 'One video, $500. Half now, half on delivery.', 'My daughters say you are good.'],
    contract: [
      ['Work', 'Creator makes one (1) video.'],
      ['Fee', '$500. $250 on signing and $250 on delivery.'],
      ['Usage', 'Brand website and pages for 90 days.'],
      ['Changes', 'Two rounds of revisions. Extra rounds are $75 each.'],
    ],
    reply: 'Good. The first half is on its way. Do not put a fork in it.',
  },
  {
    id: 'umbrella', day: 3, fee: 600,
    brand: { name: 'Drizzle Theory', product: 'umbrella (theoretical)', site: 'drizzletheory.example', about: 'Umbrellas. Founded last Tuesday.' },
    from: 'Marcus, marcus@drizzletheory.example', subject: 'Payment ready to send!',
    email: ['Great news, you are hired! One video, $600.', ['We will mail you a cheque for $3,000.', 'upfront'], ['Keep $600 and send the rest to our prop guy.', 'upfront']],
    contract: [
      ['Work', 'Creator makes one (1) video.'],
      ['Fee', '$600, taken from a cheque for $3,000.', 'upfront'],
      ['Props', 'Creator sends $2,400 to the prop supplier within 24 hours.', 'upfront'],
      ['Usage', 'Organic posts for 30 days.'],
    ],
    reply: 'ok but what if the cheque was for $4,000',
  },

  // Day 4
  {
    id: 'perfume', day: 4, fee: 450, fixedFee: 700,
    brand: { name: 'Spreadsheet Perfume', product: 'Eau de Q3', site: 'spreadsheetperfume.example', about: 'Smells like a meeting that ran over.' },
    from: 'Dana, dana@spreadsheetperfume.example', subject: 'Circling back on scent',
    email: ['Hi, looping you in.', 'One video for $450, paid Net 30.', ['Just a simple post, nothing fancy!', 'whitelisting']],
    contract: [
      ['Work', 'Creator makes one (1) video.'],
      ['Fee', '$450, Net 30.'],
      ['Usage', 'Organic posts for 60 days.'],
      ['Ads', "Brand may run the video as paid ads from Creator's account for 60 days at no extra fee.", 'whitelisting'],
      ['Changes', 'Two rounds of revisions.'],
    ],
    reply: 'Per your last email: $250 extra for ads. $700 total.',
  },
  {
    id: 'soup', day: 4, fee: 380,
    brand: { name: 'Big Spoon Soup', product: 'soup with a large spoon', site: 'bigspoon.example', about: 'The soup is normal. The spoon is not.' },
    from: 'Olaf, olaf@bigspoon.example', subject: 'Soup?',
    email: ['Soup?', 'One video, $380, paid in 10 days.', 'We are like a family here.'],
    contract: [
      ['Work', 'Creator makes one (1) video.'],
      ['Fee', '$380, paid within 10 days.'],
      ['Exclusivity', 'Creator will not work with any food or drink brand for 12 months.', 'exclusivity'],
      ['Usage', 'Organic posts for 30 days.'],
      ['Changes', 'Two rounds of revisions.'],
    ],
    reply: 'You may eat other soups. It hurts, but you may.',
  },
  {
    id: 'moss', day: 4, fee: 600,
    brand: { name: 'Pocket Moss', product: 'moss for your pocket', site: '@pocketmoss', about: 'Moss. For your pocket. $19.' },
    dm: true, from: '@pocketmoss', subject: 'moss proposal',
    email: ['hello. we have moss', '$400 for one video, plus $200 to run it as an ad for 30 days', 'please no other moss for two weeks'],
    contract: [
      ['Work', 'Creator makes one (1) video.'],
      ['Fee', '$600 total: $400 for the video and $200 for ad use. Net 15.'],
      ['Ads', 'Brand may run paid ads for 30 days, covered by the $200 ad fee.'],
      ['Exclusivity', 'No work with Moss Boss or Lichen Subscribe for 14 days.'],
      ['Changes', 'Two rounds of revisions.'],
    ],
    reply: 'thank you. the moss is pleased',
  },
  {
    id: 'beige', day: 4, fee: 420,
    brand: { name: 'Beige Case Club', product: 'beige phone case', site: 'beigecase.example', about: 'One colour. Forever.' },
    from: 'Skye, skye@beigecase.example', subject: 'Vibe alignment',
    email: ['Hey you.', 'One video, $420, Net 14.', ['We are very easy to work with.', 'revisions']],
    contract: [
      ['Work', 'Creator makes one (1) video.'],
      ['Fee', '$420, Net 14.'],
      ['Changes', 'Unlimited revisions until Brand feels "a spark".', 'revisions'],
      ['Usage', 'Organic posts for 60 days.'],
    ],
    reply: 'Two rounds. We will try to feel the spark quickly.',
  },
];
