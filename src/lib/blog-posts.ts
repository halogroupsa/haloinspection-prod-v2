export const blogArchive = {
  title: "Property Inspection Guides",
  description: "Practical guides for Dubai property buyers and owners: handover snagging, pre-purchase checks, developer repairs and reading an inspection report.",
};

// Byline shown on every guide unless a post sets its own `author`.
export const defaultAuthor = "Prayag";

export const blogPosts = [
  {
    slug: "off-plan-completion-notice-to-keys-dubai",
    title: "From completion notice to keys: how an off-plan handover works in Dubai",
    metaTitle: "Off-Plan Handover: From Completion Notice to Keys",
    description: "Received a completion notice for your off-plan home in Dubai? See the usual steps from final payment to keys, and where an independent inspection fits in.",
    publishedAt: "2026-12-24",
    image: "inspection/residential-handover",
    imageAlt: "Inspector checking a kitchen cabinet hinge in a newly completed Dubai apartment",
    eyebrow: "Buying off-plan",
    serviceLink: {
      href: "/services/handover",
      label: "handover and snagging inspection"
    },
    alsoFor: [
      "/services/apartment",
      "/services/secondary-inspection"
    ],
    reference: {
      href: "https://www.bayut.com/mybayut/dubai-property-handover/",
      label: "Bayut’s guide to the Dubai property handover procedure"
    },
    sections: [
      {
        heading: "The usual order of events",
        paragraphs: [
          "Most off-plan handovers in Dubai follow the same broad path. The developer sends a completion or handover notice. You settle what the contract says is due. You, or an inspector you appoint, check the home and submit a list of defects. You sign the handover documents and collect the keys. The title deed is then issued through the developer and the Dubai Land Department.",
          "The order of the middle steps varies. Some developers want the final payment before they book an inspection, and others allow the visit first. Your notice and your sale and purchase agreement decide it, so read both before you plan anything around a date."
        ]
      },
      {
        heading: "Read the notice for four things",
        paragraphs: [
          "Look for the deadline, the amount due, the inspection arrangements and the documents you need to bring. Put the deadline in your calendar straight away, because service charges or late fees may start to run from the date in the notice rather than the day you collect the keys.",
          "Ask for a written statement of account before you pay. It should show the remaining instalment and every other charge as a separate line. If a figure does not match your agreement, query it in writing and keep the reply. For anything you dispute, speak to a legal adviser. This guide covers the practical side only."
        ]
      },
      {
        heading: "Ask about the inspection on day one",
        paragraphs: [
          "Inspection slots fill up when a whole tower hands over in the same month. As soon as the notice arrives, ask the developer three questions. Can an independent inspector attend? How long is the visit? Will water, power and cooling be running on the day?",
          "The last one matters more than people expect. Without power, nobody can test sockets, lights or the AC. Without water, a slow drain or a weeping joint stays hidden. If a service is not live, ask when it will be and whether you can return to check those items. Our guide to [what a handover inspection can confirm](/blog/property-snagging-before-handover-dubai) explains what is realistic in one visit."
        ]
      },
      {
        heading: "Compare the home with what you bought",
        paragraphs: [
          "Snagging looks for defects. You also need to check that the home matches the agreement. Take the unit plan, the specification and any written upgrades with you. Confirm the layout, the parking bay, the storage unit and the appliances listed in the contract.",
          "Keep the two lists apart. A chipped tile is a defect to repair. A different worktop from the one in your specification is a contract question, and it is easier to resolve when it is not buried at line 46 of a snag list."
        ]
      },
      {
        heading: "Submit the list, then agree what happens next",
        paragraphs: [
          "Send the report through the channel the developer names, and ask for a reference number and target dates. Find out whether repairs will be done before you take the keys or afterwards, and who gives the contractor access if it is afterwards.",
          "Book a [re-inspection against the original list](/services/secondary-inspection) once the developer says the work is finished. Checking each repair against the first photo takes far less time than starting again from memory."
        ]
      },
      {
        heading: "Before you sign for the keys",
        paragraphs: [
          "Read what you are signing. Some handover forms include a line saying you accept the condition of the unit. If items are still open, ask how they will be recorded on the form or in an attached list, and keep a signed copy.",
          "Count what you receive: keys, access cards, parking remotes, appliance manuals and warranty papers. Photograph the electricity and water meters on the day. Then ask when the title deed will be issued and who submits the application, so you are not chasing it months later."
        ]
      },
      {
        heading: "The first weeks after handover",
        paragraphs: [
          "Activate the utilities and district cooling if your building uses it, then run everything properly. Some faults only appear once a home is lived in, so keep a dated record from the first day. Our guide to [defects the developer still has to repair after handover](/blog/developer-defect-repairs-after-handover-dubai) explains the warranty periods and how to keep a log.",
          "It also helps to hold back large furniture until the main repairs are done, because a wardrobe in front of a damp wall slows everyone down. When you are ready, Havenly’s [checklist for furnishing an apartment](https://havenly.ae/blog/apartment-furnishing-checklist-dubai/) covers what to order first. If you want to change the layout or finishes before moving in, talk to a [renovation contractor](https://halo.ae/services/apartment-renovation-dubai) after the snag list is closed, so new work does not get mixed up with the developer’s repairs."
        ]
      }
    ]
  },
  {
    slug: "developer-defect-repairs-after-handover-dubai",
    title: "After handover in Dubai: which defects the developer still has to repair",
    // Shorter title for search results; the page keeps the full headline.
    metaTitle: "Which Defects Must a Dubai Developer Fix After Handover?",
    description: "Find out which defects a Dubai developer must still fix after handover, how long each period runs and how to keep a defect log that gets repairs done.",
    publishedAt: "2026-12-15",
    image: "inspection/dlp-inspection",
    imageAlt: "Inspector checking a fitting in a recently handed-over Dubai apartment",
    eyebrow: "After handover",
    serviceLink: { href: "/services/residential/dlp-inspection", label: "defects liability period inspection" },
    alsoFor: ["/services/secondary-inspection", "/services/handover"],
    reference: {
      href: "https://www.mondaq.com/real-estate/1534412/understanding-developer-liability-for-maintenance-and-defect-costs-after-property-handover",
      label: "this summary of developer liability under Dubai Law No. 6 of 2019"
    },
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "Collecting the keys does not end the developer’s responsibility. Under Dubai Law No. 6 of 2019 on jointly owned property, the developer has to repair or replace defective mechanical, electrical, plumbing and sewerage installations for one year from the date the unit is handed over to you. Structural defects carry a much longer period of ten years, and that clock starts from the date the building received its completion certificate rather than your handover date.",
          "Your sale and purchase agreement or the developer’s handover pack may add warranties of their own, for example on fitted kitchens or appliances. Read those documents alongside the law, and speak to a legal adviser if a claim is disputed. This guide is about the practical side: noticing problems early and recording them in a way the developer’s team can act on."
        ]
      },
      {
        heading: "What usually shows up in the first year",
        paragraphs: [
          "Many issues only appear once you live in a home. A shower that drained well on handover day can start to pool after a few weeks of daily use. An AC unit that seemed fine in March can drip onto the ceiling in August. Silicone pulls away, a door begins to drop on its hinges or a socket stops working.",
          "Ask which category each item falls into before you report it. A leaking AC drain or a faulty socket sits comfortably within installations. A scratched worktop you did not mention at handover may depend on the warranty terms in your agreement. A crack that runs through a wall, rather than across the paint, is worth reporting promptly and describing carefully so the developer can decide whether a structural review is needed."
        ]
      },
      {
        heading: "Keep a defect log from the day you move in",
        paragraphs: [
          "A simple shared spreadsheet or notes file is enough. For each item, write the date you noticed it, the room and exact location, what you saw, a wide photo and a close-up, the date you reported it and the reference number you were given. Here is how two entries might look.",
          "D04, 12 August, primary bathroom: water collecting at the far corner of the shower tray after use, photos 07 and 08, reported through the developer portal on 13 August, ticket 55120. D05, 20 August, living room: AC grille dripping during the afternoon, damp mark forming on the ceiling below, photo 09, reported 20 August, ticket 55187.",
          "Report through the channel the developer names in its handover documents, and keep a copy of what you sent. When a technician visits, note the date and what they did. If the same item returns, add a new line that points back to the original reference instead of starting again."
        ]
      },
      {
        heading: "Book an independent check before the year runs out",
        paragraphs: [
          "Owners often realise in month eleven that they have only reported the obvious faults. Arranging a [defects liability period inspection](/services/residential/dlp-inspection) around months nine or ten gives you a full photographic record of accessible defects while there is still time to submit it and for the developer to respond.",
          "Give the inspector your defect log so they can check the status of open items as well as look for new ones. Ask them to list anything they could not test, such as a balcony they could not reach or water that was isolated, so you know what still needs a look."
        ]
      },
      {
        heading: "Check the repairs, then close each item",
        paragraphs: [
          "When the developer reports an item as fixed, look at it under the same conditions that caused the problem. Run the shower for several minutes. Leave the AC on through a hot afternoon. If you would rather have a professional record, a [re-inspection of the original snag list](/services/secondary-inspection) compares each repair against the earlier photo and finding number.",
          "Keep the closed items in the log rather than deleting them. If something similar happens after the one-year period, a dated history of earlier reports and repairs will help anyone who later reviews the problem."
        ]
      }
    ]
  },
  {
    slug: "dubai-rental-move-in-condition-record",
    title: "Moving into a Dubai rental: how to record the condition and protect your deposit",
    // Shorter title for search results; the page keeps the full headline.
    metaTitle: "Dubai Rental Move-In Condition Record: Protect Your Deposit",
    description: "Record a Dubai rental's condition on move-in day with photos, meter readings and a signed note so a deposit discussion at move-out is based on evidence.",
    publishedAt: "2026-12-15",
    image: "inspection/pre-move-in",
    imageAlt: "Inspector checking an empty apartment before a tenant moves in",
    eyebrow: "Renting in Dubai",
    serviceLink: { href: "/services/residential/pre-move-in", label: "pre-move-in inspection" },
    alsoFor: ["/services/apartment"],
    reference: {
      href: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
      label: "Dubai Law No. 26 of 2007 on landlord and tenant relations"
    },
    sections: [
      {
        heading: "Why the first day matters most",
        paragraphs: [
          "Dubai’s tenancy law lets a landlord take a security deposit to cover the upkeep of the property and says the deposit, or what remains of it, is refunded when the lease ends. It also asks the tenant to return the property in the condition it was received, apart from ordinary wear and tear. Both rules come back to the same question at move-out: what did the place look like when you arrived?",
          "Memories fade over a year or two. A dated set of photos and notes taken before your furniture arrives is usually the clearest answer, and it helps the landlord as much as it helps you."
        ]
      },
      {
        heading: "Before you sign or collect the keys",
        paragraphs: [
          "Ask the landlord or agent whether they have a check-in report or photos from the last tenancy. Ask who handles maintenance, how to report a problem and whether any repairs are already planned. If the previous tenant has just moved out, ask whether the AC has been serviced and the apartment cleaned so you can see the surfaces properly."
        ]
      },
      {
        heading: "Walk the empty home with your phone",
        paragraphs: [
          "Go room by room in the same order every time. Take a wide photo from the doorway, then close-ups of anything that is marked, chipped, stained or not working. Say the room and the issue out loud if you are recording video. It saves guessing later.",
          "Check the things people tend to forget. Open every wardrobe and kitchen cabinet. Run each tap and flush each toilet. Switch on the AC in every room and feel the airflow at the grille. Try the lights, sockets you can safely test with a phone charger, door locks, window catches and the balcony door. Photograph the electricity and water meter readings or note the account numbers your provider gives you.",
          "Write a short list as you go. For example: bedroom 2, two screw holes and a scuff on the wall left of the window. Kitchen, oven door seal torn at the top corner. Guest bathroom, grout darkened along the base of the shower. Living room, AC grille loose on one side."
        ]
      },
      {
        heading: "Send it to the landlord within the first few days",
        paragraphs: [
          "Email the list and a link to the photos to the landlord or agent and ask them to confirm they have received it. You are not asking them to fix every scuff. You are agreeing a starting point. Ask separately for anything that affects daily use, such as a torn oven seal or a weak AC, to be repaired, and keep their reply.",
          "If you want an independent record, a [pre-move-in inspection](/services/residential/pre-move-in) documents accessible defects in a photographic report before you unpack. It is also a sensible way to spot plumbing, AC or electrical issues that are easier to raise while the home is empty."
        ]
      },
      {
        heading: "Keep the record going until move-out",
        paragraphs: [
          "Report maintenance problems in writing and file the replies with your move-in photos. When you leave, repeat the same walk-through in the same order and compare it with the first set. If you and the landlord still disagree about a deduction, ask for an itemised list. Disputes that cannot be settled between the two parties go to Dubai’s Rental Disputes Centre, and a clear record from both ends of the tenancy is the kind of evidence that helps."
        ]
      }
    ]
  },
  {
    slug: "home-still-warm-with-ac-running-dubai",
    title: "Why a Dubai home can stay warm with the AC running, and what to check first",
    // Shorter title for search results; the page keeps the full headline.
    metaTitle: "Dubai Home Still Warm With the AC On? What to Check First",
    description: "Find out why a Dubai apartment or villa stays warm with the AC on. Simple checks to do first, readings to note and when to call a technician or an inspector.",
    publishedAt: "2026-12-15",
    image: "inspection/energy-efficiency",
    imageAlt: "Inspector using a thermal camera to check cooling in a Dubai home",
    eyebrow: "Cooling and comfort",
    serviceLink: { href: "/services/residential/energy-efficiency", label: "home energy efficiency inspection" },
    alsoFor: ["/services/villa"],
    reference: {
      href: "https://gulfnews.com/uae/the-ac-is-working-but-your-home-is-still-hot-what-happens-in-uae-summers-health-risks-and-fixes-1.500548046",
      label: "Gulf News on homes that stay hot in UAE summers"
    },
    relatedLink: {
      intro: "If you notice damp patches or mould near AC units or ceilings, the moisture source may need its own investigation through",
      href: "https://haloshield.ae/services/leak-detection-thermal-inspection-dubai/",
      label: "Halo Shield’s leak detection and thermal inspection"
    },
    sections: [
      {
        heading: "Start by working out where the problem is",
        paragraphs: [
          "A home that never quite cools down is one of the most common complaints in a UAE summer. Before calling anyone, narrow it down. Is one room warm or the whole home? Is it worse in the afternoon? Did it start suddenly or creep up over a few weeks? The answers point to different causes.",
          "One warm room often has a local reason, such as a blocked return grille, a unit that needs servicing or a large window that takes the full afternoon sun. A whole apartment that struggles, particularly in a tower on district cooling, may be worth raising with building management as well as your own maintenance company."
        ]
      },
      {
        heading: "Five quick checks you can do yourself",
        paragraphs: [
          "Check that the thermostat is set to cool rather than fan or auto, and that the fan speed is not on its lowest setting. Look at the return grille, the one that draws air in, and make sure a sofa, wardrobe or curtain is not blocking it. If your filters are easy to reach, see whether they are visibly dusty. Your maintenance contract may say how often they should be cleaned.",
          "Close the doors and windows in the room you are trying to cool and feel around the frames for warm air on a hot day. Finally, look for water. Drips from an indoor unit, a stain spreading on the ceiling beside a grille or a damp smell in a cupboard can all mean the condensate is not draining properly. Turn the unit off and report it if you see water where it should not be."
        ]
      },
      {
        heading: "Write down what you notice",
        paragraphs: [
          "A short record makes the technician’s visit far more useful. Note the room, the time, the thermostat setting and how the air feels at the grille. If you have a simple thermometer, place it in each room at the same time of day and write down the readings. For example: 3pm, set to 22, living room 27, bedroom 1 24, bedroom 2 23. The living room has the west-facing glass and the readings suggest heat gain is part of the story, not only the AC.",
          "Add photos of any water marks, the age and model on the indoor unit label if you can see it, and the date of the last service."
        ]
      },
      {
        heading: "Who to call, and when",
        paragraphs: [
          "If a unit has stopped cooling, is leaking or is making new noises, call your AC maintenance provider or building management first. They can check refrigerant, fans and drainage. If the system has been serviced and the home still feels uncomfortable, or you are buying and want to understand how a property performs, an [energy efficiency inspection](/services/residential/energy-efficiency) looks at cooling performance, air leakage indicators and signs of moisture or condensation in accessible areas.",
          "Share your notes with whoever visits. A pattern of readings across rooms and times of day says more than a single complaint that the house is hot."
        ]
      }
    ]
  },
  {
    slug: "check-renovation-before-final-payment-dubai",
    title: "Before the final renovation payment: a room-by-room walk-through for Dubai homes",
    // Shorter title for search results; the page keeps the full headline.
    metaTitle: "Before the Final Renovation Payment: A Dubai Room Checklist",
    description: "Walk through a finished renovation in Dubai before the last payment. Check wet areas, joinery, electrics and AC, and collect the documents you'll need later.",
    publishedAt: "2026-12-15",
    image: "inspection/post-renovation",
    imageAlt: "Inspector reviewing finishes in a newly renovated room",
    eyebrow: "After a renovation",
    serviceLink: { href: "/services/residential/post-renovation", label: "post-renovation inspection" },
    alsoFor: [],
    reference: { href: "https://www.nachi.org/sop.htm", label: "InterNACHI’s home inspection standards of practice" },
    relatedLink: {
      intro: "Planning the next phase of work? Share your findings with the",
      href: "https://halo.ae/services/apartment-renovation-dubai",
      label: "Halo Interiors renovation team"
    },
    sections: [
      {
        heading: "Agree how the final check will work",
        paragraphs: [
          "The last payment is usually the moment you have the most influence over the finish. Before the contractor says the job is done, agree a date for a joint walk-through, how the snag list will be shared and how long the team has to complete it. Check your contract for any amount held back until snags are cleared and follow what it says.",
          "Take the signed scope, drawings and any finish samples with you. It is much easier to discuss a tile or a handle when the agreed version is in your hand."
        ]
      },
      {
        heading: "Bathrooms and kitchens deserve the most time",
        paragraphs: [
          "Wet areas are where small faults turn into bigger problems later. Run every tap hot and cold for a few minutes. Fill and drain the basin and watch the shower floor drain while the water runs. Look along the silicone at the bath, shower screen and worktop for gaps. Open the cabinet under the sink with the tap running and check for drips at the connections.",
          "In the kitchen, open and close every drawer and door, check that the doors line up and the soft-close works, and look at the worktop joins and edges. Switch on the extractor and appliances that were part of the job."
        ]
      },
      {
        heading: "Walls, floors, doors and electrics",
        paragraphs: [
          "Look at walls and ceilings with the lights on and again with daylight across them, because uneven paint and patched areas show up at a low angle. Walk the floor and note any tiles that rock, joints that are not filled or edges that are lifted. Open every door and window fully and close it gently. It should not rub, drop or need force.",
          "Switch every light on and off and note any switch or socket that is loose or not level. Ask the contractor to show you the distribution board and confirm that the circuits are labelled. If the AC grilles or units were removed during the work, run the cooling in each room and check that the grilles are refitted and the ceiling around them is clean and intact."
        ]
      },
      {
        heading: "Write the snag list so it can be closed",
        paragraphs: [
          "Number each item and give its room, location and a photo. For example: R01, ensuite, gap in silicone at the left end of the shower screen. R02, kitchen, top drawer beside the hob closes unevenly. R03, hallway, paint missing behind the door stop. Ask the contractor to mark items done against the same numbers.",
          "If you would like an independent record, a [post-renovation inspection](/services/residential/post-renovation) checks the accessible work and gives you a photographic report to share with your contractor before you sign off."
        ]
      },
      {
        heading: "Collect the paperwork before you pay",
        paragraphs: [
          "Ask for copies of the approvals your building or community required, product warranties, appliance manuals and any updated drawings that show where pipes and cables now run. Store them with the snag list and the final invoice. If you sell the property later, or something needs repairing, that folder will save a lot of searching."
        ]
      }
    ]
  },
  {
    slug: "read-property-inspection-report-photo-location-dubai",
    title: "How to read a property inspection finding with a photo and a location",
    // Shorter title for search results; the page keeps the full headline.
    metaTitle: "How to Read a Property Inspection Finding: Photo & Location",
    description: "Read a Dubai property inspection report by matching the photo, exact location, priority and follow-up owner. See a worked example from an apartment viewing.",
    publishedAt: "2026-11-30",
    image: "inspection/comprehensive-review",
    imageAlt: "Halo property inspector checking the top of an interior wall",
    eyebrow: "Reading your inspection report",
    serviceLink: {
      href: "/services/pre-purchase",
      label: "pre-purchase property inspection in Dubai"
    },
    alsoFor: ["/services/apartment", "/services/villa", "/services/handover"],
    reference: {
      href: "https://www.nachi.org/sop.htm",
      label: "InterNACHI’s home inspection standards of practice"
    },
    relatedLink: {
      intro: "If the report records recurring damp and the source needs a separate investigation, ask about",
      href: "https://haloshield.ae/services/leak-detection-thermal-inspection-dubai/",
      label: "Halo Shield’s leak detection and thermal inspection"
    },
    sections: [
      {
        heading: "Use the photo and location together",
        paragraphs: [
          "Read the finding number, the exact location and what the inspector observed before judging the photo. A close-up can show a mark well while telling you very little about which wall or fitting it belongs to. Ask for a wider photo or an agreed landmark if someone else needs to find it.",
          "Look for words such as observed, tested and inaccessible. Those words help you work out what the inspector confirmed and what still needs a check."
        ]
      },
      {
        heading: "Walk through one example",
        paragraphs: [
          "Here is an illustrative entry. P07, guest bedroom, left side of the balcony doorway at skirting level. The wide photo shows the corner. The close-up shows staining and swollen skirting. The surface was dry during the visit. No opening or water test was carried out.",
          "In this example, the priority is follow-up before agreeing the repair scope because the damage is visible and the route of any earlier moisture is unknown. Ask the seller for repair history and have building management confirm who can access the exterior. If the concern remains, the buyer can arrange a specialist review."
        ]
      },
      {
        heading: "Give each item an owner and a next step",
        paragraphs: [
          "Send the finding number and both photos to whoever can answer the next question. That might be the seller for history, building management for a shared area or the relevant specialist for an investigation. Keep the reply against the same number so the reason for the decision is easy to find later.",
          "When comparing two properties, mark which issues are understood, which need a quote and which still need access. The cost conversation can then start with a clearer description of the work."
        ]
      }
    ]
  },
  {
    slug: "questions-to-ask-seller-before-apartment-inspection-dubai",
    title: "What to ask a seller before booking an apartment inspection",
    description: "Ask these six questions before booking a Dubai apartment inspection. Confirm access, utilities, alterations, documents and who manages shared areas.",
    publishedAt: "2026-11-28",
    image: "inspection/pre-purchase",
    imageAlt: "Halo inspector looking at the frame of a glazed apartment door",
    eyebrow: "Pre-purchase inspection",
    serviceLink: { href: "/services/apartment", label: "apartment inspection in Dubai" },
    alsoFor: ["/services/pre-purchase"],
    reference: { href: "https://www.nachi.org/sop.htm", label: "InterNACHI’s home inspection standards of practice" },
    relatedLink: {
      intro: "If you are buying with a remodel in mind, give the inspection findings and alteration records to the",
      href: "https://halo.ae/services/apartment-renovation-dubai",
      label: "Halo Interiors apartment renovation team"
    },
    sections: [
      {
        heading: "Who can open the unit and its service areas?",
        paragraphs: [
          "Ask who will meet the inspector and which keys or permissions are needed for the balcony, utility cupboard and any accessible service area. If building management must attend, arrange that before fixing the time."
        ]
      },
      {
        heading: "Which utilities will be available?",
        paragraphs: [
          "Ask whether water, power and cooling will be available during the visit. If any system is isolated or inactive, tell the inspector before booking so they can explain what will need a follow-up."
        ]
      },
      {
        heading: "Has the apartment layout or equipment changed?",
        paragraphs: [
          "Ask about moved partitions, altered wet areas and replaced equipment. If the seller says the kitchen used to be elsewhere, request any drawings and completion records they have for the change."
        ]
      },
      {
        heading: "What problems have been repaired before?",
        paragraphs: [
          "Ask about leaks, recurring stains, cooling faults and call-outs. An old repair invoice or dated photo can be more useful than a freshly painted wall. Share where and when the issue appeared."
        ]
      },
      {
        heading: "Which documents can you send ahead?",
        paragraphs: [
          "Request the latest available floor plan, relevant work approvals, repair records and any equipment warranties. Give the inspector the paperwork that relates to the concerns you want checked."
        ]
      },
      {
        heading: "Which areas are managed by the building?",
        paragraphs: [
          "Ask who deals with the exterior façade, shared drainage or a riser outside the flat. Check which areas the inspector may enter and who can answer questions about places outside the agreed scope. Send the six answers with your booking enquiry."
        ]
      }
    ]
  },
  {
    slug: "inspect-a-vacant-apartment-before-buying-dubai",
    title: "What to check before buying a Dubai apartment that has been empty for months",
    // Shorter title for search results; the page keeps the full headline.
    metaTitle: "Buying a Dubai Apartment Empty for Months? What to Check",
    description: "Plan a pre-purchase inspection for a vacant Dubai apartment. Confirm utility access, look for old moisture clues and record what needs a follow-up.",
    publishedAt: "2026-11-27",
    image: "inspection/residential-pre-purchase",
    imageAlt: "Property inspector reviewing findings on a tablet with a buyer inside a home",
    eyebrow: "Pre-purchase inspection",
    serviceLink: { href: "/services/apartment", label: "apartment inspection in Dubai" },
    alsoFor: ["/services/pre-purchase"],
    reference: { href: "https://www.nachi.org/sop.htm", label: "InterNACHI’s home inspection standards of practice" },
    sections: [
      {
        heading: "Ask which utilities will be working at the inspection",
        paragraphs: [
          "Before buying a vacant Dubai apartment, ask the seller or agent to confirm whether water, power and cooling will be available during the inspection. Give those details to the inspector before the appointment. You can still learn from a visual visit, and the report should show which items could be operated on the day.",
          "Ask who can open the balcony, service cupboard or other relevant areas. If a system is shut down, arrange a safe check with the seller or building management. Share any known isolation or maintenance work with the inspector."
        ]
      },
      {
        heading: "Look for a history behind the tidy finish",
        paragraphs: [
          "Send the inspector anything the seller can share about past leaks, cooling repairs or recent repainting. A fresh patch below a window deserves a question, particularly if a cabinet beside it has a swollen edge. Give the inspector the location and any dated photos the seller has."
        ]
      },
      {
        heading: "Give every untested item a next step",
        paragraphs: [
          "Ask for a list of checks that could not be completed and what would make a recheck possible. For example, if water was unavailable, record the kitchen and bathroom checks that need a return visit after supply is restored.",
          "Before deciding how to proceed with the purchase, review the gaps with your inspector and agree who will arrange access. A dated record of the observations and limits helps you compare the information you have with the checks still outstanding."
        ]
      }
    ]
  },
  {
    slug: "property-snagging-before-handover-dubai",
    title: "What a handover inspection can confirm before taking the keys",
    // Shorter title for search results; the page keeps the full headline.
    metaTitle: "What a Handover Inspection Can Confirm Before the Keys",
    description: "Prepare for property snagging in Dubai. Learn what a handover inspection can check, how to record defects and what to ask the developer to revisit.",
    publishedAt: "2026-11-26",
    image: "inspection/handover",
    imageAlt: "Inspector examining door alignment in an unfurnished new apartment",
    eyebrow: "Handover and snagging",
    serviceLink: {
      href: "/services/handover",
      label: "handover and snagging inspection"
    },
    alsoFor: ["/services/handover"],
    reference: {
      href: "https://www.ecm.ae/wp-content/uploads/2023/06/Handover-Factsheet.pdf",
      label: "Emaar’s example handover factsheet"
    },
    sections: [
      {
        heading: "What can a handover inspection confirm?",
        paragraphs: [
          "A handover inspection gives you a dated record of visible defects and the items the inspector could operate on the day. It also tells you which checks were limited by access or unavailable utilities, so you know what to ask the developer to recheck.",
        ]
      },
      {
        heading: "Book around the developer’s access window",
        paragraphs: [
          "When the handover email arrives, ask whether an independent inspector can attend, how much time the visit allows and who can open any service areas. If you are not sure where the visit sits in the process, see [the steps from completion notice to keys](/blog/off-plan-completion-notice-to-keys-dubai). Check whether water and power will be available and ask how the developer wants the snag list submitted. Book the visit once those details are clear.",
          "Send the inspector the unit plan and any finishes or upgrades you agreed in writing. Highlight the items you are unsure about. A wardrobe door scraping the frame is a defect to record. A different worktop finish is easier to discuss if you have the agreed specification beside the photograph."
        ]
      },
      {
        heading: "What the inspector can record on the day",
        paragraphs: [
          "A typical snagging visit covers visible finishes and the operation of items the inspector can reach and use under the agreed scope. That can include tile damage, doors and windows that bind, joinery alignment and basic plumbing or cooling checks where conditions allow.",
          "Here is how three findings could appear in a handover list. S01, entry: chipped floor tile beside the threshold, photo 01. S02, primary bedroom: wardrobe door rubs against the frame when opened, photo 02. S03, guest bathroom: mixer tap moves at its base during normal operation, photo 03.",
          "Include the unit number, exact location, observation and a picture where it helps. Ask for each item’s reference to be carried through to the repair update and any follow-up visit."
        ]
      },
      {
        heading: "Keep a record of missed checks",
        paragraphs: [
          "A locked area, an appliance that has yet to be connected or an unavailable utility can leave a gap. Ask the inspector to list these separately and say what would be needed to check them later. Concealed construction and specialist tests have their own scope.",
          "Use that list when discussing the inspection with your developer. If cooling was unavailable, ask when it will be ready for a follow-up check and who will arrange access."
        ]
      },
      {
        heading: "Set up a recheck before the report is filed away",
        paragraphs: [
          "Send the report through the developer’s agreed channel and keep a copy with any reference numbers. Ask for target dates and how you will find out when work is complete. The original item number and photo make it easier to compare the repair on a return visit.",
          "Before deciding how to handle the key collection appointment, confirm the developer’s process and review your purchase documents. The snag report gives you a dated record of conditions, outstanding checks and repairs to follow up."
        ]
      }
    ]
  },
  {
    slug: "villa-viewing-checklist-dubai",
    title: "A pre-purchase walk-through checklist for a Dubai villa you plan to renovate",
    // Shorter title for search results; the page keeps the full headline.
    metaTitle: "Villa You Plan to Renovate? A Pre-Purchase Checklist",
    description: "Use your villa viewing to record visible concerns, request access and prepare for a pre-purchase inspection before planning a renovation.",
    publishedAt: "2026-11-25",
    image: "inspection/villa",
    imageAlt: "Inspector examining an exterior wall and drain at a Dubai villa",
    eyebrow: "Pre-purchase guide",
    serviceLink: { href: "/services/pre-purchase", label: "pre-purchase property inspection" },
    alsoFor: ["/services/villa"],
    reference: { href: "https://www.nachi.org/sop.htm", label: "the InterNACHI standards of practice" },
    sections: [
      {
        heading: "Take your renovation sketch on the viewing",
        paragraphs: [
          "Walk the villa with the changes you have in mind. If you want to move the kitchen, look at the existing room, the proposed room and the route between them. Record where you can see service points, access panels or previous repairs. A sketch with a room name and a few marked photos will help the inspector follow what you are considering.",
          "Start a list of questions that could change the scope of a renovation. A damaged skirting board might be easy to replace. Marks along several walls in the same room are worth asking about before assuming the floor and walls need only new finishes.",
        ],
      },
      {
        heading: "Record what you actually saw",
        paragraphs: [
          "Photograph both the room and the detail. Write down where a door sticks, where tiles have chipped or which edge of a window shows staining. If there is a patch of new paint, ask if the seller knows when it was done and whether it followed a repair. The answer gives the inspector a lead to check.",
          "From accessible areas, make a note of terraces, exterior wall marks and drainage features around the villa. If a ceiling sits beneath a terrace or bathroom, mark both on your sketch. Keep the notes descriptive. An old stain, for example, needs more information before anyone can say whether a leak is active.",
        ],
      },
      {
        heading: "Find out what can be checked before you commit",
        paragraphs: [
          "Ask the seller or agent which rooms, terraces and service cupboards can be opened for the inspection. Confirm the status of water and power and the seller’s permission for normal operating checks. If the villa has been empty, ask when the systems were last used and whether any maintenance records are available.",
          "A pre-purchase inspection can record conditions in accessible areas and explain which checks were limited. Ask what extra investigation would be needed for changes such as moving services or altering walls. Share any drawings for earlier alterations if the seller has them, and ask your renovation team how it will verify the changes you want to make.",
        ],
      },
      {
        heading: "Turn the inspection report into a renovation brief",
        paragraphs: [
          "Give the inspector the rooms you plan to change and the observations you want followed up. Once you have the report, put the findings into your list of renovation decisions. Some items are repairs you can describe to a contractor. Others need more access, a specialist inspection or a separate design decision before the scope is firm.",
          "Suppose the report records moisture marks at the bottom of a wall beside the shower. Put the area on the investigation list before ordering finishes. If the same report identifies a worn handle on a door you plan to keep, you can record it as a separate, visible repair.",
        ],
      },
    ],
  },
] as const;

export type BlogPost = (typeof blogPosts)[number];

export function postAuthor(post: BlogPost): string {
  return "author" in post ? (post.author as string) : defaultAuthor;
}

export function postUpdatedAt(post: BlogPost): string {
  return "updatedAt" in post ? (post.updatedAt as string) : post.publishedAt;
}

// Guides that support a service page, newest first. A guide belongs to the
// service in its closing link and to any extra services listed in alsoFor.
export function guidesForService(href: string, excludeSlug?: string): BlogPost[] {
  return blogPosts
    .filter((post) => post.slug !== excludeSlug)
    .filter((post) => post.serviceLink.href === href || (post.alsoFor as readonly string[]).includes(href))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
