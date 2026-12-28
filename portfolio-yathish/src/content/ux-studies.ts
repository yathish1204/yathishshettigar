import { blankPicture, Study } from '@/lib/ux-study';
const starter: Study = {
  slug: 'policy-evaluator',
  title: 'Both lists had 12 vehicles. So what changed?',
  category: 'Commercial auto insurance · Independent project',
  role: 'Product design · Policy Evaluator Dashboard',
  status: 'published',
  order: 1,
  cover: {
    image: '/ux-studies/policy-evaluator.png',
    alt: 'The new list changes Van 07\u2019s use, removes Van 12 and adds Van 13.',
  },
  intro:
    'Imagine you’ve just finished checking a fleet renewal. The broker emails a new list. It still says 12 vehicles. I wanted to find out how much of that review you’d really have to do again.',
  sections: [
    {
      heading: 'I started with the green tick.',
      body: 'At 9:48, someone checks the last van. At 10:14, the broker sends a revised spreadsheet. I kept thinking about the person who opens the file after lunch. They see “12 of 12 checked” and move on. Fair enough. How would they know the list had changed?\n\nI wanted to keep the work they’d already done. So I put the file version beside the tick. “Reviewed · v3” still makes sense when version 4 lands.',
      visual: blankPicture,
      before: '09:48 · Version 3 · 12 of 12 checked',
      after: '10:14 · Version 4 · 3 changes to review',
    },
    {
      heading: 'Would I ask someone to check all 12 again?',
      body: 'One van had dropped off the list, another had been added and a third had changed use. If I kept the old tick, it would cover a van nobody had checked. Clearing every tick would send someone back through ten identical records.\n\nI chose to flag the three differences. That only works if I can match each vehicle by its identification number. If two rows share a number, I’d ask the reviewer to check the originals before carrying anything over.',
      visual: blankPicture,
    },
    {
      heading: 'Why was Van 07 listed as long haul?',
      body: 'Maybe the driver changed routes. Maybe someone corrected a typo. The spreadsheet couldn’t tell me. An earlier note said “local deliveries only”, so I kept that note beside the new entry.\n\nVan 07 also moved from row 8 to row 11. I linked each value to its original row. On a phone I stacked the values so you can still read both without swiping across a table.',
      visual: {
        image: '/ux-studies/policy-evaluator-flow.png',
        alt: 'Checking Van 07. 09:48 \u00b7 Row 8. Local delivery confirmed. 10:14 \u00b7 Row 11. Long haul listed. 10:22 \u00b7 Sent. Broker asked to verify. Keep the question attached to version 4 if another file arrives.',
      },
      before: 'Row 8 · Local delivery',
      after: 'Row 11 · Long haul',
    },
    {
      heading: 'What if I picked this up tomorrow?',
      body: 'If all I saw was “Pending”, I’d probably ask a colleague whether anyone had emailed the broker. I wanted to see the question, when it went out and who was following up.\n\nOne detail I’d check with engineering is what happens if the connection drops after someone clicks Send. I’d keep the draft and check whether the message went through before offering a retry.',
      visual: blankPicture,
      before: 'Pending',
      after:
        '10:22 · Asked broker to confirm Van 07’s use. Renewal team to follow up.',
    },
    {
      heading: 'Could the next reviewer pick this up?',
      body: 'I wrote a short task for a walkthrough. “Prepare this renewal for the next shift. What’s still open?” I left out the number of changes on purpose. The missing van is the easiest one to overlook. It has no row in the new file.\n\nMy main concern is the word “unchanged”. If someone reads it as permission to close the whole renewal, I’d replace it with “10 vehicles match the previous list” and put the three open items beside it.',
      visual: blankPicture,
    },
  ],
};

const defaults: Study[] = [
  starter,
  {
    slug: 'vehicle-quote',
    title: 'The cheaper quote came with a catch.',
    category: 'Motor insurance · Independent project',
    role: 'Product design · Vehicle insurance quotation',
    status: 'published',
    order: 10,
    cover: {
      image: '/ux-studies/vehicle-quote.png',
      alt: 'Two annual quotes with the customer’s share of a sample repair.',
    },
    intro:
      'I tried comparing two sample quotes for the same car. One cost ₹1,200 less a year. It took me a second trip through the details to see what I’d be agreeing to if I chose it.',
    sections: [
      {
        heading: 'The question I kept asking',
        body: 'The first screen I sketched had two prices in large type. Everything else sat behind “Plan details”. I could tell which plan cost less today, but I couldn’t explain what I’d pay towards a repair. I’d made half of the decision easy.',
        visual: { image: '', alt: '' },
      },
      {
        heading: 'One repair, two quotes',
        body: 'I put a ₹20,000 example repair under both prices. For this simplified example the whole repair qualifies, and the only difference at claim time is the deductible. Plan A has a ₹5,000 deductible. Plan B has ₹2,000. I used “Your share” first and kept the policy term beside it so someone could find it in the wording later.',
        visual: { image: '', alt: '' },
        before: 'Plan A · ₹10,800 a year',
        after:
          'Plan A · ₹10,800 a year. Your share of this example repair is ₹5,000.',
      },
      {
        heading: 'I dropped the winner badge',
        body: 'I couldn’t justify picking a winner for someone who might prefer a smaller annual bill or a smaller surprise later. I kept the comparison neutral. When someone adds roadside assistance, the price changes on that plan and the difference updates beside it.\n\nOn a phone I put both prices under the same question. Swiping between two complete policy cards meant having to remember the first number.',
        visual: {
          image: '/ux-studies/vehicle-quote-flow.png',
          alt: 'When a quote expires. Saved quote. Keep selected extras. Updated price. Show the difference. Your choice. Confirm or edit. The previous price stays visible until the buyer decides.',
        },
      },
      {
        heading: 'One last check before purchase',
        body: 'If a price expires while the buyer is deciding, I’d preserve their choices, show the revised amount and ask them to confirm again. I’d test the screen by asking someone to explain both costs to a friend. If they repeat the example as a guaranteed payout, the wording needs another pass.',
        visual: { image: '', alt: '' },
      },
    ],
  },
  {
    slug: 'property-cover',
    title: 'The missing address was the one I needed to see.',
    category: 'Property insurance · Independent project',
    role: 'Product design · Multi-property policy review',
    status: 'published',
    order: 5,
    cover: {
      image: '/ux-studies/property-cover.png',
      alt: 'Five matched addresses and two similar addresses that need checking.',
    },
    intro:
      'A property manager sends over a list of six buildings. The policy also has six addresses. I designed this review around the awkward moment when the two lists agree on the count and disagree on the buildings.',
    sections: [
      {
        heading: 'I started with a list that couldn’t show the problem',
        body: 'My first layout opened on the policy. It looked tidy. Then I tried to find a recently acquired warehouse that hadn’t been matched to a policy entry. There was no row to click. I’d built the review around the one list least likely to contain what the manager was looking for.',
        visual: { image: '', alt: '' },
      },
      {
        heading: 'I changed where the rows came from',
        body: 'I used both lists. Five addresses match, one appears only on the property register and one appears only on the policy. The manager can now start at “Needs review” and open the source on either side.',
        visual: { image: '', alt: '' },
        before: 'Six properties on file',
        after: 'Five matches · one address on each list to check',
      },
      {
        heading: 'Two doors on the same street',
        body: 'I used 14 Mill Road and 14A Mill Road to check the matching rule. They could be different buildings, even if the addresses look almost identical. I kept both entries and added a way to send the pair to the broker for confirmation.\n\nI changed “Uninsured” to “No match found”. An address comparison alone can’t tell me whether cover exists.',
        visual: {
          image: '/ux-studies/property-cover-flow.png',
          alt: 'Two similar addresses. Register. 14 Mill Road. Policy. 14A Mill Road. Review. Ask before linking. A missing match alone can’t establish whether the building has cover.',
        },
      },
      {
        heading: 'What closes the loop',
        body: 'When a broker replies, the manager can attach the response and record which entries belong together. I’d give someone a test register containing a renamed building and a genuinely new one. I’d watch whether they resolve the first without accidentally dismissing the second.',
        visual: { image: '', alt: '' },
      },
    ],
  },
  {
    slug: 'claims-tracker',
    title: 'The receipt was uploaded. Why was the claim still waiting?',
    category: 'Claims · Independent project',
    role: 'Product design · Insurance claim tracking',
    status: 'published',
    order: 8,
    cover: {
      image: '/ux-studies/claims-tracker.png',
      alt: 'An invoice preview identifies the cropped total on page two.',
    },
    intro:
      'Imagine standing at a repair shop, phone in hand. The app says your invoice was received. The next screen says documents are missing. I wanted to make it obvious which message to act on.',
    sections: [
      {
        heading: 'I followed the document',
        body: 'It’s easy to draw a timeline with four neat steps. My example fell apart at step two. A file can reach the insurer and still be unreadable. I split the question in two. Did the upload finish? Has anyone checked the document?',
        visual: { image: '', alt: '' },
      },
      {
        heading: 'Page two was the problem',
        body: 'In the sample claim, the repair estimate and first invoice page are fine. The total on page two is cut off. I moved that explanation above the timeline and put “Replace page 2” next to a thumbnail. There’s no reason to photograph everything again.',
        visual: { image: '', alt: '' },
        before: 'Documents pending',
        after: 'Invoice page 2 · Show the full amount and all four corners.',
      },
      {
        heading: 'What happens on a poor connection',
        body: 'I kept the original page visible until the replacement arrived. If the upload stops, the user sees which copy the insurer has and which one is still on the phone. A retry should reuse the same upload reference so it doesn’t produce two tasks for the reviewer.',
        visual: {
          image: '/ux-studies/claims-tracker-flow.png',
          alt: 'Replacing a damaged page. On phone. New photo taken. Sending. Keep previous file. Received. Awaiting review. If the upload stops, retry only the second page.',
        },
      },
      {
        heading: 'The message I’d want before leaving the shop',
        body: 'Once the file arrives, the screen reads “Replacement received. We’ll check it next.” The claim stays open and the action disappears. I’d ask a test participant whether they could leave the shop now, what was still pending and who had to act next. Their answers would tell me more than a completed upload alone.',
        visual: { image: '', alt: '' },
      },
    ],
  },
  {
    slug: 'renewal',
    title: 'Where did the extra ₹2,400 come from?',
    category: 'Insurance renewal · Independent project',
    role: 'Product design · Annual renewal comparison',
    status: 'published',
    order: 14,
    cover: {
      image: '/ux-studies/renewal.png',
      alt: 'Two increases and one saving explain the ₹2,400 renewal difference.',
    },
    intro:
      'I put myself in the position of someone opening a renewal reminder over breakfast. Last year’s bill was ₹16,000. This year it was ₹18,400. I’d want an explanation before I touched the payment button.',
    sections: [
      {
        heading: 'I did the subtraction first',
        body: 'A side-by-side table let me look up the two totals. It still left me doing the maths across several rows. I kept that table for anyone who wanted it and tried a shorter route for the first question.',
        visual: { image: '', alt: '' },
      },
      {
        heading: 'Every rupee had to add up',
        body: 'In my sample, the base price rises by ₹1,500, a previous discount ends and adds ₹1,200, and a lower fee brings the total down by ₹300. I included the saving. Without it, the explanation adds up to ₹2,700 and the page looks wrong.',
        visual: { image: '', alt: '' },
        before: 'Renew now for ₹18,400',
        after: 'Up ₹2,400 from last year · See all three changes',
      },
      {
        heading: 'A price change can hide a different problem',
        body: 'I tried another version where a coverage limit changed and the price stayed the same. Sorting everything by rupees buried that row. I gave changed terms a separate place above payment, with a link to the relevant wording.\n\nWhen the source provides a new price without a reason, I’d say that and offer a way to ask. Guessing why the price changed could make matters worse.',
        visual: {
          image: '/ux-studies/renewal-flow.png',
          alt: 'Reviewing a renewal. Price. Check the ₹2,400 rise. Terms. Review changed limits. Decision. Ask or continue. Show a change in cover even if it adds nothing to the price.',
        },
      },
      {
        heading: 'How I’d check the explanation',
        body: 'I’d ask someone to find the biggest contributor, explain the ₹300 saving and identify the changed limit. Then I’d let them choose whether to continue or ask a question. A quick payment would tell me very little about what they understood.',
        visual: { image: '', alt: '' },
      },
    ],
  },
  {
    slug: 'fleet-dispatch',
    title: 'Which driver would you call first?',
    category: 'Logistics · Independent project',
    role: 'Product design · Fleet operations dashboard',
    status: 'published',
    order: 9,
    cover: {
      image: '/ux-studies/fleet-dispatch.png',
      alt: 'Van 08 will miss a closing time even though another van is running later.',
    },
    intro:
      'Two vans are late. One is 45 minutes behind on a flexible route. The other is only eight minutes late, but the receiving gate closes in eleven minutes. I built the dispatch view around that phone call.',
    sections: [
      {
        heading: 'The map was taking up the best space',
        body: 'I like seeing a fleet on a map. In this example, though, I could locate both drivers and still have no idea who needed a call. I moved the map behind the selected trip and gave the first screen to the decisions a dispatcher could still influence.',
        visual: { image: '', alt: '' },
      },
      {
        heading: 'I tried sorting by minutes late',
        body: 'That put the flexible stop at the top. At 16:49, Van 08 is due at 17:06 and the gate shuts at 17:00. I showed the expected miss beside the closing time and included the last location update. The dispatcher can see why a van moved up the list.',
        visual: { image: '', alt: '' },
        before: 'Van 03 · 45 minutes behind',
        after: 'Van 08 · Expected 6 minutes after closing',
      },
      {
        heading: 'A stale position changes the conversation',
        body: 'I made the location feed go quiet in the example. An exact countdown looked convincing even though the position was old. I replaced it with the last reliable time and a prompt to verify the ETA. A dispatcher can still pin the trip if they know something the feed doesn’t.',
        visual: {
          image: '/ux-studies/fleet-dispatch-flow.png',
          alt: 'If the location feed goes quiet. Last location. Keep the timestamp. ETA uncertain. Verify with driver. Shift handover. Log agreed window. Remove the countdown until the driver’s position is reliable.',
        },
      },
      {
        heading: 'Once someone makes the call',
        body: 'If the receiver agrees to wait, I’d record who called and the revised window. The next shift should see the agreement without listening to the whole story again. I’d test with two dispatchers taking over from one another and count duplicate calls as well as missed deadlines.',
        visual: { image: '', alt: '' },
      },
    ],
  },
  {
    slug: 'shipment-tracking',
    title: 'The truck arrived. The order didn’t.',
    category: 'Freight · Independent project',
    role: 'Product design · Shipment tracking and exception handling',
    status: 'published',
    order: 13,
    cover: {
      image: '/ux-studies/shipment-tracking.png',
      alt: 'The delivery is signed, with one carton located and another still missing.',
    },
    intro:
      'A customer is expecting 24 cartons. The driver has a signed delivery slip for 22. I wanted to know what a support agent could honestly say when the customer called about the other two.',
    sections: [
      {
        heading: 'One word was doing too much',
        body: 'I wrote “Delivered” at the end of the shipment timeline. That was true of the truck’s stop and misleading for the order. Changing it to “Delayed” made the 22 cartons that had arrived disappear from the story.',
        visual: { image: '', alt: '' },
      },
      {
        heading: 'I separated the stop from its contents',
        body: 'I kept the signed time on the stop. Above it, I showed 22 received and two unaccounted for. Opening the shortfall reveals the carton IDs and the last scan for each. An agent can read the summary aloud while the customer is still on the line.',
        visual: { image: '', alt: '' },
        before: 'Delivered · 14:20',
        after: '22 of 24 received · 2 cartons being traced',
      },
      {
        heading: 'Following one carton home',
        body: 'I gave carton 23 a later depot scan. It now has a known location, but the customer still has only 22 cartons. I left the received count alone and put the depot update under the open trace. Carton 24 stays unresolved.\n\nI also kept the signed slip intact. A later correction should have its own time and author.',
        visual: {
          image: '/ux-studies/shipment-tracking-flow.png',
          alt: 'Following carton 23. At the stop. 22 cartons received. Later scan. 23 found at depot. Customer update. Still 22 received. A warehouse scan changes location, not the number delivered.',
        },
      },
      {
        heading: 'When would I close this?',
        body: 'The agent can request a trace, give the customer a reference and set a follow-up time. I’d test the handover by giving a second agent only that reference. Can they explain which carton was located and which promise was made without opening a duplicate trace?',
        visual: { image: '', alt: '' },
      },
    ],
  },
  {
    slug: 'warehouse',
    title: 'One extra beep, one extra box?',
    category: 'Warehouse operations · Independent project',
    role: 'Product design · Receiving and barcode scanning',
    status: 'published',
    order: 7,
    cover: {
      image: '/ux-studies/warehouse.png',
      alt: 'A repeated unique carton scan leaves the accepted count at seven.',
    },
    intro:
      'I set up a receiving task with ten identical cartons. Halfway through, the scanner reads the same label twice. Blocking every repeated barcode would make the next nine cartons almost impossible to receive.',
    sections: [
      {
        heading: 'I had to decide what a scan meant',
        body: 'A product code can repeat across identical items. A unique carton label is different. My first sketch treated both the same. I wrote out a sequence of scans on paper and got stuck on the second box.',
        visual: { image: '', alt: '' },
      },
      {
        heading: 'Two scans that look identical',
        body: 'For a serialised carton I’d show “Already received” with the previous time and leave the count alone. For a shared product barcode, I’d open a quantity step and ask for a physical count. A small label tells the operator which mode is active.',
        visual: { image: '', alt: '' },
        before: 'Every beep adds one',
        after: 'Carton C-07 already counted · still 7 of 10',
      },
      {
        heading: 'I moved Undo beside the count',
        body: 'I tried putting corrections in a separate history screen. That meant leaving the task while holding the wrong carton. I moved the last accepted scan next to Undo, kept the quantity in large type and used a text message alongside the sound.\n\nIf the device loses its connection, the count stays marked as local until the warehouse system confirms it.',
        visual: {
          image: '/ux-studies/warehouse-flow.png',
          alt: 'When a barcode repeats. Read label. Unique carton ID. Check receipt. C-07 already seen. Confirm count. Still 7 of 10. A product code may appear on every box. A carton ID should appear once.',
        },
      },
      {
        heading: 'At the end of the pallet',
        body: 'Before closing the receipt, the operator can see expected, accepted and unresolved quantities together. I’d run a trial with gloves, a muted scanner and a deliberate duplicate. I’d compare the final count with the boxes on the floor and watch how someone corrects a mistake.',
        visual: { image: '', alt: '' },
      },
    ],
  },
  {
    slug: 'last-mile',
    title: 'The parcel was handed over in a basement.',
    category: 'Delivery · Independent project',
    role: 'Product design · Offline proof of delivery',
    status: 'published',
    order: 2,
    cover: {
      image: '/ux-studies/last-mile.png',
      alt: 'A signed handover is saved locally and waiting for a connection.',
    },
    intro:
      'The recipient has signed. The driver is two floors below street level with no signal. I kept thinking about what I’d do if the only button on my screen still said “Submit”.',
    sections: [
      {
        heading: 'I drew the stop twice',
        body: 'On the driver’s phone, the handover is complete. At the depot, the latest update still says “Out for delivery”. Both screens have a reason to say what they say. The trouble starts when the driver can’t tell what has actually been saved.',
        visual: { image: '', alt: '' },
      },
      {
        heading: 'The moment the driver can move on',
        body: 'I made the first confirmation depend on the device successfully saving the proof. Only then can the driver leave the stop. The route list keeps a visible count of handovers waiting to send, so there’s no need to stay on a spinning screen.',
        visual: { image: '', alt: '' },
        before: 'Submitting…',
        after: 'Saved on this phone · 1 handover waiting to send',
      },
      {
        heading: 'I tried the awkward case first',
        body: 'Suppose the depot receives the record just as the phone loses signal again. The driver never gets a confirmation. Retrying with the same handover reference lets the server recognise the earlier submission. A fresh reference could create a second delivery.\n\nIf saving on the phone itself fails, I’d keep the stop open and explain how to retry. “Saved” has to mean something.',
        visual: {
          image: '/ux-studies/last-mile-flow.png',
          alt: 'If confirmation never arrives. Device saved. Handover H-208. Retry online. Send H-208 again. Depot confirms. One delivery record. Reuse the same reference after a restart or a lost response.',
        },
      },
      {
        heading: 'Back above ground',
        body: 'Once the depot confirms receipt, the pending count falls and the stop shows both times. I’d test this with a phone in flight mode, close the app, reopen it and restore the connection. I’d check for one proof record, one customer update and no lost signature.',
        visual: { image: '', alt: '' },
      },
    ],
  },
  {
    slug: 'appointments',
    title: 'I didn’t want to lose Tuesday while looking for Friday.',
    category: 'Healthcare · Independent project',
    role: 'Product design · Appointment booking',
    status: 'published',
    order: 3,
    cover: {
      image: '/ux-studies/appointments.png',
      alt: 'The booked Tuesday appointment stays visible beside Friday’s selected time.',
    },
    intro:
      'You’ve already got a Tuesday appointment. Friday would suit you better. I started with the moment you spot a Friday slot and wonder whether tapping it will cancel Tuesday.',
    sections: [
      {
        heading: 'I put the current booking back on screen',
        body: 'The first version opened straight into a calendar. It saved a little space, but as soon as I changed weeks I lost sight of my existing booking. I kept Tuesday above the calendar and gave it a plain label, “Your current appointment”.',
        visual: { image: '', alt: '' },
      },
      {
        heading: 'Picking a time is a small commitment',
        body: 'I separated choosing Friday from confirming the switch. The review shows the doctor, branch and time for both visits. I included the branch because a Friday slot at a different clinic could easily look like the same appointment.',
        visual: { image: '', alt: '' },
        before: 'Confirm booking',
        after: 'Move Tuesday’s visit to Friday at 4:30 pm',
      },
      {
        heading: 'Someone else got there first',
        body: 'I designed the failure screen before the success message. If Friday disappears during review, Tuesday stays visible and the other Friday times remain open. The patient doesn’t need to start the search again.\n\nI’d only promise that protection where the booking service can reserve or swap slots safely. Otherwise I’d offer a request to the clinic and keep the existing visit in place.',
        visual: {
          image: '/ux-studies/appointments-flow.png',
          alt: 'If Friday gets booked first. Tuesday. Current visit held. Friday. Slot unavailable. Next choice. See nearby times. Tuesday stays in place until the new booking is confirmed.',
        },
      },
      {
        heading: 'Which day would you turn up?',
        body: 'The confirmation replaces the old entry and offers an updated calendar invite. I’d test both a successful switch and a lost slot. After each one I’d ask the person to tell me the day, time and branch they’d put in their calendar.',
        visual: { image: '', alt: '' },
      },
    ],
  },
  {
    slug: 'patient-records',
    title: 'The newest note was about an older visit.',
    category: 'Healthcare · Independent project',
    role: 'Product design · Patient record review',
    status: 'published',
    order: 12,
    cover: {
      image: '/ux-studies/patient-records.png',
      alt: 'An April upload links to a January visit without changing visit order.',
    },
    intro:
      'A clinician opens a record before a follow-up. The first note was uploaded yesterday, but it describes a visit from three months ago. I designed a timeline that keeps those two dates apart.',
    sections: [
      {
        heading: 'I sorted the same record two ways',
        body: 'Upload order made the newly arrived letter easy to find. Visit order made the patient’s history easier to follow. I didn’t want someone to have to work out which order they were reading each time they opened the record.',
        visual: { image: '', alt: '' },
      },
      {
        heading: 'What happened since the last visit?',
        body: 'I kept the visit date as the main date on the timeline. Above it, a small “Added since your last review” section links back to the original event. A late letter can appear there without moving a January appointment into April.',
        visual: { image: '', alt: '' },
        before: '8 Apr · Clinic letter',
        after: '12 Jan visit · Letter added 8 Apr',
      },
      {
        heading: 'What I left out of the summary',
        body: 'I kept the source, author and document type close to the link. I left interpretation to the clinician. When a date is missing, the item stays in a separate group for review instead of quietly taking the upload date.\n\nFor a correction, the latest version opens first and the previous version remains available with its date.',
        visual: {
          image: '/ux-studies/patient-records-flow.png',
          alt: 'Reading the dates. 12 Jan. Original visit. 22 Mar. Latest visit. 8 Apr. January letter added. The most recent upload and the most recent visit are different events.',
        },
      },
      {
        heading: 'Two questions for the walkthrough',
        body: 'I’d use a practice record with a late letter, a corrected document and an undated attachment. First I’d ask which visit happened most recently. Then I’d ask which document arrived last. If both answers point to the same item, I’d look again at how I’ve labelled the dates.',
        visual: { image: '', alt: '' },
      },
    ],
  },
  {
    slug: 'wellness',
    title: 'What am I actually booking?',
    category: 'Wellness · Independent project',
    role: 'Product design · Consultation and service discovery',
    status: 'published',
    order: 15,
    cover: {
      image: '/ux-studies/wellness.png',
      alt: 'An introductory video consultation shows its duration, fee and scope.',
    },
    intro:
      'Someone looking for a first consultation lands on a page full of service names. I tried answering three ordinary questions from that page. Will I speak to someone? How long will it take? What does the fee include?',
    sections: [
      {
        heading: 'I wrote the booking confirmation first',
        body: 'If the final email says “30-minute video consultation”, the person should know that before they pick a time. Working backwards from the email helped me spot how much detail I’d hidden under “Learn more”.',
        visual: { image: '', alt: '' },
      },
      {
        heading: 'I changed the first choice',
        body: 'I gave a first-time visitor a short description of the introductory call. Returning visitors can go straight to follow-ups. I considered a questionnaire, but asking someone about personal concerns just to see availability felt unnecessary.',
        visual: { image: '', alt: '' },
        before: 'Select a package',
        after: 'First visit · 30-minute video call · ₹600',
      },
      {
        heading: 'One sentence worth keeping near the price',
        body: 'The introductory call covers a conversation and time for questions. It doesn’t include a treatment session. I put that sentence beside the fee and repeated it before confirmation. On mobile, the fee and appointment format stay together when someone changes the date.',
        visual: {
          image: '/ux-studies/wellness-flow.png',
          alt: 'Before someone books. First visit. See what’s included. Time selection. Confirm time zone. Booking email. Join or reschedule. The appointment format and fee stay visible through confirmation.',
        },
      },
      {
        heading: 'Where the booking ends',
        body: 'After confirmation, the visitor can find the call link, the time zone and a way to reschedule in one place. I’d ask someone to describe what they’d expect to happen during the call and what they’d have to book separately. That’s where I’d look for a mismatch.',
        visual: { image: '', alt: '' },
      },
    ],
  },
  {
    slug: 'checkout',
    title: 'The bank said paid. The shop said try again.',
    category: 'E-commerce · Independent project',
    role: 'Product design · Checkout and payment recovery',
    status: 'published',
    order: 6,
    cover: {
      image: '/ux-studies/checkout.png',
      alt: 'A waiting screen keeps the order reference and a status check visible.',
    },
    intro:
      'The hardest checkout screen I worked through comes after the customer has already left the shop’s website, approved a payment and returned to an empty confirmation page.',
    sections: [
      {
        heading: 'I walked backwards from the second tap',
        body: '“Try again” sounded useful until I imagined seeing a debit notification at the same time. I drew out what the shop knew at that point. It had an order reference and a payment attempt. It was still waiting for a final answer.',
        visual: { image: '', alt: '' },
      },
      {
        heading: 'I gave the customer a reference immediately',
        body: 'The waiting screen shows the amount, the order number and the last check time. “Check payment status” asks about the existing attempt. I kept the basket and delivery address attached to the order so the customer could leave and return.',
        visual: { image: '', alt: '' },
        before: 'Payment failed · Pay again',
        after: 'Checking ₹1,840 · Order 4812 · Last checked at 18:42',
      },
      {
        heading: 'Two different endings',
        body: 'When confirmation arrives, the same page turns into a receipt. If the provider confirms failure, the customer can start another attempt. If it stays unresolved, the order history carries the reference into a support request.\n\nA disabled button by itself wouldn’t protect someone who opens a second tab. I’d have both tabs check the same order before allowing another payment.',
        visual: {
          image: '/ux-studies/checkout-flow.png',
          alt: 'If the customer refreshes. Order 4812. Payment started. Return to shop. Check same attempt. Confirmed. Show one receipt. Only offer another payment after a confirmed failure.',
        },
      },
      {
        heading: 'The test I’d run with a developer',
        body: 'I’d delay the confirmation, refresh the page and send the same update twice. I’d check that the order appears once, the amount stays the same and the receipt only goes out once. Then I’d ask a shopper what they’d do while waiting.',
        visual: { image: '', alt: '' },
      },
    ],
  },
  {
    slug: 'store-stock',
    title: 'There was one jacket left. Could I promise it to a customer?',
    category: 'Retail · Independent project',
    role: 'Product design · Multi-store stock and pickup',
    status: 'published',
    order: 11,
    cover: {
      image: '/ux-studies/store-stock.png',
      alt: 'An olive jacket is reported in stock but the shelf check is pending.',
    },
    intro:
      'A customer wants a medium olive jacket before leaving town. The next branch shows one in stock. I designed the conversation a sales assistant could have before asking someone to travel across the city.',
    sections: [
      {
        heading: 'I paused at “available”',
        body: 'That last jacket could be on a rail, in a fitting room or waiting at the till. I kept the stock figure, but I added the last count time and a way to ask the other branch to check the exact size and colour.',
        visual: { image: '', alt: '' },
      },
      {
        heading: 'A request is easy to mistake for a hold',
        body: 'I split the handover into two steps. The receiving store gets a request with a photo reference and SKU. When someone there scans the matching item, the requesting store gets the pickup code and the hold expiry. Only then does the customer get a collection message.',
        visual: { image: '', alt: '' },
        before: '1 available · Indiranagar',
        after: '1 reported · Awaiting a shelf check',
      },
      {
        heading: 'Two people want the same jacket',
        body: 'I designed the losing side of that race as carefully as the successful hold. The second assistant sees that the item is reserved, along with the next nearest match. Their customer’s chosen size and colour stay selected.\n\nA transfer takes longer than a pickup. I kept those actions separate so staff could explain the timing before the customer committed.',
        visual: {
          image: '/ux-studies/store-stock-flow.png',
          alt: 'When the last item is requested. Sales desk. Request size M. Other branch. Scan exact item. Customer. Send pickup code. If the hold expires, release the item before accepting another request.',
        },
      },
      {
        heading: 'At the counter',
        body: 'The pickup code opens the correct hold. A final scan matches the item and closes it. I’d give two assistants the same last-unit request, then let one hold expire. I’d check who received a promise and whether the jacket became available again.',
        visual: { image: '', alt: '' },
      },
    ],
  },
  {
    slug: 'marketing-analytics',
    title: 'Sales looked down. Half of today was still missing.',
    category: 'Analytics · Independent project',
    role: 'Product design · Campaign reporting',
    status: 'published',
    order: 4,
    cover: {
      image: '/ux-studies/marketing-analytics.png',
      alt: 'By noon, 52 orders today compare with 48 yesterday. The full day had 96.',
    },
    intro:
      'I opened a campaign report at noon and compared the numbers on the screen. Yesterday had 96 orders. Today had 52. The big red arrow looked persuasive until I checked the clock.',
    sections: [
      {
        heading: 'I redrew the comparison on paper',
        body: 'Yesterday’s figure covered 24 hours. Today’s covered twelve. I marked noon on both lines. Yesterday had 48 orders at that point, which changed the question I’d take into a campaign review.',
        visual: { image: '', alt: '' },
      },
      {
        heading: 'Four orders ahead, with a catch',
        body: 'I made the default comparison midnight to noon on both days. The headline shows 52 against 48, a difference of four. I kept yesterday’s final 96 visible as a reference because someone planning the rest of the day may still want it.',
        visual: { image: '', alt: '' },
        before: '52 today vs 96 yesterday',
        after: 'By noon · 52 today vs 48 yesterday',
      },
      {
        heading: 'I tried breaking the chart',
        body: 'I moved the last complete data import back to 10:00. Letting the line fall to zero at noon made an import delay look like a collapse in sales. I stopped the line at the last complete hour and matched yesterday’s window to it.\n\nThe export carries the same cut-off and time zone. A screenshot in a meeting shouldn’t need the person who built the chart to explain it.',
        visual: {
          image: '/ux-studies/marketing-analytics-flow.png',
          alt: 'When the import runs late. 10:00. Last complete hour. Match periods. Compare to 10:00. Export. Include cut-off. Missing hours stay blank until data arrives.',
        },
      },
      {
        heading: 'The decision I’d listen for',
        body: 'I’d show a campaign manager the noon report and ask what they’d investigate before changing spend. I’d listen for the comparison window and the last complete import. If someone reads four additional orders as proof that an ad caused the increase, I’d revisit the headline.',
        visual: { image: '', alt: '' },
      },
    ],
  },
];
export const builtInStudies = new Map(
  defaults.map((item) => [item.slug, item]),
);
