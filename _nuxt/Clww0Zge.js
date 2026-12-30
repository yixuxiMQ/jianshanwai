var e=[{heading:`每一层从哪里选字母？`,anchor:`part-45356d19a5`,html:`<p>每选一个字母，就处理完一位数字。因此当路径长度为 k 时，前 k 位已经选好，下一层只遍历 <code>map[digits[k]]</code>。例如输入 <code>&quot;22&quot;</code>，两个位置都能选择 a，得到 <code>&quot;aa&quot;</code>。不需要沿用 LC46 全排列 的 used 集合。</p>
<h3>手推输入 &quot;23&quot;</h3>
<table>
<thead>
<tr>
<th>当前前缀</th>
<th>候选字母</th>
<th>下一步</th>
</tr>
</thead>
<tbody>
<tr>
<td>空串</td>
<td>a、b、c</td>
<td>先选择 a</td>
</tr>
<tr>
<td>a</td>
<td>d、e、f</td>
<td>先选择 d</td>
</tr>
<tr>
<td>ad</td>
<td>已选完两位</td>
<td>保存 ad，返回上一层</td>
</tr>
<tr>
<td>a</td>
<td>继续遍历 e、f</td>
<td>依次得到 ae、af</td>
</tr>
<tr>
<td>空串</td>
<td>继续遍历 b、c</td>
<td>再得到 bd、be、bf、cd、ce、cf</td>
</tr>
</tbody>
</table>
<p>每个合法组合在每层都对应唯一的选择。遍历完所有候选就覆盖了全部组合，且不会重复。</p>
`,solution:``},{heading:`V1 · 共享数组，手动撤销`,anchor:`part-4043ed3e3b`,html:`<p>每层将字母加入 path，递归结束后弹出本层选择。到达叶子时，<code>join(&quot;&quot;)</code> 生成字符串，之后修改数组不会影响已保存的结果。数组下标可以直接用数字字符，初稿里的 Number 转换已省略。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">string</span>} digits 由 2 到 9 组成的数字字符串
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">string[]</span>} 所有可能的字母组合，顺序不限
 */</span>
<span class="hljs-keyword">var</span> letterCombinations = <span class="hljs-keyword">function</span> (<span class="hljs-params">digits</span>) {
  <span class="hljs-keyword">if</span> (digits.<span class="hljs-property">length</span> === <span class="hljs-number">0</span>) <span class="hljs-keyword">return</span> [];

  <span class="hljs-keyword">const</span> map = [
    <span class="hljs-string">&quot;&quot;</span>,
    <span class="hljs-string">&quot;&quot;</span>,
    <span class="hljs-string">&quot;abc&quot;</span>,
    <span class="hljs-string">&quot;def&quot;</span>,
    <span class="hljs-string">&quot;ghi&quot;</span>,
    <span class="hljs-string">&quot;jkl&quot;</span>,
    <span class="hljs-string">&quot;mno&quot;</span>,
    <span class="hljs-string">&quot;pqrs&quot;</span>,
    <span class="hljs-string">&quot;tuv&quot;</span>,
    <span class="hljs-string">&quot;wxyz&quot;</span>,
  ];
  <span class="hljs-keyword">const</span> path = [];
  <span class="hljs-keyword">const</span> res = [];

  <span class="hljs-keyword">const</span> dfs = <span class="hljs-keyword">function</span> (<span class="hljs-params"></span>) {
    <span class="hljs-keyword">if</span> (path.<span class="hljs-property">length</span> === digits.<span class="hljs-property">length</span>) {
      res.<span class="hljs-title function_">push</span>(path.<span class="hljs-title function_">join</span>(<span class="hljs-string">&quot;&quot;</span>));
      <span class="hljs-keyword">return</span>;
    }

    <span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> char <span class="hljs-keyword">of</span> map[digits[path.<span class="hljs-property">length</span>]]) {
      path.<span class="hljs-title function_">push</span>(char);
      <span class="hljs-title function_">dfs</span>();
      path.<span class="hljs-title function_">pop</span>();
    }
  };
  <span class="hljs-title function_">dfs</span>();

  <span class="hljs-keyword">return</span> res;
};
</code></pre>
</div>`,solution:``},{heading:`V2 · 把字符串传给下一层`,anchor:`part-4603bd2b60`,html:`<p><code>dfs(path + char)</code> 把拼接结果交给子调用。父层的 path 仍是原前缀，所以不需要 pop。若写成 <code>dfs(path += char)</code>，父层的变量会被重新赋值。仅输入 <code>&quot;2&quot;</code> 时，第一轮选 a 之后，第二轮就会错误地拼出 ab，长度超过终点，继续查表会报错。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">string</span>} digits 由 2 到 9 组成的数字字符串
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">string[]</span>} 所有可能的字母组合，顺序不限
 */</span>
<span class="hljs-keyword">var</span> letterCombinations = <span class="hljs-keyword">function</span> (<span class="hljs-params">digits</span>) {
  <span class="hljs-keyword">if</span> (digits.<span class="hljs-property">length</span> === <span class="hljs-number">0</span>) {
    <span class="hljs-keyword">return</span> [];
  }
  <span class="hljs-keyword">const</span> map = [
    <span class="hljs-string">&quot;&quot;</span>,
    <span class="hljs-string">&quot;&quot;</span>,
    <span class="hljs-string">&quot;abc&quot;</span>,
    <span class="hljs-string">&quot;def&quot;</span>,
    <span class="hljs-string">&quot;ghi&quot;</span>,
    <span class="hljs-string">&quot;jkl&quot;</span>,
    <span class="hljs-string">&quot;mno&quot;</span>,
    <span class="hljs-string">&quot;pqrs&quot;</span>,
    <span class="hljs-string">&quot;tuv&quot;</span>,
    <span class="hljs-string">&quot;wxyz&quot;</span>,
  ];
  <span class="hljs-keyword">const</span> res = [];

  <span class="hljs-keyword">const</span> dfs = <span class="hljs-keyword">function</span> (<span class="hljs-params">path</span>) {
    <span class="hljs-keyword">if</span> (path.<span class="hljs-property">length</span> === digits.<span class="hljs-property">length</span>) {
      res.<span class="hljs-title function_">push</span>(path);
      <span class="hljs-keyword">return</span>;
    }
    <span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> char <span class="hljs-keyword">of</span> map[digits[path.<span class="hljs-property">length</span>]]) {
      <span class="hljs-title function_">dfs</span>(path + char);
    }
  };
  <span class="hljs-title function_">dfs</span>(<span class="hljs-string">&quot;&quot;</span>);

  <span class="hljs-keyword">return</span> res;
};
</code></pre>
</div>`,solution:``},{heading:`终止条件`,anchor:`part-d7696eb701`,html:`<ul>
<li>空字符串是额外练习。若不在入口单独处理，初始长度就满足终止条件，会得到 <code>[&quot;&quot;]</code>，练习约定返回 <code>[]</code>。</li>
<li>保存结果后要立即 return。此时路径长度等于输入长度，再读数字就会越界。LC46 的候选仍然存在且全部会被跳过，LC17 则会尝试遍历 undefined。</li>
</ul>
`,solution:``},{heading:`复杂度`,anchor:`part-58735af7f1`,html:`<p>设 n 为输入长度，k 为 7 和 9 出现的总次数。非空输入共有 M = 4ᵏ × 3⁽ⁿ⁻ᵏ⁾ 个结果，每个结果长 n。输入 &quot;279&quot; 有 48 种组合，&quot;7777&quot; 有 256 种，共 1024 个字符。</p>
<table>
<thead>
<tr>
<th>版本</th>
<th>最坏时间</th>
<th>辅助空间（不含结果）</th>
</tr>
</thead>
<tbody>
<tr>
<td>V1 数组</td>
<td>O(n × 4ⁿ)</td>
<td>O(n)，递归栈和一条共享路径</td>
</tr>
<tr>
<td>V2 字符串</td>
<td>O(n × 4ⁿ)</td>
<td>若每次拼接都完整复制，活跃前缀共需 O(n²) 空间</td>
</tr>
</tbody>
</table>
<p>两版按完整输出计算均需 O(n × M) 的结果空间。V2 的递归栈本身为 O(n)，前缀的实际存储开销取决于引擎是否共享字符串内容。</p>
`,solution:``}];export{e as default};