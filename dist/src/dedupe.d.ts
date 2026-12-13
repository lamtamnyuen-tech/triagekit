import type { DuplicateCluster, SimilarityPair } from "./types.js";
/** Splits mixed English/Chinese text into comparable tokens. */
export declare function tokenize(text: string): string[];
/**
 * Deliberately tiny suffix stripper. Issue titles are short and repetitive
 * ("reconnect" / "reconnects" / "reconnecting"), so a full stemmer is
 * unnecessary weight for a zero-dependency tool.
 */
export declare function stem(token: string): string;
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
export declare function findDuplicates(docs: Document[], options: DedupeOptions): DedupeResult;
export type SparseVector = Map<string, number>;
export declare function buildVectors(docs: Document[], maxDocumentFrequency: number): Map<number, SparseVector>;
export declare function cosine(a: SparseVector, b: SparseVector): number;
/** Groups connected duplicate pairs into clusters, keeping the lowest number as canonical. */
export declare function cluster(pairs: SimilarityPair[]): DuplicateCluster[];
