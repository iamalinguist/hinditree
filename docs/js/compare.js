/*
 * Hindi Lab, Compare tab: an English sentence and its Hindi equivalent, tree
 * beside tree, with a list of pairs grouped by part of speech.
 *
 * The English trees are written by hand in Thomas's style (AUX before V, with
 * (pres) and (past) under TENSE), in HindiTree's bracket notation. The Hindi
 * trees are parsed live with Method 1, so they are the trees the app gives.
 * Both can be changed: edit the English brackets or type another Hindi sentence.
 */
(function (HT) {
  'use strict';
  const { esc } = HT.util;

  // [group, id, English, English tree, Hindi, what to notice]
  const PAIRS = [
    ['Nouns and determiners', 'the-boy', 'The boy came',
      '[S [NP=S [DET The] [N boy]] [VP [Vgp.intrans [AUX [TENSE (past)]] [V.intrans came]]]]',
      'लड़का आया',
      'Hindi has no article: लड़का alone can mean "the boy" or "a boy", so the Hindi NP has no DET. The past is drawn as a silent (past) in both, but English came is irregular, while Hindi आया is a perfective participle.'],
    ['Nouns and determiners', 'a-boy', 'A boy came',
      '[S [NP=S [DET A] [N boy]] [VP [Vgp.intrans [AUX [TENSE (past)]] [V.intrans came]]]]',
      'एक लड़का आया',
      'एक ("one") can do the job of English a. It is a numeral used as an indefinite, and is often left out.'],
    ['Pronouns', 'he-eats', 'He eats an apple',
      '[S [NP=S [PRO He]] [VP [Vgp.trans [AUX [TENSE (pres)]] [V.trans eats]] [NP=dO [DET an] [N apple]]]]',
      'वह सेब खाता है',
      'English he and she show gender in the pronoun; Hindi वह does not. Gender shows on the verb instead: वह सेब खाता है (he), वह सेब खाती है (she).'],
    ['Verbs: intransitive', 'went-home', 'The boy went home',
      '[S [NP=S [DET The] [N boy]] [VP [Vgp.intrans [AUX [TENSE (past)]] [V.intrans went]] [AdvP=A [Adv home]]]]',
      'लड़का घर गया',
      'The verb group comes after everything else in Hindi (verb-final) and first in the English VP. घर and home are both adverbials here.'],
    ['Verbs: transitive', 'eats-apple', 'Ram eats an apple',
      '[S [NP=S [N Ram]] [VP [Vgp.trans [AUX [TENSE (pres)]] [V.trans eats]] [NP=dO [DET an] [N apple]]]]',
      'राम सेब खाता है',
      'SVO against SOV. In English, AUX comes before V and the present tense is fused into eats (-s). In Hindi, AUX comes after V: the habitual -ता is on the verb and the present tense is a separate word, है.'],
    ['Verbs: transitive', 'ate-apple', 'Ram ate an apple',
      '[S [NP=S [N Ram]] [VP [Vgp.trans [AUX [TENSE (past)]] [V.trans ate]] [NP=dO [DET an] [N apple]]]]',
      'राम ने सेब खाया',
      'In the perfective a transitive subject takes ने, and the verb then agrees with the object (राम ने रोटी खाई). English marks no case on Ram and always agrees with the subject.'],
    ['Verbs: ditransitive', 'gave-book', 'Ram gave Sita a book',
      '[S [NP=S [N Ram]] [VP [Vgp.ditrans [AUX [TENSE (past)]] [V.ditrans gave]] [NP=iO [N Sita]] [NP=dO [DET a] [N book]]]]',
      'राम ने सीता को किताब दी',
      'English marks the indirect object by position (gave Sita a book). Hindi marks it with को, so the order can change. दी is feminine because it agrees with किताब.'],
    ['Copula', 'is-happy', 'Ram is happy',
      '[S [NP=S [N Ram]] [VP [Vgp.intens [AUX [TENSE (pres)]] [V.intens is]] [AP=sC [A happy]]]]',
      'राम खुश है',
      'Both languages need the copula. In Hindi it comes last, and the subject complement comes before it.'],
    ['Copula', 'tall-boy', 'He is a tall boy',
      '[S [NP=S [PRO He]] [VP [Vgp.intens [AUX [TENSE (pres)]] [V.intens is]] [NP=sC [DET a] [AP [A tall]] [N boy]]]]',
      'वह लंबा लड़का है',
      'The Hindi adjective agrees with its noun: लंबा लड़का, लंबी लड़की, लंबे लड़के. English tall never changes.'],
    ['Auxiliaries', 'progressive', 'Ram is eating an apple',
      '[S [NP=S [N Ram]] [VP [Vgp.trans [AUX [TENSE (pres)] [PROG is]] [V.trans eating]] [NP=dO [DET an] [N apple]]]]',
      'राम सेब खा रहा है',
      'English marks the progressive twice, with be and with -ing on the verb. Hindi uses the bare stem खा with रहा, and the tense is again a separate word, है.'],
    ['Auxiliaries', 'perfect', 'Ram has eaten an apple',
      '[S [NP=S [N Ram]] [VP [Vgp.trans [AUX [TENSE (pres)] [PERF has]] [V.trans eaten]] [NP=dO [DET an] [N apple]]]]',
      'राम ने सेब खाया है',
      'English has + -en against Hindi perfective खाया + है. The Hindi form still brings ने. Hindi also allows a past adverb with it (% वह कल ही आया है), which English does not (*He has come yesterday).'],
    ['Auxiliaries', 'future', 'Ram will eat an apple',
      '[S [NP=S [N Ram]] [VP [Vgp.trans [AUX [MOD will]] [V.trans eat]] [NP=dO [DET an] [N apple]]]]',
      'राम सेब खाएगा',
      'English will is a separate word. The Hindi future is a suffix on the verb (the subjunctive खाए + -गा), so there is no auxiliary word at all.'],
    ['Auxiliaries', 'modal', 'Ram can eat an apple',
      '[S [NP=S [N Ram]] [VP [Vgp.trans [AUX [MOD can]] [V.trans eat]] [NP=dO [DET an] [N apple]]]]',
      'राम सेब खा सकता है',
      'English can has no -s and no infinitive. Hindi सकना inflects like a verb (सकता, सका, सकेगा) and needs है for the present tense.'],
    ['Negation', 'not-eat', 'I do not eat food',
      '[S [NP=S [PRO I]] [VP [Vgp.trans [AUX [TENSE (pres)] [DO do]] [NEG not] [V.trans eat]] [NP=dO [N food]]]]',
      'मैं खाना नहीं खाता',
      'English needs do to carry the tense when not is present (do-support). Hindi puts नहीं before the verb, and the present-tense है can be left out after नहीं. Tree: Thomas draws do-support but never shows where not goes; NEG is HindiTree’s own label.'],
    ['Negation', 'did-not', 'Ram did not eat the apple',
      '[S [NP=S [N Ram]] [VP [Vgp.trans [AUX [TENSE (past)] [DO did]] [NEG not] [V.trans eat]] [NP=dO [DET the] [N apple]]]]',
      'राम ने सेब नहीं खाया',
      'In English the past moves from the verb onto did (did eat, not ate). In Hindi the verb keeps its perfective form, and ने stays. Tree: Thomas draws do-support but never shows where not goes; NEG is HindiTree’s own label.'],
    ['Questions', 'yes-no', 'Does Ram eat an apple?',
      '[S [AUX [TENSE (pres)] [DO Does]] [NP=S [N Ram]] [VP [Vgp.trans [V.trans eat]] [NP=dO [DET an] [N apple]]]]',
      'क्या राम सेब खाता है',
      'English moves the auxiliary before the subject (inversion), with do-support. Hindi keeps the statement order and adds the particle क्या, or uses only intonation. Tree: Thomas says the auxiliary and subject change places in questions but draws no question tree; this one is HindiTree’s.'],
    ['Adjectives and adverbs', 'very-fast', 'The boy runs very fast',
      '[S [NP=S [DET The] [N boy]] [VP [Vgp.intrans [AUX [TENSE (pres)]] [V.intrans runs]] [AdvP=A [deg very] [Adv fast]]]]',
      'लड़का बहुत तेज़ दौड़ता है',
      'The adverb phrase comes after the verb in English and before it in Hindi. Inside the phrase the order is the same: degree word first (very fast, बहुत तेज़).'],
    ['Adjectives and adverbs', 'beautiful', 'That girl is beautiful',
      '[S [NP=S [DET That] [N girl]] [VP [Vgp.intens [AUX [TENSE (pres)]] [V.intens is]] [AP=sC [A beautiful]]]]',
      'वह लड़की सुंदर है',
      'वह is a determiner here ("that"), the same word as the pronoun वह. सुंदर is one of the adjectives that never change form (compare लंबा, लंबी).'],
    ['Prepositions and postpositions', 'on-table', 'The book is on the table',
      '[S [NP=S [DET The] [N book]] [VP [Vgp.intens [AUX [TENSE (pres)]] [V.intens is]] [PP=sC [P on] [NP [DET the] [N table]]]]]',
      'किताब मेज़ पर है',
      'English P comes before its NP (a preposition); Hindi P comes after it (a postposition). This matches head-final order in the rest of Hindi: the verb follows its object too.'],
    ['Clauses', 'said-that', 'Ram said that Sita will come',
      '[S [NP=S [N Ram]] [VP [Vgp.trans [AUX [TENSE (past)]] [V.trans said]] [S2=dO [sub that] [S [NP=S [N Sita]] [VP [Vgp.intrans [AUX [MOD will]] [V.intrans come]]]]]]]',
      'राम ने कहा कि सीता आएगी',
      'The कि-clause follows the verb, unlike a noun object, so here Hindi looks like English. Hindi keeps the speaker\'s own tense (आएगी); written English often shifts it back (would come).'],
    ['Clauses', 'hungry', 'I felt hungry',
      '[S [NP=S [PRO I]] [VP [Vgp.intens [AUX [TENSE (past)]] [V.intens felt]] [AP=sC [A hungry]]]]',
      'मुझे भूख लगी',
      'English I is an ordinary subject. Hindi मुझे is dative (an experiencer), and the verb agrees with भूख ("hunger"), a noun where English uses an adjective.'],
    ['Nouns and determiners', 'boys-came', 'The boys came',
      '[S [NP=S [DET The] [N boys]] [VP [Vgp.intrans [AUX [TENSE (past)]] [V.intrans came]]]]',
      'लड़के आए',
      'Both languages mark the plural on the noun (boy-s, लड़का → लड़के). Only Hindi marks it again on the verb: आया becomes आए.'],
    ['Nouns and determiners', 'these-books', 'These books are good',
      '[S [NP=S [DET These] [N books]] [VP [Vgp.intens [AUX [TENSE (pres)]] [V.intens are]] [AP=sC [A good]]]]',
      'ये किताबें अच्छी हैं',
      'Hindi shows number on ये, किताबें and हैं, and the adjective अच्छी agrees in gender. English shows number on these, books and are, but never on good.'],
    ['Nouns and determiners', 'two-boys', 'Two boys came',
      '[S [NP=S [AP [A Two]] [N boys]] [VP [Vgp.intrans [AUX [TENSE (past)]] [V.intrans came]]]]',
      'दो लड़के आए',
      'Method 1 draws the numeral दो as an adjective, and the English tree follows it. Is a numeral a DET or an A? Test it: can it follow a determiner (ये दो लड़के, these two boys)? Tree: Thomas does not list numerals among the determiners.'],
    ['Nouns and determiners', 'some-people', 'Some people came',
      '[S [NP=S [DET Some] [N people]] [VP [Vgp.intrans [AUX [TENSE (past)]] [V.intrans came]]]]',
      'कुछ लोग आए',
      'कुछ and some are both quantifying determiners. लोग, like people, is plural in meaning without a plural ending.'],
    ['Possessives', 'my-brother', 'My brother is a doctor',
      '[S [NP=S [DET My] [N brother]] [VP [Vgp.intens [AUX [TENSE (pres)]] [V.intens is]] [NP=sC [DET a] [N doctor]]]]',
      'मेरा भाई डॉक्टर है',
      'English needs a before doctor; Hindi needs nothing. मेरा agrees with the noun it goes with (मेरा भाई, मेरी बहन), not with the speaker; my never changes.'],
    ['Possessives', 'rams-house', 'Ram’s house is big',
      '[S [NP=S [DET [POSS [NP [N Ram]] ’s]] [N house]] [VP [Vgp.intens [AUX [TENSE (pres)]] [V.intens is]] [AP=sC [A big]]]]',
      'राम का घर बड़ा है',
      'English ’s and Hindi का both follow the possessor, so here the orders match. But का agrees with the possessed noun (राम की किताब), and Method 1 draws it as POSS inside DET. Tree: as Thomas draws a genitive, POSS (NP + ’s) under DET.'],
    ['Pronouns', 'saw-me', 'He saw me',
      '[S [NP=S [PRO He]] [VP [Vgp.trans [AUX [TENSE (past)]] [V.trans saw]] [NP=dO [PRO me]]]]',
      'उसने मुझे देखा',
      'Pronouns keep case in both languages (I/me, मैं/मुझे). Hindi has an ergative form too: उसने is उस + ने, used because देखा is perfective and transitive.'],
    ['Pronouns', 'we-go-home', 'We will go home',
      '[S [NP=S [PRO We]] [VP [Vgp.intrans [AUX [MOD will]] [V.intrans go]] [AdvP=A [Adv home]]]]',
      'हम घर जाएँगे',
      'The verb जाएँगे carries person, number and future in one word, where English uses will + go. In some varieties हम also means "I".'],
    ['Verbs: intransitive', 'girl-laughed', 'The girl laughed',
      '[S [NP=S [DET The] [N girl]] [VP [Vgp.intrans [AUX [TENSE (past)]] [V.intrans laughed]]]]',
      'लड़की हँसी',
      'हँसी is feminine to agree with लड़की (लड़का हँसा); English -ed is the same for every subject. Intransitive subjects take no ने, even in the perfective.'],
    ['Verbs: intransitive', 'came-yesterday', 'Ram came yesterday',
      '[S [NP=S [N Ram]] [VP [Vgp.intrans [AUX [TENSE (past)]] [V.intrans came]] [AdvP=A [Adv yesterday]]]]',
      'राम कल आया',
      'कल means both "yesterday" and "tomorrow"; the tense of the verb decides (राम कल आएगा, "Ram will come tomorrow").'],
    ['Verbs: ditransitive', 'wrote-letter', 'Sita wrote Ram a letter',
      '[S [NP=S [N Sita]] [VP [Vgp.ditrans [AUX [TENSE (past)]] [V.ditrans wrote]] [NP=iO [N Ram]] [NP=dO [DET a] [N letter]]]]',
      'सीता ने राम को पत्र लिखा',
      'Three NPs, three markings in Hindi: ने, को and nothing. In English only the order tells you who received the letter.'],
    ['Auxiliaries', 'was-eating', 'Ram was eating food',
      '[S [NP=S [N Ram]] [VP [Vgp.trans [AUX [TENSE (past)] [PROG was]] [V.trans eating]] [NP=dO [N food]]]]',
      'राम खाना खा रहा था',
      'English puts the past on be (was); Hindi puts it on the last word, था. There is no ने, because the verb is not perfective.'],
    ['Auxiliaries', 'already-eaten', 'Ram has eaten the apple already',
      '[S [NP=S [N Ram]] [VP [Vgp.trans [AUX [TENSE (pres)] [PERF has]] [V.trans eaten]] [NP=dO [DET the] [N apple]] [AdvP=A [Adv already]]]]',
      'राम सेब खा चुका है',
      'Hindi has a verb for "already": चुकना after the bare stem. Unlike perfective खाया, खा चुका does not bring ने (*राम ने सेब खा चुका है).'],
    ['Auxiliaries', 'ate-up', 'Ram ate up the apple',
      '[S [NP=S [N Ram]] [VP [Vgp.trans [AUX [TENSE (past)]] [V.trans ate]] [PP=A [P up]] [NP=dO [DET the] [N apple]]]]',
      'राम सेब खा गया',
      'A compound verb: गया adds completion, as up does in ate up. The second verb decides ने: खा गया takes none, खा लिया does (राम ने सेब खा लिया). Tree: Thomas treats a particle like up (Sally looked up) as a PP with only a P, functioning as A.'],
    ['Modality', 'want-to-go', 'I want to go',
      '[S [NP=S [PRO I]] [VP [Vgp.trans [AUX [TENSE (pres)]] [V.trans want]] [S2=dO [VP [Vgp.intrans [part to] [V.intrans go]]]]]]',
      'मैं जाना चाहता हूँ',
      'English to go and Hindi जाना are both non-finite clauses acting as the object of want / चाहना. The Hindi one comes before the verb, like any object.'],
    ['Modality', 'has-to-go', 'Ram has to go',
      '[S [NP=S [N Ram]] [VP [Vgp.trans [AUX [TENSE (pres)]] [V.trans has]] [S2=dO [VP [Vgp.intrans [part to] [V.intrans go]]]]]]',
      'राम को जाना है',
      'English Ram is an ordinary nominative subject; Hindi marks him with dative को. Is राम को still the subject? The subject tests (reflexive अपना, control) say yes. Tree: Thomas does not discuss have to; it is drawn like want to, with a non-finite clause as dO.'],
    ['Negation', 'did-not-come', 'Ram did not come',
      '[S [NP=S [N Ram]] [VP [Vgp.intrans [AUX [TENSE (past)] [DO did]] [NEG not] [V.intrans come]]]]',
      'राम नहीं आया',
      'English needs did; Hindi नहीं goes straight before the verb, which keeps its past form. Tree: NEG is HindiTree’s own label; Thomas does not draw negation.'],
    ['Imperatives', 'go', 'Go',
      '[S [VP [Vgp.intrans [V.intrans Go]]]]',
      'जाओ',
      'Both languages leave the subject unsaid. Hindi has three imperatives by politeness, जा, जाओ, जाइए; English has one. Tree: Thomas draws an imperative as S → VP, with no subject node; Method 1 gives the Hindi an empty pro subject.'],
    ['Imperatives', 'please-sit', 'Please sit',
      '[S [AdvP=A [Adv Please]] [VP [Vgp.intrans [V.intrans sit]]]]',
      'बैठिए',
      'English adds a word (please) for politeness; Hindi changes the verb ending (बैठो → बैठिए). Tree: Thomas draws an imperative as S → VP. She does not discuss please; it is drawn here as a sentence adverb, under S.'],
    ['Imperatives', 'do-not-go', 'Do not go',
      '[S [VP [Vgp.intrans [AUX [DO Do]] [NEG not] [V.intrans go]]]]',
      'मत जाओ',
      'Hindi has its own negative for commands, मत, not नहीं. English uses do-support even here. Tree: Thomas draws an imperative as S → VP, with no subject node. NEG is HindiTree’s own label.'],
    ['Questions', 'will-you-come', 'Will you come?',
      '[S [AUX [MOD Will]] [NP=S [PRO you]] [VP [Vgp.intrans [V.intrans come]]]]',
      'क्या तुम आओगे',
      'English inverts will and you. Hindi has no auxiliary to invert (the future is a suffix), so it uses क्या. Tree: Thomas draws no question tree; this one is HindiTree’s. A modal carries no tense, so AUX has no TENSE.'],
    ['Questions', 'what-eat', 'What does Ram eat?',
      '[S [NP=dO [PRO What]] [AUX [TENSE (pres)] [DO does]] [NP=S [N Ram]] [VP [Vgp.trans [V.trans eat]]]]',
      'राम क्या खाता है',
      'English moves the question word to the front (wh-movement). Hindi leaves क्या where the object goes (wh-in-situ). The same क्या is the yes/no particle when it comes first. Tree: Thomas does not analyse wh-questions; the fronted What is drawn flat under S.'],
    ['Questions', 'where-going', 'Where are you going?',
      '[S [AdvP=A [Adv Where]] [AUX [TENSE (pres)] [PROG are]] [NP=S [PRO you]] [VP [Vgp.intrans [V.intrans going]]]]',
      'तुम कहाँ जा रहे हो',
      'Again in situ: कहाँ sits where an adverb of place sits (तुम घर जा रहे हो). Tree: Thomas does not analyse wh-questions; the fronted Where is drawn flat under S.'],
    ['Questions', 'who-ate', 'Who ate?',
      '[S [NP=S [PRO Who]] [VP [Vgp.trans [AUX [TENSE (past)]] [V.trans ate]]]]',
      'किसने खाया',
      'The question word takes case like any subject: किसने is किस + ने. The object is unsaid, and Method 1 draws it as pro.'],
    ['Adjectives and adverbs', 'slowly', 'He walks slowly',
      '[S [NP=S [PRO He]] [VP [Vgp.intrans [AUX [TENSE (pres)]] [V.intrans walks]] [AdvP=A [Adv slowly]]]]',
      'वह धीरे धीरे चलता है',
      'Hindi often repeats the adverb (धीरे धीरे). Method 1 draws two AdvPs. Is the reduplicated form one constituent or two?'],
    ['Adjectives and adverbs', 'taller', 'Ram is taller than Sita',
      '[S [NP=S [N Ram]] [VP [Vgp.intens [AUX [TENSE (pres)]] [V.intens is]] [AP=sC [A taller] [PP [P than] [NP [N Sita]]]]]]',
      'राम सीता से लंबा है',
      'Hindi has no comparative ending: लंबा stays लंबा, and से marks the standard. The English than-phrase sits inside the AP; Method 1 makes सीता से a separate PP.'],
    ['Prepositions and postpositions', 'in-house', 'Ram is in the house',
      '[S [NP=S [N Ram]] [VP [Vgp.intens [AUX [TENSE (pres)]] [V.intens is]] [PP=sC [P in] [NP [DET the] [N house]]]]]',
      'राम घर में है',
      'में follows its NP, and puts the noun in the oblique (कमरा → कमरे में). English prepositions never change the noun.'],
    ['Prepositions and postpositions', 'from-delhi', 'Ram came from Delhi',
      '[S [NP=S [N Ram]] [VP [Vgp.intrans [AUX [TENSE (past)]] [V.intrans came]] [PP=A [P from] [NP [N Delhi]]]]]',
      'राम दिल्ली से आया',
      'से is "from" here. The PP is an adverbial in both languages.'],
    ['Prepositions and postpositions', 'with-knife', 'Ram cuts fruit with a knife',
      '[S [NP=S [N Ram]] [VP [Vgp.trans [AUX [TENSE (pres)]] [V.trans cuts]] [NP=dO [N fruit]] [PP=A [P with] [NP [DET a] [N knife]]]]]',
      'राम चाकू से फल काटता है',
      'से is also "with" (instrument) and "than" (comparison): one Hindi postposition for three English prepositions. Hindi puts the PP before the object here; both orders are possible.'],
    ['Prepositions and postpositions', 'with-sita', 'Ram went with Sita',
      '[S [NP=S [N Ram]] [VP [Vgp.intrans [AUX [TENSE (past)]] [V.intrans went]] [PP=A [P with] [NP [N Sita]]]]]',
      'राम सीता के साथ गया',
      'के साथ is a complex postposition: genitive के plus साथ ("company"). Method 1 treats it as one P.'],
    ['Coordination', 'ram-and-sita', 'Ram and Sita came',
      '[S [NP=S [NP [N Ram]] [coord and] [NP [N Sita]]] [VP [Vgp.intrans [AUX [TENSE (past)]] [V.intrans came]]]]',
      'राम और सीता आए',
      'Coordinated NPs make a plural subject in both languages, so the Hindi verb is plural आए.'],
    ['Clauses', 'came-and-slept', 'Ram came home and slept',
      '[S [NP=S [N Ram]] [VP [VP [Vgp.intrans [AUX [TENSE (past)]] [V.intrans came]] [AdvP=A [Adv home]]] [coord and] [VP [Vgp.intrans [AUX [TENSE (past)]] [V.intrans slept]]]]]',
      'राम घर आकर सो गया',
      'English coordinates two finite VPs. Hindi uses a converb (आकर), and only the last verb carries tense. See Whatzit? on converbs. Tree: Thomas coordinates whole clauses and NPs; two VPs under one subject is an extension.'],
    ['Clauses', 'boy-who-came', 'The boy who came is my brother',
      '[S [NP=S [DET The] [N′ [N boy] [S2 [NP=S [PRO who]] [VP [Vgp.intrans [AUX [TENSE (past)]] [V.intrans came]]]]]] [VP [Vgp.intens [AUX [TENSE (pres)]] [V.intens is]] [NP=sC [DET my] [N brother]]]]',
      'जो लड़का आया वह मेरा भाई है',
      'English puts the relative clause inside the NP, after the noun. Hindi uses a correlative: the जो-clause comes first and वह picks it up in the main clause. Tree: as Thomas draws it, the noun and the relative clause (S2) form N′.'],
    ['Clauses', 'if-you-come', 'If you come, I will go',
      '[S [S2=A [sub If] [S [NP=S [PRO you]] [VP [Vgp.intrans [AUX [TENSE (pres)]] [V.intrans come]]]]] [NP=S [PRO I]] [VP [Vgp.intrans [AUX [MOD will]] [V.intrans go]]]]',
      'अगर तुम आओ तो मैं जाऊँगा',
      'Hindi pairs अगर with तो ("then"), another correlative. The verb of the if-clause is subjunctive (आओ).'],
  ].map(([group, id, en, tree, hi, note]) => ({ group, id, en, tree, hi, note }));

  const GROUPS = ['Nouns and determiners', 'Possessives', 'Pronouns', 'Verbs: intransitive', 'Verbs: transitive',
    'Verbs: ditransitive', 'Copula', 'Auxiliaries', 'Modality', 'Negation', 'Imperatives', 'Questions',
    'Adjectives and adverbs', 'Prepositions and postpositions', 'Coordination', 'Clauses'];

  // English trees that go beyond Thomas's book: [what is not covered, pair id].
  // The same pairs also sit in their own groups; here they are gathered for checking.
  const BEYOND_NAME = 'Not covered in Thomas';
  const BEYOND = [
    ['Negation: where not goes', 'not-eat'], ['Negation: where not goes', 'did-not'], ['Negation: where not goes', 'did-not-come'],
    ['Negative imperative', 'do-not-go'], ['Yes/no question tree', 'yes-no'], ['Yes/no question tree', 'will-you-come'],
    ['Wh-question', 'what-eat'], ['Wh-question', 'where-going'], ['Numerals', 'two-boys'], ['please', 'please-sit'],
    ['have to', 'has-to-go'], ['Two VPs, one subject', 'came-and-slept'],
  ];

  // What Hindi does that English does not: [feature, statement, [Hindi, English] examples].
  // Not drawn; each is a starting point for a Whatzit? question.
  const FEATURES = [
    ['The experiencer comes first, in the dative',
      'English nearly always builds the sentence around a nominative subject who "is" or "does" something. Hindi often puts the person who feels or knows in the dative and lets the state itself (hunger, fever, knowledge) be what the verb agrees with. The nominative version exists (मैं भूखा हूँ) but is less usual.',
      [['मुझे (मुझको) भूख लगी है', 'I am hungry'], ['मुझे बुखार है', 'I have a fever'], ['मुझे राम पसंद है', 'I like Ram'], ['मुझे पता है', 'I know']]],
    ['No verb "have" for possession',
      'Hindi says what is near or belongs to someone, with a postposition and the verb "be".',
      [['मेरे पास किताब है', 'I have a book'], ['राम के दो भाई हैं', 'Ram has two brothers']]],
    ['Ergative ने in the perfective',
      'A transitive subject takes ने only when the verb is perfective. English subjects never change with aspect.',
      [['राम सेब खाता है', 'Ram eats an apple'], ['राम ने सेब खाया', 'Ram ate an apple']]],
    ['The verb can agree with the object',
      'When the subject has ने, the verb agrees with an unmarked object, not the subject.',
      [['राम ने रोटी खाई', 'Ram ate bread (खाई: feminine, for रोटी)'], ['सीता ने आम खाया', 'Sita ate a mango (खाया: masculine, for आम)']]],
    ['Grammatical gender on every noun',
      'Every noun is masculine or feminine, even things, and adjectives, possessives and verbs agree.',
      [['मेरा घर बड़ा है', 'My house is big'], ['मेरी किताब बड़ी है', 'My book is big']]],
    ['Compound verbs',
      'A second verb, emptied of its own meaning, adds completion, suddenness or benefit to the main verb.',
      [['वह गिर पड़ा', 'He fell (down, suddenly)'], ['मैंने खा लिया', 'I ate (it, for myself)'], ['उसने दे दिया', 'He gave (it away)']]],
    ['Conjunct verbs: noun + करना/होना',
      'Many English verbs are a noun or adjective plus a light verb in Hindi.',
      [['मैं इंतज़ार करूँगा', 'I will wait'], ['उसने मदद की', 'He helped']]],
    ['Converbs instead of "and"',
      'An event that comes first is a non-finite -कर form; only the last verb carries tense.',
      [['वह खाना खाकर सो गया', 'He ate and slept'], ['वह गाते हुए आया', 'He came singing']]],
    ['Dropped subjects and objects',
      'Either can be left out when the context makes it clear. English needs a pronoun.',
      [['खाना खाया? हाँ, खाया।', 'Did you eat? Yes, I ate (it).']]],
    ['Free word order',
      'Because case marking shows who did what, the order can change for emphasis or topic.',
      [['सेब राम ने खाया', 'It was Ram who ate the apple'], ['राम ने खाया सेब', 'Ram ate the apple (afterthought)']]],
    ['Correlatives',
      'Relative and conditional clauses come first and are picked up by a matching word.',
      [['जो आया, वह मेरा भाई है', 'The one who came is my brother'], ['जब तुम आओगे, तब हम चलेंगे', 'We will go when you come']]],
    ['Honorific plural',
      'Respect is shown with plural agreement even for one person.',
      [['पिताजी आ रहे हैं', 'Father is coming'], ['आप कहाँ जा रहे हैं?', 'Where are you going? (polite)']]],
    ['Reflexive possessive अपना',
      'अपना refers back to the subject, where English uses an ordinary possessive.',
      [['राम ने अपनी किताब पढ़ी', 'Ram read his (own) book'], ['राम ने उसकी किताब पढ़ी', 'Ram read his (someone else’s) book']]],
    ['Echo words and reduplication',
      'Repeating a word, or echoing it with a changed sound, adds "and the like" or intensity.',
      [['चाय-वाय पियो', 'Have some tea or something'], ['धीरे-धीरे चलो', 'Walk slowly']]],
    ['Emphatic particles',
      'ही, भी and तो attach after any phrase to add "only", "also" or contrast. English uses stress or extra words.',
      [['राम ही आया', 'Only Ram came'], ['राम भी आया', 'Ram came too'], ['राम तो आया', 'Ram, at least, came']]],
  ];

  function draw(tree, gloss) {
    return HT.render.draw(tree, { functions: true, gloss, translit: false, english: '' }).svg;
  }

  /** Draws the tab. lab gives { data, save }. */
  function render(el, lab) {
    const { data, save } = lab;
    const state = data.compare || (data.compare = { id: PAIRS[0].id });
    const pair = PAIRS.find((p) => p.id === state.id) || PAIRS[0];
    const open_ = new Set(data.compareOpen || []);

    let left = '';
    try {
      left = draw(HT.tree.fromBracket(pair.tree), false);
    } catch (error) {
      left = `<p class="hint">${esc(error.message)}</p>`;
    }
    const trees = HT.studio.treesFor(pair.hi);
    // "Draw from notation": the reader's own bracket notation replaces Method 1's tree.
    let right = '';
    if (state.notation) {
      try {
        right = draw(HT.tree.fromBracket(state.notation), !!state.gloss);
      } catch (error) {
        right = `<p class="hint bad">${esc(error.message)}</p>`;
      }
    } else {
      right = trees.length ? draw(trees[0], !!state.gloss) : '<p class="hint">Method 1 finds no tree for this sentence.</p>';
    }
    const notation = state.notation || (trees.length ? HT.tree.toBracket(trees[0]) : `[S ${pair.hi}]`);

    el.innerHTML = `
      <header class="page-head"><p>An English sentence and its Hindi equivalent, tree beside tree. The English trees are drawn by hand in Thomas's style;
        the Hindi trees are Method 1's own. Pick a sentence from the list, or use Draw from notation to change part of the Hindi tree and see the result in its place.</p></header>
      <div class="compare-grid">
        <section class="card compare-side">
          <h2>English</h2>
          <p class="compare-sentence">${esc(pair.en)}</p>
          <div class="compare-tree">${left}</div>
        </section>
        <section class="card compare-side">
          <div class="row between"><h2>Hindi</h2>
            <label class="inline"><input type="checkbox" id="cmp-gloss" ${state.gloss ? 'checked' : ''}> Glosses</label></div>
          <p class="compare-sentence" lang="hi">${esc(pair.hi)}${state.notation ? ' <span class="pill">your notation</span>' : ''}</p>
          <div class="compare-tree">${right}</div>
          ${state.editing ? `<div class="compare-notation">
            <textarea id="cmp-notation" rows="4" spellcheck="false" lang="hi" aria-label="Bracket notation">${esc(notation)}</textarea>
            <p class="hint">Change any part, e.g. <code>[NP=S [N राम]]</code>. =S, =dO, =iO, =sC and =A add functions; {gloss} after a word adds a gloss.</p>
            <div class="row"><button class="btn small primary" id="cmp-draw">Draw</button>
              ${state.notation ? '<button class="btn small" id="cmp-reset">Back to the Method 1 tree</button>' : ''}
              <button class="btn small" id="cmp-close">Close</button></div></div>`
          : `<div class="row"><button class="btn small" id="cmp-notation-open">Draw from notation</button>
              ${state.notation ? '<button class="btn small" id="cmp-reset">Back to the Method 1 tree</button>' : ''}</div>`}
        </section>
        <section class="card compare-list">
          ${GROUPS.map((g) => {
            const items = PAIRS.filter((p) => p.group === g);
            const open = open_.has(g) || pair.group === g;
            return `<details class="compare-group" data-group="${esc(g)}" ${open ? 'open' : ''}>
              <summary>${esc(g)} <span class="hint">(${items.length})</span></summary>
              <ul>${items.map((p) => `<li><button class="link ${p.id === pair.id ? 'on' : ''}" data-pair="${esc(p.id)}">${esc(p.en)}</button></li>`).join('')}</ul>
            </details>`;
          }).join('')}
          <details class="compare-group" data-group="${esc(BEYOND_NAME)}" ${open_.has(BEYOND_NAME) ? 'open' : ''}>
            <summary>${esc(BEYOND_NAME)} <span class="hint">(${BEYOND.length})</span></summary>
            <p class="hint">These English trees are HindiTree's own: the book does not draw these constructions.</p>
            <ul>${BEYOND.map(([what, id]) => {
              const p = PAIRS.find((x) => x.id === id);
              return `<li><button class="link ${p.id === pair.id ? 'on' : ''}" data-pair="${esc(p.id)}">${esc(p.en)}</button> <span class="hint">${esc(what)}</span></li>`;
            }).join('')}</ul>
          </details>
        </section>
      </div>
      <section class="card compare-note"><h2>What to notice</h2><p>${esc(pair.note)}</p>
        <h3>What Hindi does that English does not</h3>
        <ol class="compare-features">${FEATURES.map(([name, text, examples]) => `<li><b>${esc(name)}.</b> ${esc(text)}
          <ul>${examples.map(([hi, en]) => `<li><span lang="hi">${esc(hi)}</span> <span class="hint">${esc(en)}</span></li>`).join('')}</ul></li>`).join('')}</ol>
      </section>`;

    const rerender = () => { save(data); render(el, lab); };
    el.querySelectorAll('[data-pair]').forEach((b) => {
      b.onclick = () => {
        data.compare = { id: b.dataset.pair, gloss: state.gloss };
        data.compareOpen = [...el.querySelectorAll('.compare-group[open]')].map((d) => d.dataset.group);
        rerender();
      };
    });
    const remember = () => {
      data.compareOpen = [...el.querySelectorAll('.compare-group[open]')].map((d) => d.dataset.group);
      save(data);
    };
    el.querySelectorAll('.compare-group').forEach((d) => { d.ontoggle = remember; });
    el.querySelector('#cmp-gloss').onchange = (e) => { state.gloss = e.target.checked; rerender(); };
    const on = (id, fn) => { const b = el.querySelector(id); if (b) b.onclick = fn; };
    on('#cmp-notation-open', () => { state.editing = true; rerender(); });
    on('#cmp-close', () => { state.editing = false; rerender(); });
    on('#cmp-reset', () => { delete state.notation; rerender(); });
    on('#cmp-draw', () => {
      const value = el.querySelector('#cmp-notation').value.trim();
      if (value) state.notation = value.slice(0, 5000);
      else delete state.notation;
      rerender();
    });
  }

  HT.compare = { render, PAIRS, FEATURES, BEYOND };
})(globalThis.HT = globalThis.HT || {});
