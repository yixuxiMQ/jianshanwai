var e=[{heading:`从示例推导`,anchor:`part-8ffd742a27`,html:`<div class="snippet"><div class="flex"><span>示例</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-text">1
 ╲
  2
 ╱
3
</code></pre>
</div><p>输入 [1,null,2,3] 描述树的形状，null 表示 1 没有左孩子。函数拿到的是根节点。</p>
<ol>
<li>在外层创建 res，让每次 dfs 调用都往同一个数组写。</li>
<li>遇到 null 就返回，不向结果写占位符。每棵子树都按 <strong>根 → 左 → 右</strong> 处理。</li>
<li>一进入节点就记录它。先写 1，左边为空，转向 2。写完 2 才进入它的左孩子 3。最终得到 [1, 2, 3]。</li>
<li>外层调用 dfs(root)，等整棵树处理完再返回 res。空树会直接得到 []。</li>
</ol>
`,solution:``},{heading:`最终实现`,anchor:`part-156e2fecf0`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">var</span> preorderTraversal = <span class="hljs-keyword">function</span> (<span class="hljs-params">root</span>) {
  <span class="hljs-keyword">const</span> res = [];
  <span class="hljs-keyword">const</span> dfs = <span class="hljs-keyword">function</span> (<span class="hljs-params">current</span>) {
    <span class="hljs-keyword">if</span> (current === <span class="hljs-literal">null</span>) <span class="hljs-keyword">return</span>;

    res.<span class="hljs-title function_">push</span>(current.<span class="hljs-property">val</span>);
    <span class="hljs-title function_">dfs</span>(current.<span class="hljs-property">left</span>);
    <span class="hljs-title function_">dfs</span>(current.<span class="hljs-property">right</span>);
  };

  <span class="hljs-title function_">dfs</span>(root);

  <span class="hljs-keyword">return</span> res;
};
</code></pre>
</div><p>每个节点只记录一次，时间 O(n)。树高为 h 时，递归辅助空间 O(h)，计入结果数组为 O(n)。</p>
`,solution:``}];export{e as default};