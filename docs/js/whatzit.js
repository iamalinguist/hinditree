/*
 * Hindi Lab, Whatzit? tab: a sequence of research questions on Hindi
 * syntax. Each station gives competing hypotheses, the Hindi evidence that
 * decides between them, how the argument goes, readings, and what HindiTree
 * can do for it. The reader's status and positions are kept with the Lab
 * data (in this browser, and in Export Lab).
 *
 * References are given as author, year and title so they can be found. Check
 * each one before citing it.
 */
(function (HT) {
  'use strict';
  const { esc } = HT.util;

  const PHASES = [
    { id: 'units', name: 'Foundations', hi: 'आधार', blurb: 'What are the units?' },
    { id: 'marking', name: 'Case and agreement', hi: 'कारक-चिह्न और अन्विति', blurb: 'How are arguments marked?' },
    { id: 'clause', name: 'Predicate and clause', hi: 'विधेय और उपवाक्य', blurb: 'How is the clause built?' },
    { id: 'method', name: 'Method and synthesis', hi: 'पद्धति और संश्लेषण', blurb: 'How sure are we, and what does it add up to?' },
  ];


  const STATIONS = [
    {
      id: 'categories', phase: 'units', title: 'Word categories', hi: 'शब्द-भेद',
      question: 'Are यह, वह, ये, वे one category or two? More generally: are Hindi word classes fixed by form, by position or by meaning?',
      hypotheses: [
        ['Two categories', 'Before a noun they are determiners (सार्वनामिक विशेषण); alone they are pronouns (सर्वनाम). This is the traditional grammar and Method 1.'],
        ['One category', 'A pronoun is a determiner without a noun after it (an "intransitive D"). वह and वह कुत्ता share one head; only the second has a complement.'],
      ],
      evidence: `# Same distance contrast in both uses
यह कुत्ता भौंका
वह कुत्ता भौंका
वह भौंका
# Same oblique form before case in both uses
उस कुत्ते ने खाना खाया
उसने खाना खाया
# A determiner with an adjective and no noun
% वह मोटा भौंका
वह मोटा वाला भौंका`,
      argument: [
        'List every property the two uses share (distance, number, oblique form, honorific plural) and every property they do not.',
        'If the pronoun is a D whose noun is missing, it should behave like noun ellipsis (वह लाल वाला). Test whether it does.',
        'A shared paradigm (the same oblique उस, इस, उन, इन) is evidence for one item; a difference you cannot derive from "noun present or not" is evidence for two.',
      ],
      tool: 'The tree now glosses वह as "that" (DET) or "he/she/it (far)" (PRO). Compare both in Method 1 and Method 4, and use the Word categories tab for test frames.',
      readings: ['Kamta Prasad Guru (1920), हिंदी व्याकरण', 'Paul Postal (1966), On so-called pronouns in English', 'Steven Abney (1987), The English noun phrase in its sentential aspect (MIT dissertation)', 'Yamuna Kachru (2006), Hindi (John Benjamins)'],
      output: 'A short squib: "Hindi third-person pronouns are determiners".',
      next: 'If pronouns are determiners, is there a D in every Hindi noun phrase?',
    },
    {
      id: 'dp', phase: 'units', title: 'Is there a DP?', hi: 'निर्धारक पदबंध',
      question: 'Hindi has no articles. Does the noun phrase still project a determiner phrase (DP), or is it a bare NP?',
      hypotheses: [
        ['NP only', 'Languages without articles lack DP, and this shows in freer extraction and scrambling out of the noun phrase (Bošković).'],
        ['DP everywhere', 'D is present but often silent; bare nouns get definite, indefinite or kind readings from it (Longobardi; Dayal on Hindi bare nouns).'],
      ],
      evidence: `# Fixed order: demonstrative, numeral, adjective, noun
वे तीन मोटे कुत्ते
* तीन वे मोटे कुत्ते
* मोटे वे तीन कुत्ते
# A bare noun can be definite or indefinite
कुत्ता भौंक रहा है
मैंने कल कुत्ता देखा
# एक as an indefinite article?
एक लड़का आया`,
      argument: [
        'Collect the readings of bare singular and plural nouns in subject and object position.',
        'Test the NP/DP diagnostics (left-branch extraction, adjunct extraction, scrambling out of NP) on Hindi.',
        'Decide whether एक is a numeral or is becoming an indefinite article; that bears on whether D can be overt.',
      ],
      tool: 'Method 4 (X-bar) draws D; Method 1 draws DET inside NP. Run the same phrases in both and note what each predicts.',
      readings: ['Veneeta Dayal (2004), Number marking and (in)definiteness in kind terms, Linguistics and Philosophy', 'Željko Bošković (2008), What will you have, DP or NP?', 'Giuseppe Longobardi (1994), Reference and proper names, Linguistic Inquiry', 'Guglielmo Cinque (2005), Deriving Greenberg\'s Universal 20 and its exceptions, Linguistic Inquiry'],
      output: 'A paper on the Hindi noun phrase as evidence in the NP/DP debate.',
      next: 'Nouns are settled. Now the verb: does the transitive/intransitive split work for Hindi?',
    },
    {
      id: 'transitivity', phase: 'units', title: 'Is there transitivity?', hi: 'सकर्मक और अकर्मक',
      question: 'Grammars divide Hindi verbs into सकर्मक (transitive) and अकर्मक (intransitive). Does that feature actually predict how a Hindi verb behaves, as it does in English?',
      hypotheses: [
        ['A lexical feature', 'Each verb is listed as transitive or intransitive, and that feature drives ने, the passive and object marking, much as in English.'],
        ['No English-style transitivity', 'No single transitive/intransitive feature predicts Hindi behaviour. What matters is the verb\'s morphological family (टूटना, तोड़ना, तुड़वाना), the meaning of the event (control, completion) and the clause, not a listed valency.'],
      ],
      evidence: `# Transitive verbs that refuse ने
* राम ने किताब लाया
राम किताब लाया
# Intransitive verbs that allow ने
% मैंने छींका
% उसने नहाया
# The object can be left out and ने stays
मैंने खा लिया
# Verbs that go either way
मैं समझा
मैंने समझा
# Transitivity comes in morphological families
गिलास टूटा
राम ने गिलास तोड़ा
राम ने गिलास तुड़वाया`,
      argument: [
        'Write the traditional definition precisely: what exactly is a सकर्मक verb supposed to do? (Take an object, take ने in the perfective, passivise.)',
        'For 50 common verbs, check each behaviour separately: takes an object, takes ने, passivises, can drop the object, has an intransitive or causative partner.',
        'If the behaviours do not cluster, the single feature is not doing the work, and you can say what does instead (family, meaning, aspect).',
      ],
      tool: 'The Method 1 verb classes ([trans], [intrans], [ditrans]...) are exactly this feature: list the verbs where the class gives the wrong prediction, using “Test the data” to see which sentences it accepts wrongly. Method 1 draws मैंने खा लिया with an understood object [NP=dO pro]: that is H1 in the tree. H2 says there is no object at all, so the pro is the claim to argue against.',
      readings: ['Paul Hopper and Sandra Thompson (1980), Transitivity in grammar and discourse, Language', 'Colin Masica (1976), Defining a Linguistic Area: South Asia (Chicago)', 'Gillian Ramchand (2008), Verb Meaning and the Lexicon (Cambridge)', 'Tara Mohanan (1994), Argument Structure in Hindi'],
      output: 'A paper: "Transitivity is not a category of Hindi grammar", with the 50-verb table as its evidence.',
      next: 'If transitivity does not decide ने, what does? Look at ने next.',
    },
    {
      id: 'ne', phase: 'marking', title: 'What licenses ने?', hi: 'ने का नियम',
      question: 'ने appears on subjects of perfective transitive verbs. Why do some transitives refuse it and some intransitives allow it?',
      hypotheses: [
        ['Structural', 'ने is an ergative case assigned in perfective clauses with a transitive (v) head; exceptions are lexical.'],
        ['Semantic', 'ने marks a conscious, volitional agent; it follows from meaning, which is why unergatives like छींकना can take it.'],
      ],
      evidence: `# The basic split
राम ने रोटी खाई
* राम ने रोटी खाता है
* राम ने सोया
# Transitives without ने
* राम ने किताब लाया
राम किताब लाया
# Intransitives with ने
% मैंने छींका
% मैं छींका`,
      argument: [
        'Make a list of exceptions in both directions (लाना, बोलना, समझना; छींकना, खाँसना, नहाना).',
        'For each, ask speakers and a corpus: is ने optional, and does it change the meaning (deliberate vs involuntary)?',
        'A structural account predicts no meaning difference; a semantic one predicts one. Also check regional varieties where ने is lost.',
      ],
      tool: 'The evidence is already this question’s data set under “Test the data”, and the starter data set "ने, aspect and agreement" has more. Run them against each method.',
      readings: ['Tara Mohanan (1994), Argument Structure in Hindi (CSLI)', 'Miriam Butt (2006), Theories of Case (Cambridge)', 'Miriam Butt and Tracy Holloway King (2004), The status of case', 'Anoop Mahajan (1990), The A/A-bar distinction and movement theory (MIT dissertation)'],
      output: 'A data paper on ने with intransitive and "exceptional" transitive verbs, with corpus counts.',
      next: 'ने marks subjects; को marks some objects. Look at the object next.',
    },
    {
      id: 'dom', phase: 'marking', title: 'When does को mark an object?', hi: 'कर्म पर को',
      question: 'Some direct objects take को and some do not. Is it animacy, specificity, definiteness, or all of them?',
      hypotheses: [
        ['Scales', 'Objects high on animacy and definiteness scales are marked (differential object marking).'],
        ['Specificity', 'को marks specific objects whatever their animacy; animacy only makes specificity more likely.'],
      ],
      evidence: `# Animate objects
राम ने लड़की को देखा
राम ने एक लड़की देखी
# Inanimate objects
मैंने किताब पढ़ी
मैंने वह किताब पढ़ी
मैंने उस किताब को पढ़ा
# Agreement stops at को
मैंने लड़कियों को देखा`,
      argument: [
        'Cross animacy (human, animal, thing) with definiteness (bare, एक, यह/वह, proper name) and collect judgements for every cell.',
        'Note the agreement in each sentence: with को the verb stops agreeing with the object.',
        'Decide which factor predicts को best, and whether any cell is truly optional.',
      ],
      tool: 'Use the Judgements tab marks (?, %, #) for gradient answers. The kāraka view shows को objects as k2.',
      readings: ['Judith Aissen (2003), Differential object marking: iconicity vs. economy, NLLT', 'Tara Mohanan (1994), Argument Structure in Hindi', 'Helen de Hoop and Bhuvana Narasimhan (2005), Differential case-marking in Hindi'],
      output: 'A judgement study of को across animacy and definiteness.',
      next: 'को is one marker; का/के/की is another, and unlike को it agrees. Look at the genitive next.',
    },
    {
      id: 'genitive', phase: 'marking', title: 'The genitive and complex postpositions', hi: 'संबंध कारक और परसर्ग',
      question: 'Is का/के/की a case marker, an adjective-like modifier or a determiner? And are की ओर, के लिए and के पीछे single postpositions, or a genitive plus a noun?',
      hypotheses: [
        ['Case marker and single postpositions', 'का/के/की is a genitive case marker heading a phrase inside the noun phrase; की ओर, के लिए and the like are single complex postpositions, like में and पर.'],
        ['One genitive throughout', 'The की of की ओर is the same genitive: complex postpositions are a genitive plus a noun, fused to different degrees (के लिए more than की ओर).'],
      ],
      evidence: `# The genitive agrees with the noun after it
राम का भाई आया
राम की बहन आई
राम के भाई ने सीता को किताब दी
# A genitive and a demonstrative together (impossible in English)
राम की वह किताब
# In complex postpositions the genitive also agrees
राम की ओर देखो
राम के लिए
# Words can come between the parts
राम की दाईं ओर
घर के ठीक पीछे
# The second part without a genitive
उस ओर देखो
# Pronouns fuse with the genitive
मेरे लिए
* मैं के लिए`,
      argument: [
        'For the simple genitive: list how it behaves like an adjective (agreement, position) and like a determiner (it can stand where यह/वह stands). राम की वह किताब is a problem for the determiner view.',
        'For 10 to 15 complex postpositions (के लिए, के साथ, के पास, के पीछे, की ओर, की तरफ़, के बारे में...), apply four tests: does the genitive agree, can a word come between the parts, can the second part stand without a genitive, do pronouns fuse (मेरे लिए)?',
        'Place each on a scale from "genitive plus noun" to "single postposition". A scale, rather than two classes, would show grammaticalisation in progress.',
      ],
      tool: 'Method 1 puts the genitive in DET (POSS) and Method 4 in a KP, which adjoins to NP when a demonstrative follows. Note that the tool reads राम के लिए as one postposition but तुम्हारे लिए as a genitive pronoun plus लिए: the tool itself shows both analyses.',
      readings: ['Colin Masica (1991), The Indo-Aryan Languages (Cambridge), on layers of case marking', 'Paul Hopper and Elizabeth Closs Traugott (2003), Grammaticalization (Cambridge)', 'Andrew Spencer (2005), Case in Hindi (LFG conference proceedings)', 'Miriam Butt and Tracy Holloway King (2004), The status of case'],
      output: 'A paper placing Hindi complex postpositions on a scale of grammaticalisation, with the four tests as evidence.',
      next: 'The genitive agrees with its noun; verbs agree too. Look at agreement next.',
    },
    {
      id: 'agreement', phase: 'marking', title: 'Agreement', hi: 'अन्विति',
      question: 'The verb agrees with the highest NP that has no case marker. How far can agreement reach, and into which clauses?',
      hypotheses: [
        ['Closest goal', 'The verb agrees with the closest unmarked NP, even inside an infinitive clause (long-distance agreement through Agree).'],
        ['Restructuring', 'Long-distance agreement happens only when the two verbs form one complex predicate.'],
      ],
      evidence: `# Agreement with the unmarked NP
लड़कियाँ आईं
लड़कियों ने खाना खाया
# Default agreement when every NP is marked
लड़कियों ने किताबों को पढ़ा
# Long-distance agreement
राम ने रोटी खानी चाही
राम ने रोटी खाना चाहा`,
      argument: [
        'State the local rule precisely and test it on every case combination.',
        'Collect long-distance agreement with different matrix verbs (चाहना, सीखना, भूलना). Which ones allow it?',
        'If it depends on the verb, that supports restructuring; if it depends only on case, that supports Agree.',
      ],
      tool: 'Functions in the tree show which NP is the subject; compare it with the verb\'s gender and number.',
      readings: ['Rajesh Bhatt (2005), Long distance agreement in Hindi-Urdu, NLLT', 'Stefan Keine (2020), Probes and Their Horizons (MIT Press)', 'Miriam Butt (1995), The Structure of Complex Predicates in Urdu (CSLI)'],
      output: 'A survey of which matrix verbs allow long-distance agreement.',
      next: 'Restructuring is a kind of complex predicate. Look at complex predicates head-on.',
    },
    {
      id: 'complex', phase: 'clause', title: 'Complex predicates', hi: 'संयुक्त और मिश्र क्रिया',
      question: 'Are compound verbs (खा लेना) and conjunct verbs (मदद करना) one word, one predicate built in syntax, or two separate verbs?',
      hypotheses: [
        ['One word', 'They are formed in the lexicon and behave as a single verb.'],
        ['One predicate, two words', 'They are separate words in the syntax that combine their argument structures (complex predicate formation).'],
      ],
      evidence: `# Compound verbs and negation
उसने खाना खा लिया
? उसने खाना नहीं खा लिया
# Conjunct verbs: the noun can be marked and agreed with
मैंने उसकी मदद की
मैंने उसकी बहुत मदद की
# Words can come between the parts
उसने काम तो किया`,
      argument: [
        'Apply word tests (negation, particles तो/भी, scrambling of the parts, coordination) to both kinds.',
        'For conjunct verbs, check what the light verb agrees with: if it agrees with the noun (मदद ... की), the noun is still an object.',
        'Different results for compound and conjunct verbs would mean they need different analyses.',
      ],
      tool: 'The "Light verbs as one verb" switch in Make Structure draws them as one V; the notes it gives (for example नहीं between the parts) are evidence.',
      readings: ['Peter Hook (1974), The Compound Verb in Hindi', 'Miriam Butt (1995), The Structure of Complex Predicates in Urdu', 'Tara Mohanan (1994), Argument Structure in Hindi', 'Miriam Butt and Gillian Ramchand (2005), Complex aspectual structure in Hindi/Urdu'],
      output: 'A paper comparing compound and conjunct verbs on the same tests.',
      next: '-कर and -ते हुए also join two verbs. Ask whether they form one verb next.',
    },
    {
      id: 'converbs', phase: 'clause', title: 'One verb or two events?', hi: 'पूर्वकालिक और तात्कालिक कृदंत',
      question: 'खाकर जाना (one after the other) and खाते हुए जाना (at the same time) join two verbs. Do they form one verb, inflected as a whole, whose first part can then move? Or is the first part a separate small clause with its own event?',
      hypotheses: [
        ['One verb, then movement', 'A native speaker\'s account: -कर or -ते हुए first forms one verb (खाकर जाना, खाते हुए जाना), and inflection applies to that unit. Once it is formed, the first part behaves as an adverbial and can move anywhere in the sentence.'],
        ['Two events, an adverbial clause', 'खाना खाकर is a small non-finite clause with its own event (a converb clause), attached to the main verb as an adverbial (A). Only the main verb is inflected; the clause places its event relative to the main one: before it (-कर) or during it (-ते हुए).'],
      ],
      evidence: `# What moves, and what stays
वह खाना खाकर गया
खाना खाकर वह गया
# Compare a compound verb
वह किताब ले आया
वह किताब लेकर आया
किताब लेकर वह आया
* किताब ले वह आया
# Test 1: two time adverbs (one event time or two?)
सुबह खाना खाकर वह शाम को गया
# Test 2: two different objects
उसने खाना खाकर किताब पढ़ी
# Test 3: negating only the first part
वह बिना खाए गया
वह खाना न खाकर गया
# Test 4: one negation, two readings?
वह खाकर नहीं गया
# Test 5: ने is decided by the main verb only
राम खाना खाकर गया
राम ने खाना खाकर किताब पढ़ी
# Who is the understood subject?
मुझे यह सुनकर दुख हुआ
# -ते हुए: invariant or agreeing
वह गाते हुए गई
वह गाती हुई गई
# From verb to postposition
इस बात को लेकर झगड़ा हुआ
हम दिल्ली होकर आए`,
      argument: [
        'State the predictions first. If H1 is right, the two parts share one event time, one negation and one set of objects. If H2 is right, each part can have its own time adverb, its own object and its own negation.',
        'Run the five tests in the evidence with several speakers, and mark disagreements with %. Labels decide nothing: the tests do.',
        'Compare with compound verbs (ले आया): if the -कर form passes tests that the compound verb fails, the two need different analyses.',
        'Keep what is right in H1. "Form it, then move part of it" is a derivational account, and speakers\' reports of how they build these sentences are data for teaching and processing, whichever analysis the syntax supports.',
        'Then the open questions: who controls the understood subject (मुझे in मुझे यह सुनकर दुख हुआ), why -ते हुए sometimes agrees (गाती हुई), and how लेकर and होकर became postpositions.',
        'Compare other languages: English has both kinds (Having eaten, he left; He left eating an apple), and so do Japanese (-te) and Tamil. Look for what is special to Hindi in the details, not in the existence of the construction.',
      ],
      tool: 'Method 1 already draws H2: in खाना खाकर वह गया, खाना खाकर is an S2 with its own VP and dO, with the function A. To draw H1, write a grammar of your own in My Grammar (Method 3) and compare. वह गाता हुआ चला गया gets no tree yet.',
      readings: ['Martin Haspelmath (1995), The converb as a cross-linguistically valid category, in Haspelmath and König (eds.), Converbs in Cross-Linguistic Perspective', 'Alice Davison (1981), Syntactic and semantic indeterminacy resolved: a mostly pragmatic analysis for the Hindi conjunctive participle, in Cole (ed.), Radical Pragmatics', 'Colin Masica (1976), Defining a Linguistic Area: South Asia', 'Roman Jakobson (1957), Shifters, verbal categories and the Russian verb (on taxis)', 'Yamuna Kachru (2006), Hindi'],
      output: 'A paper testing the one-verb and the clause analyses of -कर and -ते हुए on the same data.',
      next: 'Vector verbs and -ते हुए both carry aspect. Look at tense and aspect in the verb group next.',
    },
    {
      id: 'tense', phase: 'clause', title: 'Tense or perspective?', hi: 'काल या दृष्टि',
      tables: [{
        title: 'Aspect and auxiliary: the verb group as a grid',
        head: ['Aspect ↓  Auxiliary →', 'है (present)', 'था (past)', 'होगा (future or presumptive)', 'no auxiliary'],
        rows: [
          ['Habitual -ता', 'आता है', 'आता था', 'आता होगा', 'आता (after नहीं; in अगर … तो)'],
          ['Progressive रहा', 'आ रहा है', 'आ रहा था', 'आ रहा होगा', '—'],
          ['Perfective -या / -आ', 'आया है', 'आया था', 'आया होगा', 'आया'],
          ['Completive चुका', 'आ चुका है', 'आ चुका था', 'आ चुका होगा', 'आ चुका'],
          ['No aspect', '—', '—', 'आएगा (-एगा on the verb)', '—'],
        ],
        note: '-या follows a stem ending in a vowel (आ-या), -आ one ending in a consonant (लिख-ा): one perfective marker. With an aspect marker the future goes on हो (आ रहा होगा, not *आ रहेगा). The "no auxiliary" column is where Method 1 adds a silent tense, (past) or (hab); the होगा column is often a guess (आया होगा "must have come") rather than a future.',
      }, {
        title: 'English and Hindi: where tense, aspect and agreement are marked',
        head: ['', 'English', 'Hindi'],
        rows: [
          ['Sentence', 'Ram eats fruit', 'राम फल खाता है'],
          ['Gloss', 'Ram eat-PRS.3SG fruit', 'Ram fruit eat-HAB.M.SG be.PRS.3SG'],
          ['Tense', '-s, fused with person and number', 'है, a separate word'],
          ['Aspect', 'none (simple present)', '-त- in खाता (habitual)'],
          ['Agreement', '-s: third person singular', '-आ: masculine singular; है: third person singular'],
          ['Past', 'ate (eat.PST): no suffix to cut off', 'खाता था (habitual past); खाया (perfective)'],
          ['Thomas-style tree', '[AUX [TENSE (pres)]] [V eats]: AUX before V', '[V खाता] [AUX [HAB (hab)] [TENSE है]]: AUX after V'],
        ],
        note: 'English packs tense and agreement into one suffix and has no habitual marker in the simple present; Hindi spreads aspect, agreement and tense over the verb and a separate auxiliary. The silent (pres) of English is forced by fusion (ate cannot be cut); for Hindi -ता the silent (hab) is a choice (see "Words or morphemes in the tree?").',
      }],
      question: 'Do आया, आया है and आया था express three tenses (past, present perfect, past perfect), or one completed event seen from different perspectives?',
      hypotheses: [
        ['Three tenses', 'As in English: आया is a simple past with a silent past tense, आया है a present perfect and आया था a past perfect. This is Thomas\'s system, which Method 1 follows.'],
        ['One event, three perspectives', 'आया presents a neutral completed event; है adds relevance to the present; था places the event within a past perspective, so context decides between a simple past and a past perfect reading. The auxiliary sets the perspective, not the time of the event.'],
      ],
      evidence: `# The perfective series
वह कल आया
वह आया है
वह आया था
# आया था as a plain past: the event is over
मैं पिछले साल दिल्ली गया था
# आया है with a past time (impossible in English: *He has come yesterday)
% वह कल ही आया है
# A bare perfective that is not about the past
लो, मैं चला
अगर तुम आए तो मैं जाऊँगा
# है with a resulting state rather than a past event
दरवाज़ा खुला है
# होगा as a guess, not a future (presumptive)
वह आया होगा
वह घर पर होगा
वह रोज़ आता होगा
# A future habit needs करना
वह आया करेगा
# Is there an empty aspect slot in the simple future?
जब तुम आओगे, मैं खाना खाऊँगा
जब तुम आओगे, मैं खाना खा रहा होऊँगा`,
      argument: [
        'State each reading with Reichenbach\'s three points: E (the event), R (the reference point) and S (the moment of speaking). आया: E before S, R open; आया है: E before R, R = S; आया था: E before R, R before S or open.',
        'Test the present perfect puzzle: collect है-perfects with past time adverbs (कल, पिछले साल). If Hindi allows them, है marks relevance, not time.',
        'Collect bare perfectives that are not past (immediate future, conditionals) and था-forms that are plain pasts, from speech and a corpus.',
        'Decide whether stative uses (दरवाज़ा खुला है) fall under the same account or need a separate one.',
        'Test the hypothesis that every clause has an aspect position, empty (∅) in the simple future. The challenge: the bare future seems to exclude a progressive reading (जब तुम आओगे, मैं खाना खाऊँगा means "I will eat", not "I will be eating"). If the slot is empty rather than unspecified, that is predicted: a progressive needs an overt रहा.',
        'Fill in the grid with real examples. Ask of the होगा column whether it is a tense (future) or a mood (presumptive: "must be"), and of the "no auxiliary" column whether a silent tense is needed at all.',
      ],
      tool: 'Method 1 gives आया a silent (past), and analyses both आया है and आया था as perfect (perf) plus tense. It also gives अगर तुम आए a past tense. Compare these trees with the readings you collect.',
      readings: ['Hans Reichenbach (1947), Elements of Symbolic Logic', 'Bernard Comrie (1976), Aspect (Cambridge)', 'Bernard Comrie (1985), Tense (Cambridge)', 'Wolfgang Klein (1992), The present perfect puzzle, Language', 'Vladimir Plungian and Johan van der Auwera (2006), Towards a typology of discontinuous past marking'],
      output: 'A paper: "The Hindi perfective series as perspective, not tense", with a formal version of the spoken-Hindi model.',
      next: 'The perfective -आ is one participle; the imperfective -ता is the other. Ask what -ता means next.',
    },
    {
      id: 'ta', phase: 'clause', title: 'What does -ता mean?', hi: '-ता के अर्थ',
      question: 'The ending -ता/-ती/-ते appears in habits, in counterfactuals and in adjectives. Does one form have several functions, or do all its uses share one meaning? More generally: must each form have one function?',
      hypotheses: [
        ['Several functions', '-ता has distinct functions (habitual, counterfactual, participle used as an adjective), each chosen by its context: है/था after it, अगर … तो around it, or a noun after it.'],
        ['One core meaning', 'All uses share one meaning. One proposal: a routine, regular or irregular. A more abstract one: the event is not presented as a single completed, actual fact.'],
      ],
      evidence: `# Habit
वह रोज़ आता है
# Counterfactual
अगर वह आता तो मैं जाता
# Counterfactual about one occasion, and about a state
अगर तुम कल आते तो मैं तुम्हें स्टेशन से ले लेता
अगर मैं राजा होता
# Adjective: is बहता पानी just बहता हुआ पानी with हुआ left out?
बहता पानी ठंडा है
बहता हुआ पानी ठंडा है
# An idiom that does not survive adding हुआ
बहती गंगा में हाथ धोना
? बहती हुई गंगा में हाथ धोना
# With and without हुआ, different meanings
वह गाता हुआ चला गया
वह गाता चला गया
# Without है: natural under negation, not in a plain statement
वह नहीं आता
? वह रोज़ आता
# A past auxiliary cannot be left out
वह नहीं आता था`,
      argument: [
        'List every use of -ता you can find, and for each say which context selects it. A "several functions" account is only complete when these conditions are stated.',
        'Test whether the adjective use is -ता plus a silent हुआ: if हुआ is only left out for economy, it can always be added back without a change in meaning. Idioms (बहती गंगा) and चलना constructions (गाता चला गया) are the hard cases, and बहता पानी may lean towards a kind of water rather than water flowing now.',
        'Test each one-meaning candidate against the hardest cases: counterfactuals about one occasion (कल आते) and about states (राजा होता) have no routine.',
        'Explain the negation asymmetry: why can है be absent after नहीं, but not in a plain habitual statement, and why can था never be absent? Economy alone does not predict this.',
        'Compare other languages that use an imperfective form in counterfactuals ("fake imperfective"): is Hindi -ता an instance of the same pattern?',
      ],
      tool: 'Method 1 labels every finite -ता as HAB with a silent (hab): the counterfactual अगर वह आता तो मैं जाता gets two habituals and no tense. Before a noun, बहता पानी and बहता हुआ पानी get the same structure (a participle modifying the noun), which builds in the silent-हुआ view: compare it with the idiom and चलना cases.',
      readings: ['Sabine Iatridou (2000), The grammatical ingredients of counterfactuality, Linguistic Inquiry', 'Bernard Comrie (1976), Aspect (Cambridge)', 'Martin Haspelmath (2003), The geometry of grammatical meaning: semantic maps and cross-linguistic comparison', 'Yamuna Kachru (2006), Hindi'],
      output: 'A paper on the meaning of Hindi -ता, and a position on one form with many functions that can be applied to other Hindi forms.',
      next: '-ता also appears before रहा in खाता रहा. Ask whether that रहा is the progressive next.',
    },
    {
      id: 'raha', phase: 'clause', title: 'One रहा or two?', hi: 'रहा: सातत्य या प्रगति',
      tables: [{
        title: 'Which forms does each रहा have?',
        head: ['Form', 'Stem + रहा (खा रहा)', '-ता + रह- (खाता रहा)'],
        rows: [
          ['Past', 'खा रहा था', 'खाता रहा, खाता रहा था'],
          ['Imperative', '* खा रहो', 'खाते रहो'],
          ['Future', '* खा रहेगा (खा रहा होगा instead)', 'खाता रहेगा'],
          ['Habitual', '* खा रहता है', 'खाता रहता है'],
          ['Subjunctive', '* खा रहे', 'खाता रहे'],
          ['Infinitive', '* खा रहना', 'खाते रहना'],
        ],
        note: 'Fill in the judgements with several native speakers before relying on the stars: they are the data that decides between H1 and H2. Compare चुका, which also keeps verb forms (खा चुकेगा, खा चुकने के बाद) and a living verb चुकना (पैसा चुक गया, कर्ज़ चुकाना).',
      }],
      question: 'Is रहा after a bare stem (खा रहा है) the same element as रहा after -ता (खाता रहा था)? And is either related to the verb रहना ("stay, remain")?',
      hypotheses: [
        ['One रहा, a pure marker', 'A native speaker\'s account: रहा/रही/रहे is the progressive marker everywhere, as चुका/चुकी/चुके is the completive marker. It has no relation to the verb रहना; a similar meaning does not prove a common origin. In खाता रहा था, -ता adds routine, रहा continuity and था the past.'],
        ['Two रहा', 'After a bare stem, रहा is the progressive marker: it has only the forms रहा/रही/रहे. After -ता, रह- is a verb of continuing (the continuative) with every verb form, including the imperative (खाते रहो); in खाता रहा it is in the perfective, so the whole means "kept eating" over a stretch that ended. Whether the progressive comes historically from रहना is a separate question, for texts to decide.'],
      ],
      evidence: `# The progressive
वह खाना खा रहा था
# The continuative
वह खाना खाता रहा
वह खाना खाता रहा था
# Imperative: only after -ता?
खाते रहो
* खा रहो
# Future and habitual
वह खाता रहेगा
वह खाता रहता है
* वह खा रहता है
# One event, no routine: is -ता habitual here?
वह रात भर रोता रहा
# Both together
वह खाता रहा रहा है
वह खा रहा होता है
# चुका: a marker with verb forms
वह खा चुकेगा
खा चुकने के बाद वह गया
पैसा चुक गया`,
      argument: [
        'Collect judgements on every cell of the table from several speakers, with the native speaker\'s account stated first. Mark disagreement with %; if speakers accept * खा रहो or reject खाते रहो, H2 loses its main evidence.',
        'State what each hypothesis predicts. H1 predicts that रहा has the same forms after a stem and after -ता. H2 predicts the table: no imperative, future or habitual after a bare stem, all of them after -ता.',
        'If H2 holds, answer the native speaker\'s question: what is रहो in खाते रहो, if not a form of a verb? Name it (continuative रहना) without claiming anything about history.',
        'Keep synchronic and historical claims apart. The table only shows what the forms are today. A claim that the progressive comes from रहना needs dated texts (when does खा रहा है first appear, and with what meaning?), not a similarity of meaning.',
        'Test the meaning of -ता in खाता रहा: वह रात भर रोता रहा is one long event with no routine. Does that support the "one core meaning" view of -ता (see "What does -ता mean?")?',
        'Map which aspects can combine and in what order (खा रहा होता है, खाया करता था, खाता रहा था, ? खाता रहा रहा है). A fixed order is evidence for a hierarchy of aspect positions.',
      ],
      tool: 'The tagger already builds in H2: in खा रहा था, रहा is PROG; in खाता रहा था, रहा is a verb (V.intrans) with a silent (perf), and in खाते रहो, रहो is a verb too. To draw H1, retag रहा as PROG in Word categories and see whether Method 1 still finds a tree.',
      readings: ['Bernard Comrie (1976), Aspect (Cambridge)', 'Carlota Smith (1991), The Parameter of Aspect', 'Guglielmo Cinque (1999), Adverbs and Functional Heads', 'R. S. McGregor (1995), Outline of Hindi Grammar (on रहना with the imperfective participle)', 'Yamuna Kachru (2006), Hindi', 'Joan Bybee, Revere Perkins and William Pagliuca (1994), The Evolution of Grammar'],
      output: 'A short paper or squib: "One रहा or two? Progressive and continuative in Hindi", built on native-speaker judgements of the table.',
      next: 'If रहा and -ता are separate pieces, should the tree show them as pieces? Look at words and morphemes next.',
    },
    {
      id: 'morphemes', phase: 'clause', title: 'Words or morphemes in the tree?', hi: 'शब्द या रूपिम',
      question: 'In खाता है the tree has V खाता and a silent HAB (hab). Should the suffix itself stand under HAB: V खा, HAB -ता? More generally: does syntax start from whole words or from their pieces?',
      tables: [{
        title: 'Three ways to draw the verb group',
        head: ['Analysis', 'खाता है', 'आया, देखा', 'गया'],
        rows: [
          ['Whole words (Method 1 now)', '[V खाता] [AUX [HAB (hab)] [TENSE है]]', '[V आया] [AUX [TENSE (past)]]', '[V गया] [AUX [TENSE (past)]]'],
          ['Suffix as a node', '[V खा] [AUX [HAB -ता] [TENSE है]]', '[V आ] [PERF -या]; [V देख] [PERF -आ]', 'listed whole, like English went'],
          ['Suffix as a node with features', '[V खा] [HAB -त- {M, SG}] [TENSE है]', '[V आ] [PERF -य- {M, SG}]', 'listed whole, with the same features'],
        ],
        note: 'The habitual -ता is regular for every verb. The perfective is regular too: -या after a stem ending in a vowel (आ-या, सो-या), -आ after one ending in a consonant (देख-ा), with ई shortened (पी → पिया). Only a few forms are listed: गया, किया, दिया, लिया, हुआ, the old participles inherited from Sanskrit and Prakrit (kṛta → किया, gata → गया). Many speakers now say करा for किया: the regular rule replacing an exception. Features in braces carry gender and number without a separate agreement node.',
      }, {
        title: 'Where tense goes: the verb itself, or होना',
        head: ['Verb group', 'Aspect', 'Tense carried by', 'Why'],
        rows: [
          ['खाऊँगा', 'none (∅)', 'the verb: खा-ऊँ-गा', 'no participle, so the ending goes straight on the stem'],
          ['खा रहा होऊँगा', 'रहा', 'होना: हो-ऊँ-गा', 'रहा is a participle and cannot carry tense'],
          ['खा चुका होगा', 'चुका', 'होना: हो-गा', 'होगा = subjunctive हो + गा, not a shortened होयेगा'],
          ['खाता है / था', '-ता', 'होना: है, था', 'the same support in the present and past'],
        ],
        note: 'Subjunctive of होना: होऊँ, हो, हों, होओ; + -गा/-गे gives होऊँगा, होगा, होंगे, होओगे. Forms such as होयेगा and हूँगा are regional or variant forms; whether one developed from another needs historical evidence.',
      }],
      hypotheses: [
        ['Whole words', 'Words enter the syntax fully inflected; the tree shows their features (HAB, PERF, TENSE) as silent elements. This is Thomas\'s practice and the Lexical Integrity Principle of LFG.'],
        ['Suffixes in the tree', 'Inflectional suffixes are pieces of the syntax: -त- heads HAB and -य-/-आ heads PERF, carrying gender and number as features; है heads TENSE. Both the habitual and the perfective are regular, apart from a short list of whole forms (गया, किया, दिया, लिया, हुआ). The claim is about habitual -ता; the counterfactual use is a separate study.'],
      ],
      evidence: `# -ता is regular for every verb
वह खाता है
वह जाता है
वह करता है
# -ता also carries agreement
वह खाती है
वे खाते हैं
# The perfective: -या after a vowel, -आ after a consonant
वह आया
वह सोया
उसने फ़िल्म देखी
# The regular rule replacing an exception: करा for किया
% उसने काम करा
उसने काम किया
# But करा is also the causative stem: "got the work done"
मैंने काम करा दिया
# The few listed forms
वह गया
उसने काम किया
उसने किताब दी
वह बीमार हुआ`,
      argument: [
        'Segment the habitual as -त- (aspect) plus -आ/-ई/-ए, and treat the agreement part as features on the aspect node rather than as a node of its own.',
        'State the perfective rule (-या after a vowel, -आ after a consonant, ई shortened in पिया) and list its exceptions (गया, किया, दिया, लिया, हुआ). A regular rule with a few listed exceptions is normal (English go and went), so the exceptions do not by themselves defeat the analysis.',
        'Compare with LFG, where the tree keeps whole words but the suffix still contributes its meaning as a feature: the lexicon says that -ता adds ASPECT = HABITUAL. So the question is not whether -ता means HAB, but whether it needs its own node in the tree. A node is justified if some syntactic rule must see it separately from the stem.',
        'Count किया against करा in written and spoken corpora, by region. If करा is spreading, the perfective rule is productive: strong evidence that it is a real rule. Check whether the causative करा- (करा देना, "get done") holds some speakers back.',
        'State the finiteness rule: when the last verb is a participle (खाता, खा रहा, खा चुका), होना carries tense, like English do-support. Does it need its own node in the tree (TENSE है / होगा), and is that the same node as -गा in खाऊँगा?',
        'Ask what the split explains that the whole-word tree does not. For example, नहीं and particles never come between खा and -ता, which is what whole words predict; is there anything that only the split predicts?',
        'Limit the claim to habitual -ता, and leave the counterfactual use to "What does -ता mean?". Check the share of each in a corpus.',
      ],
      tool: 'Method 1 keeps whole words and adds silent (hab), (perf) and (past). Tick "Show suffixes" in Make Structure to see the same tree with the suffix under its own node ([V खा] [HAB -ता], [V आ] [PERF -या], and for the future [V खा] [ASP ∅] [SBJV -ऊँ] [TENSE -गा]); irregular forms (गया, दी, पिया) stay whole. Compare the two drawings for your data.',
      readings: ['Morris Halle and Alec Marantz (1993), Distributed Morphology and the pieces of inflection', 'Miriam Butt and Tracy Holloway King, the ParGram Urdu grammar (LFG): how morphology supplies features', 'Joan Bresnan and Sam Mchombo (1995), The Lexical Integrity Principle: evidence from Bantu, NLLT', 'Noam Chomsky (1957), Syntactic Structures (affix hopping)', 'Linda Thomas (1993), Beginning Syntax'],
      output: 'A short paper or squib: "Hindi -ता and the pieces of inflection", arguing for one way of drawing the verb group.',
      next: 'The perfective participle also builds the so-called passive with जाना. Look at it next.',
    },
    {
      id: 'passive', phase: 'clause', title: 'Is there a passive?', hi: 'कर्मवाच्य और भाववाच्य',
      question: 'Hindi grammars call V + जाना with a से or द्वारा agent the passive (कर्मवाच्य). Are these really passives, or are the oblique constructions something else?',
      hypotheses: [
        ['A real passive', 'V + जाना demotes the agent to an optional से/द्वारा phrase and promotes the object, as in an English passive.'],
        ['Not a passive', 'The oblique constructions are not passives: the object is not promoted, and the से phrase still behaves like a subject. They express inability, lack of control or an impersonal event.'],
      ],
      evidence: `# The textbook passive
किताब राम द्वारा लिखी गई
किताब लिखी गई
# The object keeps को: it is not promoted
लड़की को बुलाया गया
# Inability with से, mostly under negation
मुझसे खाना नहीं खाया गया
? मुझसे खाना खाया गया
# Intransitive verbs too
मुझसे चला नहीं जाता
# Involuntary agent without जाना
मुझसे गिलास टूट गया
# Does the से phrase bind अपना?
% मुझसे अपना काम नहीं किया गया`,
      argument: [
        'Define a passive by its properties (object becomes subject, agent becomes optional and oblique, the meaning stays the same) before looking at Hindi.',
        'Test each Hindi construction for each property: does the object lose को and agree with the verb? Can the agent be left out? Does the meaning change (inability)?',
        'Apply the subject tests (अपना, -कर) to the से phrase. If it passes them, it is still a subject and the construction is not a passive.',
        'Check the register of द्वारा passives: are they native, or a written and translated style?',
      ],
      tool: 'Method 1 labels जाना as PASS. Draw the sentences above and note where the PASS analysis and the Functions labels (S, dO) give the wrong subject.',
      readings: ['Alice Davison (1982), On the form and meaning of Hindi passive sentences, Lingua', 'Tara Mohanan (1994), Argument Structure in Hindi', 'Edward Keenan and Matthew Dryer (2007), Passive in the world\'s languages', 'Yamuna Kachru (2006), Hindi'],
      output: 'A paper: "The Hindi oblique constructions are not passives", with the property table as its evidence.',
      next: 'If the से phrase can be a subject, "subject" needs defining. That is the subject question.',
    },
    {
      id: 'subject', phase: 'clause', title: 'Subjecthood and kāraka', hi: 'कर्ता और उद्देश्य',
      question: 'With nominative, ने and को subjects, is "subject" one notion in Hindi? And does the Pāṇinian kāraka (kartā, karma) describe Hindi better than subject and object?',
      hypotheses: [
        ['Unified subject', 'Behaviour (अपना binding, control of -कर clauses) picks out one subject, whatever its case.'],
        ['Kāraka first', 'The relevant notions are syntactico-semantic kārakas; "subject" is a by-product of kartā plus voice.'],
      ],
      evidence: `# अपना refers to the subject
राम ने श्याम को अपनी किताब दी
# A dative subject binds अपना
मुझे अपना घर याद आया
# -कर is controlled by the subject
घर जाकर राम सो गया
% घर जाकर मुझे भूख लगी
# Kartā without subject marking in the passive
किताब राम द्वारा लिखी गई`,
      argument: [
        'Apply each subject test to each kind of subject (nominative, ने, को, passive द्वारा).',
        'Make a table of which tests each passes; mismatches are the interesting cells.',
        'Ask which description, subject or kartā, predicts the table with fewer exceptions.',
      ],
      tool: 'The kāraka view (k1, k2, k4, k4a) and the Functions labels (S, dO, iO) can be shown for the same sentence. Note where they disagree.',
      readings: ['Yamuna Kachru, Tej Bhatia and K.V. Subbarao (1976), The notion "subject": a note on Hindi-Urdu, Kashmiri and Panjabi', 'Akshar Bharati, Vineet Chaitanya and Rajeev Sangal (1995), Natural Language Processing: A Paninian Perspective', 'Rafiya Begum and others (2008), Dependency annotation scheme for Indian languages', 'Tara Mohanan (1994), Argument Structure in Hindi'],
      output: 'A paper on where kāraka and grammatical relations come apart, using treebank data.',
      next: 'If subjects are defined by behaviour, word order cannot be what defines them. Look at word order.',
    },
    {
      id: 'order', phase: 'clause', title: 'Word order and scrambling', hi: 'पद-क्रम',
      question: 'Hindi allows many orders. Is there one basic order with movement, and what kind of movement is scrambling?',
      hypotheses: [
        ['Movement', 'SOV is basic; other orders come from scrambling, which can behave like A- or A-bar movement.'],
        ['Free base', 'There is no single basic order; the orders are generated directly and differ only in information structure.'],
      ],
      evidence: `# All orders of a ditransitive
राम ने सीता को किताब दी
किताब राम ने सीता को दी
सीता को राम ने किताब दी
# Rightward placement
राम ने किताब दी सीता को
# Binding after scrambling
हर लड़के को उसकी माँ ने बुलाया`,
      argument: [
        'Use the constituency tests to find which strings move as units.',
        'Check binding and quantifier scope after each kind of scrambling: A-movement changes binding, A-bar movement does not.',
        'Record the context each order needs (topic, focus, afterthought).',
      ],
      tool: 'The Constituency tests tab, and the Corpus for real examples of each order.',
      readings: ['Anoop Mahajan (1990), The A/A-bar distinction and movement theory', 'Ayesha Kidwai (2000), XP-Adjunction in Universal Grammar: Scrambling and Binding in Hindi-Urdu (Oxford)', 'Rajesh Bhatt and Veneeta Dayal (2007), Rightward scrambling as rightward remnant movement, Linguistic Inquiry'],
      output: 'A corpus-and-judgement study of one order, for example rightward scrambling.',
      next: 'Movement is also at the heart of relative clauses. Look at correlatives.',
    },
    {
      id: 'clauses', phase: 'clause', title: 'Correlatives and कि-clauses', hi: 'संबंधवाचक और कि-उपवाक्य',
      question: 'How are जो ... वह correlatives built, and why do कि-clauses follow the verb?',
      hypotheses: [
        ['Adjunction', 'The जो-clause is adjoined to the main clause and linked to वह by a quantifier-like relation.'],
        ['Noun modifier', 'The relative clause starts next to its noun and is moved or extraposed.'],
      ],
      evidence: `# Three positions for the relative clause
जो लड़की खड़ी है वह लंबी है
वह लड़की जो खड़ी है लंबी है
वह लड़की लंबी है जो खड़ी है
# Multiple correlatives
जिसने जो देखा उसने वह बताया
# कि-clause after the verb
राम ने कहा कि वह आएगा
* राम ने कि वह आएगा कहा`,
      argument: [
        'Compare the three positions on meaning (definiteness, uniqueness) and on locality (can the जो-phrase be inside an island?).',
        'Multiple correlatives have no English counterpart: work out what any analysis must say about them.',
        'For कि-clauses, test whether the clause can ever stay before the verb, and what a pronoun (यह) before the verb adds.',
      ],
      tool: 'Method 4 parses relative clauses on objects; note which correlatives it cannot parse yet.',
      readings: ['Veneeta Srivastav (1991), The syntax and semantics of correlatives, NLLT', 'Veneeta Dayal (1996), Locality in WH Quantification (Kluwer)', 'Rajesh Bhatt (2003), Locality in correlatives, NLLT'],
      output: 'A paper on one correlative puzzle, with new judgement data.',
      next: 'By now you rely on many judgements. How reliable are they?',
    },
    {
      id: 'judgements', phase: 'method', title: 'Judgements as data', hi: 'स्वीकार्यता के आँकड़े',
      question: 'How stable are the judgements in the Hindi literature across speakers and regions, and where is acceptability gradient?',
      hypotheses: [
        ['Reliable', 'Textbook judgements replicate in formal experiments, as they largely do for English.'],
        ['Variable', 'Many Hindi judgements vary by region and by contact with other languages (for example ने in eastern varieties).'],
      ],
      evidence: `# Sentences worth testing with many speakers
% मैंने छींका
% घर जाकर मुझे भूख लगी
? उसने खाना नहीं खा लिया
राम ने रोटी खानी चाही`,
      argument: [
        'Choose 20 to 40 judgements from the papers you have read.',
        'Run a small rating study (for example a 1 to 7 scale) with speakers from several regions.',
        'Report which judgements replicate, which are gradient, and which vary by region.',
      ],
      tool: 'The % mark under “Test the data” records disagreement; keep one data set per speaker group to compare them.',
      readings: ['Jon Sprouse and Diogo Almeida (2012), Assessing the reliability of textbook data in syntax, Journal of Linguistics', 'Shravan Vasishth and Richard Lewis (2006), Argument-head distance and processing complexity, Language', 'Colin Masica (1991), The Indo-Aryan Languages (Cambridge)'],
      output: 'A replication study of Hindi textbook judgements.',
      next: 'Judgement data also tests machines. Turn the replicated judgements into a benchmark.',
    },
    {
      id: 'machines', phase: 'method', title: 'Hindi minimal pairs for machines', hi: 'मशीन और हिंदी व्याकरण',
      question: 'Do parsers and large language models know Hindi syntax: ने, को, agreement, long-distance agreement, correlatives?',
      hypotheses: [
        ['They know it', 'Models trained on large Hindi text prefer the grammatical member of a minimal pair.'],
        ['They do not', 'They do well on local agreement but fail where Hindi differs from English (ne, default agreement, correlatives).'],
      ],
      evidence: `# Minimal pairs: the first should be preferred
राम ने रोटी खाई
* राम ने रोटी खाया
लड़कियों ने किताबों को पढ़ा
* लड़कियों ने किताबों को पढ़ीं`,
      argument: [
        'Write minimal pairs for each phenomenon from the earlier stations, using the replicated judgements.',
        'Check what multilingual benchmarks already cover for Hindi (for example agreement) and what they leave out.',
        'Score several models; report by phenomenon, not just the average.',
      ],
      tool: 'The parser and “Test the data” already sort sentences into accepted and rejected: use them to check each pair before release.',
      readings: ['Alex Warstadt and others (2020), BLiMP: The Benchmark of Linguistic Minimal Pairs, TACL', 'Riyaz Ahmad Bhat and others (2017), The Hindi/Urdu Treebank Project (Handbook of Linguistic Annotation)', 'Universal Dependencies, Hindi HDTB treebank'],
      output: 'An open Hindi minimal-pair dataset and paper.',
      next: 'Models often fail where Hindi differs from English. List those differences next.',
    },
    {
      id: 'english', phase: 'method', title: 'Hindi, not English', hi: 'हिंदी बनाम अंग्रेज़ी',
      tables: [{
        title: 'What Hindi has and English lacks',
        lang: ['', 'hi', 'en', ''],
        head: ['Feature', 'Hindi', 'English', 'Counterpart in English?'],
        rows: [
          ['Ergative ने', 'राम ने रोटी खाई', 'Ram ate bread', 'None'],
          ['Verb agrees with the object', 'राम ने रोटी खाई (खाई agrees with रोटी)', 'Ram ate bread', 'None'],
          ['Gender on the verb', 'लड़का आया, लड़की आई', 'The boy came, the girl came', 'None'],
          ['को on a specific object', 'उसने एक किताब पढ़ी, उसने किताब को पढ़ा', 'He read a book, he read the book', 'Partial: articles do similar work'],
          ['Dative subject', 'मुझे भूख लगी, मुझे राम पसंद है', 'I am hungry, I like Ram', 'Partial: it seems to me; old methinks'],
          ['Postpositions', 'घर में, राम के साथ', 'in the house, with Ram', 'Mirror image: prepositions'],
          ['Verb-final order, free scrambling', 'राम ने किताब पढ़ी, किताब राम ने पढ़ी', 'Ram read the book', 'Partial: topicalisation (That book, Ram read)'],
          ['Understood subject and object', 'खाना खाया? हाँ, खा लिया', 'Did you eat? Yes, I ate it', 'Partial: diary style (Ate it. Went home.)'],
          ['Compound verbs', 'खा लिया, सो गया, तोड़ डाला', 'ate up, fell asleep, smashed', 'Partial: particles (up, off)'],
          ['Conjunct verbs', 'मदद करना, शुरू होना', 'give help, take a walk', 'Partial: fewer light verbs'],
          ['Converbs', 'खाकर गया, खाते हुए गया', 'Having eaten, he left; he left eating', 'Yes, used less'],
          ['Stacked aspect', 'वह खाता रहा था, मैं खा रहा होता हूँ', 'He had kept eating', 'Partial: kept + -ing, had been -ing; no progressive under a habitual'],
          ['Habitual marked in the present', 'वह रोज़ खाता है', 'He eats every day', 'Partial: used to, would (past only)'],
          ['Presumptive होगा', 'वह आया होगा, वह घर पर होगा', 'He must have come, he must be at home', 'Partial: a modal verb, not a verb form'],
          ['Ability passive', 'मुझसे खाया नहीं गया', 'I could not bring myself to eat', 'None'],
          ['Causative suffixes', 'पढ़ना, पढ़ाना, पढ़वाना', 'read, teach, have someone read', 'None: separate verbs (make, have)'],
          ['Honorific grammar', 'तू आ, तुम आओ, आप आइए', 'Come', 'None'],
          ['Correlative clauses', 'जो आया, वह गया', 'The one who came left', 'Partial: old style (Who steals my purse steals trash)'],
          ['Yes/no questions with क्या', 'क्या तुम आओगे?', 'Will you come?', 'None: English inverts the auxiliary'],
          ['Question word in place', 'तुम क्या खाओगे?', 'What will you eat?', 'Partial: echo questions (You will eat what?)'],
          ['Focus particles ही, भी, तो', 'राम ही आया, राम भी आया', 'Only Ram came, Ram came too', 'Partial: only, too, even, stress'],
          ['Echo words', 'चाय-वाय, किताब-विताब', 'tea and things', 'Partial: fancy-shmancy'],
          ['वाला', 'दिल्ली वाला, जाने वाला', 'the one from Delhi, about to go', 'Partial: -er, the one'],
        ],
        note: 'Verdicts are starting points to test, not results. None: no grammatical counterpart. Partial: English has something similar, but as a separate word, a lexical item, or a marginal or old-fashioned pattern. Yes: the same construction, used less. Add your own rows in the Notes below.',
      }, {
        title: 'The other way round: what English has and Hindi lacks',
        lang: ['', 'en', 'hi', ''],
        head: ['Feature', 'English', 'Hindi', 'Counterpart in Hindi?'],
        rows: [
          ['Articles', 'a book, the book', 'किताब, एक किताब', 'Partial: एक, को, word order'],
          ['do-support', 'Did you eat? I did not eat.', 'क्या तुमने खाया? मैंने नहीं खाया।', 'None (compare होना-support in "Words or morphemes in the tree?")'],
          ['Inversion in questions', 'Will you come?', 'क्या तुम आओगे?', 'None'],
          ['Question word moved to the front', 'What did you eat?', 'तुमने क्या खाया?', 'None: it stays in place'],
          ['Expletive subjects', 'It is raining. There is a book.', 'बारिश हो रही है। एक किताब है।', 'None'],
          ['Tense and person in one suffix', 'eats (-s), ate', 'खाता है (aspect and tense on separate words)', 'Partial: the future खाऊँगा'],
          ['Phrasal verbs', 'give up, look after', 'छोड़ देना, देखभाल करना', 'Partial: compound and conjunct verbs'],
        ],
        note: 'The comparison is about different choices, not more or less grammar.',
      }],
      question: 'Which properties of Hindi grammar have no counterpart in English? For each: is the difference one of kind (English has nothing like it) or of degree (English has a counterpart, but lexical, marginal or rare)?',
      hypotheses: [
        ['Different in kind', 'Some Hindi categories have no English counterpart at all: ergative ने, verbs that agree in gender and with the object, honorific grammar, causative suffixes, the ability passive.'],
        ['Different in degree', 'For many apparent differences English has a counterpart (kept eating, having eaten, give a push), but as a separate word, a marginal pattern or a rarer choice. A claim that something is "only in Hindi" has to survive that comparison.'],
      ],
      evidence: `# Candidates for a difference in kind
राम ने रोटी खाई
लड़की आई
मुझसे खाया नहीं गया
आप आइए
उसने किताब पढ़वाई
# Candidates for a difference in degree
वह खाता रहा था
खाना खाकर वह गया
जो आया, वह गया
उसने खाना खा लिया`,
      argument: [
        'Go row by row. For each property, find the closest English construction (not the usual translation) and decide: none, partial or yes.',
        'For a partial verdict, say what the difference is: a separate word instead of a suffix, a word instead of a rule, a marginal or old-fashioned pattern, or only frequency.',
        'Add rows as you find them, each with the Hindi sentence and the closest English attempt.',
        'Before calling a property unique to Hindi, check a third language. Many of these are shared across South Asia (Masica 1976), and some, like converbs, are found from Turkish to Japanese.',
        'Use the second table as a check: English has properties that Hindi lacks too.',
      ],
      tool: 'The English to Hindi page lists where Thomas\'s rules for English change for Hindi. Draw a Hindi sentence in Method 1 and compare it with Thomas\'s tree for its English translation.',
      readings: ['Colin Masica (1976), Defining a Linguistic Area: South Asia', 'Robert Lado (1957), Linguistics Across Cultures', 'Carl James (1980), Contrastive Analysis', 'Yamuna Kachru (2006), Hindi', 'Annie Montaut (2004), A Grammar of Hindi (Lincom)', 'Matthew Dryer and Martin Haspelmath (eds.) (2013), The World Atlas of Language Structures Online'],
      output: 'A contrastive grammar of Hindi and English for teaching, and a list of candidate Hindi properties to test against other languages.',
      next: 'Bring all of it together.',
    },
    {
      id: 'synthesis', phase: 'method', title: 'Synthesis', hi: 'संश्लेषण',
      question: 'What is the grammar of Hindi that all these results add up to, and can it be stated precisely enough to run?',
      hypotheses: [
        ['A formal fragment', 'The results can be stated as one explicit grammar that a parser runs and anyone can test.'],
        ['Descriptive grammar', 'The results are better presented as a reference grammar of Hindi syntax for teaching.'],
      ],
      evidence: '',
      argument: [
        'Collect the positions from each station on this page.',
        'Check that they are consistent with each other (for example your DP answer and your agreement rule).',
        'Write them as one grammar, and keep the data sets as its test suite.',
      ],
      tool: 'My Grammar (Method 3) lets you write the grammar; the Lab data sets are its tests.',
      readings: ['Tara Mohanan (1994), Argument Structure in Hindi', 'Yamuna Kachru (2006), Hindi', 'Annie Montaut (2004), A Grammar of Hindi (Lincom)', 'Vivek Tripathi and Dinesh Rathod, the earlier HindiTree paper'],
      output: 'A monograph or open grammar of Hindi syntax, with its data.',
      next: '',
    },
  ];

  /** Draws the tab. lab gives { data, save, open, run, newId, METHODS }. */
  function render(el, lab) {
    const { data, save, open, run, newId, METHODS } = lab;
    // Earlier notes ({ status, view, found }) are kept in the data and in Export, but no longer shown.
    const state = data.whatzit || (data.whatzit = { open: STATIONS[0].id, notes: {} });
    if (!STATIONS.some((x) => x.id === state.open)) state.open = STATIONS[0].id;
    const index = STATIONS.findIndex((x) => x.id === state.open);
    const st = STATIONS[index];
    const terms = HT.concepts ? HT.concepts.forStation(st.id) : [];

    // Each question has its own data set, created from its evidence the first time it is opened.
    // Opening a question makes its data set the current one, so lesson examples and Corpus
    // sentences are added to it.
    let own = data.sets.find((x) => x.station === st.id);
    if (!own && run) {
      own = { id: newId(), name: st.title, station: st.id, text: st.evidence || '', notes: '' };
      data.sets.push(own);
    }
    if (state.lastOpen !== st.id && own) {
      data.current = own.id;
      state.lastOpen = st.id;
    }
    const set = data.sets.find((x) => x.id === data.current) || own;
    if (!(METHODS || []).some(([id]) => id === data.method)) data.method = 'thomas';
    save(data);

    const node = (x) => {
      const n = STATIONS.indexOf(x) + 1;
      return `<button class="wz-node ${x.id === st.id ? 'on' : ''}" data-station="${x.id}" aria-pressed="${x.id === st.id}">
        <span class="wz-num">${n}</span><span class="wz-name">${esc(x.title)}<span lang="hi">${esc(x.hi)}</span></span></button>`;
    };
    const mark = (line) => {
      const m = line.match(/^(\*|\?\?|\?|%|#(?=\S))\s*/);
      return m ? [m[1], line.slice(m[0].length)] : ['', line];
    };
    const evidence = st.evidence ? st.evidence.split('\n').map((line) => (line.startsWith('# ')
      ? `<li class="wz-ev-head">${esc(line.slice(2))}</li>`
      : (([m, s]) => `<li><span class="wz-mark">${esc(m)}</span><span lang="hi">${esc(s)}</span></li>`)(mark(line)))).join('') : '';

    el.innerHTML = `
      <header class="page-head"><p>Research questions on Hindi syntax, in order. For each: competing hypotheses, the Hindi evidence that decides between them,
        and how the argument goes. Each question builds on the one before. Check every reference before citing it.</p></header>
      <section class="card wz-map" aria-label="Research path">
        <div class="wz-phases">${PHASES.map((p, i) => `<div class="wz-phase">
          <p class="wz-phase-name"><b>${['I', 'II', 'III', 'IV'][i]}. ${esc(p.name)}</b><span lang="hi">${esc(p.hi)}</span><span class="hint">${esc(p.blurb)}</span></p>
          <div class="wz-line">${STATIONS.filter((x) => x.phase === p.id).map(node).join('')}</div></div>`).join('')}</div>
      </section>

      <section class="card wz-detail">
        <p class="wz-kicker">${index + 1} of ${STATIONS.length} · ${esc(PHASES.find((p) => p.id === st.phase).name)}</p>
        <h2>${esc(st.title)} <span lang="hi">${esc(st.hi)}</span></h2>
        <p class="wz-question">${esc(st.question)}</p>
        <div class="wz-hyp">${st.hypotheses.map(([name, claim], i) => `${i ? '<span class="wz-vs">or</span>' : ''}
          <div class="wz-h"><b>H${i + 1}. ${esc(name)}</b><p>${esc(claim)}</p></div>`).join('')}</div>
        ${terms.length && open ? `<p class="concept-see">Concepts: ${terms.map((c) => `<button class="link" data-concept="${esc(c.id)}">${esc(c.term)}</button>`).join(', ')}</p>` : ''}
      </section>

      ${(st.tables || (st.table ? [st.table] : [])).map((tb) => `<section class="card wz-table"><h2>${esc(tb.title)}</h2>
        <div class="wz-table-scroll"><table class="ff"><tr>${tb.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>
        ${tb.rows.map((r) => `<tr>${r.map((c, i) => { const lang = tb.lang ? tb.lang[i] : (i ? 'hi' : ''); return lang ? `<td lang="${lang}">${esc(c)}</td>` : `<td>${esc(c)}</td>`; }).join('')}</tr>`).join('')}</table></div>
        ${tb.note ? `<p class="hint">${esc(tb.note)}</p>` : ''}</section>`).join('')}

      <div class="lesson-cards">
        ${evidence ? `<section class="card lesson-card"><h2>Evidence</h2><ul class="wz-evidence">${evidence}</ul>
          <p class="hint">Starting judgements: check them with speakers. They are also the starting data under “Test the data” below.</p></section>` : ''}
        <section class="card lesson-card"><h2>How the argument goes</h2><ol>${st.argument.map((a) => `<li>${esc(a)}</li>`).join('')}</ol>
          <p><b>With HindiTree:</b> ${esc(st.tool)}</p></section>
        <section class="card lesson-card"><h2>Readings</h2><ul>${st.readings.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
          <p><b>Result:</b> ${esc(st.output)}</p>${st.next ? `<p class="hint"><b>Next:</b> ${esc(st.next)}</p>` : ''}</section>
      </div>

      ${set && run ? `<section class="card wz-test">
        <div class="row between"><h2>Test the data</h2>
          <label class="inline">Data set <select id="wz-set">${data.sets.map((x) =>
            `<option value="${esc(x.id)}" ${x.id === set.id ? 'selected' : ''}>${esc(x.name)}${x.station === st.id ? ' (this question)' : ''}</option>`).join('')}</select></label></div>
        <p class="hint">One sentence per line with its judgement: <b>*</b> unacceptable, <b>?</b> odd, <b>??</b> very odd, <b>#</b> odd meaning (no space: #पत्थर…), <b>%</b> speakers differ.
          A line starting with <b>#&nbsp;</b> is a heading and <b>//</b> starts a comment. Run it to see where a method over- or undergenerates.</p>
        <textarea id="wz-text" rows="10" spellcheck="false" lang="hi">${esc(set.text)}</textarea>
        <div class="row method-actions">
          <label class="inline">Test with <select id="wz-method">${METHODS.map(([id, name]) =>
            `<option value="${id}" ${id === data.method ? 'selected' : ''}>${esc(name)}</option>`).join('')}</select></label>
          <button class="btn primary" id="wz-run">Run</button>
          ${set.station === st.id && st.evidence && set.text !== st.evidence ? '<button class="btn small" id="wz-reset">Start again from the evidence</button>' : ''}
          ${set.station ? '' : '<button class="btn small danger" id="wz-delete">Delete this data set</button>'}
        </div>
        <div id="wz-results" hidden></div>
      </section>` : ''}

      <div class="row between wz-nav">
        <button class="btn small" id="wz-prev" ${index ? '' : 'disabled'}>← ${index ? esc(STATIONS[index - 1].title) : 'Previous'}</button>
        <button class="btn small" id="wz-next" ${index < STATIONS.length - 1 ? '' : 'disabled'}>${index < STATIONS.length - 1 ? esc(STATIONS[index + 1].title) : 'Next'} →</button>
      </div>`;

    const go = (id) => {
      state.open = id;
      save(data);
      render(el, lab);
      el.querySelector('.wz-detail').scrollIntoView({ block: 'nearest' });
    };
    el.querySelectorAll('[data-station]').forEach((b) => { b.onclick = () => go(b.dataset.station); });
    el.querySelectorAll('[data-concept]').forEach((b) => { b.onclick = () => open('concepts', b.dataset.concept); });
    el.querySelector('#wz-prev').onclick = () => index && go(STATIONS[index - 1].id);
    el.querySelector('#wz-next').onclick = () => index < STATIONS.length - 1 && go(STATIONS[index + 1].id);
    const test = el.querySelector('.wz-test');
    if (!test) return;
    const $ = (q) => test.querySelector(q);
    const keep = () => {
      set.text = $('#wz-text').value.slice(0, 50000);
      data.method = $('#wz-method').value;
      save(data);
    };
    $('#wz-text').oninput = keep;
    $('#wz-method').onchange = keep;
    $('#wz-set').onchange = (e) => {
      keep();
      data.current = e.target.value;
      save(data);
      render(el, lab);
    };
    $('#wz-run').onclick = () => {
      keep();
      const results = $('#wz-results');
      results.hidden = false;
      run(results, set.text, data.method);
    };
    const reset = $('#wz-reset');
    if (reset) reset.onclick = () => { set.text = st.evidence; save(data); render(el, lab); };
    const del = $('#wz-delete');
    if (del) {
      del.onclick = () => {
        if (!window.confirm(`Delete the data set “${set.name}”? This cannot be undone (unless you exported the Lab).`)) return;
        data.sets = data.sets.filter((x) => x !== set);
        data.current = own.id;
        save(data);
        render(el, lab);
      };
    }
  }

  HT.whatzit = { render, STATIONS, PHASES };
})(globalThis.HT = globalThis.HT || {});
