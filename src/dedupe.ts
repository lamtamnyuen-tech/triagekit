import type { DuplicateCluster, SimilarityPair } from "./types.js";

/** Words that carry no signal for duplicate detection. */
const STOPWORDS = new Set([
  "the", "and", "for", "with", "that", "this", "from", "have", "has", "had", "was", "were",
  "are", "is", "be", "been", "being", "but", "not", "you", "your", "yours", "our", "ours",
  "they", "them", "their", "there", "here", "what", "when", "which", "who", "how", "why",
  "can", "could", "would", "should", "will", "shall", "may", "might", "must", "into", "onto",
  "than", "then", "also", "just", "only", "some", "any", "all", "more", "most", "much",
  "very", "too", "get", "got", "use", "using", "used", "make", "makes", "made", "like",
  "want", "need", "please", "thanks", "thank", "hello", "issue", "issues", "problem",
  "does", "did", "doing", "done", "one", "two", "about", "after", "before", "while",
  "我", "你", "他", "她", "它", "我们", "你们", "他们", "这个", "那个", "这些", "那些",
  "的", "了", "是", "在", "有", "和", "就", "不", "也", "都", "很", "会", "要", "把",
  "被", "给", "对", "从", "到", "上", "下", "中", "里", "吗", "呢", "吧", "啊",
]);

/** Splits mixed English/Chinese text into comparable tokens. */
export function tokenize(text: string): string[] {
  const normalized = text.toLowerCase();
  const tokens: string[] = [];

  for (const match of normalized.matchAll(/[a-z][a-z0-9_+#.-]{1,}/g)) {
    tokens.push(stem(match[0]));
  }
  for (const match of normalized.matchAll(/\d+(?:\.\d+)+/g)) {
    tokens.push(match[0]);
  }
  for (const match of normalized.matchAll(/[\u3400-\u9fff\uf900-\ufaff\u3040-\u30ff]+/g)) {
    const chunk = match[0];
    if (chunk.length === 1) {
      tokens.push(chunk);
      continue;
    }
    // Chinese has no spaces: bigrams are the smallest useful unit.
    for (let i = 0; i < chunk.length - 1; i += 1) {
      tokens.push(chunk.slice(i, i + 2));
    }
  }

  return tokens.filter((token) => token.length > 1 && !STOPWORDS.has(token));
}

/**
 * Deliberately tiny suffix stripper. Issue titles are short and repetitive
 * ("reconnect" / "reconnects" / "reconnecting"), so a full stemmer is
 * unnecessary weight for a zero-dependency tool.
 */
export function stem(token: string): string {
  if (token.length <= 3) return token;
  if (token.endsWith("ies") && token.length > 4) return `${token.slice(0, -3)}y`;
  if (token.endsWith("ing") && token.length > 5) return token.slice(0, -3);
  if (token.endsWith("es") && token.length > 4) return token.slice(0, -2);
  if (token.endsWith("ed") && token.length > 4) return token.slice(0, -2);
  if (token.endsWith("s") && !token.endsWith("ss") && token.length > 3) return token.slice(0, -1);
  if (token.endsWith("e") && token.length > 4) return token.slice(0, -1);
  return token;
}

export interface Document {
  number: number;
  title: string;
  body: string;
}

export interface DedupeOptions {
  /** Pairs at or above this score become duplicate clusters. */
  threshold: number;
  /** Pairs at or above this score are reported as related, without clustering. */
  related: number;
  /** Tokens appearing in more than this share of documents are ignored. */
  maxDocumentFrequency?: number;
}

export interface DedupeResult {
  clusters: DuplicateCluster[];
  pairs: SimilarityPair[];
}

/**
 * TF-IDF cosine similarity over titles and bodies.
 *
 * Runs in roughly O(n · k) where k is the number of candidate documents that
 * share at least one rare token, so a few thousand items stay fast. Pairs are
 * only scored when they share a rare token — unrelated issues cost nothing.
 */
export function findDuplicates(docs: Document[], options: DedupeOptions): DedupeResult {
  const vectors = buildVectors(docs, options.maxDocumentFrequency ?? 0.4);
  const candidates = candidatePairs(vectors);

  const pairs: SimilarityPair[] = [];
  for (const [a, b] of candidates) {
    const vectorA = vectors.get(a);
    const vectorB = vectors.get(b);
    if (!vectorA || !vectorB) continue;
    const score = cosine(vectorA, vectorB);
    if (score >= options.related) {
      pairs.push({ a: Math.min(a, b), b: Math.max(a, b), score });
    }
  }
  pairs.sort((left, right) => right.score - left.score);

  const clusters = cluster(pairs.filter((pair) => pair.score >= options.threshold));
  return { clusters, pairs };
}

export type SparseVector = Map<string, number>;

export function buildVectors(docs: Document[], maxDocumentFrequency: number): Map<number, SparseVector> {
  const counts = new Map<number, Map<string, number>>();
  const documentFrequency = new Map<string, number>();

  for (const doc of docs) {
    const tokens = [...tokenize(doc.title), ...tokenize(doc.body)];
    const bag = new Map<string, number>();
    for (const token of tokens) bag.set(token, (bag.get(token) ?? 0) + 1);
    counts.set(doc.number, bag);
    for (const token of bag.keys()) {
      documentFrequency.set(token, (documentFrequency.get(token) ?? 0) + 1);
    }
  }

  const total = Math.max(1, docs.length);
  const vectors = new Map<number, SparseVector>();

  for (const [number, bag] of counts) {
    const vector: SparseVector = new Map();
    let sumSquares = 0;
    for (const [token, count] of bag) {
      const df = documentFrequency.get(token) ?? 0;
      // Very common tokens (e.g. "the", "error") add noise, not signal. The
      // df>=3 guard keeps tiny corpora (a handful of issues) comparable.
      if (df >= 3 && df / total > maxDocumentFrequency) continue;
      const idf = Math.log((total + 1) / (df + 1)) + 1;
      const weight = (1 + Math.log(count)) * idf;
      vector.set(token, weight);
      sumSquares += weight * weight;
    }
    const norm = Math.sqrt(sumSquares);
    if (norm === 0) continue;
    for (const [token, weight] of vector) vector.set(token, weight / norm);
    vectors.set(number, vector);
  }

  return vectors;
}

function candidatePairs(vectors: Map<number, SparseVector>): Array<[number, number]> {
  const inverted = new Map<string, number[]>();
  for (const [number, vector] of vectors) {
    for (const token of vector.keys()) {
      const bucket = inverted.get(token);
      if (bucket) bucket.push(number);
      else inverted.set(token, [number]);
    }
  }

  const pairs = new Set<string>();
  for (const bucket of inverted.values()) {
    if (bucket.length < 2 || bucket.length > 400) continue;
    for (let i = 0; i < bucket.length; i += 1) {
      for (let j = i + 1; j < bucket.length; j += 1) {
        const a = bucket[i] as number;
        const b = bucket[j] as number;
        pairs.add(`${Math.min(a, b)}:${Math.max(a, b)}`);
      }
    }
  }

  return [...pairs].map((key) => {
    const [a, b] = key.split(":").map(Number) as [number, number];
    return [a, b] as [number, number];
  });
}

export function cosine(a: SparseVector, b: SparseVector): number {
  const [small, large] = a.size <= b.size ? [a, b] : [b, a];
  let dot = 0;
  for (const [token, weight] of small) {
    const other = large.get(token);
    if (other !== undefined) dot += weight * other;
  }
  return Math.max(0, Math.min(1, dot));
}

class DisjointSet {
  private parent = new Map<number, number>();

  find(value: number): number {
    const parent = this.parent.get(value);
    if (parent === undefined) {
      this.parent.set(value, value);
      return value;
    }
    if (parent === value) return value;
    const root = this.find(parent);
    this.parent.set(value, root);
    return root;
  }

  union(a: number, b: number): void {
    const rootA = this.find(a);
    const rootB = this.find(b);
    if (rootA !== rootB) this.parent.set(rootB, rootA);
  }
}

/** Groups connected duplicate pairs into clusters, keeping the lowest number as canonical. */
export function cluster(pairs: SimilarityPair[]): DuplicateCluster[] {
  const set = new DisjointSet();
  for (const pair of pairs) set.union(pair.a, pair.b);

  const groups = new Map<number, number[]>();
  for (const pair of pairs) {
    for (const number of [pair.a, pair.b]) {
      const root = set.find(number);
      const group = groups.get(root);
      if (group) {
        if (!group.includes(number)) group.push(number);
      } else {
        groups.set(root, [number]);
      }
    }
  }

  const clusters: DuplicateCluster[] = [];
  let id = 1;
  for (const group of groups.values()) {
    if (group.length < 2) continue;
    const members = [...group].sort((a, b) => a - b);
    const canonical = members[0] as number;
    let best = 0;
    for (const pair of pairs) {
      if (members.includes(pair.a) && members.includes(pair.b)) best = Math.max(best, pair.score);
    }
    clusters.push({ id: id++, canonical, members, similarity: best });
  }

  return clusters.sort((left, right) => left.canonical - right.canonical);
}
