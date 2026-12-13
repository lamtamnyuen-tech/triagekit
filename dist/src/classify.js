import { matchesRule } from "./config.js";
import { daysBetween, parseDate } from "./util.js";
/** Label names that map directly onto a type. */
const TYPE_FROM_LABEL = [
    { pattern: /^security|vulnerab|^cve\b/i, type: "security" },
    { pattern: /^bug|^defect|^regression|^crash/i, type: "bug" },
    { pattern: /^performance|^perf\b/i, type: "performance" },
    { pattern: /^documentation|^docs?\b|^typo/i, type: "docs" },
    { pattern: /^enhancement|^feature|^feature-request/i, type: "feature" },
    { pattern: /^question|^support|^help wanted/i, type: "question" },
];
/**
 * Keyword signals are intentionally bilingual: most queues mix English and
 * Chinese reports, and a maintainer should not have to pick one language.
 */
const KEYWORDS = [
    {
        type: "security",
        weight: 5,
        patterns: [
            /\bsecurity\b/i,
            /\bvulnerab\w*/i,
            /\bcve-\d{4}-\d+/i,
            /\b(xss|csrf|ssrf|rce|sql injection|path traversal)\b/i,
            /\bprivilege escalation\b/i,
            /\b(leak(?:ed|s|ing)?|expos(?:ed|ure))\b.{0,24}\b(token|secret|credential|key)s?\b/i,
            /漏洞|越权|注入攻击|安全风险|信息泄露/,
        ],
    },
    {
        type: "bug",
        weight: 4,
        patterns: [
            /\b(bug|error|exception|traceback|stack ?trace|segfault|panic|crash(?:es|ed)?)\b/i,
            /\b(regression|broken|doesn'?t work|does not work|not working|fails?|failure)\b/i,
            /\bunexpected(?:ly)?\b/i,
            /报错|崩溃|异常|闪退|失败|无法(正常)?(运行|启动|使用)|不生效/,
        ],
    },
    {
        type: "performance",
        weight: 4,
        patterns: [
            /\b(performance|slow|sluggish|latency|timeout|timing out)\b/i,
            /\bmemory (?:leak|usage|growth)\b/i,
            /\bhigh cpu\b/i,
            /性能|卡顿|很慢|内存(泄漏|占用|暴涨|增长)/,
        ],
    },
    {
        type: "docs",
        weight: 3,
        patterns: [
            /\b(docs?|documentation|readme|docstring|typo|spelling)\b/i,
            /\bexample (?:is|are|does not|doesn'?t)\b/i,
            /文档|错别字|说明(错误|不清)|示例(错误|不对)/,
        ],
    },
    {
        type: "feature",
        weight: 3,
        patterns: [
            /\b(feature request|feature|enhancement|proposal|would be (?:nice|great|useful))\b/i,
            /\b(add|support|allow) (?:a |an |the )?support for\b/i,
            /\bsupport for\b/i,
            /建议|需求|希望(增加|支持|提供|能)|能否(增加|支持|提供)|能不能(增加|支持|提供|加)|增加(支持|功能)|新功能|支持.{0,10}(安装|集成|接入)/,
        ],
    },
    {
        type: "question",
        weight: 2,
        patterns: [
            /\b(how (?:do|can|to|should)|why (?:does|do|is)|is it possible|question|usage)\b/i,
            /请问|怎么(用|办|做)|如何(使用|配置)|为什么(会|不)/,
        ],
    },
];
const CRITICAL_PATTERNS = [
    /\bdata loss\b/i,
    /\bloses? (?:all )?data\b/i,
    /\bcrash(?:es|ed)?\b/i,
    /\bproduction (?:is )?(?:down|broken|outage)\b/i,
    /\bblocks? (?:all|every)\b/i,
    /\b(cannot|can'?t) (?:start|boot|install|build)\b/i,
    /数据丢失|全部(失败|不可用)|线上(不可用|故障)|无法(启动|安装|构建)/,
];
const BLOCKED_LABELS = /^(blocked|on hold|waiting|needs decision|discussion)$/i;
const CRITICAL_LABELS = /^(critical|blocker|p0|sev1|priority: p0)$/i;
const HIGH_LABELS = /^(high|important|p1|sev2|priority: p1)$/i;
const PINNED_LABELS = /^(pinned|security|good first issue|help wanted)$/i;
/** Detects the change type from labels first, then keyword density. */
export function detectType(item) {
    for (const label of item.labels ?? []) {
        for (const mapping of TYPE_FROM_LABEL) {
            if (mapping.pattern.test(label)) {
                return { type: mapping.type, reason: `label "${label}"` };
            }
        }
    }
    const title = item.title ?? "";
    const body = item.body ?? "";
    let best = null;
    for (const group of KEYWORDS) {
        let score = 0;
        const hits = [];
        for (const pattern of group.patterns) {
            if (pattern.test(title)) {
                score += group.weight * 3;
                hits.push(`${pattern.source} (title)`);
            }
            else if (pattern.test(body)) {
                score += group.weight;
                hits.push(`${pattern.source} (body)`);
            }
        }
        if (hits.length === 0)
            continue;
        if (!best || score > best.score) {
            best = { type: group.type, score, hits };
        }
    }
    if (!best)
        return { type: "unknown", reason: "no label or keyword signal" };
    return {
        type: best.type,
        reason: `${best.hits.length} signal(s): ${best.hits.slice(0, 3).join(", ")}`,
    };
}
const BASE_PRIORITY = {
    security: 60,
    bug: 22,
    performance: 14,
    feature: 8,
    docs: 3,
    question: 2,
    chore: 0,
    unknown: 6,
};
/** Produces a transparent priority score plus the reasons behind it. */
export function scorePriority(item, type, ageDays) {
    const reasons = [];
    let score = BASE_PRIORITY[type];
    reasons.push(`type ${type} (+${BASE_PRIORITY[type]})`);
    const text = `${item.title ?? ""}\n${item.body ?? ""}`;
    if (CRITICAL_PATTERNS.some((pattern) => pattern.test(text))) {
        score += 12;
        reasons.push("crash/data-loss wording (+12)");
    }
    for (const label of item.labels ?? []) {
        if (CRITICAL_LABELS.test(label)) {
            score += 40;
            reasons.push(`label "${label}" (+40)`);
            break;
        }
    }
    for (const label of item.labels ?? []) {
        if (HIGH_LABELS.test(label)) {
            score += 20;
            reasons.push(`label "${label}" (+20)`);
            break;
        }
    }
    const reactions = item.reactions ?? 0;
    if (reactions >= 20) {
        score += 8;
        reasons.push(`${reactions} reactions (+8)`);
    }
    else if (reactions >= 5) {
        score += 4;
        reasons.push(`${reactions} reactions (+4)`);
    }
    const comments = typeof item.comments === "number" ? item.comments : 0;
    if (comments >= 15) {
        score += 5;
        reasons.push(`${comments} comments (+5)`);
    }
    else if (comments >= 5) {
        score += 2;
        reasons.push(`${comments} comments (+2)`);
    }
    if (ageDays >= 90 && type !== "docs" && type !== "chore") {
        score += 3;
        reasons.push(`open ${ageDays}d (+3)`);
    }
    let priority = "P3";
    if (score >= 60)
        priority = "P0";
    else if (score >= 35)
        priority = "P1";
    else if (score >= 16)
        priority = "P2";
    return { priority, score, reasons };
}
/** Rule based triage state. Duplicate detection is applied later. */
export function detectState(item, type, idleDays, config) {
    const labels = item.labels ?? [];
    if (type === "security") {
        return {
            state: "security-review",
            reasons: ["possible security report — follow the private disclosure process before replying"],
        };
    }
    const blockedLabel = labels.find((label) => BLOCKED_LABELS.test(label));
    if (blockedLabel) {
        return { state: "blocked", reasons: [`label "${blockedLabel}" — needs a decision`] };
    }
    const reasons = [];
    let state = "ready";
    if (idleDays >= config.staleDays && !labels.some((label) => PINNED_LABELS.test(label))) {
        state = "stale";
        reasons.push(`no activity for ${idleDays}d (stale after ${config.staleDays}d)`);
    }
    const missing = missingReportDetails(item, type);
    if (missing.length > 0 && idleDays >= config.needsInfoDays) {
        reasons.push(`waiting ${idleDays}d · missing: ${missing.join(", ")}`);
        if (state === "ready")
            state = "needs-info";
    }
    if (reasons.length === 0)
        reasons.push("ready for maintainer review");
    return { state, reasons };
}
/**
 * A cheap "does this report give a maintainer something to work with?" check.
 * It only applies to bug reports; feature requests legitimately start vague.
 */
export function missingReportDetails(item, type) {
    if (type !== "bug" && type !== "performance")
        return [];
    const body = (item.body ?? "").toLowerCase();
    const missing = [];
    if (body.trim().length < 120)
        missing.push("enough detail");
    if (!/steps? to reproduce|reproduc|how to repro|复现步骤|复现/.test(body)) {
        missing.push("reproduction steps");
    }
    if (!/\b(version|v\d+\.\d+|node|python|os|browser|platform)\b|版本|环境/.test(body)) {
        missing.push("version/environment");
    }
    return missing;
}
export function buildTriageItem(item, context) {
    const { config, now } = context;
    const createdAt = parseDate(item.createdAt, now);
    const updatedAt = parseDate(item.updatedAt ?? item.createdAt, createdAt);
    const ageDays = daysBetween(createdAt, now);
    const idleDays = daysBetween(updatedAt, now);
    const typeSignal = detectType(item);
    const rulesTarget = {
        title: item.title,
        body: item.body ?? "",
        labels: item.labels ?? [],
        author: item.author ?? "ghost",
    };
    let type = typeSignal.type;
    let typeReason = typeSignal.reason;
    let priorityOverride = null;
    const ruleLabels = [];
    for (const rule of config.rules) {
        if (!matchesRule(rule, rulesTarget))
            continue;
        const name = rule.name ?? "custom rule";
        if (rule.type) {
            type = rule.type;
            typeReason = `rule "${name}"`;
        }
        if (rule.priority)
            priorityOverride = rule.priority;
        if (rule.addLabels)
            ruleLabels.push(...rule.addLabels);
    }
    const prioritySignal = scorePriority(item, type, ageDays);
    const priority = priorityOverride ?? prioritySignal.priority;
    const priorityReasons = priorityOverride
        ? [`rule override → ${priorityOverride}`]
        : prioritySignal.reasons;
    const stateSignal = detectState(item, type, idleDays, config);
    const labels = item.labels ?? [];
    const suggestedLabels = [
        ...(labels.some((label) => label.toLowerCase().startsWith(config.prefix.type.toLowerCase()))
            ? []
            : [`${config.prefix.type}${type}`]),
        ...(labels.some((label) => label.toLowerCase().startsWith(config.prefix.priority.toLowerCase()))
            ? []
            : [`${config.prefix.priority}${priority}`]),
        ...ruleLabels,
        ...(stateSignal.state === "needs-info" ? ["needs-info"] : []),
        ...(stateSignal.state === "stale" ? ["stale"] : []),
    ];
    return {
        number: item.number,
        title: item.title,
        kind: item.kind ?? (item.url?.includes("/pull/") ? "pr" : "issue"),
        author: item.author ?? "ghost",
        labels,
        ageDays,
        idleDays,
        type,
        typeReason,
        priority,
        priorityScore: prioritySignal.score,
        priorityReasons,
        state: stateSignal.state,
        stateReasons: stateSignal.reasons,
        suggestedLabels: [...new Set(suggestedLabels)],
        duplicateOf: null,
        similarity: null,
        url: item.url ?? "",
    };
}
