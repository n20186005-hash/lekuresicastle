import type { Topic } from './types';

/** E. Nearby attractions and itineraries — 6 pages. */
export const NEARBY_TOPICS: Topic[] = [
  {
    slug: 'nearby/saranda-promenade',
    group: 'nearby',
    priority: 'P1',
    keyword: 'lekuresi castle saranda promenade',
    intent: 'Combine the hilltop castle with a walk along the Sarandë waterfront.',
    related: ['itineraries/saranda-half-day', 'comparisons/lekuresi-vs-saranda-waterfront', 'guides/how-to-get-there', 'nearby/monastery-of-forty-saints'],
    sources: ['promenade', 'aktSarande', 'sarandaInfo', 'municipality'],
    en: {
      cardTitle: 'Sarandë Promenade',
      cardText: 'Walk the Naim Frashëri waterfront from the ferry-port side to the public beach and read the town’s hillside street plan from the bay.',
      metaTitle: 'Sarandë Promenade | Visitor Guide',
      metaDescription: 'Walk the Naim Frashëri waterfront from the ferry-port side to the public beach and read the town’s hillside street plan from the bay.',
      h1: 'Sarandë Promenade',
      lead: 'Walk the Naim Frashëri waterfront from the ferry-port side to the public beach and read the town’s hillside street plan from the bay.',
      sections: [
        {
          heading: 'Waterfront history and design',
          paragraphs: ['The regeneration of the existing Naim Frashëri promenade renewed the public frontage along Sarandë’s bay. Notice how the paved walking strip, seating and planted edges fit between the beach and the frontage of shops and cafés. From the shore you can trace the tiers of streets climbing behind the town.'],
        },
        {
          heading: 'Walking route from the ferry port',
          steps: ['Leave the port area towards the city-centre waterfront.', 'Follow the paved shore with the bay on your right.', 'At the public beach, pause to look back along the curved frontage. Return along the same level route or head uphill into the town at a marked crossing.'],
        },
        {
          heading: 'Getting here and pairing it with the castle',
          paragraphs: ['From the centre or ferry terminal, approach on foot. To do both stops, walk the shore first and arrange a taxi uphill to Lëkurësi for late light. The connecting road climbs steadily and has traffic and stretches with little shade.'],
        },
        {
          heading: 'Photo stops and timing',
          paragraphs: ['At the public beach end, turn back for the sweep of buildings around the bay. At water level, use the curve of the paving as a foreground line. Go in the morning for more room on the path or later for lit cafés and reflections on the water.'],
        },
      ],
      faqs: [
        {
          q: 'Is the promenade free to walk?',
          a: 'Yes, the public walkway is free. Cafés and other businesses charge separately.',
        },
        {
          q: 'Can I take a pushchair?',
          a: 'The paved waterfront is a better choice than the uphill castle road. Use crossings when leaving the shore.',
        },
        {
          q: 'Where is the most useful starting point?',
          a: 'Use the city-centre waterfront reached from the ferry terminal.',
        },
        {
          q: 'When should I go if I also want castle sunset?',
          a: 'Walk the shore earlier and leave time to get uphill before sunset.',
        },
        {
          q: 'Can I see the castle from the waterfront?',
          a: 'Look uphill above the rooftops from the open stretch by the beach.',
        },
      ],
    },
  },
  {
    slug: 'nearby/monastery-of-forty-saints',
    group: 'nearby',
    priority: 'P1',
    keyword: 'forty saints monastery saranda',
    intent: 'Add a second historic site above Sarandë to the same half-day.',
    related: ['itineraries/saranda-half-day', 'history/saranda-fortifications', 'nearby/saranda-promenade', 'guides/how-long-to-spend'],
    sources: ['vloreMonuments', 'aktSarande', 'sarandaInfo', 'heritage'],
    en: {
      cardTitle: 'Monastery of the Forty Saints',
      cardText: 'Explore the remains of the early Byzantine pilgrimage church above Sarandë, then continue separately to Lëkurësi Castle if you want a second hilltop stop.',
      metaTitle: 'Monastery of the Forty Saints | Visitor Guide',
      metaDescription: 'Explore the remains of the early Byzantine pilgrimage church above Sarandë, then continue separately to Lëkurësi Castle if you want a second hilltop stop.',
      h1: 'Monastery of the Forty Saints',
      lead: 'Explore the remains of the early Byzantine pilgrimage church above Sarandë, then continue separately to Lëkurësi Castle if you want a second hilltop stop.',
      sections: [
        {
          heading: 'A pilgrimage church above Sarandë',
          paragraphs: ['The monastery is associated with the Forty Martyrs of Sebaste and dates back to the early Byzantine period. Start by following the footprint of the church from the surviving masonry. Look for the curved wall lines and the relationship between the remains and the hillside rather than expecting a roofed church.'],
        },
        {
          heading: 'Route through the ruins',
          steps: ['Start at the signed site entrance.', 'Read the surviving wall lines from the permitted visitor path.', 'Finish on an open, level part of the route for a view across the town. Follow the boundary markers and leave any closed lower spaces undisturbed.'],
        },
        {
          heading: 'Transport and timing',
          paragraphs: ['Use the monastery’s map pin when arranging a taxi from Sarandë. The monastery and the castle have separate approaches. If pairing them, visit the monastery in the cooler part of the day, break in town and reserve the castle for late light. Check the posted opening and admission arrangements before leaving.'],
        },
        {
          heading: 'Photographing the masonry',
          paragraphs: ['From the visitor path, take a wide frame to show the walls and slope together. Then move along the path until side light picks out the texture of the masonry. Keep off the walls and use a wider frame from solid ground.'],
        },
      ],
      faqs: [
        {
          q: 'Is this the same site as Lëkurësi Castle?',
          a: 'They are two separate hilltop monuments, with different entrances and access roads.',
        },
        {
          q: 'Why is the monastery linked to the town’s name?',
          a: 'Its dedication to the Forty Saints is associated with the name Sarandë.',
        },
        {
          q: 'Can I enter the lower spaces?',
          a: 'Enter only areas marked open by the site staff. Stay on the marked route through the ruins.',
        },
        {
          q: 'Where can I check entry arrangements?',
          a: 'Use the latest notice from DRTK Vlorë or the sign at the entrance for hours and admission.',
        },
        {
          q: 'What shoes are useful?',
          a: 'Choose shoes with grip for uneven stone and bring water for the exposed path.',
        },
      ],
    },
  },
  {
    slug: 'nearby/ksamil',
    group: 'nearby',
    priority: 'P1',
    keyword: 'lekuresi castle to ksamil',
    intent: 'Decide whether the castle and Ksamil belong in the same day.',
    related: ['itineraries/saranda-one-day', 'nearby/butrint-national-park', 'guides/best-time-to-visit', 'guides/how-long-to-spend'],
    sources: ['ksamilBeach', 'ksamilHistory', 'municipality', 'sarandaInfo'],
    en: {
      cardTitle: 'Ksamil Beach',
      cardText: 'Start at the village waterfront, choose one cove for swimming and leave time to follow the shore far enough to see the islands from a second angle.',
      metaTitle: 'Ksamil Beach | Visitor Guide',
      metaDescription: 'Start at the village waterfront, choose one cove for swimming and leave time to follow the shore far enough to see the islands from a second angle.',
      h1: 'Ksamil Beach',
      lead: 'Start at the village waterfront, choose one cove for swimming and leave time to follow the shore far enough to see the islands from a second angle.',
      sections: [
        {
          heading: 'Coastal setting and what to look for',
          paragraphs: ['Ksamil sits between Sarandë and Butrint’s lagoon landscape. Families settled in the modern village from the late 1960s, when citrus cultivation helped shape the surrounding landscape. The village-facing coves are framed by low rocky points and small offshore islands. Watch how the view changes between the shallow central beach and the edge of the cove. Terraces and jetties belong to individual beach stations.'],
        },
        {
          heading: 'A short waterfront walk',
          steps: ['From the village, descend towards the beach shown on the map.', 'Check the beach signage and choose a swimming area.', 'Walk along the public access path to change the angle on the islands. Where the shoreline is interrupted by a terrace or jetty, return to the village street.'],
        },
        {
          heading: 'Transport from Sarandë',
          paragraphs: ['Follow the Sarandë–Butrint road south by car or taxi, then walk the final section from the village. In summer, allow time for traffic and parking. Ask locally about the current bus departure before relying on it for the return; leave in time for the castle if it is your evening stop.'],
        },
        {
          heading: 'Photography from the shore',
          paragraphs: ['Use the edge of the cove to put the rocky point in the foreground and the islands beyond. Morning gives a quieter frame at the central beach. An elevated public path offers a clearer view of the different bands of water colour.'],
        },
      ],
      faqs: [
        {
          q: 'Do I have to rent a sunbed?',
          a: 'Check the posted arrangements at your chosen cove. Beach station services and public access differ by section.',
        },
        {
          q: 'How can I see the islands?',
          a: 'They are visible from shore. Ask a local boat operator about departures if you want to go out on the water.',
        },
        {
          q: 'When should I arrive in summer?',
          a: 'Arrive in the morning to allow time to find parking and choose a cove.',
        },
        {
          q: 'Can I combine Ksamil and Lëkurësi?',
          a: 'Yes. Make Ksamil the daytime stop and leave time to return to Sarandë before sunset.',
        },
        {
          q: 'Should I also visit Butrint?',
          a: 'If archaeology is your priority, start at Butrint and keep the Ksamil stop short.',
        },
      ],
    },
  },
  {
    slug: 'nearby/butrint-national-park',
    group: 'nearby',
    priority: 'P1',
    keyword: 'lekuresi castle butrint',
    intent: 'Plan a castle-plus-Butrint day with verified, separate site information.',
    related: ['itineraries/saranda-one-day', 'history/saranda-fortifications', 'nearby/ksamil', 'guides/how-long-to-spend'],
    sources: ['butrint', 'aktSarande', 'heritage', 'sarandaInfo'],
    en: {
      cardTitle: 'Butrint Archaeological Site',
      cardText: 'Follow the marked route from the theatre at the foot of the hill to the later basilica and the hilltop museum, with views over the Vivari Channel.',
      metaTitle: 'Butrint Archaeological Site | Visitor Guide',
      metaDescription: 'Follow the marked route from the theatre at the foot of the hill to the later basilica and the hilltop museum, with views over the Vivari Channel.',
      h1: 'Butrint Archaeological Site',
      lead: 'Follow the marked route from the theatre at the foot of the hill to the later basilica and the hilltop museum, with views over the Vivari Channel.',
      sections: [
        {
          heading: 'From ancient city to fortified landscape',
          paragraphs: ['Butrint is a UNESCO World Heritage Site with Greek, Roman and later layers. At the theatre, compare its stone seating with the later structures nearby. Farther along, the baptistery and great basilica show the city’s Christian period. The walls, gates and hilltop fortification reflect the strategic position by the channel.'],
        },
        {
          heading: 'Walking the archaeological circuit',
          steps: ['Start at the archaeological entrance beside the Vivari Channel and pick up the site plan.', 'Visit the theatre, then follow the signed lower path past the baptistery and basilica.', 'Continue past the walls and gates, then climb to the museum if the upper path is open. Return on the signed route.'],
        },
        {
          heading: 'Getting to the correct entrance',
          paragraphs: ['Travel south from Sarandë on the road through Ksamil. Give the driver the archaeological entrance at the channel rather than a general park pin, since the protected landscape extends beyond the ticketed ruins. Start here in the morning if you are combining it with sunset at Lëkurësi Castle.'],
        },
        {
          heading: 'Photo stops and what to bring',
          paragraphs: ['Frame the theatre from the visitor path so the curve of the seats is visible. At the basilica, use an opening to show the sequence of walls. Finish with a wide view from the upper grounds over the channel. Bring water and shoes with grip for stone steps and the climb.'],
        },
      ],
      faqs: [
        {
          q: 'Which part of Butrint does this guide cover?',
          a: 'The ticketed archaeological site, including the theatre, basilica and hilltop museum.',
        },
        {
          q: 'Do I need to cross the Vivari Channel?',
          a: 'The archaeological visitor entrance is on the Ksamil side of the channel.',
        },
        {
          q: 'Does the castle ticket cover Butrint?',
          a: 'The two sites have separate arrangements. Check the foundation’s visit information for admission to Butrint.',
        },
        {
          q: 'Can I avoid the uphill section?',
          a: 'Start with the lower monuments and turn back before the climb to the museum. Ask at the entrance for the easiest current route.',
        },
        {
          q: 'Can I see the baptistery mosaic?',
          a: 'Follow the instructions at the baptistery. Keep to the visitor route and respect any protective covering.',
        },
      ],
    },
  },
  {
    slug: 'itineraries/saranda-half-day',
    group: 'nearby',
    priority: 'P1',
    keyword: 'saranda half day itinerary',
    intent: 'Follow a short route with the castle as the core stop.',
    related: ['itineraries/saranda-one-day', 'nearby/monastery-of-forty-saints', 'nearby/saranda-promenade', 'guides/how-long-to-spend'],
    sources: ['promenade', 'aktSarande', 'sarandaInfo', 'municipality'],
    en: {
      cardTitle: 'Half-day in Sarandë',
      cardText: 'A realistic 4-5 hour route with the castle as the main stop.',
      metaTitle: 'Sarandë Half-Day Itinerary | Castle, History & Waterfront',
      metaDescription:
        'A practical half-day in Sarandë built around Lëkurësi Castle, with a second historic stop and a waterfront walk, plus transport and timing caveats.',
      h1: 'A half-day in Sarandë built around Lëkurësi Castle',
      lead:
        'If you only have a morning or an afternoon, keep the plan tight. This route uses Lëkurësi Castle as the core stop and adds two nearby experiences that genuinely complement it, rather than trying to reach Ksamil or Butrint.',
      sections: [
        {
          heading: 'The route',
          paragraphs: [
            'Start at water level on the Sarandë promenade to get oriented and see the castle on the hill above you. Then take a short historic stop at the Monastery of the Forty Saints area, if access is confirmed locally, before heading up to the castle.',
            'Finish on the ramparts for the late-afternoon view, or reverse the whole order if you want the hill in the cool of the morning.',
          ],
          bullets: [
            'Stop 1: the waterfront promenade, 30-60 minutes.',
            'Stop 2: Forty Saints area, subject to current access.',
            'Stop 3: Lëkurësi Castle, 1-1.5 hours plus transport.',
          ],
        },
        {
          heading: 'Transport and pacing',
          paragraphs: [
            'The two hill sites are not on one continuous pedestrian route. Use a taxi or your own vehicle between them, and agree a pick-up time for the castle if you are staying for sunset.',
            'We do not publish a minute-by-minute timetable. Traffic, heat and how long you linger at the viewpoint matter more than a schedule, and the connecting roads climb.',
          ],
        },
        {
          heading: 'If the weather turns',
          paragraphs: [
            'Low cloud removes the long-distance panorama but not the masonry. On a dull day, shorten the viewpoint stop, keep the waterfront walk and use the rainy-day guide to decide whether to move the castle visit.',
            'In peak summer, shift everything earlier or later to avoid the midday climb.',
          ],
        },
      ],
      faqs: [
        {
          q: 'What can I do in Sarandë in half a day?',
          a: 'Walk the waterfront, add one historic hill stop such as the Forty Saints area, and spend the last hour of light at Lëkurësi Castle. Keep transport pre-arranged between the hills.',
        },
        {
          q: 'Is the castle enough for a half-day on its own?',
          a: 'A thorough visit takes roughly 1-1.5 hours, or longer with sunset and a meal. Pairing it with the promenade makes a more satisfying half-day without long transfers.',
        },
        {
          q: 'Should I add Butrint to a half-day?',
          a: 'No. Butrint needs a substantial part of a day of its own. Use our one-day itinerary if you want to combine the castle with the southern coast.',
        },
      ],
    },
  },
  {
    slug: 'itineraries/saranda-one-day',
    group: 'nearby',
    priority: 'P1',
    keyword: 'saranda one day itinerary',
    intent: 'Fit the castle and one southern-coast highlight into a full day without rushing.',
    related: ['itineraries/saranda-half-day', 'nearby/butrint-national-park', 'nearby/ksamil', 'guides/best-time-to-visit'],
    sources: ['aktSarande', 'butrint', 'sarandaInfo', 'maps', 'municipality'],
    en: {
      cardTitle: 'One day in Sarandë',
      cardText: 'A full-day order that makes a real choice between Butrint and Ksamil.',
      metaTitle: 'Sarandë One-Day Itinerary | Castle, Butrint or Ksamil',
      metaDescription:
        'A realistic one-day Sarandë itinerary starting or finishing at Lëkurësi Castle, with an honest choice between Butrint and Ksamil and time for the return down the hill.',
      h1: 'One day in Sarandë: castle, town and the southern coast',
      lead:
        'The most common mistake in a Sarandë day plan is trying to fit in everything. This itinerary deliberately asks you to choose one southern-coast highlight, then gives Lëkurësi Castle the evening it deserves.',
      sections: [
        {
          heading: 'Morning: choose one major excursion',
          paragraphs: [
            'Option A is Butrint National Park, for archaeology and a UNESCO landscape; allow a proper walk of the site rather than a quick photo. Option B is Ksamil and the nearby coast, for beaches and lagoons in clear daylight.',
            'Doing both thoroughly and still reaching the castle for sunset produces a rushed, transport-heavy day. Pick based on your interest, not on a checklist.',
          ],
        },
        {
          heading: 'Afternoon: back to town, then up the hill',
          paragraphs: [
            'Return to Sarandë with time to spare. A short waterfront break resets the pace before the climb to the castle, and gives you a buffer if the southern coast was busier than expected.',
            'Aim to be on the hill well before the sunset time for your date. Use a taxi or your own vehicle, and agree the return before the light goes.',
          ],
          bullets: [
            'Morning to mid-afternoon: Butrint or Ksamil, not both.',
            'Late afternoon: Sarandë town and the waterfront.',
            'Sunset: Lëkurësi Castle, then the arranged descent.',
          ],
        },
        {
          heading: 'What we deliberately leave out',
          paragraphs: [
            'We do not publish bus timetables, current ticket prices for Butrint, beach charges or exact driving times. Those are seasonal and operator-set, and a wrong number is worse than no number.',
            'Check the UNESCO-linked information for Butrint and local tourist information for transport on the day. If the forecast is poor, swap the sunset castle slot for a morning visit and keep the afternoon flexible.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Is one day enough for Sarandë, Butrint and Lëkurësi Castle?',
          a: 'Yes if you choose Butrint as the single major excursion and keep the castle for the evening. Adding Ksamil as well usually makes the day too rushed.',
        },
        {
          q: 'What is the best order for a Sarandë day trip?',
          a: 'Southern coast in the morning and early afternoon, back to town before sunset, then Lëkurësi Castle for the last light. Reverse it if the forecast for the evening is poor.',
        },
        {
          q: 'Do I need a car for this itinerary?',
          a: 'A hired car, a taxi arrangement or an organised excursion is the practical choice. We could not verify a current public transport timetable covering the castle and the southern coast reliably.',
        },
      ],
    },
  },
];
