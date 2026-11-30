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
      '[S [NP=S [N Ram]] [VP [Vgp.trans [AUX [TENSE (pres)] [MOD will]] [V.trans eat]] [NP=dO [DET an] [N apple]]]]',
      'राम सेब खाएगा',
      'English will is a separate word. The Hindi future is a suffix on the verb (the subjunctive खाए + -गा), so there is no auxiliary word at all.'],
    ['Auxiliaries', 'modal', 'Ram can eat an apple',
      '[S [NP=S [N Ram]] [VP [Vgp.trans [AUX [TENSE (pres)] [MOD can]] [V.trans eat]] [NP=dO [DET an] [N apple]]]]',
      'राम सेब खा सकता है',
      'English can has no -s and no infinitive. Hindi सकना inflects like a verb (सकता, सका, सकेगा) and needs है for the present tense.'],
    ['Negation', 'not-eat', 'I do not eat food',
      '[S [NP=S [PRO I]] [VP [Vgp.trans [AUX [TENSE (pres)] [DO do]] [NEG not] [V.trans eat]] [NP=dO [N food]]]]',
      'मैं खाना नहीं खाता',
      'English needs do to carry the tense when not is present (do-support). Hindi puts नहीं before the verb, and the present-tense है can be left out after नहीं.'],
    ['Negation', 'did-not', 'Ram did not eat the apple',
      '[S [NP=S [N Ram]] [VP [Vgp.trans [AUX [TENSE (past)] [DO did]] [NEG not] [V.trans eat]] [NP=dO [DET the] [N apple]]]]',
      'राम ने सेब नहीं खाया',
      'In English the past moves from the verb onto did (did eat, not ate). In Hindi the verb keeps its perfective form, and ने stays.'],
    ['Questions', 'yes-no', 'Does Ram eat an apple?',
      '[S [AUX [TENSE (pres)] [DO Does]] [NP=S [N Ram]] [VP [Vgp.trans [V.trans eat]] [NP=dO [DET an] [N apple]]]]',
      'क्या राम सेब खाता है',
      'English moves the auxiliary before the subject (inversion), with do-support. Hindi keeps the statement order and adds the particle क्या, or uses only intonation.'],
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
      '[S [NP=S [N Ram]] [VP [Vgp.trans [AUX [TENSE (past)]] [V.trans said]] [S2=dO [sub that] [S [NP=S [N Sita]] [VP [Vgp.intrans [AUX [TENSE (pres)] [MOD will]] [V.intrans come]]]]]]]',
      'राम ने कहा कि सीता आएगी',
      'The कि-clause follows the verb, unlike a noun object, so here Hindi looks like English. Hindi keeps the speaker\'s own tense (आएगी); written English often shifts it back (would come).'],
    ['Clauses', 'hungry', 'I felt hungry',
      '[S [NP=S [PRO I]] [VP [Vgp.intens [AUX [TENSE (past)]] [V.intens felt]] [AP=sC [A hungry]]]]',
      'मुझे भूख लगी',
      'English I is an ordinary subject. Hindi मुझे is dative (an experiencer), and the verb agrees with भूख ("hunger"), a noun where English uses an adjective.'],
  ].map(([group, id, en, tree, hi, note]) => ({ group, id, en, tree, hi, note }));

  const GROUPS = [...new Set(PAIRS.map((p) => p.group))];

  function draw(tree, gloss) {
    return HT.render.draw(tree, { functions: true, gloss, translit: false, english: '' }).svg;
  }

  /** Draws the tab. lab gives { data, save }. */
  function render(el, lab) {
    const { data, save } = lab;
    const state = data.compare || (data.compare = { id: PAIRS[0].id });
    const pair = PAIRS.find((p) => p.id === state.id) || null;
    const en = state.en !== undefined ? state.en : (pair ? pair.tree : '');
    const hi = state.hi !== undefined ? state.hi : (pair ? pair.hi : '');

    let left = '';
    try {
      left = en.trim() ? draw(HT.tree.fromBracket(en), false) : '<p class="hint">Write an English tree below.</p>';
    } catch (error) {
      left = `<p class="hint">${esc(error.message)}</p>`;
    }
    let right = '';
    const trees = hi.trim() ? HT.studio.treesFor(hi) : [];
    if (!hi.trim()) right = '<p class="hint">Type a Hindi sentence below.</p>';
    else if (!trees.length) right = '<p class="hint">Method 1 finds no tree for this sentence.</p>';
    else right = draw(trees[0], !!state.gloss);

    el.innerHTML = `
      <header class="page-head"><p>An English sentence and its Hindi equivalent, tree beside tree. The English trees are drawn by hand in Thomas's style;
        the Hindi trees are Method 1's own. Pick a pair from the list, or change either side.</p></header>
      <div class="compare-grid">
        <section class="card compare-side">
          <h2>English</h2>
          <div class="compare-tree">${left}</div>
          <details class="compare-edit" ${pair ? '' : 'open'}><summary>Edit the English tree</summary>
            <textarea id="cmp-en" rows="4" spellcheck="false">${esc(en)}</textarea>
            <p class="hint">Bracket notation: [S [NP=S [N Ram]] [VP …]]. =S, =dO, =iO, =sC and =A add functions.</p>
            <button class="btn small" id="cmp-draw-en">Draw</button></details>
        </section>
        <section class="card compare-side">
          <div class="row between"><h2>Hindi</h2>
            <label class="inline"><input type="checkbox" id="cmp-gloss" ${state.gloss ? 'checked' : ''}> Glosses</label></div>
          <div class="compare-tree">${right}</div>
          <div class="row compare-hi"><input id="cmp-hi" lang="hi" value="${esc(hi)}" aria-label="Hindi sentence">
            <button class="btn small" id="cmp-draw-hi">Draw</button>
            <button class="btn small" id="cmp-open">Open in Make Structure</button></div>
        </section>
        <section class="card compare-list">
          <h2>Pairs by part of speech</h2>
          ${GROUPS.map((g) => `<h3>${esc(g)}</h3><ul>${PAIRS.filter((p) => p.group === g).map((p) =>
            `<li><button class="link ${pair && p.id === pair.id ? 'on' : ''}" data-pair="${esc(p.id)}">${esc(p.en)}</button>
              <span lang="hi">${esc(p.hi)}</span></li>`).join('')}</ul>`).join('')}
        </section>
      </div>
      ${pair && en === pair.tree && hi === pair.hi ? `<section class="card compare-note"><h2>What to notice</h2><p>${esc(pair.note)}</p></section>` : ''}`;

    const rerender = () => { save(data); render(el, lab); };
    el.querySelectorAll('[data-pair]').forEach((b) => {
      b.onclick = () => {
        data.compare = { id: b.dataset.pair, gloss: state.gloss };
        rerender();
      };
    });
    el.querySelector('#cmp-draw-en').onclick = () => { state.en = el.querySelector('#cmp-en').value; rerender(); };
    const drawHi = () => { state.hi = el.querySelector('#cmp-hi').value.trim(); rerender(); };
    el.querySelector('#cmp-draw-hi').onclick = drawHi;
    el.querySelector('#cmp-hi').onkeydown = (e) => { if (e.key === 'Enter') drawHi(); };
    el.querySelector('#cmp-gloss').onchange = (e) => { state.gloss = e.target.checked; rerender(); };
    el.querySelector('#cmp-open').onclick = () => {
      HT.studio.loadSentence(hi, 'thomas');
      location.hash = '#studio';
    };
  }

  HT.compare = { render, PAIRS };
})(globalThis.HT = globalThis.HT || {});
