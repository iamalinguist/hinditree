/*
 * Method 5: Minimalist grammar (bare phrase structure).
 *
 * The sentence is parsed with the Method 4 X-bar grammar, and the tree is then
 * redrawn as in the Minimalist Program (Chomsky 1995; Adger 2003):
 *   1. Bare phrase structure: a projection that does not branch is not drawn.
 *      Merge always joins two things, so a lone word is both head and phrase
 *      ([N राम], not [NP [N′ [N राम]]]).
 *   2. The subject is merged inside vP and moves to the specifier of TP; the
 *      lower copy is shown in angle brackets ⟨राम ने⟩. A clause without its
 *      own v (no vector verb) gets a silent v.
 * Agreement (Agree) and case are not drawn; they would come from features.
 */
(function (HT) {
  'use strict';
  const { isLeaf, text, clone } = HT.tree;

  const prime = (l) => /['′]$/.test(l);
  const isClause = (l) => l === 'TP' || l === 'CP';

  /** Removes projections that do not branch. */
  function prune(n) {
    if (isLeaf(n)) return n;
    const c = n.c.map(prune);
    const out = { ...n, c };
    if (c.length === 1 && !isLeaf(c[0])) {
      const child = c[0];
      // XP over X′: keep the phrase label with the bar level's daughters.
      const merged = prime(child.l) ? { ...child, l: n.l } : { ...child };
      if (n.fn && !merged.fn) merged.fn = n.fn;
      if (n.f && !merged.f) merged.f = n.f;
      return merged;
    }
    return out;
  }

  /** The highest node of a clause whose label passes `test`, without looking into lower clauses. */
  function findPredicate(n, test) {
    for (const child of n.c || []) {
      if (isLeaf(child) || isClause(child.l)) continue;
      if (test(child.l)) return { parent: n, child };
      const deeper = findPredicate(child, test);
      if (deeper) return deeper;
    }
    return null;
  }

  /** Puts the subject's first position inside vP, with a silent v if needed. */
  function vpSubjects(n) {
    if (isLeaf(n)) return n;
    n.c = n.c.map(vpSubjects);
    if (n.l !== 'TP' || n.c.length !== 2) return n;
    const [subject, rest] = n.c;
    if (subject.fn !== 'S' || isLeaf(rest)) return n;
    const words = text(subject);
    if (!words) return n;
    const copy = { l: subject.l, tri: true, c: [{ w: `⟨${words}⟩`, abs: true }] };
    // vP if there is one (a vector verb), otherwise VP, or a verb that is a VP on its own.
    const found = findPredicate(rest, (l) => l === 'vP') || findPredicate(rest, (l) => l === 'VP' || l === 'V');
    if (!found) return n;
    const { parent, child } = found;
    const i = parent.c.indexOf(child);
    if (child.l === 'vP') {
      parent.c[i] = { l: 'vP', c: [copy, { l: "v'", c: child.c }] };
    } else {
      parent.c[i] = { l: 'vP', c: [copy, { l: "v'", c: [child, { l: 'v', c: [{ w: '∅', abs: true, empty: true }] }] }] };
    }
    return n;
  }

  /** Redraws a Method 4 tree as a Minimalist tree. */
  function convert(tree) {
    let out = prune(clone(tree));
    // A one-word sentence keeps its clause node.
    if (out.c.length === 1 && isLeaf(out.c[0]) && out.l !== tree.l) out = { l: tree.l, c: [out] };
    return vpSubjects(out);
  }

  HT.minimalist = { convert };
})(globalThis.HT = globalThis.HT || {});
