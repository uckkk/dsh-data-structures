import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "数据结构";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "list_ds",
    description: "列出 数据结构 知识条目（名称+英文）。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: [{"id":"array","name":"数组","en":"Array"},{"id":"linked-list","name":"链表","en":"Linked List"},{"id":"stack","name":"栈","en":"Stack"},{"id":"queue","name":"队列","en":"Queue"},{"id":"hash-table","name":"哈希表","en":"Hash Table"},{"id":"binary-tree","name":"二叉树","en":"Binary Tree"},{"id":"heap","name":"堆","en":"Heap"},{"id":"graph","name":"图","en":"Graph"},{"id":"trie","name":"字典树","en":"Trie"},{"id":"set","name":"集合","en":"Set"}] }))(args),
  }));
  ctx.tools.register(defineTool({
    name: "get_ds",
    description: "按 id 或名称查询 数据结构 条目详情。",
    parameters: {"id":{"type":"string","required":true,"description":"条目 id 或名称"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const all = [
    { id: "array", name: "数组", en: "Array", desc: "连续内存的同类型元素集合。" },
    { id: "linked-list", name: "链表", en: "Linked List", desc: "节点链式存储，插入删除 O(1)。" },
    { id: "stack", name: "栈", en: "Stack", desc: "后进先出（LIFO）。" },
    { id: "queue", name: "队列", en: "Queue", desc: "先进先出（FIFO）。" },
    { id: "hash-table", name: "哈希表", en: "Hash Table", desc: "键值映射，查找 O(1)。" },
    { id: "binary-tree", name: "二叉树", en: "Binary Tree", desc: "每个节点至多两个子节点。" },
    { id: "heap", name: "堆", en: "Heap", desc: "完全二叉树，快速取最值。" },
    { id: "graph", name: "图", en: "Graph", desc: "节点 + 边，表示网络关系。" },
    { id: "trie", name: "字典树", en: "Trie", desc: "字符串前缀共享的树。" },
    { id: "set", name: "集合", en: "Set", desc: "无重复元素的无序集合。" }
  ]; const it = all.find((x) => x.id === a.id || x.name === a.id); if (!it) return { output: null }; return { output: it }; })(args),
  }));
}

export { apply, inject, name };
