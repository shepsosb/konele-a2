// Kõnele A2 — Curriculum Part 1 (Units 1–5)
// Authentic CEFR A2 Estonian curriculum bridging A1 -> A2

window.KONELE_UNITS_PART1 = [
  // =========================================================================
  // UNIT 1: Eile ja nädalavahetus (Simple Past — Lihtminevik)
  // =========================================================================
  {
    id: 'u1',
    number: 1,
    title: 'Eile ja nädalavahetus',
    subtitle: 'Simple Past Tense (Lihtminevik)',
    icon: '🕰️',
    color: '#0072ce',
    accentDark: '#00569c',
    guide: {
      summary: 'At A2 level, talking about your weekend and past events is essential. Estonian forms the simple past (lihtminevik) mostly with -si-, plus a handful of ultra-common irregular stems.',
      rules: [
        {
          heading: 'Regular -si- past tense',
          text: 'Drop -ma and add -sin, -sid, -s, -sime, -site, -sid. Note: 3rd person singular (ta) ends in just -s!',
          examples: [
            ['käima → ma käisin, ta käis', 'I went / visited, s/he went'],
            ['töötama → ma töötasin, me töötasime', 'I worked, we worked'],
            ['vaatama → nad vaatasid filmi', 'they watched a movie']
          ]
        },
        {
          heading: 'Key A2 irregular past stems',
          text: 'Memorize these high-frequency stems — you will use them every day:',
          examples: [
            ['olema → olin, olid, oli', 'was / were'],
            ['minema → läksin, läksid, läks', 'went'],
            ['tegema → tegin, tegid, tegi', 'did / made'],
            ['sööma / jooma → sõin / jõin', 'ate / drank'],
            ['nägema → nägin, nägid, nägi', 'saw']
          ]
        },
        {
          heading: 'Past negation: ei + -nud (never changes!)',
          text: 'In the negative past, NEVER conjugate the verb for person. Always use ei + -nud (and for olema, ei olnud or polnud).',
          examples: [
            ['Ma ei käinud eile tööl.', 'I did not go to work yesterday.'],
            ['Me ei näinud teda.', 'We did not see him/her.'],
            ['Ta ei olnud kodus. / Ta polnud kodus.', 'S/he was not at home.']
          ]
        }
      ],
      pitfall: 'Watch out! Do NOT say "ma ei läksin". After ei, ALWAYS switch to the -nud form: "ma ei läinud", "ta ei teinud", "me ei söönud".'
    },
    lessons: [
      {
        id: 'u1l1',
        title: 'Regular Past (-si-)',
        xp: 15,
        exercises: [
          {
            id: 'u1l1q1',
            type: 'multiple_choice',
            prompt: 'Choose the correct past tense',
            source: 'Eile ma ___ kohvikus. (käima)',
            tts: 'Eile ma käisin kohvikus.',
            options: ['käin', 'käisin', 'käis', 'käisid'],
            answer: 'käisin',
            tip: 'For "ma" (I), regular past adds -sin: käima → ma käisin.'
          },
          {
            id: 'u1l1q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'Yesterday I worked at home.',
            tts: 'Eile ma töötasin kodus.',
            answerTokens: ['Eile', 'ma', 'töötasin', 'kodus'],
            distractors: ['töötan', 'koju', 'homme'],
            answer: 'Eile ma töötasin kodus.',
            altAnswers: ['Ma töötasin eile kodus', 'Eile töötasin ma kodus', 'Kodus ma töötasin eile'],
            tip: 'töötama → töötasin (I worked). "At home" is kodus (static location).'
          },
          {
            id: 'u1l1q3',
            type: 'fill_blank',
            prompt: 'Complete the 3rd person singular past',
            source: 'Laura ___ õhtul uut filmi. (vaatama)',
            tts: 'Laura vaatas õhtul uut filmi.',
            options: ['vaatasin', 'vaatas', 'vaatab', 'vaatasid'],
            answer: 'vaatas',
            tip: 'In 3rd person singular (ta/Laura), the -si- shortens to just -s: vaatas, töötas, elas, mängis.'
          },
          {
            id: 'u1l1q4',
            type: 'match_pairs',
            prompt: 'Tap the matching pairs',
            pairs: [
              { et: 'ma elasin', en: 'I lived' },
              { et: 'ta õppis', en: 's/he studied' },
              { et: 'me jalutasime', en: 'we walked' },
              { et: 'nad kuulasid', en: 'they listened' },
              { et: 'sa helistasid', en: 'you called' }
            ],
            tip: 'Notice the person endings: -sin (ma), -sid (sa), -s (ta), -sime (me), -sid (nad).'
          },
          {
            id: 'u1l1q5',
            type: 'listening',
            prompt: 'Listen and build what you hear',
            tts: 'Me jalutasime pargis.',
            answerTokens: ['Me', 'jalutasime', 'pargis'],
            distractors: ['jalutame', 'parki', 'nad'],
            answer: 'Me jalutasime pargis.',
            altAnswers: ['Me jalutasime pargis'],
            tip: 'jalutama → me jalutasime (we strolled/walked). pargis = in the park.'
          },
          {
            id: 'u1l1q6',
            type: 'type_answer',
            prompt: 'Type the missing past verb',
            source: 'Eelmisel suvel me ___ (elama) Tartus.',
            hint: 'elama + me (we) in past tense',
            tts: 'Eelmisel suvel me elasime Tartus.',
            answer: 'elasime',
            altAnswers: ['elasime'],
            tip: 'elama → me elasime (we lived). Notice "eelmisel suvel" (last summer) uses the -l ending.'
          }
        ]
      },
      {
        id: 'u1l2',
        title: 'Irregular Past Stems',
        xp: 15,
        exercises: [
          {
            id: 'u1l2q1',
            type: 'multiple_choice',
            prompt: 'Choose the correct past form of "minema"',
            source: 'Pühapäeval ma ___ kinno.',
            tts: 'Pühapäeval ma läksin kinno.',
            options: ['minesin', 'läksin', 'lähen', 'käisin'],
            answer: 'läksin',
            tip: 'minema has an irregular past stem läks-: ma läksin, sa läksid, ta läks, me läksime.'
          },
          {
            id: 'u1l2q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'What did you do at the weekend?',
            tts: 'Mida sa nädalavahetusel tegid?',
            answerTokens: ['Mida', 'sa', 'nädalavahetusel', 'tegid?'],
            distractors: ['teed?', 'tegin', 'kus'],
            answer: 'Mida sa nädalavahetusel tegid?',
            altAnswers: ['Mida sa tegid nädalavahetusel', 'Mida nädalavahetusel sa tegid'],
            tip: 'tegema → ma tegin, sa tegid, ta tegi (irregular i-past, no -si-!).'
          },
          {
            id: 'u1l2q3',
            type: 'match_pairs',
            prompt: 'Match each verb with its "ma" past form',
            pairs: [
              { et: 'sööma (eat)', en: 'ma sõin' },
              { et: 'jooma (drink)', en: 'ma jõin' },
              { et: 'nägema (see)', en: 'ma nägin' },
              { et: 'tulema (come)', en: 'ma tulin' },
              { et: 'saama (get)', en: 'ma sain' }
            ],
            tip: 'These i-past verbs are super common at A2: sõin, jõin, nägin, tulin, sain, olin, panin, pidin.'
          },
          {
            id: 'u1l2q4',
            type: 'fill_blank',
            prompt: 'Complete the sentence',
            source: 'Hommikul ma ___ putru ja ___ kohvi.',
            tts: 'Hommikul ma sõin putru ja jõin kohvi.',
            options: ['sõin ... jõin', 'söön ... joon', 'söösin ... joosin', 'sõi ... jõi'],
            answer: 'sõin ... jõin',
            tip: 'sööma → sõin (I ate), jooma → jõin (I drank). Notice öö → õi and oo → õi!'
          },
          {
            id: 'u1l2q5',
            type: 'listening',
            prompt: 'Listen and build the Estonian sentence',
            tts: 'Ma nägin eile oma sõpra.',
            answerTokens: ['Ma', 'nägin', 'eile', 'oma', 'sõpra'],
            distractors: ['näen', 'sõber', 'homme'],
            answer: 'Ma nägin eile oma sõpra.',
            altAnswers: ['Eile ma nägin oma sõpra', 'Eile nägin ma oma sõpra'],
            tip: 'nägema → ma nägin (I saw). "oma sõpra" = my (own) friend in partitive.'
          },
          {
            id: 'u1l2q6',
            type: 'type_answer',
            prompt: 'Type the Estonian past verb',
            source: 'Rong ___ (tulema) kell kaheksa.',
            hint: '3rd person singular past of tulema',
            tts: 'Rong tuli kell kaheksa.',
            answer: 'tuli',
            altAnswers: ['tuli'],
            tip: 'tulema → ma tulin, sa tulid, ta/rong tuli.'
          }
        ]
      },
      {
        id: 'u1l3',
        title: 'Past Negation (ei + -nud)',
        xp: 15,
        exercises: [
          {
            id: 'u1l3q1',
            type: 'multiple_choice',
            prompt: 'How do you say "I did not go" in Estonian?',
            source: 'Ma ___ eile trenni.',
            tts: 'Ma ei läinud eile trenni.',
            options: ['ei läksin', 'ei läinud', 'ei lähe', 'ei käin'],
            answer: 'ei läinud',
            tip: 'Past negation is ALWAYS ei + -nud participle: minema → ei läinud.'
          },
          {
            id: 'u1l3q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'She was not at home yesterday.',
            tts: 'Ta ei olnud eile kodus.',
            answerTokens: ['Ta', 'ei', 'olnud', 'eile', 'kodus'],
            distractors: ['oli', 'ole', 'koju'],
            answer: 'Ta ei olnud eile kodus.',
            altAnswers: ['Eile ta ei olnud kodus', 'Ta ei olnud kodus eile'],
            tip: 'olema → ei olnud (or the shorter spoken/written form "polnud").'
          },
          {
            id: 'u1l3q3',
            type: 'match_pairs',
            prompt: 'Match positive past with negative past',
            pairs: [
              { et: 'käisin', en: 'ei käinud' },
              { et: 'tegin', en: 'ei teinud' },
              { et: 'nägin', en: 'ei näinud' },
              { et: 'sõin', en: 'ei söönud' },
              { et: 'sain', en: 'ei saanud' }
            ],
            tip: 'Notice how tegema → ei teinud and nägema → ei näinud drop the g!'
          },
          {
            id: 'u1l3q4',
            type: 'fill_blank',
            prompt: 'Complete the negative past sentence',
            source: 'Me ___ seda filmi veel ___. (nägema)',
            tts: 'Me ei näinud seda filmi veel.',
            options: ['ei ... näinud', 'ei ... nägime', 'ei ... nägin', 'ei ... näe'],
            answer: 'ei ... näinud',
            tip: 'Even with "me" (we), the -nud form never takes personal endings: me ei näinud.'
          },
          {
            id: 'u1l3q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Ma ei teinud eile süüa.',
            answerTokens: ['Ma', 'ei', 'teinud', 'eile', 'süüa'],
            distractors: ['tegin', 'sõin', 'täna'],
            answer: 'Ma ei teinud eile süüa.',
            altAnswers: ['Eile ma ei teinud süüa', 'Ma ei teinud süüa eile'],
            tip: '"süüa tegema" is the idiomatic Estonian phrase for "to cook" (lit. to make to eat).'
          },
          {
            id: 'u1l3q6',
            type: 'type_answer',
            prompt: 'Type the negative past phrase (2 words)',
            source: 'Kaks päeva tagasi ma ___ (olema, neg) tööl.',
            hint: 'ei + past participle of olema (or polnud)',
            tts: 'Kaks päeva tagasi ma ei olnud tööl.',
            answer: 'ei olnud',
            altAnswers: ['polnud', 'ei olnud'],
            tip: 'Both "ei olnud" and "polnud" mean "was not / were not". "Kaks päeva tagasi" = two days ago.'
          }
        ]
      },
      {
        id: 'u1l4',
        title: 'Unit 1 Boss Review',
        isBoss: true,
        xp: 25,
        exercises: [
          {
            id: 'u1l4q1',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'Last week we went to Tartu.',
            tts: 'Eelmisel nädalal me käisime Tartus.',
            answerTokens: ['Eelmisel', 'nädalal', 'me', 'käisime', 'Tartus'],
            distractors: ['käime', 'eelmine', 'Tartu'],
            answer: 'Eelmisel nädalal me käisime Tartus.',
            altAnswers: ['Me käisime eelmisel nädalal Tartus', 'Eelmisel nädalal käisime me Tartus'],
            tip: 'Use "käima + kus?" (käisime Tartus) when you visited a place and came back!'
          },
          {
            id: 'u1l4q2',
            type: 'multiple_choice',
            prompt: 'Spot the ONLY grammatically correct sentence',
            source: 'Which sentence is 100% correct Estonian?',
            options: [
              'Eile ma ei läksin poodi.',
              'Eile ma ei läinud poodi.',
              'Eile ma ei lähe poodi.',
              'Eile ma läinud poodi.'
            ],
            answer: 'Eile ma ei läinud poodi.',
            tip: 'Past negation always requires ei + -nud: "ei läinud".'
          },
          {
            id: 'u1l4q3',
            type: 'fill_blank',
            prompt: 'Choose the right time expression',
            source: 'Ma kolisin Eestisse kaks aastat ___.',
            tts: 'Ma kolisin Eestisse kaks aastat tagasi.',
            options: ['enne', 'tagasi', 'pärast', 'hiljem'],
            answer: 'tagasi',
            tip: '"ago" in Estonian is "tagasi" placed AFTER the time amount: kaks aastat tagasi (two years ago).'
          },
          {
            id: 'u1l4q4',
            type: 'listening',
            prompt: 'Listen carefully and build the sentence',
            tts: 'Pärast tööd läksin ma koju.',
            answerTokens: ['Pärast', 'tööd', 'läksin', 'ma', 'koju'],
            distractors: ['enne', 'kodus', 'töö'],
            answer: 'Pärast tööd läksin ma koju.',
            altAnswers: ['Pärast tööd ma läksin koju', 'Ma läksin pärast tööd koju'],
            tip: 'pärast + partitive (pärast tööd = after work). Notice verb-second word order after a time phrase!'
          },
          {
            id: 'u1l4q5',
            type: 'type_answer',
            prompt: 'Translate into Estonian',
            source: 'I did not know.',
            hint: 'teadma → negative past',
            tts: 'Ma ei teadnud.',
            answer: 'Ma ei teadnud',
            altAnswers: ['Ma ei teadnud.', 'Ei teadnud'],
            tip: 'teadma → ma ei teadnud (I did not know). Contrast with present: ma ei tea (I do not know).'
          },
          {
            id: 'u1l4q6',
            type: 'match_pairs',
            prompt: 'Final Past Tense Speed Match',
            pairs: [
              { et: 'eelmisel kuul', en: 'last month' },
              { et: 'kolm päeva tagasi', en: 'three days ago' },
              { et: 'enne lõunat', en: 'before lunch' },
              { et: 'pärast trenni', en: 'after workout' },
              { et: 'polnud aega', en: 'had no time' }
            ],
            tip: 'Time anchors like eelmisel kuul and ... tagasi instantly elevate your A2 storytelling!'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // UNIT 2: Kodu, kolimine ja mööbel (Location Cases & Postpositions)
  // =========================================================================
  {
    id: 'u2',
    number: 2,
    title: 'Kodu ja mööbel',
    subtitle: 'Short Illative & Postpositions',
    icon: '🛋️',
    color: '#10b981',
    accentDark: '#059669',
    guide: {
      summary: 'At A1 you learned -sse (into) and -s (in). At A2, Estonians almost always use the SHORT illative (lühike sisseütlev) for everyday places, plus postpositions (peal, all, kõrval, ees, taga) to describe where things are.',
      rules: [
        {
          heading: 'Short Illative (Kuhu? — Where to?)',
          text: 'Many common 1-2 syllable nouns prefer a short form instead of -sse:',
          examples: [
            ['kodu → koju', 'home (direction)'],
            ['pood → poodi / köök → kööki', 'to the shop / into the kitchen'],
            ['tuba → tuppa / linn → linna', 'into the room / to town'],
            ['saun → sauna / rand → randa', 'to the sauna / to the beach']
          ]
        },
        {
          heading: 'Inner (-s) vs Outer (-l) surface',
          text: 'Use -s for enclosed interiors (kapis, toas, köögis) and -l for open surfaces or areas (laual, diivanil, põrandal, rõdul).',
          examples: [
            ['Raamat on laual. / Kohv on kapis.', 'The book is on the table. / Coffee is in the cupboard.'],
            ['Vaip on põrandal.', 'The rug is on the floor.']
          ]
        },
        {
          heading: 'Postpositions take Genitive (II vorm)!',
          text: 'Unlike English prepositions ("under the table"), Estonian puts the position word AFTER the noun in the Genitive case:',
          examples: [
            ['laua all / laua peal', 'under the table / on top of the table'],
            ['diivani kõrval / maja taga', 'next to the sofa / behind the house'],
            ['akna ees / kahe tooli vahel', 'in front of the window / between two chairs']
          ]
        }
      ],
      pitfall: 'Remember: postpositions need the II vorm (Genitive), NOT Nominative! Say "laua peal" (not laud peal) and "akna kõrval" (not aken kõrval).'
    },
    lessons: [
      {
        id: 'u2l1',
        title: 'Short Illative (Kuhu?)',
        xp: 15,
        exercises: [
          {
            id: 'u2l1q1',
            type: 'multiple_choice',
            prompt: 'How do Estonians naturally say "I am going into the kitchen"?',
            source: 'Ma lähen ___. (köök)',
            tts: 'Ma lähen kööki.',
            options: ['köögis', 'kööki', 'köök', 'köögist'],
            answer: 'kööki',
            tip: 'köök → kööki (into the kitchen). Short illative uses strong grade (k, p, t, kk, pp, tt)!'
          },
          {
            id: 'u2l1q2',
            type: 'match_pairs',
            prompt: 'Match the place with its "Kuhu?" (into/to) form',
            pairs: [
              { et: 'tuba (room)', en: 'tuppa' },
              { et: 'pood (shop)', en: 'poodi' },
              { et: 'kodu (home)', en: 'koju' },
              { et: 'linn (city)', en: 'linna' },
              { et: 'rand (beach)', en: 'randa' }
            ],
            tip: 'Memorize these 5 gems: tuppa, poodi, koju, linna, randa — you hear them constantly in Estonia!'
          },
          {
            id: 'u2l1q3',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'Come into the living room!',
            tts: 'Tule elutuppa!',
            answerTokens: ['Tule', 'elutuppa!'],
            distractors: ['elutoas', 'elutuba', 'mine'],
            answer: 'Tule elutuppa!',
            altAnswers: ['Tule elutuppa'],
            tip: 'elutuba (living room) ends in tuba → elutuppa (into the living room)!'
          },
          {
            id: 'u2l1q4',
            type: 'fill_blank',
            prompt: 'Choose the right directional form',
            source: 'Külaline pani mantli ___. (kapp)',
            tts: 'Külaline pani mantli kappi.',
            options: ['kapis', 'kappi', 'kapist', 'kapil'],
            answer: 'kappi',
            tip: 'panema (to put) always answers Kuhu? (where to?): kapp → kappi (into the closet).'
          },
          {
            id: 'u2l1q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Õhtul me läheme sauna.',
            answerTokens: ['Õhtul', 'me', 'läheme', 'sauna'],
            distractors: ['saunas', 'saunast', 'hommikul'],
            answer: 'Õhtul me läheme sauna.',
            altAnswers: ['Me läheme õhtul sauna', 'Õhtul läheme me sauna'],
            tip: 'saun → sauna (to the sauna). In the sauna = saunas; from the sauna = saunast.'
          },
          {
            id: 'u2l1q6',
            type: 'type_answer',
            prompt: 'Type the short illative (Kuhu?)',
            source: 'Ma lähen pärast tööd ___ (pood).',
            hint: 'pood → into the shop',
            tts: 'Ma lähen pärast tööd poodi.',
            answer: 'poodi',
            altAnswers: ['poodi'],
            tip: 'pood → poodi (to the store). Static: poes (in the store). From: poest.'
          }
        ]
      },
      {
        id: 'u2l2',
        title: 'Rooms & Furniture (-s vs -l)',
        xp: 15,
        exercises: [
          {
            id: 'u2l2q1',
            type: 'multiple_choice',
            prompt: 'Where is the rug?',
            source: 'Uus vaip on ___. (põrand)',
            tts: 'Uus vaip on põrandal.',
            options: ['põrandas', 'põrandal', 'põrandasse', 'põrandast'],
            answer: 'põrandal',
            tip: 'A rug lies ON a flat surface, so use adessive -l: põrandal (on the floor).'
          },
          {
            id: 'u2l2q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'My apartment is on the third floor.',
            tts: 'Minu korter on kolmandal korrusel.',
            answerTokens: ['Minu', 'korter', 'on', 'kolmandal', 'korrusel'],
            distractors: ['kolmas', 'korrus', 'majas'],
            answer: 'Minu korter on kolmandal korrusel.',
            altAnswers: ['Mu korter on kolmandal korrusel'],
            tip: 'Floors of a building use -l: esimesel, teisel, kolmandal korrusel.'
          },
          {
            id: 'u2l2q3',
            type: 'match_pairs',
            prompt: 'Match the apartment vocabulary',
            pairs: [
              { et: 'magamistuba', en: 'bedroom' },
              { et: 'vannituba', en: 'bathroom' },
              { et: 'esik', en: 'hallway / entryway' },
              { et: 'rõdu', en: 'balcony' },
              { et: 'külmkapp', en: 'fridge' }
            ],
            tip: 'Tip: rõdul (on the balcony, -l) vs vannitoas / esikus / külmkapis (inside, -s).'
          },
          {
            id: 'u2l2q4',
            type: 'fill_blank',
            prompt: 'Pick the correct case ending',
            source: 'Võtmed jäid ___. (esik)',
            tts: 'Võtmed jäid esikusse.',
            options: ['esikus', 'esikusse', 'esikust', 'esikul'],
            answer: 'esikusse',
            tip: 'Tricky A2 Estonian rule! "jääma" (to stay/be left behind) takes KUHU? (into/onto): jäid esikusse, jäi lauale!'
          },
          {
            id: 'u2l2q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Me kolime uude korterisse.',
            answerTokens: ['Me', 'kolime', 'uude', 'korterisse'],
            distractors: ['uus', 'korteris', 'maja'],
            answer: 'Me kolime uude korterisse.',
            altAnswers: ['Me kolime uude korterisse'],
            tip: 'kolima (to move house) takes Kuhu?: uus → uude (short illative!), korter → korterisse.'
          },
          {
            id: 'u2l2q6',
            type: 'type_answer',
            prompt: 'Type "on the balcony" in Estonian',
            source: 'Me joome suvel kohvi ___ (rõdu).',
            hint: 'rõdu + outer "on" ending',
            tts: 'Me joome suvel kohvi rõdul.',
            answer: 'rõdul',
            altAnswers: ['rõdul'],
            tip: 'rõdul = on the balcony (adessive -l).'
          }
        ]
      },
      {
        id: 'u2l3',
        title: 'Postpositions (peal, all, kõrval)',
        xp: 15,
        exercises: [
          {
            id: 'u2l3q1',
            type: 'multiple_choice',
            prompt: 'How do you say "under the bed"?',
            source: 'Kass magab ___.',
            tts: 'Kass magab voodi all.',
            options: ['all voodi', 'voodi all', 'voodis all', 'voodi peal'],
            answer: 'voodi all',
            tip: 'Estonian uses POSTpositions (after the noun in Genitive): voodi all = under the bed.'
          },
          {
            id: 'u2l3q2',
            type: 'match_pairs',
            prompt: 'Match the Estonian postpositions',
            pairs: [
              { et: 'peal', en: 'on top of' },
              { et: 'all', en: 'under' },
              { et: 'kõrval', en: 'next to' },
              { et: 'ees', en: 'in front of' },
              { et: 'taga', en: 'behind' }
            ],
            tip: 'Every one of these takes Genitive (II vorm): laua peal, tooli all, maja taga, ukse ees.'
          },
          {
            id: 'u2l3q3',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'The lamp is next to the sofa.',
            tts: 'Lamp on diivani kõrval.',
            answerTokens: ['Lamp', 'on', 'diivani', 'kõrval'],
            distractors: ['diivan', 'taga', 'all'],
            answer: 'Lamp on diivani kõrval.',
            altAnswers: ['Lamp on diivani kõrval'],
            tip: 'diivan → Genitive diivani + kõrval = next to the sofa.'
          },
          {
            id: 'u2l3q4',
            type: 'fill_blank',
            prompt: 'Choose the right Genitive + postposition',
            source: 'Auto pargib ___. (in front of the house)',
            tts: 'Auto pargib maja ees.',
            options: ['maja ees', 'majas ees', 'maja taga', 'ees maja'],
            answer: 'maja ees',
            tip: 'maja (Genitive is also maja) + ees = in front of the house.'
          },
          {
            id: 'u2l3q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Laud on akna juures.',
            answerTokens: ['Laud', 'on', 'akna', 'juures'],
            distractors: ['aken', 'laua', 'vahel'],
            answer: 'Laud on akna juures.',
            altAnswers: ['Laud on akna juures'],
            tip: 'aken → Genitive akna! "akna juures" = by/near the window.'
          },
          {
            id: 'u2l3q6',
            type: 'type_answer',
            prompt: 'Complete "between two chairs"',
            source: 'Väike laud on kahe tooli ___.',
            hint: 'Estonian word for "between"',
            tts: 'Väike laud on kahe tooli vahel.',
            answer: 'vahel',
            altAnswers: ['vahel'],
            tip: 'vahel = between (with Genitive: kahe tooli vahel).'
          }
        ]
      },
      {
        id: 'u2l4',
        title: 'Unit 2 Boss Review',
        isBoss: true,
        xp: 25,
        exercises: [
          {
            id: 'u2l4q1',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'Put the keys on the table!',
            tts: 'Pane võtmed laua peale!',
            answerTokens: ['Pane', 'võtmed', 'laua', 'peale!'],
            distractors: ['laud', 'peal', 'all'],
            answer: 'Pane võtmed laua peale!',
            altAnswers: ['Pane võtmed laua peale'],
            tip: 'Postpositions also show direction! peale (onto), peal (on), pealt (off of).'
          },
          {
            id: 'u2l4q2',
            type: 'multiple_choice',
            prompt: 'Choose the correct form of "tuba"',
            source: 'Ma läksin oma ___ ja panin ukse kinni.',
            tts: 'Ma läksin oma tuppa ja panin ukse kinni.',
            options: ['toas', 'tuppa', 'toale', 'tuba'],
            answer: 'tuppa',
            tip: 'tuba (Nom) → toa (Gen) → tuba (Part) → tuppa (Short Illative: into the room).'
          },
          {
            id: 'u2l4q3',
            type: 'fill_blank',
            prompt: 'Pick the correct case for "jääma"',
            source: 'Minu vihmavari jäi ___. (buss)',
            tts: 'Minu vihmavari jäi bussi.',
            options: ['bussis', 'bussi', 'bussist', 'bussil'],
            answer: 'bussi',
            tip: 'With jääma (was left behind), Estonian uses Kuhu? (illative): jäi bussi (left on the bus)!'
          },
          {
            id: 'u2l4q4',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Raamaturiiul on ukse kõrval.',
            answerTokens: ['Raamaturiiul', 'on', 'ukse', 'kõrval'],
            distractors: ['uks', 'taga', 'all'],
            answer: 'Raamaturiiul on ukse kõrval.',
            altAnswers: ['Raamaturiiul on ukse kõrval'],
            tip: 'uks → Genitive ukse + kõrval (next to the door).'
          },
          {
            id: 'u2l4q5',
            type: 'type_answer',
            prompt: 'Translate "under the table" (2 words)',
            source: 'Koer lamab ___ (under the table).',
            hint: 'laud (Gen: laua) + under',
            tts: 'Koer lamab laua all.',
            answer: 'laua all',
            altAnswers: ['laua all'],
            tip: 'laud → laua (Genitive) + all = laua all.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // UNIT 3: Tahan, pean ja oskan (-ma vs -da Infinitives)
  // =========================================================================
  {
    id: 'u3',
    number: 3,
    title: 'Tahan, pean ja oskan',
    subtitle: 'Mastering -ma vs -da Infinitives',
    icon: '🎯',
    color: '#8b5cf6',
    accentDark: '#6d28d9',
    guide: {
      summary: 'Estonian has TWO infinitives: the -ma infinitive (minema, õppima, tegema) and the -da infinitive (minna, õppida, teha). Knowing which verb triggers -ma vs -da is the #1 hallmark of A2 fluency!',
      rules: [
        {
          heading: 'When to use -ma (Motion, Obligation, Starting)',
          text: 'Use -ma after verbs of movement, obligation, or starting an action:',
          examples: [
            ['pidama → Ma pean minema.', 'I must / have to go.'],
            ['hakkama → Ta hakkab õppima.', 'S/he is starting to study.'],
            ['minema / tulema → Lähen ujuma.', 'I am going swimming.'],
            ['õppima → Õpin autot juhtima.', 'I am learning to drive.']
          ]
        },
        {
          heading: 'When to use -da (Desire, Ability, Permission, Feelings)',
          text: 'Use -da after modal verbs of wanting/can/may, feelings, and "on vaja / on hea":',
          examples: [
            ['tahtma → Ma tahan süüa.', 'I want to eat.'],
            ['oskama → Sa oskad ujuda.', 'You know how to swim.'],
            ['saama / võima → Kas ma võin tulla?', 'May I come?'],
            ['meeldima → Mulle meeldib lugeda.', 'I like to read.'],
            ['on vaja → Mul on vaja puhata.', 'I need to rest.']
          ]
        },
        {
          heading: 'Key -ma / -da pairs to know by heart',
          text: 'Many -da forms look slightly different from -ma (-ta, -a, or stem change):',
          examples: [
            ['minema → minna / tulema → tulla', 'to go / to come'],
            ['tegema → teha / nägema → näha', 'to do / to see'],
            ['sööma → süüa / jooma → juua', 'to eat / to drink'],
            ['õppima → õppida / töötama → töötada', 'to study / to work']
          ]
        }
      ],
      pitfall: 'Big A2 trap: "Ma pean minema" (-ma) vs "Ma tahan minna" (-da), and "Mul on vaja minna" (-da)! Remember: pidama = -ma, but on vaja = -da.'
    },
    lessons: [
      {
        id: 'u3l1',
        title: '-ma Triggers (pean, hakkan, lähen)',
        xp: 15,
        exercises: [
          {
            id: 'u3l1q1',
            type: 'multiple_choice',
            prompt: 'Choose the correct infinitive after "pean"',
            source: 'Ma pean homme vara ___. (tõusma)',
            tts: 'Ma pean homme vara tõusma.',
            options: ['tõusta', 'tõusma', 'tõusen', 'tõusin'],
            answer: 'tõusma',
            tip: 'pidama (must / have to) ALWAYS takes the -ma infinitive: pean tõusma, pean minema.'
          },
          {
            id: 'u3l1q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'I am going to swim.',
            tts: 'Ma lähen ujuma.',
            answerTokens: ['Ma', 'lähen', 'ujuma'],
            distractors: ['ujuda', 'ujun', 'pean'],
            answer: 'Ma lähen ujuma.',
            altAnswers: ['Ma lähen ujuma'],
            tip: 'Movement verbs (minema, tulema, sõitma) take -ma: lähen ujuma, tulen sööma.'
          },
          {
            id: 'u3l1q3',
            type: 'fill_blank',
            prompt: 'Complete the sentence with "hakkama"',
            source: 'Sügisel ma hakkan eesti keelt ___.',
            tts: 'Sügisel ma hakkan eesti keelt õppima.',
            options: ['õppida', 'õppima', 'õpin', 'õppisin'],
            answer: 'õppima',
            tip: 'hakkama (to start / be going to) ALWAYS takes -ma: hakkan õppima, hakkab sadama (it is starting to rain).'
          },
          {
            id: 'u3l1q4',
            type: 'match_pairs',
            prompt: 'Match each -ma expression',
            pairs: [
              { et: 'pean töötama', en: 'I have to work' },
              { et: 'hakkab sadama', en: 'it starts to rain' },
              { et: 'lähen magama', en: 'I am going to sleep' },
              { et: 'jään ootama', en: 'I will stay waiting' },
              { et: 'õpin sõitma', en: 'I am learning to drive' }
            ],
            tip: 'pean, hakkan, lähen, jään, and õpin ALL trigger the -ma infinitive!'
          },
          {
            id: 'u3l1q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Me peame poodi minema.',
            answerTokens: ['Me', 'peame', 'poodi', 'minema'],
            distractors: ['minna', 'poes', 'tahame'],
            answer: 'Me peame poodi minema.',
            altAnswers: ['Me peame minema poodi'],
            tip: 'pidama → me peame + minema (-ma infinitive).'
          },
          {
            id: 'u3l1q6',
            type: 'type_answer',
            prompt: 'Type the correct infinitive',
            source: 'Kas sa tuled meiega ___ (sööma)?',
            hint: 'Movement verb "tulema" takes -ma or -da?',
            tts: 'Kas sa tuled meiega sööma?',
            answer: 'sööma',
            altAnswers: ['sööma'],
            tip: 'tulema is a verb of movement, so it triggers -ma: tuled sööma!'
          }
        ]
      },
      {
        id: 'u3l2',
        title: '-da Triggers (tahan, oskan, meeldib)',
        xp: 15,
        exercises: [
          {
            id: 'u3l2q1',
            type: 'multiple_choice',
            prompt: 'Choose the right infinitive after "tahan"',
            source: 'Ma tahan täna midagi head ___. (sööma)',
            tts: 'Ma tahan täna midagi head süüa.',
            options: ['sööma', 'süüa', 'söön', 'sõin'],
            answer: 'süüa',
            tip: 'tahtma (to want) takes -da! sööma → süüa (and jooma → juua).'
          },
          {
            id: 'u3l2q2',
            type: 'match_pairs',
            prompt: 'Match each -ma infinitive with its -da partner',
            pairs: [
              { et: 'minema', en: 'minna' },
              { et: 'tegema', en: 'teha' },
              { et: 'nägema', en: 'näha' },
              { et: 'tulema', en: 'tulla' },
              { et: 'jooma', en: 'juua' }
            ],
            tip: 'These 5 irregular -da forms appear in almost every Estonian conversation.'
          },
          {
            id: 'u3l2q3',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'I like to read books.',
            tts: 'Mulle meeldib raamatuid lugeda.',
            answerTokens: ['Mulle', 'meeldib', 'raamatuid', 'lugeda'],
            distractors: ['lugema', 'ma', 'raamat'],
            answer: 'Mulle meeldib raamatuid lugeda.',
            altAnswers: ['Mulle meeldib lugeda raamatuid'],
            tip: 'meeldima takes -da: lugema → lugeda (Notice the g returns in lugeda!).'
          },
          {
            id: 'u3l2q4',
            type: 'fill_blank',
            prompt: 'Complete the polite question',
            source: 'Vabandust, kas ma võin midagi ___? (küsima)',
            tts: 'Vabandust, kas ma võin midagi küsida?',
            options: ['küsima', 'küsida', 'küsin', 'küsisin'],
            answer: 'küsida',
            tip: 'võima (may / can) always takes -da: kas ma võin küsida?'
          },
          {
            id: 'u3l2q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Kas sa saad mind aidata?',
            answerTokens: ['Kas', 'sa', 'saad', 'mind', 'aidata?'],
            distractors: ['aitama', 'mina', 'pead'],
            answer: 'Kas sa saad mind aidata?',
            altAnswers: ['Kas sa saad mind aidata'],
            tip: 'saama (can / be able to) takes -da: aitama → aidata (t → d gradation!).'
          },
          {
            id: 'u3l2q6',
            type: 'type_answer',
            prompt: 'Type the -da infinitive of "tegema"',
            source: 'Mida sa tahad täna õhtul ___ (tegema)?',
            hint: 'tegema → -da form (4 letters)',
            tts: 'Mida sa tahad täna õhtul teha?',
            answer: 'teha',
            altAnswers: ['teha'],
            tip: 'tegema → teha (to do/make). Used with tahan, saan, võin, oskan, on vaja.'
          }
        ]
      },
      {
        id: 'u3l3',
        title: '-ma vs -da Showdown',
        xp: 15,
        exercises: [
          {
            id: 'u3l3q1',
            type: 'multiple_choice',
            prompt: 'Watch the trigger: "mul on vaja"!',
            source: 'Mul on vaja täna palju ___. (töötama)',
            tts: 'Mul on vaja täna palju töötada.',
            options: ['töötama', 'töötada', 'töötan', 'töötasin'],
            answer: 'töötada',
            tip: 'Contrast! "Ma pean töötama" (-ma) vs "Mul on vaja töötada" (-da). Both mean I need/have to work!'
          },
          {
            id: 'u3l3q2',
            type: 'fill_blank',
            prompt: 'Pick the right pair of infinitives',
            source: 'Ma tahan ___, aga ma pean ___.',
            tts: 'Ma tahan puhata, aga ma pean õppima.',
            options: [
              'puhata ... õppima',
              'puhkama ... õppida',
              'puhata ... õppida',
              'puhkama ... õppima'
            ],
            answer: 'puhata ... õppima',
            tip: 'tahan + puhata (-da), pean + õppima (-ma)! Notice puhkama → puhata (k disappears).'
          },
          {
            id: 'u3l3q3',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'I do not have time to wait.',
            tts: 'Mul ei ole aega oodata.',
            answerTokens: ['Mul', 'ei', 'ole', 'aega', 'oodata'],
            distractors: ['ootama', 'aeg', 'ma'],
            answer: 'Mul ei ole aega oodata.',
            altAnswers: ['Mul ei ole aega oodata'],
            tip: '"on aega / ei ole aega" takes -da: ootama → oodata (t → d).'
          },
          {
            id: 'u3l3q4',
            type: 'multiple_choice',
            prompt: 'Choose the right infinitive after "oskan"',
            source: 'Ta oskab väga hästi eesti keelt ___.',
            tts: 'Ta oskab väga hästi eesti keelt rääkida.',
            options: ['rääkima', 'rääkida', 'räägib', 'rääkis'],
            answer: 'rääkida',
            tip: 'oskama (to know how to) always takes -da: oskab rääkida.'
          },
          {
            id: 'u3l3q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Homme hakkan ma trenni tegema.',
            answerTokens: ['Homme', 'hakkan', 'ma', 'trenni', 'tegema'],
            distractors: ['teha', 'tahan', 'eile'],
            answer: 'Homme hakkan ma trenni tegema.',
            altAnswers: ['Homme ma hakkan trenni tegema', 'Ma hakkan homme trenni tegema'],
            tip: 'hakkama triggers -ma: hakkan trenni tegema (I will start working out).'
          },
          {
            id: 'u3l3q6',
            type: 'type_answer',
            prompt: 'Type the correct form of "minema"',
            source: 'Kas me võime juba koju ___ (minema)?',
            hint: 'After "võime" — minema or minna?',
            tts: 'Kas me võime juba koju minna?',
            answer: 'minna',
            altAnswers: ['minna'],
            tip: 'võima always takes -da: minema → minna.'
          }
        ]
      },
      {
        id: 'u3l4',
        title: 'Unit 3 Boss Review',
        isBoss: true,
        xp: 25,
        exercises: [
          {
            id: 'u3l4q1',
            type: 'fill_blank',
            prompt: 'Complete both gaps accurately',
            source: 'Kas sa tuled kohvi ___ või tahad koju ___?',
            tts: 'Kas sa tuled kohvi jooma või tahad koju minna?',
            options: [
              'jooma ... minna',
              'juua ... minema',
              'jooma ... minema',
              'juua ... minna'
            ],
            answer: 'jooma ... minna',
            tip: 'tuled (movement) → jooma (-ma); tahad (desire) → minna (-da).'
          },
          {
            id: 'u3l4q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'We have to buy milk and bread.',
            tts: 'Me peame ostma piima ja leiba.',
            answerTokens: ['Me', 'peame', 'ostma', 'piima', 'ja', 'leiba'],
            distractors: ['osta', 'piim', 'tahame'],
            answer: 'Me peame ostma piima ja leiba.',
            altAnswers: ['Me peame piima ja leiba ostma'],
            tip: 'peame → ostma (-ma). Uncountable items bought in unspecified quantity use partitive: piima, leiba.'
          },
          {
            id: 'u3l4q3',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Mulle meeldib hommikul kohvi juua.',
            answerTokens: ['Mulle', 'meeldib', 'hommikul', 'kohvi', 'juua'],
            distractors: ['jooma', 'õhtul', 'pean'],
            answer: 'Mulle meeldib hommikul kohvi juua.',
            altAnswers: ['Mulle meeldib juua hommikul kohvi', 'Hommikul meeldib mulle kohvi juua'],
            tip: 'meeldib + juua (-da). Very natural A2 sentence!'
          },
          {
            id: 'u3l4q4',
            type: 'match_pairs',
            prompt: 'Sort the trigger verbs!',
            pairs: [
              { et: 'pean ...', en: '-ma (must)' },
              { et: 'hakkan ...', en: '-ma (start)' },
              { et: 'tahan ...', en: '-da (want)' },
              { et: 'oskan ...', en: '-da (know how)' },
              { et: 'mul on vaja ...', en: '-da (need to)' }
            ],
            tip: 'Keep this cheat sheet in your head — it solves 90% of Estonian infinitive choices!'
          },
          {
            id: 'u3l4q5',
            type: 'type_answer',
            prompt: 'Translate "I want to see" (3 words)',
            source: 'Translate: I want to see.',
            hint: 'ma + tahtma + nägema (-da)',
            tts: 'Ma tahan näha.',
            answer: 'Ma tahan näha',
            altAnswers: ['Ma tahan näha.', 'Tahan näha'],
            tip: 'nägema → näha (-da infinitive).'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // UNIT 4: Poes, turul ja restoranis (Object Cases & Plural Partitive)
  // =========================================================================
  {
    id: 'u4',
    number: 4,
    title: 'Poes ja restoranis',
    subtitle: 'Object Cases & Plural Partitive',
    icon: '🛍️',
    color: '#f59e0b',
    accentDark: '#d97706',
    guide: {
      summary: 'Choosing the right object case (sihitis) is one of Estonian’s most famous features. At A2, focus on three golden rules plus plural partitive for shopping at the market.',
      rules: [
        {
          heading: 'Rule 1: Negation ALWAYS uses Partitive (III vorm)',
          text: 'Whenever there is "ei", the object MUST be in Partitive — no exceptions!',
          examples: [
            ['Ma ostsin uue jope. (Genitive)', 'I bought a new jacket.'],
            ['Ma ei ostnud uut jopet. (Partitive)', 'I did not buy a new jacket.']
          ]
        },
        {
          heading: 'Rule 2: Total (completed whole) vs Partial (ongoing / substance)',
          text: 'Use Genitive (II vorm) for a completed whole singular object, and Partitive (III vorm) for substances, ongoing actions, or after numbers (kaks, kolm...).',
          examples: [
            ['Ma jõin tassi kohvi ära.', 'I drank the cup of coffee up (completed).'],
            ['Ma joon kohvi.', 'I am drinking coffee (substance / ongoing).'],
            ['Osta uus mantel! (Imperative → Nom)', 'Buy a new coat!']
          ]
        },
        {
          heading: 'Rule 3: Plural Partitive at the Market',
          text: 'When buying multiple items ("apples", "tomatoes", "shoes"), use mitmuse osastav:',
          examples: [
            ['õun → õunu / tomat → tomateid', 'apples / tomatoes'],
            ['kurk → kurke / kartul → kartuleid', 'cucumbers / potatoes'],
            ['king → kingi / püksid → pükse', 'shoes / trousers']
          ]
        }
      ],
      pitfall: 'In a positive imperative command ("Buy the ticket!"), a total singular object uses Nominative (I vorm): "Osta pilet!", NOT "Osta pileti!"'
    },
    lessons: [
      {
        id: 'u4l1',
        title: 'Positive vs Negative Object',
        xp: 15,
        exercises: [
          {
            id: 'u4l1q1',
            type: 'multiple_choice',
            prompt: 'Complete the negative sentence',
            source: 'Ma ostsin uue jope, aga ma ei ostnud ___ ___. (uus müts)',
            tts: 'Ma ostsin uue jope, aga ma ei ostnud uut mütsi.',
            options: ['uus müts', 'uue mütsi', 'uut mütsi', 'uued mütsid'],
            answer: 'uut mütsi',
            tip: 'Negation ALWAYS triggers Partitive: uus → uut, müts → mütsi.'
          },
          {
            id: 'u4l1q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'I bought a new phone yesterday.',
            tts: 'Ma ostsin eile uue telefoni.',
            answerTokens: ['Ma', 'ostsin', 'eile', 'uue', 'telefoni'],
            distractors: ['uut', 'uus', 'telefoniid'],
            answer: 'Ma ostsin eile uue telefoni.',
            altAnswers: ['Eile ma ostsin uue telefoni', 'Eile ostsin ma uue telefoni'],
            tip: 'Completed single item in a positive sentence → Genitive (II vorm): uus → uue, telefon → telefoni.'
          },
          {
            id: 'u4l1q3',
            type: 'fill_blank',
            prompt: 'Choose the right object form',
            source: 'Ta ei söö ___ ega ___. (liha, kala)',
            tts: 'Ta ei söö liha ega kala.',
            options: ['liha ... kala', 'lihad ... kalad', 'lihale ... kalale', 'lihast ... kalast'],
            answer: 'liha ... kala',
            tip: 'Bonus A2 connector: "ega" = "nor / and not"! After ei, both liha and kala are in Partitive.'
          },
          {
            id: 'u4l1q4',
            type: 'match_pairs',
            prompt: 'Match Genitive (total) with Partitive (neg/partial)',
            pairs: [
              { et: 'uue jope', en: 'uut jopet' },
              { et: 'suure kohvi', en: 'suurt kohvi' },
              { et: 'sooja supi', en: 'sooja suppi' },
              { et: 'hea raamatu', en: 'head raamatut' },
              { et: 'valge särgi', en: 'valget särki' }
            ],
            tip: 'Notice adjectives agree in case with the noun: hea raamatu (Gen) vs head raamatut (Part).'
          },
          {
            id: 'u4l1q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Ma lugesin selle raamatu läbi.',
            answerTokens: ['Ma', 'lugesin', 'selle', 'raamatu', 'läbi'],
            distractors: ['seda', 'raamatut', 'loen'],
            answer: 'Ma lugesin selle raamatu läbi.',
            altAnswers: ['Ma lugesin selle raamatu läbi'],
            tip: '"läbi lugema" = to read completely through → completed action, so Genitive: selle raamatu!'
          },
          {
            id: 'u4l1q6',
            type: 'type_answer',
            prompt: 'Type the missing Partitive word',
            source: 'Kas sa ei joo ___ (kohv)?',
            hint: 'Partitive (III vorm) of kohv',
            tts: 'Kas sa ei joo kohvi?',
            answer: 'kohvi',
            altAnswers: ['kohvi'],
            tip: 'kohv → kohvi (Gen) → kohvi (Part).'
          }
        ]
      },
      {
        id: 'u4l2',
        title: 'At the Market (Plural Partitive)',
        xp: 15,
        exercises: [
          {
            id: 'u4l2q1',
            type: 'multiple_choice',
            prompt: 'How do you ask for apples at the market?',
            source: 'Palun mulle kilo ___. (õun)',
            tts: 'Palun mulle kilo õunu.',
            options: ['õun', 'õuna', 'õunu', 'õunad'],
            answer: 'õunu',
            tip: 'After "kilo" (a kilo of countable items), Estonian uses plural partitive: kilo õunu, kilo tomateid.'
          },
          {
            id: 'u4l2q2',
            type: 'match_pairs',
            prompt: 'Match singular with Plural Partitive',
            pairs: [
              { et: 'õun (apple)', en: 'õunu' },
              { et: 'tomat (tomato)', en: 'tomateid' },
              { et: 'kartul (potato)', en: 'kartuleid' },
              { et: 'kurk (cucumber)', en: 'kurke' },
              { et: 'maasikas (strawberry)', en: 'maasikaid' }
            ],
            tip: 'Plural partitive endings in A2: -id (-eid/-aid), -u, -e, -i. Practice them with food!'
          },
          {
            id: 'u4l2q3',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'I bought fresh tomatoes and cucumbers.',
            tts: 'Ma ostsin värskeid tomateid ja kurke.',
            answerTokens: ['Ma', 'ostsin', 'värskeid', 'tomateid', 'ja', 'kurke'],
            distractors: ['värske', 'tomat', 'kurk'],
            answer: 'Ma ostsin värskeid tomateid ja kurke.',
            altAnswers: ['Ma ostsin värskeid kurke ja tomateid'],
            tip: 'värske → plural partitive värskeid (fresh). Matches tomateid and kurke!'
          },
          {
            id: 'u4l2q4',
            type: 'fill_blank',
            prompt: 'Choose the right plural partitive',
            source: 'Ma otsin endale uusi ___. (kingad)',
            tts: 'Ma otsin endale uusi kingi.',
            options: ['kingad', 'kingi', 'kinga', 'king'],
            answer: 'kingi',
            tip: 'otsima (to look for) is an ongoing action → Partitive! uus → uusi, kingad → kingi.'
          },
          {
            id: 'u4l2q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Turul on täna magusaid maasikaid.',
            answerTokens: ['Turul', 'on', 'täna', 'magusaid', 'maasikaid'],
            distractors: ['turg', 'maasikas', 'eile'],
            answer: 'Turul on täna magusaid maasikaid.',
            altAnswers: ['Täna on turul magusaid maasikaid'],
            tip: 'turg → turul (at the market, adessive -l). magusaid maasikaid = sweet strawberries.'
          },
          {
            id: 'u4l2q6',
            type: 'type_answer',
            prompt: 'Type the plural partitive of "õun"',
            source: 'Mulle maitsevad magusad õunad. Ma söön tihti ___ (õun).',
            hint: '4 letters, ends in -u',
            tts: 'Ma söön tihti õunu.',
            answer: 'õunu',
            altAnswers: ['õunu'],
            tip: 'õun → õunu (apples, plural partitive).'
          }
        ]
      },
      {
        id: 'u4l3',
        title: 'Clothing Shop & Restaurant',
        xp: 15,
        exercises: [
          {
            id: 'u4l3q1',
            type: 'multiple_choice',
            prompt: 'You want to try on a sweater. What do you say?',
            source: 'How do you ask "May I try this on?"',
            tts: 'Kas ma võin seda proovida?',
            options: [
              'Kas ma võin seda proovida?',
              'Kas ma pean seda proovima?',
              'Kui palju see kaalub?',
              'Kus on arve?'
            ],
            answer: 'Kas ma võin seda proovida?',
            tip: 'proovima → proovida (to try on / taste). "seda" = this (Partitive of see).'
          },
          {
            id: 'u4l3q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'Do you have a larger size?',
            tts: 'Kas teil on suuremat suurust?',
            answerTokens: ['Kas', 'teil', 'on', 'suuremat', 'suurust?'],
            distractors: ['suur', 'väike', 'mul'],
            answer: 'Kas teil on suuremat suurust?',
            altAnswers: ['Kas teil on suuremat suurust'],
            tip: 'suurem (larger) → Partitive suuremat; suurus (size) → Partitive suurust.'
          },
          {
            id: 'u4l3q3',
            type: 'match_pairs',
            prompt: 'Match these essential café & shop phrases',
            pairs: [
              { et: 'Palun arve!', en: 'The bill, please!' },
              { et: 'Maksan kaardiga.', en: 'I will pay by card.' },
              { et: 'Kas on allahindlus?', en: 'Is there a discount?' },
              { et: 'Kus on proovikabiin?', en: 'Where is the fitting room?' },
              { et: 'Sularahas', en: 'In cash' }
            ],
            tip: 'kaardiga = by card (-ga), sularahas = in cash (-s).'
          },
          {
            id: 'u4l3q4',
            type: 'fill_blank',
            prompt: 'Complete the polite restaurant order',
            source: 'Palun mulle üks ___ ja klaas ___.',
            tts: 'Palun mulle üks kohv ja klaas vett.',
            options: ['kohv ... vett', 'kohvi ... vesi', 'kohv ... vesi', 'kohvil ... veest'],
            answer: 'kohv ... vett',
            tip: 'After "üks" (one), use Nominative (üks kohv). After a measure word (klaas = glass of), use Partitive (klaas vett)!'
          },
          {
            id: 'u4l3q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Kas ma saaksin arve, palun?',
            answerTokens: ['Kas', 'ma', 'saaksin', 'arve,', 'palun?'],
            distractors: ['arvet', 'saan', 'aitäh'],
            answer: 'Kas ma saaksin arve, palun?',
            altAnswers: ['Kas ma saaksin arve palun'],
            tip: 'saaksin (conditional "could I get") is the gold standard of polite Estonian in restaurants!'
          },
          {
            id: 'u4l3q6',
            type: 'type_answer',
            prompt: 'Type "I pay by card" (2 words)',
            source: 'Waiter asks: Kaardiga või sularahas? You reply:',
            hint: 'maksma (ma) + kaart (-ga)',
            tts: 'Maksan kaardiga.',
            answer: 'Maksan kaardiga',
            altAnswers: ['Maksan kaardiga.', 'Ma maksan kaardiga', 'Ma maksan kaardiga.'],
            tip: 'kaart → Genitive kaardi + ga = kaardiga.'
          }
        ]
      },
      {
        id: 'u4l4',
        title: 'Unit 4 Boss Review',
        isBoss: true,
        xp: 25,
        exercises: [
          {
            id: 'u4l4q1',
            type: 'multiple_choice',
            prompt: 'Imperative total object check!',
            source: 'How do you say "Buy a new jacket!"?',
            tts: 'Osta uus jope!',
            options: ['Osta uue jope!', 'Osta uus jope!', 'Osta uut jopet!', 'Ostke uue jope!'],
            answer: 'Osta uus jope!',
            tip: 'In a positive imperative command, a whole singular object stays in Nominative (I vorm): Osta uus jope!'
          },
          {
            id: 'u4l4q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'I did not buy potatoes today.',
            tts: 'Ma ei ostnud täna kartuleid.',
            answerTokens: ['Ma', 'ei', 'ostnud', 'täna', 'kartuleid'],
            distractors: ['ostsin', 'kartul', 'eile'],
            answer: 'Ma ei ostnud täna kartuleid.',
            altAnswers: ['Täna ma ei ostnud kartuleid', 'Ma ei ostnud kartuleid täna'],
            tip: 'Past negative (ei ostnud) + plural partitive (kartuleid) = textbook A2 mastery!'
          },
          {
            id: 'u4l4q3',
            type: 'fill_blank',
            prompt: 'Choose the right object form',
            source: 'See jakk on liiga väike, ma ei võta ___.',
            tts: 'See jakk on liiga väike, ma ei võta seda.',
            options: ['see', 'selle', 'seda', 'need'],
            answer: 'seda',
            tip: 'see (Nom) → selle (Gen) → seda (Part). After "ei võta", always Partitive: seda!'
          },
          {
            id: 'u4l4q4',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Palun mulle kaks saiakest ja suur kohv.',
            answerTokens: ['Palun', 'mulle', 'kaks', 'saiakest', 'ja', 'suur', 'kohv'],
            distractors: ['saiake', 'suurt', 'kohvi'],
            answer: 'Palun mulle kaks saiakest ja suur kohv.',
            altAnswers: ['Palun mulle kaks saiakest ja suur kohv'],
            tip: 'Numbers 2+ take SINGULAR Partitive (kaks saiakest), while 1 takes Nominative (suur kohv)!'
          },
          {
            id: 'u4l4q5',
            type: 'type_answer',
            prompt: 'Type the negative object phrase (2 words)',
            source: 'Ma vaatasin seda särki, aga ma ei ostnud ___ (uus särk).',
            hint: 'Partitive of "uus särk"',
            tts: 'Ma ei ostnud uut särki.',
            answer: 'uut särki',
            altAnswers: ['uut särki'],
            tip: 'uus → uut, särk → särki (Partitive singular).'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // UNIT 5: Tervis ja arsti juures (Health, Body & Advice)
  // =========================================================================
  {
    id: 'u5',
    number: 5,
    title: 'Tervis ja arsti juures',
    subtitle: 'Health, Symptoms & Giving Advice',
    icon: '🩺',
    color: '#ef4444',
    accentDark: '#dc2626',
    guide: {
      summary: 'Describing how you feel, booking a family doctor (perearst), visiting the pharmacy (apteek), and giving friendly advice are core CEFR A2 exam topics.',
      rules: [
        {
          heading: 'Describing pain: Mul valutab + Nominative',
          text: 'Estonian says "On me aches [body part]" using mul (on me) + valutab (singular) / valutavad (plural):',
          examples: [
            ['Mul valutab pea / kurk / selg.', 'My head / throat / back hurts.'],
            ['Mul valutavad jalad.', 'My legs hurt.']
          ]
        },
        {
          heading: 'Symptoms & Feelings',
          text: 'Use "Mul on..." for symptoms and "Ma tunnen ennast..." for how you feel:',
          examples: [
            ['Mul on palavik, nohu ja köha.', 'I have a fever, runny nose, and cough.'],
            ['Mul on paha olla.', 'I feel sick / nauseous.'],
            ['Ma tunnen ennast paremini.', 'I feel better.']
          ]
        },
        {
          heading: 'At the doctor & Giving advice',
          text: 'Use "arsti juures" (at the doctor’s), "arsti juurde" (to the doctor’s), and Imperative or "peaksid" (should) for advice:',
          examples: [
            ['Lähen perearsti juurde.', 'I am going to the family doctor.'],
            ['Puhka ja joo sooja teed!', 'Rest and drink warm tea!'],
            ['Ära mine täna tööle!', 'Do not go to work today!']
          ]
        }
      ],
      pitfall: 'For people (doctor, friend, mom), NEVER say "arstis" or "arstisse"! Always use Genitive + juurde (to), juures (at), juurest (from): "arsti juurde".'
    },
    lessons: [
      {
        id: 'u5l1',
        title: 'Body Parts & Symptoms',
        xp: 15,
        exercises: [
          {
            id: 'u5l1q1',
            type: 'multiple_choice',
            prompt: 'How do you say "My throat hurts"?',
            source: 'Select the natural Estonian sentence',
            tts: 'Mul valutab kurk.',
            options: [
              'Ma valutan kurku.',
              'Mul valutab kurk.',
              'Minu kurk on palavik.',
              'Mul on valutab kurk.'
            ],
            answer: 'Mul valutab kurk.',
            tip: 'Pain construction: Mul valutab + Nominative singular (pea, kurk, kõht, hammas, selg).'
          },
          {
            id: 'u5l1q2',
            type: 'match_pairs',
            prompt: 'Match the symptoms',
            pairs: [
              { et: 'palavik', en: 'fever' },
              { et: 'nohu', en: 'runny nose' },
              { et: 'köha', en: 'cough' },
              { et: 'peavalu', en: 'headache' },
              { et: 'kurk valutab', en: 'sore throat' }
            ],
            tip: 'Valu = pain/ache, so you can build compounds: peavalu (headache), kõhuvalu (stomachache), hambavalu (toothache)!'
          },
          {
            id: 'u5l1q3',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'I have a high fever.',
            tts: 'Mul on kõrge palavik.',
            answerTokens: ['Mul', 'on', 'kõrge', 'palavik'],
            distractors: ['suur', 'ma', 'köha'],
            answer: 'Mul on kõrge palavik.',
            altAnswers: ['Mul on kõrge palavik'],
            tip: 'In Estonian a fever is "kõrge" (high), just like in English: kõrge palavik.'
          },
          {
            id: 'u5l1q4',
            type: 'fill_blank',
            prompt: 'Watch singular vs plural!',
            source: 'Pärast pikka matka mul ___ jalad.',
            tts: 'Pärast pikka matka mul valutavad jalad.',
            options: ['valutab', 'valutavad', 'valutan', 'valutas'],
            answer: 'valutavad',
            tip: 'Because "jalad" (legs/feet) is plural, the verb agrees in plural: valutavad!'
          },
          {
            id: 'u5l1q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Ma jäin eile haigeks.',
            answerTokens: ['Ma', 'jäin', 'eile', 'haigeks'],
            distractors: ['haige', 'olen', 'täna'],
            answer: 'Ma jäin eile haigeks.',
            altAnswers: ['Eile ma jäin haigeks', 'Eile jäin ma haigeks'],
            tip: '"haigeks jääma" (to fall sick) uses the translative -ks ending (becoming sick)!'
          },
          {
            id: 'u5l1q6',
            type: 'type_answer',
            prompt: 'Type "My head hurts" (3 words)',
            source: 'Translate into Estonian: My head hurts.',
            hint: 'Mul + valutab + pea',
            tts: 'Mul valutab pea.',
            answer: 'Mul valutab pea',
            altAnswers: ['Mul valutab pea.', 'Pea valutab'],
            tip: 'Mul valutab pea (or Mul on peavalu).'
          }
        ]
      },
      {
        id: 'u5l2',
        title: 'At the Doctor & Pharmacy',
        xp: 15,
        exercises: [
          {
            id: 'u5l2q1',
            type: 'multiple_choice',
            prompt: 'How do you say "I am going to the family doctor"?',
            source: 'Homme lähen ma ___.',
            tts: 'Homme lähen ma perearsti juurde.',
            options: ['perearstisse', 'perearsti juurde', 'perearsti juures', 'perearstil'],
            answer: 'perearsti juurde',
            tip: 'For people: juurde (to), juures (at), juurest (from), all with Genitive (perearsti).'
          },
          {
            id: 'u5l2q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'Yesterday I was at the dentist.',
            tts: 'Eile ma käisin hambaarsti juures.',
            answerTokens: ['Eile', 'ma', 'käisin', 'hambaarsti', 'juures'],
            distractors: ['juurde', 'hambaarst', 'läksin'],
            answer: 'Eile ma käisin hambaarsti juures.',
            altAnswers: ['Ma käisin eile hambaarsti juures', 'Eile käisin ma hambaarsti juures'],
            tip: 'käima pairs with static location (juures): käisin hambaarsti juures!'
          },
          {
            id: 'u5l2q3',
            type: 'match_pairs',
            prompt: 'Match pharmacy & clinic vocabulary',
            pairs: [
              { et: 'perearst', en: 'family doctor' },
              { et: 'apteek', en: 'pharmacy' },
              { et: 'retsept', en: 'prescription' },
              { et: 'valuvaigisti', en: 'painkiller' },
              { et: 'rohi / ravim', en: 'medicine' }
            ],
            tip: 'In Estonia, prescriptions are digital (digiretsept) — just show your ID card at the apteek!'
          },
          {
            id: 'u5l2q4',
            type: 'fill_blank',
            prompt: 'Complete the pharmacy request',
            source: 'Mul on nohu. Kas teil on midagi ___ vastu?',
            tts: 'Mul on nohu. Kas teil on midagi nohu vastu?',
            options: ['nohu', 'nohuga', 'nohus', 'nohust'],
            answer: 'nohu',
            tip: 'vastu (against / for treating) takes Genitive: nohu vastu, köha vastu, peavalu vastu.'
          },
          {
            id: 'u5l2q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Ma tahan panna aja arsti juurde.',
            answerTokens: ['Ma', 'tahan', 'panna', 'aja', 'arsti', 'juurde'],
            distractors: ['panema', 'aeg', 'juures'],
            answer: 'Ma tahan panna aja arsti juurde.',
            altAnswers: ['Ma tahan panna aja arsti juurde'],
            tip: '"aega / aja panema" = to book an appointment. tahan + panna (-da infinitive of panema).'
          },
          {
            id: 'u5l2q6',
            type: 'type_answer',
            prompt: 'Complete "at the doctor’s"',
            source: 'Ta ootab praegu arsti ___ (at).',
            hint: 'juurde / juures / juurest?',
            tts: 'Ta ootab praegu arsti juures.',
            answer: 'juures',
            altAnswers: ['juures'],
            tip: 'Static location with a person = juures.'
          }
        ]
      },
      {
        id: 'u5l3',
        title: 'Giving Health Advice (Imperative)',
        xp: 15,
        exercises: [
          {
            id: 'u5l3q1',
            type: 'multiple_choice',
            prompt: 'How do you say "Do not go to work today!"?',
            source: 'Sul on palavik! ___ täna tööle!',
            tts: 'Sul on palavik! Ära mine täna tööle!',
            options: ['Ei mine', 'Ära mine', 'Ära minema', 'Ärge mine'],
            answer: 'Ära mine',
            tip: 'Negative singular command uses "Ära" + imperative stem (same as present without -n): Ära mine! Ära unusta!'
          },
          {
            id: 'u5l3q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'Drink a lot of warm tea!',
            tts: 'Joo palju sooja teed!',
            answerTokens: ['Joo', 'palju', 'sooja', 'teed!'],
            distractors: ['jooma', 'soe', 'tee'],
            answer: 'Joo palju sooja teed!',
            altAnswers: ['Joo palju sooja teed'],
            tip: 'palju (a lot of) takes Partitive: soe tee → sooja teed.'
          },
          {
            id: 'u5l3q3',
            type: 'fill_blank',
            prompt: 'Give polite plural/formal advice (Teie)',
            source: '___ seda tabletti kaks korda päevas! (võtma, formal)',
            tts: 'Võtke seda tabletti kaks korda päevas!',
            options: ['Võta', 'Võtke', 'Võtate', 'Võtma'],
            answer: 'Võtke',
            tip: 'Formal/plural imperative adds -ge / -ke to the -da stem: võtta → Võtke! puhata → Puhake! juua → Jooge!'
          },
          {
            id: 'u5l3q4',
            type: 'match_pairs',
            prompt: 'Match the health advice phrases',
            pairs: [
              { et: 'Puhka kodus!', en: 'Rest at home!' },
              { et: 'Saa ruttu terveks!', en: 'Get well soon!' },
              { et: 'Ära külmeta!', en: 'Don’t catch a cold!' },
              { et: 'Võta rohtu!', en: 'Take medicine!' },
              { et: 'Helista arstile!', en: 'Call the doctor!' }
            ],
            tip: '"Saa ruttu terveks!" (or "Head paranemist!") is the warmest way to say "Get well soon!"'
          },
          {
            id: 'u5l3q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Sa peaksid täna kodus puhkama.',
            answerTokens: ['Sa', 'peaksid', 'täna', 'kodus', 'puhkama'],
            distractors: ['puhata', 'koju', 'pead'],
            answer: 'Sa peaksid täna kodus puhkama.',
            altAnswers: ['Sa peaksid puhkama täna kodus'],
            tip: 'peaksid (you should) is the conditional of pidama — softer than pead, and still takes -ma (puhkama)!'
          },
          {
            id: 'u5l3q6',
            type: 'type_answer',
            prompt: 'Type "Get well soon!" (3 words)',
            source: 'Your friend is sick. Wish them: Get well soon!',
            hint: 'Saa + ruttu + terveks',
            tts: 'Saa ruttu terveks!',
            answer: 'Saa ruttu terveks',
            altAnswers: ['Saa ruttu terveks!', 'Head paranemist', 'Head paranemist!'],
            tip: 'terve (healthy) → terveks (translative: into being healthy).'
          }
        ]
      },
      {
        id: 'u5l4',
        title: 'Unit 5 Boss Review',
        isBoss: true,
        xp: 25,
        exercises: [
          {
            id: 'u5l4q1',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'I feel much better today.',
            tts: 'Ma tunnen ennast täna palju paremini.',
            answerTokens: ['Ma', 'tunnen', 'ennast', 'täna', 'palju', 'paremini'],
            distractors: ['parem', 'halvasti', 'eile'],
            answer: 'Ma tunnen ennast täna palju paremini.',
            altAnswers: ['Täna ma tunnen ennast palju paremini', 'Ma tunnen täna ennast palju paremini'],
            tip: 'tundma ennast (to feel oneself) + adverb: hästi (well), halvasti (badly), paremini (better).'
          },
          {
            id: 'u5l4q2',
            type: 'multiple_choice',
            prompt: 'Choose the right form for negative plural command',
            source: 'Doctor to patient (formal Teie): "Do not worry!"',
            tts: 'Ärge muretsege!',
            options: ['Ära muretse!', 'Ärge muretsege!', 'Ei muretsege!', 'Ärge muretse!'],
            answer: 'Ärge muretsege!',
            tip: 'Formal/plural negative imperative uses Ärge + verb-ge/-ke: Ärge muretsege! (Don’t worry!).'
          },
          {
            id: 'u5l4q3',
            type: 'fill_blank',
            prompt: 'Complete the sentence',
            source: 'Ma tulin just arsti ___. (from the doctor’s)',
            tts: 'Ma tulin just arsti juurest.',
            options: ['juurde', 'juures', 'juurest', 'kõrvalt'],
            answer: 'juurest',
            tip: 'juurde (to) → juures (at) → juurest (from). All three take Genitive (arsti).'
          },
          {
            id: 'u5l4q4',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Mul on paha olla ja pea valutab.',
            answerTokens: ['Mul', 'on', 'paha', 'olla', 'ja', 'pea', 'valutab'],
            distractors: ['olema', 'valutavad', 'hea'],
            answer: 'Mul on paha olla ja pea valutab.',
            altAnswers: ['Mul on paha olla ja pea valutab'],
            tip: '"Mul on paha olla" uses the -da infinitive "olla" (from olema).'
          },
          {
            id: 'u5l4q5',
            type: 'type_answer',
            prompt: 'Translate "Don’t forget!" (2 words, informal)',
            source: 'Remind a friend: Don’t forget!',
            hint: 'Ära + unustama imperative',
            tts: 'Ära unusta!',
            answer: 'Ära unusta',
            altAnswers: ['Ära unusta!'],
            tip: 'unustama → ma unustan → imperative: Unusta! / Ära unusta!'
          }
        ]
      }
    ]
  }
];
