var e=[{heading:`回溯时，哪一层负责撤销？`,anchor:`part-e22d07f4ad`,html:`<p>每次调用 dfs 决定下一个位置放谁。所有调用共用一条路径，每层的循环变量 i 独立。进入子调用时，父层的循环停在 dfs() 这一行。子调用结束后，父层先撤销自己选的数字，再尝试下一个候选。</p>
<h3>从第一个排列走到第二个排列</h3>
<p>输入 <code>[1,2,3]</code>，把空路径时的调用记作第 1 层。</p>
<table>
<thead>
<tr>
<th>执行位置</th>
<th style="text-align:right">当前层的 i</th>
<th>操作</th>
<th>操作后的路径</th>
</tr>
</thead>
<tbody>
<tr>
<td>第 1 层</td>
<td style="text-align:right">0</td>
<td>选 1</td>
<td>[1]</td>
</tr>
<tr>
<td>第 2 层</td>
<td style="text-align:right">1</td>
<td>跳过 1，选 2</td>
<td>[1,2]</td>
</tr>
<tr>
<td>第 3 层</td>
<td style="text-align:right">2</td>
<td>选 3</td>
<td>[1,2,3]</td>
</tr>
<tr>
<td>第 4 层</td>
<td style="text-align:right">—</td>
<td>保存副本并返回</td>
<td>[1,2,3]</td>
</tr>
<tr>
<td>第 3 层</td>
<td style="text-align:right">2</td>
<td>撤销 3，随后循环结束</td>
<td>[1,2]</td>
</tr>
<tr>
<td>第 2 层</td>
<td style="text-align:right">1</td>
<td>撤销 2</td>
<td>[1]</td>
</tr>
<tr>
<td>第 2 层</td>
<td style="text-align:right">2</td>
<td>选 3</td>
<td>[1,3]</td>
</tr>
<tr>
<td>新的第 3 层</td>
<td style="text-align:right">0 → 1</td>
<td>从头扫描，跳过 1，选 2</td>
<td>[1,3,2]</td>
</tr>
<tr>
<td>第 4 层</td>
<td style="text-align:right">—</td>
<td>保存第二个排列</td>
<td>[1,3,2]</td>
</tr>
</tbody>
</table>
<p>最容易看错的是第 2 层恢复执行时的状态。它只撤销自己加入的 2，数字 1 要等所有以 1 开头的排列都找完，才由第 1 层撤销。</p>
`,solution:``},{heading:`V1 · 数组记录路径`,anchor:`part-a83e7ecee1`,html:`<p><code>includes</code> 判断当前路径是否已有这个数。每次选择后递归，返回时 <code>pop()</code> 恢复原来的路径。每个分支都从相同的前缀出发，候选数字互不重复，因此每个排列恰好生成一次。叶子处用 <code>[...path]</code> 保存快照，元素都是数字，浅拷贝足够。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} nums 元素互不相同的整数数组
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number[][]</span>} 所有排列，顺序不限
 */</span>
<span class="hljs-keyword">var</span> permute = <span class="hljs-keyword">function</span> (<span class="hljs-params">nums</span>) {
  <span class="hljs-keyword">const</span> res = [];
  <span class="hljs-keyword">const</span> path = [];

  <span class="hljs-keyword">const</span> dfs = <span class="hljs-keyword">function</span> (<span class="hljs-params"></span>) {
    <span class="hljs-keyword">if</span> (path.<span class="hljs-property">length</span> === nums.<span class="hljs-property">length</span>) {
      res.<span class="hljs-title function_">push</span>([...path]);
      <span class="hljs-keyword">return</span>;
    }

    <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; nums.<span class="hljs-property">length</span>; i++) {
      <span class="hljs-keyword">if</span> (path.<span class="hljs-title function_">includes</span>(nums[i])) <span class="hljs-keyword">continue</span>;
      path.<span class="hljs-title function_">push</span>(nums[i]);
      <span class="hljs-title function_">dfs</span>();
      path.<span class="hljs-title function_">pop</span>();
    }
  };
  <span class="hljs-title function_">dfs</span>()

  <span class="hljs-keyword">return</span> res;
};
</code></pre>
</div>`,solution:``},{heading:`V2 · Set 同时记录顺序和使用状态`,anchor:`part-a14756ee60`,html:`<p>JavaScript 的 Set 按插入顺序遍历。题目保证值互异，因此可以用 <code>has</code> 判断是否选过，按 <code>add → dfs → delete</code> 探索每个分支。重新添加已删除的数字时，它会排在末尾，正好对应新路径。面试时更倾向这版。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} nums 元素互不相同的整数数组
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number[][]</span>} 所有排列，顺序不限
 */</span>
<span class="hljs-keyword">var</span> permute = <span class="hljs-keyword">function</span> (<span class="hljs-params">nums</span>) {
  <span class="hljs-keyword">const</span> res = [];
  <span class="hljs-keyword">const</span> used = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Set</span>();

  <span class="hljs-keyword">const</span> <span class="hljs-title function_">dfs</span> = (<span class="hljs-params"></span>) =&gt; {
    <span class="hljs-keyword">if</span> (used.<span class="hljs-property">size</span> === nums.<span class="hljs-property">length</span>) {
      res.<span class="hljs-title function_">push</span>([...used]);
      <span class="hljs-keyword">return</span>;
    }

    <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; nums.<span class="hljs-property">length</span>; i++) {
      <span class="hljs-keyword">const</span> current = nums[i];
      <span class="hljs-keyword">if</span> (used.<span class="hljs-title function_">has</span>(current)) {
        <span class="hljs-keyword">continue</span>;
      }

      used.<span class="hljs-title function_">add</span>(current);
      <span class="hljs-title function_">dfs</span>();
      used.<span class="hljs-title function_">delete</span>(current);
    }
  };
  <span class="hljs-title function_">dfs</span>();

  <span class="hljs-keyword">return</span> res;
};
</code></pre>
</div>`,solution:``},{heading:`复杂度`,anchor:`part-58735af7f1`,html:`<table>
<thead>
<tr>
<th>版本</th>
<th>时间</th>
<th>辅助空间</th>
<th>返回结果空间</th>
</tr>
</thead>
<tbody>
<tr>
<td>V1</td>
<td>O(n² × n!)</td>
<td>O(n)</td>
<td>O(n × n!)</td>
</tr>
<tr>
<td>V2</td>
<td>O(n × n!)，按集合操作平均常数时间计算</td>
<td>O(n)</td>
<td>O(n × n!)</td>
</tr>
</tbody>
</table>
<p>还剩 k 个位置时有 n! / k! 个不同前缀。对 k 从 1 到 n 求和，非叶节点总数为 O(n!)。每个非叶节点扫描 n 个候选，V1 每次查找最多比较 n 次，V2 平均常数时间。两版还要复制 n! 个长度为 n 的排列。以 n = 4 为例，24 个排列一共存放 96 个数字。</p>
`,solution:``}];export{e as default};