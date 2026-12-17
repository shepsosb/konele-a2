// Kõnele A2 — Curriculum Part 2 (Units 6–10)
// Authentic CEFR A2 Estonian curriculum

window.KONELE_UNITS_PART2 = [
  // =========================================================================
  // UNIT 6: Reisimine ja transport (-ga, -ni, -ta, -ks)
  // =========================================================================
  {
    id: 'u6',
    number: 6,
    title: 'Reisimine ja transport',
    subtitle: 'The "ni-na-ta-ga" Cases & Travel',
    icon: '🚆',
    color: '#06b6d4',
    accentDark: '#0891b2',
    guide: {
      summary: 'Estonian’s four super-handy cases — Comitative (-ga, with/by), Terminative (-ni, until/up to), Abessive (-ta, without), and Essive (-na, as) — all attach straight to the Genitive (II vorm)!',
      rules: [
        {
          heading: 'The "ni-na-ta-ga" Golden Rule',
          text: 'Adjectives BEFORE -ni, -na, -ta, -ga do NOT repeat the ending — they stay in plain Genitive (II vorm)!',
          examples: [
            ['kiire rongiga (NOT kiirega rongiga!)', 'by fast train'],
            ['hea sõbraga', 'with a good friend'],
            ['ilma suure kohvrita', 'without a big suitcase'],
            ['kella viieni / õhtuni', 'until five o’clock / until evening']
          ]
        },
        {
          heading: 'Translative (-ks) for planned duration ("for how long?")',
          text: 'Unlike ni-na-ta-ga, adjectives DO repeat -ks!',
          examples: [
            ['Sõidame Tartusse kaheks päevaks.', 'We are going to Tartu for two days.'],
            ['Broneerisin toa üheks ööks.', 'I booked a room for one night.']
          ]
        },
        {
          heading: 'Essential Estonian Travel Phrases',
          text: 'Useful on Elron trains, Lux Express buses, and Saaremaa ferries:',
          examples: [
            ['Üks edasi-tagasi pilet Tartusse, palun.', 'One round-trip ticket to Tartu, please.'],
            ['Millal rong väljub / saabub?', 'When does the train depart / arrive?'],
            ['Kuhu see buss sõidab?', 'Where does this bus go?']
          ]
        }
      ],
      pitfall: 'Don’t double-mark adjectives before -ga/-ta/-ni: say "hea sõbraga" and "uue autoga", NOT "heaga sõbraga"!'
    },
    lessons: [
      {
        id: 'u6l1',
        title: 'With & By (-ga Comitative)',
        xp: 15,
        exercises: [
          {
            id: 'u6l1q1',
            type: 'multiple_choice',
            prompt: 'How do you say "by train" in Estonian?',
            source: 'Ma sõidan nädalavahetusel Tartusse ___. (rong)',
            tts: 'Ma sõidan nädalavahetusel Tartusse rongiga.',
            options: ['rongis', 'rongiga', 'rongist', 'rongita'],
            answer: 'rongiga',
            tip: 'Transport uses Comitative -ga (Genitive + ga): rong → rongi + ga = rongiga, bussiga, lennukiga, jalgrattaga.'
          },
          {
            id: 'u6l1q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'I am traveling with a good friend.',
            tts: 'Ma reisin hea sõbraga.',
            answerTokens: ['Ma', 'reisin', 'hea', 'sõbraga'],
            distractors: ['heaga', 'sõber', 'sõbrata'],
            answer: 'Ma reisin hea sõbraga.',
            altAnswers: ['Ma reisin hea sõbraga'],
            tip: 'ni-na-ta-ga rule: "hea" stays in Genitive (hea), only the noun takes -ga (sõbraga)!'
          },
          {
            id: 'u6l1q3',
            type: 'match_pairs',
            prompt: 'Match the transport & travel words',
            pairs: [
              { et: 'lennukiga', en: 'by plane' },
              { et: 'laevaga', en: 'by ship / ferry' },
              { et: 'jalgrattaga', en: 'by bicycle' },
              { et: 'jalgsi', en: 'on foot' },
              { et: 'ühistranspordiga', en: 'by public transport' }
            ],
            tip: 'Exception to remember: "on foot" is a special adverb — "jalgsi" (or "jala"), no -ga needed!'
          },
          {
            id: 'u6l1q4',
            type: 'fill_blank',
            prompt: 'Remember the ni-na-ta-ga adjective rule!',
            source: 'Me sõitsime Pärnusse ___ ___. (uus auto)',
            tts: 'Me sõitsime Pärnusse uue autoga.',
            options: ['uus autoga', 'uue autoga', 'uuega autoga', 'uut autoga'],
            answer: 'uue autoga',
            tip: 'uus → Genitive uue, auto → autoga → uue autoga!'
          },
          {
            id: 'u6l1q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Ma lähen tööle trammiga.',
            answerTokens: ['Ma', 'lähen', 'tööle', 'trammiga'],
            distractors: ['tööl', 'trammis', 'bussiga'],
            answer: 'Ma lähen tööle trammiga.',
            altAnswers: ['Ma lähen trammiga tööle'],
            tip: 'tramm → Genitive trammi + ga = trammiga.'
          },
          {
            id: 'u6l1q6',
            type: 'type_answer',
            prompt: 'Type "with milk" (1 word)',
            source: 'Ma joon kohvi ___ (piim + with).',
            hint: 'Genitive of piim + ga',
            tts: 'Ma joon kohvi piimaga.',
            answer: 'piimaga',
            altAnswers: ['piimaga'],
            tip: 'piim → piima + ga = piimaga (with milk).'
          }
        ]
      },
      {
        id: 'u6l2',
        title: 'Until (-ni) & Without (-ta)',
        xp: 15,
        exercises: [
          {
            id: 'u6l2q1',
            type: 'multiple_choice',
            prompt: 'How do you say "coffee without sugar"?',
            source: 'Palun üks must kohv ___. (suhkur, without)',
            tts: 'Palun üks must kohv suhkruta.',
            options: ['suhkruga', 'suhkruta', 'suhkrust', 'suhkrul'],
            answer: 'suhkruta',
            tip: 'Abessive -ta means "without": suhkur → Genitive suhkru + ta = suhkruta! (You can also add "ilma": ilma suhkruta.)'
          },
          {
            id: 'u6l2q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'The shop is open until nine.',
            tts: 'Pood on lahti kella üheksani.',
            answerTokens: ['Pood', 'on', 'lahti', 'kella', 'üheksani'],
            distractors: ['kell', 'üheksa', 'kinni'],
            answer: 'Pood on lahti kella üheksani.',
            altAnswers: ['Pood on avatud kella üheksani'],
            tip: 'Terminative -ni = until / up to! Notice kella stays in Genitive, üheksa gets -ni: kella üheksani.'
          },
          {
            id: 'u6l2q3',
            type: 'match_pairs',
            prompt: 'Match these -ni and -ta expressions',
            pairs: [
              { et: 'õhtuni', en: 'until evening' },
              { et: 'hommikuni', en: 'until morning' },
              { et: 'jaamani', en: 'up to the station' },
              { et: 'ilma piletita', en: 'without a ticket' },
              { et: 'piimata', en: 'without milk' }
            ],
            tip: 'Both time ("õhtuni") and distance ("jaamani") use -ni!'
          },
          {
            id: 'u6l2q4',
            type: 'fill_blank',
            prompt: 'Complete "from Monday to Friday"',
            source: 'Muuseum on avatud esmaspäevast ___. (reede)',
            tts: 'Muuseum on avatud esmaspäevast reedeni.',
            options: ['reedel', 'reedeni', 'reedega', 'reedest'],
            answer: 'reedeni',
            tip: '"from X to Y" in Estonian is X-st Y-ni: esmaspäevast reedeni, kella üheksast viieni!'
          },
          {
            id: 'u6l2q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Buss sõidab kuni kesklinnani.',
            answerTokens: ['Buss', 'sõidab', 'kuni', 'kesklinnani'],
            distractors: ['kesklinnas', 'rong', 'ilma'],
            answer: 'Buss sõidab kuni kesklinnani.',
            altAnswers: ['Buss sõidab kuni kesklinnani'],
            tip: '"kuni" (optional helper word) reinforces -ni, just like "ilma" reinforces -ta!'
          },
          {
            id: 'u6l2q6',
            type: 'type_answer',
            prompt: 'Type "until tomorrow" (1 word)',
            source: 'See you tomorrow! Literally: ___ (homme + until)!',
            hint: 'Genitive of homme (homse) + ni',
            tts: 'Homseni!',
            answer: 'Homseni',
            altAnswers: ['Homseni!'],
            tip: '"Homseni!" is how Estonians cheerfully say "See you tomorrow!" (homme → homse + ni).'
          }
        ]
      },
      {
        id: 'u6l3',
        title: 'Tickets, Directions & Duration (-ks)',
        xp: 15,
        exercises: [
          {
            id: 'u6l3q1',
            type: 'multiple_choice',
            prompt: 'How do you say "for two days"?',
            source: 'Me sõidame Saaremaale ___ ___.',
            tts: 'Me sõidame Saaremaale kaheks päevaks.',
            options: ['kaks päeva', 'kaheks päevaks', 'kahel päeval', 'kahe päevaga'],
            answer: 'kaheks päevaks',
            tip: 'Intended duration ("for how long?") uses Translative -ks on BOTH number and noun: kaheks päevaks!'
          },
          {
            id: 'u6l3q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'When does the next train depart?',
            tts: 'Millal järgmine rong väljub?',
            answerTokens: ['Millal', 'järgmine', 'rong', 'väljub?'],
            distractors: ['saabub?', 'eelmine', 'buss'],
            answer: 'Millal järgmine rong väljub?',
            altAnswers: ['Millal väljub järgmine rong'],
            tip: 'väljuma (to depart) vs saabuma (to arrive) — essential at Balti jaam and Bussijaam!'
          },
          {
            id: 'u6l3q3',
            type: 'match_pairs',
            prompt: 'Match the directions & travel phrases',
            pairs: [
              { et: 'Minge otse edasi!', en: 'Go straight ahead!' },
              { et: 'Pöörake paremale!', en: 'Turn right!' },
              { et: 'Pöörake vasakule!', en: 'Turn left!' },
              { et: 'edasi-tagasi pilet', en: 'round-trip ticket' },
              { et: 'ühe otsa pilet', en: 'one-way ticket' }
            ],
            tip: 'paremale (to the right), vasakule (to the left), otse edasi (straight ahead).'
          },
          {
            id: 'u6l3q4',
            type: 'fill_blank',
            prompt: 'Complete the hotel booking',
            source: 'Soovin broneerida toa ___ ___. (one night)',
            tts: 'Soovin broneerida toa üheks ööks.',
            options: ['üks öö', 'üheks ööks', 'ühe ööga', 'ühel ööl'],
            answer: 'üheks ööks',
            tip: 'üks → üheks, öö → ööks: üheks ööks (for one night).'
          },
          {
            id: 'u6l3q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Vabandust, kus on bussijaam?',
            answerTokens: ['Vabandust,', 'kus', 'on', 'bussijaam?'],
            distractors: ['kuhu', 'rongijaam', 'lennujaam'],
            answer: 'Vabandust, kus on bussijaam?',
            altAnswers: ['Vabandust kus on bussijaam'],
            tip: 'jaam = station: bussijaam (bus station), rongijaam (train station), lennujaam (airport).'
          },
          {
            id: 'u6l3q6',
            type: 'type_answer',
            prompt: 'Type "for one week" (2 words)',
            source: 'Ma lähen puhkusele ___ ___ (üks nädal → for one week).',
            hint: 'Both words take -ks!',
            tts: 'Ma lähen puhkusele üheks nädalaks.',
            answer: 'üheks nädalaks',
            altAnswers: ['üheks nädalaks'],
            tip: 'üks → ühe + ks = üheks; nädal → nädala + ks = nädalaks.'
          }
        ]
      },
      {
        id: 'u6l4',
        title: 'Unit 6 Boss Review',
        isBoss: true,
        xp: 25,
        exercises: [
          {
            id: 'u6l4q1',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'I cannot travel without a passport.',
            tts: 'Ma ei saa reisida ilma passita.',
            answerTokens: ['Ma', 'ei', 'saa', 'reisida', 'ilma', 'passita'],
            distractors: ['reisima', 'passiga', 'pass'],
            answer: 'Ma ei saa reisida ilma passita.',
            altAnswers: ['Ma ei saa ilma passita reisida'],
            tip: 'Combines Unit 3 (ei saa + -da: reisida) and Unit 6 (ilma passita)!'
          },
          {
            id: 'u6l4q2',
            type: 'multiple_choice',
            prompt: 'Which sentence obeys the ni-na-ta-ga rule?',
            source: 'Choose the 100% correct sentence:',
            options: [
              'Sõitsin uuega bussiga.',
              'Sõitsin uue bussiga.',
              'Sõitsin uus bussiga.',
              'Sõitsin uut bussiga.'
            ],
            answer: 'Sõitsin uue bussiga.',
            tip: 'Adjective in Genitive (uue) + noun with -ga (bussiga).'
          },
          {
            id: 'u6l4q3',
            type: 'fill_blank',
            prompt: 'Complete the opening hours',
            source: 'Kohvik on avatud kella kaheksast kella ___. (kuus)',
            tts: 'Kohvik on avatud kella kaheksast kella kuueni.',
            options: ['kuus', 'kuueni', 'kuuega', 'kuuest'],
            answer: 'kuueni',
            tip: 'kuus → Genitive kuue + ni = kuueni (until six).'
          },
          {
            id: 'u6l4q4',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Rong saabub Tartusse kell viis.',
            answerTokens: ['Rong', 'saabub', 'Tartusse', 'kell', 'viis'],
            distractors: ['väljub', 'Tartus', 'buss'],
            answer: 'Rong saabub Tartusse kell viis.',
            altAnswers: ['Rong saabub Tartusse kell viis'],
            tip: 'saabuma (to arrive) takes Kuhu? (Tartusse).'
          },
          {
            id: 'u6l4q5',
            type: 'type_answer',
            prompt: 'Type "for three days" (2 words)',
            source: 'Nad tulid Tallinna ___ ___ (kolm päev → for three days).',
            hint: 'kolm → kolme + ks, päev → päeva + ks',
            tts: 'Nad tulid Tallinna kolmeks päevaks.',
            answer: 'kolmeks päevaks',
            altAnswers: ['kolmeks päevaks'],
            tip: 'kolmeks päevaks = for three days.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // UNIT 7: Töö, õppimine ja vaba aeg (Essive -na, Work & Daily Life)
  // =========================================================================
  {
    id: 'u7',
    number: 7,
    title: 'Töö ja vaba aeg',
    subtitle: 'Essive (-na), Work & Hobbies',
    icon: '💼',
    color: '#6366f1',
    accentDark: '#4f46e5',
    guide: {
      summary: 'At A2 you should be able to talk comfortably about your job, studies, workday schedule, emails, and free-time hobbies.',
      rules: [
        {
          heading: 'Essive (-na): "working AS a..."',
          text: 'Add -na to the Genitive (II vorm) to express your job role or capacity:',
          examples: [
            ['Ma töötan õpetajana.', 'I work as a teacher.'],
            ['Ta töötab programmeerijana.', 'S/he works as a programmer.'],
            ['Lapsena elasin maal.', 'As a child I lived in the countryside.']
          ]
        },
        {
          heading: 'Talking about Hobbies (tegelema + -ga)',
          text: '"tegelema" (to engage in / practice a hobby) ALWAYS pairs with Comitative -ga!',
          examples: [
            ['Ma tegelen spordiga / joogaga.', 'I do sports / yoga.'],
            ['Vabal ajal mängin kitarri.', 'In my free time I play guitar.']
          ]
        },
        {
          heading: 'Office & Schedule Essentials',
          text: 'Key everyday A2 phrases:',
          examples: [
            ['Mul on täna väga kiire.', 'I am very busy today.'],
            ['Koosolek algab kell kümme.', 'The meeting starts at ten.'],
            ['Saadan sulle e-kirja.', 'I will send you an email.']
          ]
        }
      ],
      pitfall: 'Notice how "mängima" takes Partitive for instruments/games (mängin kitarri, mängin jalgpalli), while "tegelema" takes -ga (tegelen muusikaga)!'
    },
    lessons: [
      {
        id: 'u7l1',
        title: 'Working As (-na Essive)',
        xp: 15,
        exercises: [
          {
            id: 'u7l1q1',
            type: 'multiple_choice',
            prompt: 'How do you say "I work as a teacher"?',
            source: 'Ma töötan koolis ___. (õpetaja)',
            tts: 'Ma töötan koolis õpetajana.',
            options: ['õpetaja', 'õpetajana', 'õpetajaga', 'õpetajaks'],
            answer: 'õpetajana',
            tip: 'töötama + -na (Essive) = to work as: õpetajana, arstina, kokana, insenerina.'
          },
          {
            id: 'u7l1q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'She works as a doctor in Tallinn.',
            tts: 'Ta töötab Tallinnas arstina.',
            answerTokens: ['Ta', 'töötab', 'Tallinnas', 'arstina'],
            distractors: ['arst', 'arstiga', 'Tallinna'],
            answer: 'Ta töötab Tallinnas arstina.',
            altAnswers: ['Ta töötab arstina Tallinnas'],
            tip: 'arst → Genitive arsti + na = arstina.'
          },
          {
            id: 'u7l1q3',
            type: 'match_pairs',
            prompt: 'Match the professions in Essive (-na)',
            pairs: [
              { et: 'programmeerijana', en: 'as a programmer' },
              { et: 'kokana', en: 'as a chef' },
              { et: 'müüjana', en: 'as a salesperson' },
              { et: 'õpilasena', en: 'as a student' },
              { et: 'lapsena', en: 'as a child' }
            ],
            tip: 'Essive -na works for both professions AND life stages (lapsena = as a child, noorena = when young)!'
          },
          {
            id: 'u7l1q4',
            type: 'fill_blank',
            prompt: 'Choose the right ending (ni-na-ta-ga rule!)',
            source: 'Ta alustas tööd ___ ___. (uus juht)',
            tts: 'Ta alustas tööd uue juhina.',
            options: ['uus juhina', 'uue juhina', 'uuena juhina', 'uut juhti'],
            answer: 'uue juhina',
            tip: 'Because -na is in ni-na-ta-ga, the adjective stays in Genitive: uue juhina (as the new manager)!'
          },
          {
            id: 'u7l1q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Lapsena ma elasin maal.',
            answerTokens: ['Lapsena', 'ma', 'elasin', 'maal'],
            distractors: ['laps', 'linnas', 'elan'],
            answer: 'Lapsena ma elasin maal.',
            altAnswers: ['Lapsena elasin ma maal', 'Ma elasin lapsena maal'],
            tip: 'laps → Genitive lapse + na = lapsena (as a child). maal = in the countryside.'
          },
          {
            id: 'u7l1q6',
            type: 'type_answer',
            prompt: 'Type "as a designer" (1 word)',
            source: 'Minu vend töötab ___ (disainer + as).',
            hint: 'Genitive disaineri + na',
            tts: 'Minu vend töötab disainerina.',
            answer: 'disainerina',
            altAnswers: ['disainerina'],
            tip: 'disainer → disaineri + na = disainerina.'
          }
        ]
      },
      {
        id: 'u7l2',
        title: 'Workday, Meetings & Emails',
        xp: 15,
        exercises: [
          {
            id: 'u7l2q1',
            type: 'multiple_choice',
            prompt: 'How do you say "I am very busy today"?',
            source: 'Vabandust, ___ täna väga ___.',
            tts: 'Vabandust, mul on täna väga kiire.',
            options: [
              'ma olen ... kiire',
              'mul on ... kiire',
              'ma teen ... kiire',
              'mul on ... hilja'
            ],
            answer: 'mul on ... kiire',
            tip: 'Idiomatic Estonian! "Mul on kiire" = I am busy / in a hurry (lit. On me is fast).'
          },
          {
            id: 'u7l2q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'The meeting starts at ten.',
            tts: 'Koosolek algab kell kümme.',
            answerTokens: ['Koosolek', 'algab', 'kell', 'kümme'],
            distractors: ['lõpeb', 'kella', 'kontor'],
            answer: 'Koosolek algab kell kümme.',
            altAnswers: ['Koosolek algab kell kümme'],
            tip: 'koosolek = meeting (lit. being-together!). algama = to start, lõppema = to end.'
          },
          {
            id: 'u7l2q3',
            type: 'match_pairs',
            prompt: 'Match the workplace words',
            pairs: [
              { et: 'kontor', en: 'office' },
              { et: 'kodukontor', en: 'home office / remote work' },
              { et: 'koosolek', en: 'meeting' },
              { et: 'puhkus', en: 'vacation / holiday' },
              { et: 'kolleeg', en: 'colleague' }
            ],
            tip: '"teen kodukontorit" or "töötan kodukontorist" is super common in modern Estonia!'
          },
          {
            id: 'u7l2q4',
            type: 'fill_blank',
            prompt: 'Complete the email sentence',
            source: 'Ma saadan ___ täna õhtul e-kirja. (sina → to you)',
            tts: 'Ma saadan sulle täna õhtul e-kirja.',
            options: ['sind', 'sulle', 'sul', 'sinuga'],
            answer: 'sulle',
            tip: 'saatma (to send) takes Allative -le (to whom): sulle (to you), talle (to him/her), teile (to you formal/pl).'
          },
          {
            id: 'u7l2q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Tööpäev lõpeb kell viis.',
            answerTokens: ['Tööpäev', 'lõpeb', 'kell', 'viis'],
            distractors: ['algab', 'koolipäev', 'kuus'],
            answer: 'Tööpäev lõpeb kell viis.',
            altAnswers: ['Tööpäev lõpeb kell viis'],
            tip: 'lõppema → ta lõpeb (pp → p weak grade in present tense!).'
          },
          {
            id: 'u7l2q6',
            type: 'type_answer',
            prompt: 'Type "I am busy" (3 words)',
            source: 'Translate: I am busy / in a hurry.',
            hint: 'Mul + on + kiire',
            tts: 'Mul on kiire.',
            answer: 'Mul on kiire',
            altAnswers: ['Mul on kiire.'],
            tip: 'One of the most useful everyday Estonian phrases: Mul on kiire!'
          }
        ]
      },
      {
        id: 'u7l3',
        title: 'Hobbies & Free Time',
        xp: 15,
        exercises: [
          {
            id: 'u7l3q1',
            type: 'multiple_choice',
            prompt: 'Which case does "tegelema" (to do/practice a hobby) require?',
            source: 'Vabal ajal ma tegelen ___. (sport)',
            tts: 'Vabal ajal ma tegelen spordiga.',
            options: ['sporti', 'spordiga', 'spordis', 'spordil'],
            answer: 'spordiga',
            tip: 'tegelema ALWAYS requires -ga (Comitative): tegelen spordiga, tegelen muusikaga, tegelen fotograafiaga!'
          },
          {
            id: 'u7l3q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'In my free time I play guitar.',
            tts: 'Vabal ajal mängin ma kitarri.',
            answerTokens: ['Vabal', 'ajal', 'mängin', 'ma', 'kitarri'],
            distractors: ['kitarr', 'tegelen', 'tööl'],
            answer: 'Vabal ajal mängin ma kitarri.',
            altAnswers: ['Vabal ajal ma mängin kitarri', 'Ma mängin vabal ajal kitarri'],
            tip: 'vabal ajal = in (my) free time (adessive -l). mängima + Partitive: kitarri, klaverit, tennist.'
          },
          {
            id: 'u7l3q3',
            type: 'match_pairs',
            prompt: 'Match the free-time activities',
            pairs: [
              { et: 'käin trennis', en: 'I go to the gym / practice' },
              { et: 'käin matkamas', en: 'I go hiking' },
              { et: 'küpsetan kooki', en: 'I bake a cake' },
              { et: 'käin kontserdil', en: 'I go to a concert' },
              { et: 'puhkan metsas', en: 'I relax in the forest' }
            ],
            tip: 'Notice "-mas" (in-essive of -ma): käin jooksmas, käin ujumas, käin matkamas!'
          },
          {
            id: 'u7l3q4',
            type: 'fill_blank',
            prompt: 'Choose the right verb',
            source: 'Kas sa ___ eesti keele kursusel?',
            tts: 'Kas sa käid eesti keele kursusel?',
            options: ['käid', 'lähed', 'teed', 'tuled'],
            answer: 'käid',
            tip: 'Regularly attending a class, gym, or job uses käima (+ kus?): käin kursusel, käin tööl, käin trennis.'
          },
          {
            id: 'u7l3q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Ma käin kaks korda nädalas ujumas.',
            answerTokens: ['Ma', 'käin', 'kaks', 'korda', 'nädalas', 'ujumas'],
            distractors: ['ujuma', 'päevas', 'kolm'],
            answer: 'Ma käin kaks korda nädalas ujumas.',
            altAnswers: ['Ma käin ujumas kaks korda nädalas'],
            tip: '"kaks korda nädalas" = twice a week. käima pairs with -mas (ujumas, jooksmas)!'
          },
          {
            id: 'u7l3q6',
            type: 'type_answer',
            prompt: 'Type "with music" after tegelen (1 word)',
            source: 'Minu sõber tegeleb ___ (muusika + -ga).',
            hint: 'muusika + ga',
            tts: 'Minu sõber tegeleb muusikaga.',
            answer: 'muusikaga',
            altAnswers: ['muusikaga'],
            tip: 'muusika → muusikaga.'
          }
        ]
      },
      {
        id: 'u7l4',
        title: 'Unit 7 Boss Review',
        isBoss: true,
        xp: 25,
        exercises: [
          {
            id: 'u7l4q1',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'Tomorrow I am working from the home office.',
            tts: 'Homme ma töötan kodukontorist.',
            answerTokens: ['Homme', 'ma', 'töötan', 'kodukontorist'],
            distractors: ['eile', 'töötasin', 'kontorisse'],
            answer: 'Homme ma töötan kodukontorist.',
            altAnswers: ['Homme töötan ma kodukontorist', 'Ma töötan homme kodukontorist'],
            tip: 'töötan kodukontorist (from the home office) or kodukontoris (in the home office).'
          },
          {
            id: 'u7l4q2',
            type: 'multiple_choice',
            prompt: 'Choose the correct combination',
            source: 'Kaks korda nädalas ma ___ jooksmas ja vabal ajal ___ joogaga.',
            tts: 'Kaks korda nädalas ma käin jooksmas ja vabal ajal tegelen joogaga.',
            options: [
              'lähen ... mängin',
              'käin ... tegelen',
              'käin ... mängin',
              'teen ... tegelen'
            ],
            answer: 'käin ... tegelen',
            tip: 'käin jooksmas (-mas) + tegelen joogaga (-ga) = 100% natural Estonian!'
          },
          {
            id: 'u7l4q3',
            type: 'fill_blank',
            prompt: 'Complete with the Essive (-na)',
            source: 'Pärast ülikooli tahab ta töötada ___. (insener)',
            tts: 'Pärast ülikooli tahab ta töötada insenerina.',
            options: ['insener', 'inseneri', 'insenerina', 'inseneriga'],
            answer: 'insenerina',
            tip: 'insener → Genitive inseneri + na = insenerina.'
          },
          {
            id: 'u7l4q4',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Vabandust, kas ma võin sulle hiljem helistada?',
            answerTokens: ['Vabandust,', 'kas', 'ma', 'võin', 'sulle', 'hiljem', 'helistada?'],
            distractors: ['helistama', 'sind', 'varem'],
            answer: 'Vabandust, kas ma võin sulle hiljem helistada?',
            altAnswers: ['Vabandust kas ma võin sulle hiljem helistada'],
            tip: 'helistama (to call) takes Allative -le (sulle, talle, arstile) + võin triggers -da (helistada)!'
          },
          {
            id: 'u7l4q5',
            type: 'type_answer',
            prompt: 'Type "twice a week" (3 words)',
            source: 'Ma käin trennis ___ ___ ___ (twice a week).',
            hint: 'kaks + korda + nädalas',
            tts: 'Ma käin trennis kaks korda nädalas.',
            answer: 'kaks korda nädalas',
            altAnswers: ['kaks korda nädalas'],
            tip: 'üks kord (once), kaks korda (twice), kolm korda (three times) + nädalas / päevas / kuus.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // UNIT 8: Võrdlemine ja arvamused (Comparatives, Superlatives & Opinions)
  // =========================================================================
  {
    id: 'u8',
    number: 8,
    title: 'Võrdlemine ja arvamused',
    subtitle: 'Comparatives, Superlatives & Opinions',
    icon: '⚖️',
    color: '#ec4899',
    accentDark: '#db2777',
    guide: {
      summary: 'Comparing cities, prices, weather, and sharing your opinion ("Minu arvates...", "Ma arvan, et...") is a huge step from A1 into A2 conversation!',
      rules: [
        {
          heading: 'Comparatives: Genitive (II vorm) + -m',
          text: 'Take the Genitive of an adjective and add -m. Watch out for two-syllable -a/-u stems that change to -e-, plus a few irregulars:',
          examples: [
            ['suur (suure) → suurem / ilus (ilusa) → ilusam', 'bigger / more beautiful'],
            ['pikk (pika) → pikem / külm (külma) → külmem', 'longer / colder (a → e!)'],
            ['hea → parem / väike → väiksem / lühike → lühem', 'better / smaller / shorter']
          ]
        },
        {
          heading: 'Comparing with "kui" (than)',
          text: 'Use "kui" to link two things being compared:',
          examples: [
            ['Tallinn on suurem kui Tartu.', 'Tallinn is bigger than Tartu.'],
            ['Rong on kiirem kui buss.', 'The train is faster than the bus.']
          ]
        },
        {
          heading: 'Superlative: "kõige" + comparative (or -im)',
          text: 'Putting "kõige" in front of ANY comparative makes the superlative — super reliable at A2!',
          examples: [
            ['kõige parem (or parim)', 'the best'],
            ['kõige suurem / kõige ilusam', 'the biggest / the most beautiful'],
            ['Minu arvates on suvi kõige parem aastaaeg.', 'In my opinion, summer is the best season.']
          ]
        }
      ],
      pitfall: 'In Estonian, NEVER use "rohkem + adjective" like English "more interesting"! Always add -m: "huvitavam" (NOT rohkem huvitav)!'
    },
    lessons: [
      {
        id: 'u8l1',
        title: 'Comparatives (-m & kui)',
        xp: 15,
        exercises: [
          {
            id: 'u8l1q1',
            type: 'multiple_choice',
            prompt: 'Complete the comparison',
            source: 'Tallinn on ___ kui Tartu. (suur)',
            tts: 'Tallinn on suurem kui Tartu.',
            options: ['suurim', 'suurem', 'rohkem suur', 'suure'],
            answer: 'suurem',
            tip: 'suur → Genitive suure + m = suurem (bigger). Use "kui" for "than".'
          },
          {
            id: 'u8l1q2',
            type: 'match_pairs',
            prompt: 'Match each adjective with its comparative',
            pairs: [
              { et: 'hea (good)', en: 'parem' },
              { et: 'väike (small)', en: 'väiksem' },
              { et: 'uus (new)', en: 'uuem' },
              { et: 'odav (cheap)', en: 'odavam' },
              { et: 'kallis (expensive)', en: 'kallim' }
            ],
            tip: 'Watch kallis → Genitive kalli + m = kallim (more expensive)!'
          },
          {
            id: 'u8l1q3',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'The train is faster than the bus.',
            tts: 'Rong on kiirem kui buss.',
            answerTokens: ['Rong', 'on', 'kiirem', 'kui', 'buss'],
            distractors: ['kiire', 'ja', 'väiksem'],
            answer: 'Rong on kiirem kui buss.',
            altAnswers: ['Rong on kiirem kui buss'],
            tip: 'kiire → kiirem (faster).'
          },
          {
            id: 'u8l1q4',
            type: 'fill_blank',
            prompt: 'Watch the a → e vowel shift!',
            source: 'Täna on ___ kui eile. (külm)',
            tts: 'Täna on külmem kui eile.',
            options: ['külmam', 'külmem', 'külmim', 'rohkem külm'],
            answer: 'külmem',
            tip: 'Short 2-syllable -a stems change a → e before -m: külm → külmem, pikk → pikem, vana → vanem, soe → soojem!'
          },
          {
            id: 'u8l1q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'See raamat on huvitavam kui film.',
            answerTokens: ['See', 'raamat', 'on', 'huvitavam', 'kui', 'film'],
            distractors: ['huvitav', 'rohkem', 'aga'],
            answer: 'See raamat on huvitavam kui film.',
            altAnswers: ['See raamat on huvitavam kui film'],
            tip: 'Even long adjectives take -m in Estonian: huvitav → huvitavam (more interesting)!'
          },
          {
            id: 'u8l1q6',
            type: 'type_answer',
            prompt: 'Type the comparative of "hea" (good)',
            source: 'Minu eesti keel on nüüd palju ___ (hea → better).',
            hint: 'Irregular comparative of hea',
            tts: 'Minu eesti keel on nüüd palju parem.',
            answer: 'parem',
            altAnswers: ['parem'],
            tip: 'hea → parem (better) → kõige parem / parim (best).'
          }
        ]
      },
      {
        id: 'u8l2',
        title: 'Superlatives (kõige ...)',
        xp: 15,
        exercises: [
          {
            id: 'u8l2q1',
            type: 'multiple_choice',
            prompt: 'How do you say "the biggest"?',
            source: 'Saaremaa on Eesti ___ saar.',
            tts: 'Saaremaa on Eesti kõige suurem saar.',
            options: ['kõige suur', 'kõige suurem', 'väga suurem', 'palju suur'],
            answer: 'kõige suurem',
            tip: 'Always pair "kõige" with the COMPARATIVE (-m): kõige suurem (or short form suurim)!'
          },
          {
            id: 'u8l2q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'This is the best café in town.',
            tts: 'See on linna kõige parem kohvik.',
            answerTokens: ['See', 'on', 'linna', 'kõige', 'parem', 'kohvik'],
            distractors: ['hea', 'linn', 'palju'],
            answer: 'See on linna kõige parem kohvik.',
            altAnswers: ['See on kõige parem kohvik linna', 'See on linna kõige parem kohvik'],
            tip: 'linna kõige parem kohvik = the town’s best café (linn → Genitive linna).'
          },
          {
            id: 'u8l2q3',
            type: 'match_pairs',
            prompt: 'Match the superlatives',
            pairs: [
              { et: 'kõige parem', en: 'the best' },
              { et: 'kõige uuem', en: 'the newest' },
              { et: 'kõige odavam', en: 'the cheapest' },
              { et: 'kõige raskem', en: 'the hardest / heaviest' },
              { et: 'kõige lihtsam', en: 'the easiest / simplest' }
            ],
            tip: 'kõige + comparative works on 100% of Estonian adjectives without needing to memorize short -im irregulars!'
          },
          {
            id: 'u8l2q4',
            type: 'fill_blank',
            prompt: 'Complete the superlative sentence',
            source: 'Juuli on tavaliselt aasta ___ ___ kuu. (soe)',
            tts: 'Juuli on tavaliselt aasta kõige soojem kuu.',
            options: ['kõige soe', 'kõige soojem', 'väga soojem', 'kõige sooja'],
            answer: 'kõige soojem',
            tip: 'soe → Genitive sooja → comparative soojem → superlative kõige soojem!'
          },
          {
            id: 'u8l2q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'See on kõige lihtsam lahendus.',
            answerTokens: ['See', 'on', 'kõige', 'lihtsam', 'lahendus'],
            distractors: ['lihtne', 'raskem', 'küsimus'],
            answer: 'See on kõige lihtsam lahendus.',
            altAnswers: ['See on kõige lihtsam lahendus'],
            tip: 'lihtne → Genitive lihtsa → lihtsam (simpler) → kõige lihtsam (the simplest).'
          },
          {
            id: 'u8l2q6',
            type: 'type_answer',
            prompt: 'Type "the cheapest" (2 words)',
            source: 'Milline pilet on ___ ___ (odav → the cheapest)?',
            hint: 'kõige + comparative of odav',
            tts: 'Milline pilet on kõige odavam?',
            answer: 'kõige odavam',
            altAnswers: ['kõige odavam', 'odavaim'],
            tip: 'odav → odavam → kõige odavam (or odavaim).'
          }
        ]
      },
      {
        id: 'u8l3',
        title: 'Expressing Opinions & Agreeing',
        xp: 15,
        exercises: [
          {
            id: 'u8l3q1',
            type: 'multiple_choice',
            prompt: 'How do you say "In my opinion..."?',
            source: '___ on Tartu väga hubane linn.',
            tts: 'Minu arvates on Tartu väga hubane linn.',
            options: ['Ma arvan', 'Minu arvates', 'Mulle meeldib', 'Ma olen nõus'],
            answer: 'Minu arvates',
            tip: '"Minu arvates" (in my opinion) is followed immediately by the verb ("on") — no comma or "et" needed!'
          },
          {
            id: 'u8l3q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'I think that Estonian is interesting.',
            tts: 'Ma arvan, et eesti keel on huvitav.',
            answerTokens: ['Ma', 'arvan,', 'et', 'eesti', 'keel', 'on', 'huvitav'],
            distractors: ['kui', 'sest', 'igav'],
            answer: 'Ma arvan, et eesti keel on huvitav.',
            altAnswers: ['Ma arvan et eesti keel on huvitav'],
            tip: 'In Estonian, ALWAYS put a comma before "et" (that): Ma arvan, et ...'
          },
          {
            id: 'u8l3q3',
            type: 'match_pairs',
            prompt: 'Match these A2 opinion phrases',
            pairs: [
              { et: 'Ma olen sinuga nõus.', en: 'I agree with you.' },
              { et: 'Ma ei ole nõus.', en: 'I disagree.' },
              { et: 'Mulle tundub, et...', en: 'It seems to me that...' },
              { et: 'Sul on õigus.', en: 'You are right.' },
              { et: 'See sõltub ilmast.', en: 'It depends on the weather.' }
            ],
            tip: '"sõltuma" (to depend on) takes -st (Elative): See sõltub ilmast / hinnast!'
          },
          {
            id: 'u8l3q4',
            type: 'fill_blank',
            prompt: 'Choose the right connector',
            source: 'Mulle tundub, ___ täna hakkab lund sadama.',
            tts: 'Mulle tundub, et täna hakkab lund sadama.',
            options: ['et', 'kui', 'sest', 'aga'],
            answer: 'et',
            tip: '"Mulle tundub, et..." = It seems to me that... ("lund sadama" = to snow).'
          },
          {
            id: 'u8l3q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Minu arvates on sul õigus.',
            answerTokens: ['Minu', 'arvates', 'on', 'sul', 'õigus'],
            distractors: ['ma', 'sa', 'vale'],
            answer: 'Minu arvates on sul õigus.',
            altAnswers: ['Minu arvates sul on õigus'],
            tip: 'õigus (right/justice): "Sul on õigus" = You are right!'
          },
          {
            id: 'u8l3q6',
            type: 'type_answer',
            prompt: 'Type "I agree" (3 words)',
            source: 'Your colleague makes a great point. You say: I agree.',
            hint: 'Ma + olen + nõus',
            tts: 'Ma olen nõus.',
            answer: 'Ma olen nõus',
            altAnswers: ['Ma olen nõus.', 'Olen nõus'],
            tip: 'nõus olema = to agree. With someone: "Ma olen sinuga nõus" (-ga).'
          }
        ]
      },
      {
        id: 'u8l4',
        title: 'Unit 8 Boss Review',
        isBoss: true,
        xp: 25,
        exercises: [
          {
            id: 'u8l4q1',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'In my opinion, summer is better than winter.',
            tts: 'Minu arvates on suvi parem kui talv.',
            answerTokens: ['Minu', 'arvates', 'on', 'suvi', 'parem', 'kui', 'talv'],
            distractors: ['hea', 'et', 'kevad'],
            answer: 'Minu arvates on suvi parem kui talv.',
            altAnswers: ['Minu arvates suvi on parem kui talv'],
            tip: 'Notice verb-second word order after "Minu arvates": Minu arvates ON suvi parem kui talv.'
          },
          {
            id: 'u8l4q2',
            type: 'multiple_choice',
            prompt: 'Spot the correct comparative of "lühike" (short)',
            source: 'Talvel on päevad ___ kui suvel.',
            tts: 'Talvel on päevad lühemad kui suvel.',
            options: ['lühikemad', 'lühemad', 'rohkem lühikesed', 'lühem'],
            answer: 'lühemad',
            tip: 'lühike → lühem (singular) → lühemad (plural, matching "päevad")!'
          },
          {
            id: 'u8l4q3',
            type: 'fill_blank',
            prompt: 'Complete the sentence',
            source: 'Kas me läheme randa? See sõltub ___. (ilm)',
            tts: 'See sõltub ilmast.',
            options: ['ilm', 'ilma', 'ilmast', 'ilmal'],
            answer: 'ilmast',
            tip: 'sõltuma + -st (Elative): sõltub ilmast (depends on the weather).'
          },
          {
            id: 'u8l4q4',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Ma arvan, et see korter on liiga kallis.',
            answerTokens: ['Ma', 'arvan,', 'et', 'see', 'korter', 'on', 'liiga', 'kallis'],
            distractors: ['kallim', 'odav', 'kui'],
            answer: 'Ma arvan, et see korter on liiga kallis.',
            altAnswers: ['Ma arvan et see korter on liiga kallis'],
            tip: 'liiga = too (excessively): liiga kallis, liiga külm, liiga kaugel.'
          },
          {
            id: 'u8l4q5',
            type: 'type_answer',
            prompt: 'Type the comparative of "pikk" (long/tall)',
            source: 'Minu vend on ___ (pikk → taller) kui mina.',
            hint: 'pikk (pika) → a shifts to e + m',
            tts: 'Minu vend on pikem kui mina.',
            answer: 'pikem',
            altAnswers: ['pikem'],
            tip: 'pikk → pikem (taller / longer).'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // UNIT 9: Unistused ja viisakus (Conditional Mood -ks)
  // =========================================================================
  {
    id: 'u9',
    number: 9,
    title: 'Unistused ja viisakus',
    subtitle: 'Conditional Mood (-ks) & Politeness',
    icon: '✨',
    color: '#a855f7',
    accentDark: '#9333ea',
    guide: {
      summary: 'The Estonian Conditional Mood (-ks) is your superpower for TWO things: sounding genuinely polite in shops/cafés ("Tahaksin...", "Kas te saaksite...") AND talking about dreams and "if..." situations ("Kui mul oleks...").',
      rules: [
        {
          heading: 'Forming Conditional: Present stem + -ks-',
          text: 'Take the present "ma" form, drop -n, and add -ksin, -ksid, -ks, -ksime, -ksite, -ksid:',
          examples: [
            ['tahan → ma tahaksin / ta tahaks', 'I would like / s/he would like'],
            ['soovin → ma sooviksin', 'I would wish / like'],
            ['olen → ma oleksin / see oleks tore!', 'I would be / that would be nice!'],
            ['lähen → ma läheksin / teen → ma teeksin', 'I would go / I would do']
          ]
        },
        {
          heading: 'Conditional Negation: ei + -ks (no person ending!)',
          text: 'Just like past negation, drop the personal ending after "ei":',
          examples: [
            ['Ma ei tahaks täna välja minna.', 'I wouldn’t want to go out today.'],
            ['See ei oleks hea mõte.', 'That wouldn’t be a good idea.']
          ]
        },
        {
          heading: 'Dreaming with "Kui..." (If...)',
          text: 'Use -ks in BOTH halves of an imaginary "if" sentence:',
          examples: [
            ['Kui mul oleks rohkem aega, reisiksin rohkem.', 'If I had more time, I would travel more.'],
            ['Mida sa teeksid, kui sa võidaksid loteriiga?', 'What would you do if you won the lottery?']
          ]
        }
      ],
      pitfall: 'In everyday spoken Estonian, people often drop -in/-id/-ime on -ks (saying "ma tahaks" instead of "ma tahaksin"), which is accepted in casual speech — but knowing the full forms ("tahaksin", "saaksite") is essential for A2 writing and polite formal Estonian!'
    },
    lessons: [
      {
        id: 'u9l1',
        title: 'Polite Requests (tahaksin, saaksite)',
        xp: 15,
        exercises: [
          {
            id: 'u9l1q1',
            type: 'multiple_choice',
            prompt: 'Make this café request extra polite!',
            source: 'Tere! Ma ___ ühe cappuccino, palun. (soovima)',
            tts: 'Tere! Ma sooviksin ühe cappuccino, palun.',
            options: ['soovin', 'sooviksin', 'soovisin', 'soovida'],
            answer: 'sooviksin',
            tip: 'soovima → ma sooviksin (I would like) is warm, natural, and very polite in Estonia.'
          },
          {
            id: 'u9l1q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian (formal Teie)',
            source: 'Could you please help me?',
            tts: 'Kas te saaksite mind aidata?',
            answerTokens: ['Kas', 'te', 'saaksite', 'mind', 'aidata?'],
            distractors: ['saate', 'aitama', 'sa'],
            answer: 'Kas te saaksite mind aidata?',
            altAnswers: ['Kas te saaksite mind aidata', 'Kas te võiksite mind aidata'],
            tip: 'saama → te saaksite (could you, formal/plural) + -da infinitive (aidata).'
          },
          {
            id: 'u9l1q3',
            type: 'match_pairs',
            prompt: 'Match present with polite conditional',
            pairs: [
              { et: 'ma tahan', en: 'ma tahaksin' },
              { et: 'ma saan', en: 'ma saaksin' },
              { et: 'te võite', en: 'te võiksite' },
              { et: 'see on tore', en: 'see oleks tore' },
              { et: 'me läheme', en: 'me läheksime' }
            ],
            tip: 'Present stem (drop -n) + -ksin / -ksite / -ks / -ksime. Super consistent pattern!'
          },
          {
            id: 'u9l1q4',
            type: 'fill_blank',
            prompt: 'Complete the polite question to a stranger',
            source: 'Vabandust, kas te ___ öelda, kus on raamatukogu? (võima)',
            tts: 'Vabandust, kas te võiksite öelda, kus on raamatukogu?',
            options: ['võiksin', 'võiksite', 'võisite', 'võid'],
            answer: 'võiksite',
            tip: 'For "te" (formal you / you plural), conditional ends in -ksite: võiksite, saaksite, tahaksite.'
          },
          {
            id: 'u9l1q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Ma tahaksin broneerida laua kahele.',
            answerTokens: ['Ma', 'tahaksin', 'broneerida', 'laua', 'kahele'],
            distractors: ['broneerima', 'laud', 'kolmele'],
            answer: 'Ma tahaksin broneerida laua kahele.',
            altAnswers: ['Ma tahaksin laua kahele broneerida'],
            tip: 'laua kahele = a table for two (kahele = Allative of kaks!).'
          },
          {
            id: 'u9l1q6',
            type: 'type_answer',
            prompt: 'Type "That would be nice!" (3 words)',
            source: 'Friend invites you to sauna. Reply: That would be nice!',
            hint: 'See + oleks + tore',
            tts: 'See oleks tore!',
            answer: 'See oleks tore',
            altAnswers: ['See oleks tore!'],
            tip: 'olema → oleks (would be). "See oleks tore!" / "See oleks super!"'
          }
        ]
      },
      {
        id: 'u9l2',
        title: 'Dreams & "If..." (Kui mul oleks...)',
        xp: 15,
        exercises: [
          {
            id: 'u9l2q1',
            type: 'multiple_choice',
            prompt: 'Complete the dream sentence',
            source: 'Kui mul ___ rohkem aega, õpiksin ma klaverit.',
            tts: 'Kui mul oleks rohkem aega, õpiksin ma klaverit.',
            options: ['on', 'oli', 'oleks', 'olema'],
            answer: 'oleks',
            tip: 'In imaginary "if" clauses, Estonian uses conditional -ks in BOTH clauses: Kui mul OLEKS..., ÕPIKSIN ma...'
          },
          {
            id: 'u9l2q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'I would like to live by the sea.',
            tts: 'Ma tahaksin elada mere ääres.',
            answerTokens: ['Ma', 'tahaksin', 'elada', 'mere', 'ääres'],
            distractors: ['elama', 'meri', 'metsas'],
            answer: 'Ma tahaksin elada mere ääres.',
            altAnswers: ['Ma tahaksin mere ääres elada'],
            tip: 'meri → Genitive mere + ääres (by/at the edge of) = by the sea!'
          },
          {
            id: 'u9l2q3',
            type: 'fill_blank',
            prompt: 'Pick the negative conditional (no person ending!)',
            source: 'Ma ___ ___ talvel külmas vees ujuda. (tahtma, neg)',
            tts: 'Ma ei tahaks talvel külmas vees ujuda.',
            options: ['ei tahaksin', 'ei tahaks', 'ei taha', 'ei tahtnud'],
            answer: 'ei tahaks',
            tip: 'Negative conditional drops -in/-id/-ime: ma ei tahaks, me ei tahaks, nad ei tahaks.'
          },
          {
            id: 'u9l2q4',
            type: 'match_pairs',
            prompt: 'Match the "would" verbs',
            pairs: [
              { et: 'ma reisiksin', en: 'I would travel' },
              { et: 'ma ostaksin', en: 'I would buy' },
              { et: 'ma teeksin', en: 'I would do / make' },
              { et: 'ma ei läheks', en: 'I would not go' },
              { et: 'ta tuleks', en: 's/he would come' }
            ],
            tip: 'Notice tegema → teen → teeksin (double ee!).'
          },
          {
            id: 'u9l2q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Mida sa teeksid, kui sul oleks vaba päev?',
            answerTokens: ['Mida', 'sa', 'teeksid,', 'kui', 'sul', 'oleks', 'vaba', 'päev?'],
            distractors: ['teed', 'on', 'tööpäev'],
            answer: 'Mida sa teeksid, kui sul oleks vaba päev?',
            altAnswers: ['Mida sa teeksid kui sul oleks vaba päev'],
            tip: 'Always place a comma before "kui" when it starts a subordinate clause!'
          },
          {
            id: 'u9l2q6',
            type: 'type_answer',
            prompt: 'Type "I would go" (2 words)',
            source: 'Kui ilm oleks soe, ___ ___ (minema) randa.',
            hint: 'ma + lähen stem + -ksin',
            tts: 'Kui ilm oleks soe, ma läheksin randa.',
            answer: 'ma läheksin',
            altAnswers: ['läheksin ma', 'ma läheks', 'läheks ma'],
            tip: 'minema → lähen → ma läheksin (I would go).'
          }
        ]
      },
      {
        id: 'u9l3',
        title: 'Polite Suggestions & Invitations',
        xp: 15,
        exercises: [
          {
            id: 'u9l3q1',
            type: 'multiple_choice',
            prompt: 'How do you gently suggest "We could go to the cinema"?',
            source: 'Me ___ täna õhtul kinno minna.',
            tts: 'Me võiksime täna õhtul kinno minna.',
            options: ['peame', 'võiksime', 'läksime', 'tahtsime'],
            answer: 'võiksime',
            tip: 'me võiksime + -da (we could...) is the nicest way to propose plans to friends!'
          },
          {
            id: 'u9l3q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'Would you like a cup of coffee?',
            tts: 'Kas sa sooviksid tassi kohvi?',
            answerTokens: ['Kas', 'sa', 'sooviksid', 'tassi', 'kohvi?'],
            distractors: ['soovid', 'tass', 'teed?'],
            answer: 'Kas sa sooviksid tassi kohvi?',
            altAnswers: ['Kas sa sooviksid tassi kohvi', 'Kas sa tahaksid tassi kohvi'],
            tip: 'tassi kohvi = a cup of coffee.'
          },
          {
            id: 'u9l3q3',
            type: 'fill_blank',
            prompt: 'Complete the polite decline',
            source: 'Aitäh kutse eest, aga kahjuks ma ei ___ tulla. (saama, cond)',
            tts: 'Aitäh kutse eest, aga kahjuks ma ei saaks tulla.',
            options: ['saaksin', 'saaks', 'sain', 'saanud'],
            answer: 'saaks',
            tip: 'After "ei", conditional has no personal ending: ma ei saaks (I wouldn’t be able to).'
          },
          {
            id: 'u9l3q4',
            type: 'match_pairs',
            prompt: 'Match social invitation phrases',
            pairs: [
              { et: 'Aitäh kutse eest!', en: 'Thanks for the invitation!' },
              { et: 'Kahjuks ei saa.', en: 'Unfortunately I can’t.' },
              { et: 'Hea meelega!', en: 'Gladly / With pleasure!' },
              { et: 'Kas sul on aega?', en: 'Do you have time?' },
              { et: 'Millal sulle sobib?', en: 'When suits you?' }
            ],
            tip: '"Hea meelega!" (with a good mind = gladly!) and "Millal sulle sobib?" are daily Estonian staples.'
          },
          {
            id: 'u9l3q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Tuleksin hea meelega sinu sünnipäevale.',
            answerTokens: ['Tuleksin', 'hea', 'meelega', 'sinu', 'sünnipäevale'],
            distractors: ['tulen', 'kahjuks', 'sünnipäeval'],
            answer: 'Tuleksin hea meelega sinu sünnipäevale.',
            altAnswers: ['Ma tuleksin hea meelega sinu sünnipäevale'],
            tip: 'sünnipäev → sünnipäevale (to the birthday party, Allative -le).'
          },
          {
            id: 'u9l3q6',
            type: 'type_answer',
            prompt: 'Type "With pleasure / Gladly!" (2 words)',
            source: 'Kas sa tahaksid kohvi? Reply warmly: Gladly!',
            hint: 'Hea + meel (-ga)',
            tts: 'Hea meelega!',
            answer: 'Hea meelega',
            altAnswers: ['Hea meelega!'],
            tip: 'meel → meele + ga = meelega (hea meelega = gladly).'
          }
        ]
      },
      {
        id: 'u9l4',
        title: 'Unit 9 Boss Review',
        isBoss: true,
        xp: 25,
        exercises: [
          {
            id: 'u9l4q1',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'If it were warm, we would go swimming.',
            tts: 'Kui oleks soe, läheksime ujuma.',
            answerTokens: ['Kui', 'oleks', 'soe,', 'läheksime', 'ujuma'],
            distractors: ['on', 'ujuda', 'külm'],
            answer: 'Kui oleks soe, läheksime ujuma.',
            altAnswers: ['Kui oleks soe läheksime ujuma', 'Kui ilm oleks soe, läheksime ujuma'],
            tip: 'Notice how conditional (-ks) + movement (-ma: ujuma) work seamlessly together!'
          },
          {
            id: 'u9l4q2',
            type: 'multiple_choice',
            prompt: 'Which negative conditional sentence is correct?',
            source: 'Choose the right sentence:',
            options: [
              'Ma ei oleksin nii kindel.',
              'Ma ei oleks nii kindel.',
              'Ma ei olnud nii kindel.',
              'Ma oleks ei kindel.'
            ],
            answer: 'Ma ei oleks nii kindel.',
            tip: '"Ma ei oleks nii kindel" = I wouldn’t be so sure. No -in after ei!'
          },
          {
            id: 'u9l4q3',
            type: 'fill_blank',
            prompt: 'Complete the polite question',
            source: 'Kas te ___ aknale lähemale istuda? (soovima)',
            tts: 'Kas te sooviksite aknale lähemale istuda?',
            options: ['sooviksin', 'sooviksite', 'soovite', 'sooviks'],
            answer: 'sooviksite',
            tip: 'te + soovima conditional = sooviksite.'
          },
          {
            id: 'u9l4q4',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Millal sulle järgmisel nädalal sobib?',
            answerTokens: ['Millal', 'sulle', 'järgmisel', 'nädalal', 'sobib?'],
            distractors: ['eelmisel', 'sa', 'meeldib'],
            answer: 'Millal sulle järgmisel nädalal sobib?',
            altAnswers: ['Millal sulle järgmisel nädalal sobib'],
            tip: 'järgmisel nädalal = next week (vs eelmisel nädalal = last week).'
          },
          {
            id: 'u9l4q5',
            type: 'type_answer',
            prompt: 'Type "I wouldn’t want" (3 words)',
            source: 'Translate: I wouldn’t want (e.g. to wait).',
            hint: 'Ma + ei + tahaks',
            tts: 'Ma ei tahaks.',
            answer: 'Ma ei tahaks',
            altAnswers: ['Ma ei tahaks.', 'Ei tahaks'],
            tip: 'tahtma negative conditional: ma ei tahaks.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // UNIT 10: Elukogemused ja eesti elu (Present Perfect & Conjunctions)
  // =========================================================================
  {
    id: 'u10',
    number: 10,
    title: 'Elukogemused ja eesti elu',
    subtitle: 'Present Perfect (Täisminevik) & Culture',
    icon: '🇪🇪',
    color: '#0ea5e9',
    accentDark: '#0284c7',
    guide: {
      summary: 'Welcome to the capstone A2 unit! Combine everything you know with Present Perfect (täisminevik — "I have visited...") and A2 connectors (sest, kuigi, aga, sellepärast et) to hold rich conversations about life and Estonian culture.',
      rules: [
        {
          heading: 'Present Perfect (Täisminevik): olen + -nud',
          text: 'Use "olema" (present) + the exact same -nud participle you already learned in Unit 1!',
          examples: [
            ['Ma olen käinud Saaremaal.', 'I have been to Saaremaa.'],
            ['Kas sa oled kunagi söönud kama?', 'Have you ever eaten kama?'],
            ['Ma ei ole veel seda filmi näinud.', 'I have not seen this movie yet.']
          ]
        },
        {
          heading: 'Key A2 Conjunctions (Don’t forget commas!)',
          text: 'Connect simple A1 sentences into flowing A2 thoughts:',
          examples: [
            ['sest (because): Jään koju, sest sajab vihma.', 'I’m staying home because it’s raining.'],
            ['kuigi (although): Läksime jalutama, kuigi oli külm.', 'We went for a walk although it was cold.'],
            ['aga (but) / niisiis (so)', 'always preceded by a comma in Estonian!']
          ]
        },
        {
          heading: 'Estonian Seasons & Traditions',
          text: 'Cultural vocabulary every A2 learner in Estonia loves:',
          examples: [
            ['jaanipäev (Midsummer) & jaanituli (bonfire)', 'June 23–24, shortest night of the year'],
            ['verivorst ja piparkoogid', 'blood sausage & gingerbread at Christmas (jõulud)'],
            ['laulupidu (Song Festival) & raba (bog)', 'iconic Estonian experiences']
          ]
        }
      ],
      pitfall: 'In Estonian, "Ma olen siin elanud kaks aastat" uses Present Perfect (olen elanud) for something that started in the past and is STILL true now — just like English "I have lived here for two years"!'
    },
    lessons: [
      {
        id: 'u10l1',
        title: 'Have You Ever...? (Täisminevik)',
        xp: 15,
        exercises: [
          {
            id: 'u10l1q1',
            type: 'multiple_choice',
            prompt: 'Complete the Present Perfect sentence',
            source: 'Kas sa oled kunagi Saaremaal ___? (käima)',
            tts: 'Kas sa oled kunagi Saaremaal käinud?',
            options: ['käisid', 'käinud', 'käima', 'käid'],
            answer: 'käinud',
            tip: 'Present Perfect = olema (olen, oled, on...) + -nud participle: oled käinud (have you been).'
          },
          {
            id: 'u10l1q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'I have lived in Estonia for two years.',
            tts: 'Ma olen elanud Eestis kaks aastat.',
            answerTokens: ['Ma', 'olen', 'elanud', 'Eestis', 'kaks', 'aastat'],
            distractors: ['elasin', 'aasta', 'Eestisse'],
            answer: 'Ma olen elanud Eestis kaks aastat.',
            altAnswers: ['Ma olen Eestis elanud kaks aastat', 'Ma olen kaks aastat Eestis elanud'],
            tip: 'olen elanud = have lived. Numbers 2+ take singular partitive: kaks aastat.'
          },
          {
            id: 'u10l1q3',
            type: 'fill_blank',
            prompt: 'Form the negative Present Perfect ("not yet")',
            source: 'Ma ___ veel seda raamatut ___. (lugema)',
            tts: 'Ma ei ole veel seda raamatut lugenud.',
            options: ['ei ole ... lugenud', 'ei ... lugesin', 'olen ... ei lugenud', 'ei ole ... lugema'],
            answer: 'ei ole ... lugenud',
            tip: 'Negative Present Perfect = ei ole + -nud (or pole + -nud): ma ei ole veel lugenud.'
          },
          {
            id: 'u10l1q4',
            type: 'match_pairs',
            prompt: 'Match each verb with its -nud participle',
            pairs: [
              { et: 'tegema', en: 'teinud' },
              { et: 'nägema', en: 'näinud' },
              { et: 'minema', en: 'läinud' },
              { et: 'tulema', en: 'tulnud' },
              { et: 'sööma', en: 'söönud' }
            ],
            tip: 'The exact same -nud forms you learned for past negation power the entire Present Perfect tense!'
          },
          {
            id: 'u10l1q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Me oleme juba õhtust söönud.',
            answerTokens: ['Me', 'oleme', 'juba', 'õhtust', 'söönud'],
            distractors: ['sõime', 'veel', 'hommikust'],
            answer: 'Me oleme juba õhtust söönud.',
            altAnswers: ['Me oleme õhtust juba söönud'],
            tip: '"õhtust sööma" = to eat dinner, "lõunat sööma" = to eat lunch, "hommikust sööma" = to eat breakfast.'
          },
          {
            id: 'u10l1q6',
            type: 'type_answer',
            prompt: 'Type the -nud participle of "proovima"',
            source: 'Kas sa oled kunagi kama ___ (proovima)?',
            hint: 'Drop -ma, add -nud',
            tts: 'Kas sa oled kunagi kama proovinud?',
            answer: 'proovinud',
            altAnswers: ['proovinud'],
            tip: 'proovima → proovinud. Kama is a classic Estonian roasted grain flour mixed with kefir or yogurt!'
          }
        ]
      },
      {
        id: 'u10l2',
        title: 'Connecting Ideas (sest, kuigi, aga)',
        xp: 15,
        exercises: [
          {
            id: 'u10l2q1',
            type: 'multiple_choice',
            prompt: 'Choose the connector meaning "because"',
            source: 'Ma jään täna koju, ___ ma olen väsinud.',
            tts: 'Ma jään täna koju, sest ma olen väsinud.',
            options: ['aga', 'sest', 'kuigi', 'või'],
            answer: 'sest',
            tip: 'sest = because (always with a comma before it!). "sellepärast et" also means because.'
          },
          {
            id: 'u10l2q2',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'We went walking, although it was cold.',
            tts: 'Me läksime jalutama, kuigi oli külm.',
            answerTokens: ['Me', 'läksime', 'jalutama,', 'kuigi', 'oli', 'külm'],
            distractors: ['sest', 'soe', 'jalutada'],
            answer: 'Me läksime jalutama, kuigi oli külm.',
            altAnswers: ['Me läksime jalutama kuigi oli külm'],
            tip: 'kuigi = although / even though. Great A2 connector for nuanced sentences!'
          },
          {
            id: 'u10l2q3',
            type: 'match_pairs',
            prompt: 'Match the Estonian conjunctions',
            pairs: [
              { et: 'sest', en: 'because' },
              { et: 'kuigi', en: 'although' },
              { et: 'aga', en: 'but' },
              { et: 'et', en: 'that' },
              { et: 'niisiis', en: 'so / therefore' }
            ],
            tip: 'Estonian punctuation rule: always put a comma before sest, kuigi, aga, et!'
          },
          {
            id: 'u10l2q4',
            type: 'fill_blank',
            prompt: 'Choose the right connector',
            source: 'Ilm oli vihmane, ___ meil oli ikkagi tore päev.',
            tts: 'Ilm oli vihmane, aga meil oli ikkagi tore päev.',
            options: ['sest', 'aga', 'et', 'kui'],
            answer: 'aga',
            tip: '"ikkagi" = still / nevertheless — pairs naturally with "aga" (but) or "kuigi" (although).'
          },
          {
            id: 'u10l2q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Ta õpib eesti keelt, sest ta elab Tallinnas.',
            answerTokens: ['Ta', 'õpib', 'eesti', 'keelt,', 'sest', 'ta', 'elab', 'Tallinnas'],
            distractors: ['kuigi', 'keel', 'Tartus'],
            answer: 'Ta õpib eesti keelt, sest ta elab Tallinnas.',
            altAnswers: ['Ta õpib eesti keelt sest ta elab Tallinnas'],
            tip: 'õppima + Partitive: õpib eesti keelt.'
          },
          {
            id: 'u10l2q6',
            type: 'type_answer',
            prompt: 'Type the Estonian word for "although"',
            source: 'Ma läksin tööle, ___ (although) mul oli nohu.',
            hint: '5 letters, starts with k',
            tts: 'Ma läksin tööle, kuigi mul oli nohu.',
            answer: 'kuigi',
            altAnswers: ['kuigi'],
            tip: 'kuigi = although.'
          }
        ]
      },
      {
        id: 'u10l3',
        title: 'Estonian Seasons & Traditions',
        xp: 15,
        exercises: [
          {
            id: 'u10l3q1',
            type: 'multiple_choice',
            prompt: 'What Estonian holiday is celebrated on June 23–24 with bonfires?',
            source: 'Juunis tähistatakse Eestis ___.',
            tts: 'Juunis tähistatakse Eestis jaanipäeva.',
            options: ['jõule', 'jaanipäeva', 'vastlapäeva', 'sünnipäeva'],
            answer: 'jaanipäeva',
            tip: 'jaanipäev (Midsummer Day) & jaanituli (bonfire) is Estonia’s biggest summer celebration!'
          },
          {
            id: 'u10l3q2',
            type: 'match_pairs',
            prompt: 'Match Estonian cultural treasures',
            pairs: [
              { et: 'jaanipäev', en: 'Midsummer' },
              { et: 'jõulud', en: 'Christmas' },
              { et: 'laulupidu', en: 'Song Festival' },
              { et: 'raba', en: 'bog / peatland' },
              { et: 'piparkoogid', en: 'gingerbread cookies' }
            ],
            tip: 'Going for a wooden boardwalk hike in a raba (bog) is one of Estonia’s favorite weekend activities!'
          },
          {
            id: 'u10l3q3',
            type: 'word_bank',
            prompt: 'Translate into Estonian',
            source: 'We have never been to the Song Festival.',
            tts: 'Me ei ole kunagi laulupeol käinud.',
            answerTokens: ['Me', 'ei', 'ole', 'kunagi', 'laulupeol', 'käinud'],
            distractors: ['alati', 'laulupidu', 'käisime'],
            answer: 'Me ei ole kunagi laulupeol käinud.',
            altAnswers: ['Me pole kunagi laulupeol käinud', 'Me ei ole laulupeol kunagi käinud'],
            tip: 'ei ole kunagi = have never! Events use -l (Adessive): laulupeol, kontserdil, peol.'
          },
          {
            id: 'u10l3q4',
            type: 'fill_blank',
            prompt: 'Complete the winter weather sentence',
            source: 'Eestis on talvel tihti lumi maas ja väljas on ___.',
            tts: 'Eestis on talvel tihti lumi maas ja väljas on miinuskraadid.',
            options: ['miinuskraadid', 'kuumalaine', 'jaanituli', 'rand'],
            answer: 'miinuskraadid',
            tip: 'lumi on maas = snow is on the ground; miinuskraadid = sub-zero temperatures.'
          },
          {
            id: 'u10l3q5',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Sügisel me käime metsas seenel.',
            answerTokens: ['Sügisel', 'me', 'käime', 'metsas', 'seenel'],
            distractors: ['talvel', 'metsa', 'seened'],
            answer: 'Sügisel me käime metsas seenel.',
            altAnswers: ['Sügisel käime me metsas seenel', 'Me käime sügisel metsas seenel'],
            tip: 'Classic Estonian idiom: "seenel käima" (to go mushroom picking) and "marjul käima" (berry picking)!'
          },
          {
            id: 'u10l3q6',
            type: 'type_answer',
            prompt: 'Type "Happy New Year!" in Estonian (3 words)',
            source: 'Translate: Happy New Year!',
            hint: 'Head + uut + aastat',
            tts: 'Head uut aastat!',
            answer: 'Head uut aastat',
            altAnswers: ['Head uut aastat!'],
            tip: 'Estonian greetings & wishes use Partitive: Head uut aastat! Häid jõule! Head päeva!'
          }
        ]
      },
      {
        id: 'u10l4',
        title: 'A2 Final Graduation Boss',
        isBoss: true,
        xp: 35,
        exercises: [
          {
            id: 'u10l4q1',
            type: 'word_bank',
            prompt: 'Final Challenge — Translate into Estonian',
            source: 'I have studied Estonian, because I want to speak better.',
            tts: 'Ma olen õppinud eesti keelt, sest ma tahan paremini rääkida.',
            answerTokens: ['Ma', 'olen', 'õppinud', 'eesti', 'keelt,', 'sest', 'ma', 'tahan', 'paremini', 'rääkida'],
            distractors: ['rääkima', 'parem', 'kuigi'],
            answer: 'Ma olen õppinud eesti keelt, sest ma tahan paremini rääkida.',
            altAnswers: ['Ma olen eesti keelt õppinud sest ma tahan paremini rääkida', 'Ma olen õppinud eesti keelt sest ma tahan paremini rääkida'],
            tip: 'Bravo! You combined Present Perfect (olen õppinud), conjunction (sest), -da infinitive (tahan rääkida), and comparative adverb (paremini)!'
          },
          {
            id: 'u10l4q2',
            type: 'multiple_choice',
            prompt: 'Pick the sentence with zero grammar mistakes',
            source: 'Which sentence is 100% authentic A2 Estonian?',
            options: [
              'Kui mul oleks vaba aeg, ma läheksin poodis.',
              'Kui mul oleks rohkem aega, läheksin ma rappa jalutama.',
              'Ma ei läksin eile arsti juurde, sest ma olin haige.',
              'Ta oskab väga hästi eesti keelt rääkima.'
            ],
            answer: 'Kui mul oleks rohkem aega, läheksin ma rappa jalutama.',
            tip: 'raba → rappa (short illative: into the bog!) + conditional (oleks / läheksin) + movement -ma (jalutama)!'
          },
          {
            id: 'u10l4q3',
            type: 'fill_blank',
            prompt: 'Complete the A2 conversation',
            source: 'Kas sa oled kunagi talvel ___ käinud? (saun)',
            tts: 'Kas sa oled kunagi talvel saunas käinud?',
            options: ['sauna', 'saunas', 'saunast', 'saunaga'],
            answer: 'saunas',
            tip: 'käima always takes static location (kus?): saunas käinud, Tartus käinud, kontserdil käinud!'
          },
          {
            id: 'u10l4q4',
            type: 'listening',
            prompt: 'Listen and build the sentence',
            tts: 'Eesti keel on ilus, kuigi grammatika on vahel raske.',
            answerTokens: ['Eesti', 'keel', 'on', 'ilus,', 'kuigi', 'grammatika', 'on', 'vahel', 'raske'],
            distractors: ['sest', 'lihtne', 'alati'],
            answer: 'Eesti keel on ilus, kuigi grammatika on vahel raske.',
            altAnswers: ['Eesti keel on ilus kuigi grammatika on vahel raske'],
            tip: 'vahel = sometimes (also "between" as a postposition!).'
          },
          {
            id: 'u10l4q5',
            type: 'type_answer',
            prompt: 'Final Translation: "I have never been there."',
            source: 'Translate: I have never been there. (Hint: seal)',
            hint: 'Ma ei ole kunagi seal käinud',
            tts: 'Ma ei ole kunagi seal käinud.',
            answer: 'Ma ei ole kunagi seal käinud',
            altAnswers: ['Ma ei ole kunagi seal käinud.', 'Ma pole kunagi seal käinud', 'Ma pole kunagi seal käinud.', 'Ma ei ole seal kunagi käinud'],
            tip: 'Palju õnne! You just conquered the full A2 Estonian learning path!'
          }
        ]
      }
    ]
  }
];
