import { test } from "node:test";
import assert from "node:assert/strict";
import { buildVectors, cluster, cosine, findDuplicates, stem, tokenize, } from "../src/dedupe.js";
test("tokenize keeps words, stems plurals and drops stopwords", () => {
    const tokens = tokenize("The reconnects are failing because of the websockets");
    assert.ok(tokens.includes("reconnect"), "plural is stemmed to reconnect");
    assert.ok(tokens.includes("websocket"), "plural is stemmed to websocket");
    assert.ok(!tokens.includes("the"), "stopword is removed");
});
test("tokenize produces CJK bigrams", () => {
    const tokens = tokenize("安装失败");
    assert.deepEqual(tokens, ["安装", "装失", "失败"]);
});
test("tokenize reads mixed Chinese and English in one string", () => {
    const tokens = tokenize("支持 bun 安装");
    assert.ok(tokens.includes("安装"));
    assert.ok(tokens.includes("bun"));
});
test("stem is stable for already normalised words", () => {
    assert.equal(stem("reconnect"), "reconnect");
    assert.equal(stem("reconnects"), "reconnect");
    assert.equal(stem("io"), "io");
});
test("cosine is 1 for identical vectors and 0 for disjoint ones", () => {
    const a = new Map([["x", 1], ["y", 0.5]]);
    assert.equal(cosine(a, a), 1);
    assert.equal(cosine(new Map([["x", 1]]), new Map([["z", 1]])), 0);
});
test("buildVectors drops tokens that appear in most documents", () => {
    const docs = [
        { number: 1, title: "error with queue", body: "error error" },
        { number: 2, title: "error with auth", body: "error error" },
        { number: 3, title: "error with cache", body: "error error" },
    ];
    const vectors = buildVectors(docs, 0.5);
    for (const vector of vectors.values()) {
        assert.ok(!vector.has("error"), "ubiquitous token is filtered out");
    }
});
test("findDuplicates clusters paraphrased reports and ignores unrelated ones", () => {
    const docs = [
        {
            number: 10,
            title: "WebSocket reconnects forever after sleep",
            body: "After the laptop wakes from sleep the client reconnects endlessly and burns CPU.",
        },
        {
            number: 11,
            title: "Infinite reconnect loop after laptop resume",
            body: "Client keeps reconnecting after the machine wakes up from sleep, loop never stops.",
        },
        {
            number: 12,
            title: "Add dark mode to the settings page",
            body: "It would be nice to pick a dark theme in settings.",
        },
    ];
    // 0.35 is a deliberately lenient cut for this tiny corpus: with only three
    // documents the IDF weights are nearly flat, so paraphrases score lower than
    // they would in a real queue of hundreds of issues.
    const { clusters, pairs } = findDuplicates(docs, { threshold: 0.35, related: 0.2 });
    assert.equal(clusters.length, 1);
    assert.deepEqual(clusters[0]?.members, [10, 11]);
    assert.equal(clusters[0]?.canonical, 10);
    assert.ok((clusters[0]?.similarity ?? 0) >= 0.35);
    assert.ok(pairs.every((pair) => pair.a <= pair.b));
    assert.ok(!pairs.some((pair) => pair.b === 12), "unrelated request stays out");
});
test("findDuplicates handles Chinese duplicates", () => {
    const docs = [
        { number: 1, title: "启动时报错无法运行", body: "安装完成后启动就报错，无法运行" },
        { number: 2, title: "安装完成后启动报错", body: "安装完成后启动就报错，程序无法运行" },
        { number: 3, title: "新增导出功能", body: "希望支持导出为 CSV 文件" },
    ];
    const { clusters } = findDuplicates(docs, { threshold: 0.5, related: 0.3 });
    assert.equal(clusters.length, 1);
    assert.deepEqual(clusters[0]?.members, [1, 2]);
});
test("findDuplicates returns nothing for an empty queue", () => {
    const { clusters, pairs } = findDuplicates([], { threshold: 0.5, related: 0.3 });
    assert.deepEqual(clusters, []);
    assert.deepEqual(pairs, []);
});
test("cluster keeps the lowest number as canonical through transitive links", () => {
    const clusters = cluster([
        { a: 5, b: 9, score: 0.9 },
        { a: 3, b: 5, score: 0.8 },
    ]);
    assert.equal(clusters.length, 1);
    assert.equal(clusters[0]?.canonical, 3);
    assert.deepEqual(clusters[0]?.members, [3, 5, 9]);
    assert.equal(clusters[0]?.similarity, 0.9);
});
