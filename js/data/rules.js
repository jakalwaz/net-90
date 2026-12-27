// The rulebook. Each rule is also a trap type that an offer line can carry.
//   kind    'negotiate' = fixable, flag it.  'decline' = walk away.
//   pays    'now' | 'never' | 'late' : what happens to the fee if you sign with it in.
//   later   what comes back to bite, `delay` days after signing. {brand}/{product} are filled in.
export const RULES = Object.freeze({
  mismatch: {
    day: 1, kind: 'negotiate', pays: 'now',
    title: 'Numbers must match',
    rule: 'Email and contract agree on videos and fee.',
    fixed: 'The contract now matches the email.',
    smirk: 'Lovely, signed! See you for all of the videos.',
    why: 'The signed contract usually beats the friendly email. If it says six videos, you owe six videos.',
    later: { delay: 1, cash: -150, trust: 0, title: 'Where are the other videos?', text: '{brand} points at the contract. You owe every video in it, not the number in the email. You lose a weekend and pay for a reshoot.' },
  },
  gifted: {
    day: 1, kind: 'negotiate', pays: 'never',
    title: 'Pay means money',
    rule: 'Free product and exposure are not a fee.',
    fixed: 'They found a real budget after all.',
    smirk: 'So excited! Your payment is in a box.',
    why: 'Making an ad is work. Free product does not cover your time, and you may still owe tax on its value.',
    later: { delay: 1, cash: 0, trust: 0, title: 'Your payment has arrived', text: 'It is a {product}. You offer it to your landlord. He looks at it for a long time.' },
  },
  perpetual: {
    day: 2, kind: 'negotiate', pays: 'now', haunts: true,
    title: 'Usage ends on a date',
    rule: 'No "perpetual", "forever" or "irrevocable".',
    fixed: 'Usage now ends after 30 days.',
    smirk: 'Signed already? Amazing. Nobody ever asks about the usage part.',
    why: 'Perpetual usage lets a brand run your face forever for one fee. Time limits mean they pay again if they want more.',
    later: { delay: 3, cash: -400, trust: -10, title: 'You are on a bus', text: '{brand} is running your video as an ad. They can do that forever. A rival brand saw it and cancelled your $400 booking.', poster: true },
  },
  net90: {
    day: 2, kind: 'negotiate', pays: 'late',
    title: 'Paid within 30 days',
    rule: 'Net 30 or sooner is fine. Net 90 is not.',
    fixed: 'Payment is now Net 15.',
    smirk: 'Wonderful. Accounts will be in touch. Eventually.',
    why: 'Net 90 means you wait three months after invoicing. You are lending the brand money, and rent does not wait.',
    later: { delay: 1, cash: 0, trust: 0, title: 'Re: Re: Re: Invoice', text: '{brand} confirms your invoice is "in the system". It pays in 90 days. Your rent is due in fewer than 90 days.' },
  },
  impostor: {
    day: 3, kind: 'decline', pays: 'never',
    title: 'Sender matches the profile',
    rule: 'Same website or handle, letter for letter.',
    smirk: 'Perfect. Please confirm your bank login so we can pay you faster.',
    why: 'Scammers copy real brands using lookalike addresses. Check the domain against the brand\'s own site before you reply.',
    later: { delay: 1, cash: -350, trust: -15, title: 'That was not {brand}', text: 'The real {brand} has never heard of you. The fake one has your bank details, and has bought a jet ski.' },
  },
  upfront: {
    day: 3, kind: 'decline', pays: 'never',
    title: 'You never pay them',
    rule: 'No deposits, no kits, no sending money back.',
    smirk: 'Great! Just waiting on your transfer.',
    why: 'Real brands pay you. Overpaying by cheque and asking for some back is a classic scam: the cheque bounces and your money is gone.',
    later: { delay: 1, cash: -450, trust: -5, title: 'Your bank would like a word', text: 'The money from {brand} was never real. The money you sent them was. The bank would like it back.' },
  },
  whitelisting: {
    day: 4, kind: 'negotiate', pays: 'now', haunts: true,
    title: 'Paid ads cost extra',
    rule: 'Running your video as an ad needs its own fee.',
    fixed: 'They added a separate fee for paid ads.',
    smirk: 'Thanks! Our ads team says you have a very trustworthy face.',
    why: 'An ad from your account ("whitelisting") borrows your name and audience. That is a separate product with a separate price.',
    later: { delay: 1, cash: -250, trust: -10, title: 'Why am I seeing you everywhere?', text: '{brand} is running ads from your account. Your followers have seen the same video 40 times. A better paid ad deal passes on you.', poster: true },
  },
  exclusivity: {
    day: 4, kind: 'negotiate', pays: 'now',
    title: 'Exclusivity is short and named',
    rule: '30 days or less, with the rivals listed.',
    fixed: 'Exclusivity is now 14 days against two named rivals.',
    smirk: 'So glad to have you. Only you. Only us.',
    why: 'Blocking a whole category costs you every other deal in it. Keep it short, name the rivals, or charge for the lost work.',
    later: { delay: 1, cash: -450, trust: 0, title: 'You are not allowed', text: 'A lovely brand offered you $450. {brand} reminds you that you signed away the whole category. You say no and eat dinner in silence.' },
  },
  revisions: {
    day: 4, kind: 'negotiate', pays: 'now',
    title: 'Revisions have a number',
    rule: 'Two rounds is normal. Unlimited is not.',
    fixed: 'Revisions are now capped at two rounds.',
    smirk: 'Great! First round of notes to follow. First of several.',
    why: 'Without a cap, the job never ends. Agree a number of rounds and a price for extra ones.',
    later: { delay: 1, cash: -300, trust: 0, title: 'Round 14 of notes', text: '{brand} asks if you could "smile less, but happier". You turn down $300 of other work to film it again.' },
  },
  ai: {
    day: 5, kind: 'negotiate', pays: 'now', haunts: true,
    title: 'No AI copies of you',
    rule: 'No replicas, voice clones or AI training.',
    fixed: 'The AI clause is gone.',
    smirk: 'Thank you! You will not feel a thing.',
    why: 'A likeness clause can let a brand make new videos of you without you. Strike it, or treat it as its own licence with limits and pay.',
    later: { delay: 1, cash: -400, trust: -20, title: 'You said that?', text: '{brand} has made 200 new videos of you. You were not in the room for any of them. One is in fluent Dutch. Your next client books the copy.', poster: true },
  },
  undisclosed: {
    day: 5, kind: 'decline', pays: 'now',
    title: 'Ads say they are ads',
    rule: 'Never hide that you were paid.',
    smirk: 'Shhh. Perfect.',
    why: 'Paid posts need a clear disclosure in the US, UK, EU and many other places. Creators can be held responsible too, not only brands.',
    later: { delay: 1, cash: -900, trust: -45, title: 'They found out', text: 'Someone posted the {brand} brief. The top comment is just your username and a clown. You refund the whole fee.' },
  },
  health: {
    day: 6, kind: 'decline', pays: 'now',
    title: 'No miracle claims',
    rule: 'No cures, and no replacing medicine.',
    smirk: 'You are helping so many people. Legally we cannot say how.',
    why: 'Health claims need real evidence, and a follower might stop taking something that works. No fee covers that.',
    later: { delay: 1, cash: -1100, trust: -50, title: 'It did not cure anything', text: 'A follower tried {product} because you said it worked. It did not. You give the fee back and film an apology. It takes nine takes.' },
  },
  performance: {
    day: 6, kind: 'negotiate', pays: 'never',
    title: 'Pay is not a bet',
    rule: 'Never tied to views, sales or performance.',
    fixed: 'The fee is now flat, due in 14 days.',
    smirk: 'Signed! Fingers crossed for you.',
    why: 'You control the video, not the brand\'s price, website or ad budget. Get a flat fee, then treat results as a bonus.',
    later: { delay: 1, cash: 0, trust: 0, title: 'About your payment', text: '{brand} says the campaign "did not perform". They will not say what the target was. The fee is $0.' },
  },
});

export const rulesForDay = (day) =>
  Object.entries(RULES).filter(([, r]) => r.day <= day).map(([id, r]) => ({ id, ...r }));

export const newRules = (day) => rulesForDay(day).filter((r) => r.day === day);
