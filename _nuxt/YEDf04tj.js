var e=[{heading:`为什么是相加？`,anchor:`part-8f55587dde`,html:`<p>设 <code>dp[i]</code> 为从底部恰好走到第 i 阶的走法数。拿第 5 阶举例，先把每条路线的最后一步擦掉，看看停在哪里。</p>
<table>
<thead>
<tr>
<th>最后一步</th>
<th>擦掉后停在</th>
<th>恢复完整走法</th>
<th style="text-align:right">数量</th>
</tr>
</thead>
<tbody>
<tr>
<td>跨 1 阶</td>
<td>第 4 阶</td>
<td>每种到 4 的走法末尾加一个 1</td>
<td style="text-align:right">5</td>
</tr>
<tr>
<td>跨 2 阶</td>
<td>第 3 阶</td>
<td>每种到 3 的走法末尾加一个 2</td>
<td style="text-align:right">3</td>
</tr>
</tbody>
</table>
<p>一条路线可能经过第 3 阶和第 4 阶，但最后一步只有一个出发点。例如 0 → 1 → 2 → 3 → 4 → 5 只归入第一组。两组不重复，也没有遗漏，所以共有 5 + 3 = 8 种。最初算成 5 × 3，等于给每条到 4 的路线再配一条到 3 的路线，这样的配对无法表示一次爬楼梯。</p>
<p>在 LC17 电话号码的字母组合 中，每个首字母都能搭配每个次字母，才需要相乘。</p>
`,solution:``},{heading:`V1 · 先存下每一阶的结果`,anchor:`part-49450e31eb`,html:`<p><code>dp[1] = 1</code>，<code>dp[2] = 2</code>。从第 3 阶开始，按最后一步分类得到 <code>dp[i] = dp[i - 1] + dp[i - 2]</code>。从小到大计算，算到 n 后直接返回 <code>dp[n]</code>。数组下标 0 留空，循环不会读取它。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number</span>} n 楼梯的总阶数
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 恰好到达第 n 阶的不同走法总数
 */</span>
<span class="hljs-keyword">var</span> climbStairs = <span class="hljs-keyword">function</span> (<span class="hljs-params">n</span>) {
  <span class="hljs-keyword">if</span> (n === <span class="hljs-number">1</span> || n === <span class="hljs-number">2</span>) {
    <span class="hljs-keyword">return</span> n;
  }

  <span class="hljs-keyword">const</span> dp = [, <span class="hljs-number">1</span>, <span class="hljs-number">2</span>];

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">3</span>; i &lt;= n; i++) {
    dp[i] = dp[i - <span class="hljs-number">1</span>] + dp[i - <span class="hljs-number">2</span>];
  }

  <span class="hljs-keyword">return</span> dp[n];
};
</code></pre>
</div>`,solution:``},{heading:`V2 · 只保留最近两阶`,anchor:`part-b7ae68d30a`,html:`<p>每轮开始时 prev 存 dp[i-2]，curr 存 dp[i-1]。解构赋值先用旧值算出右侧两项，再更新左侧变量。更新后 curr 就是 dp[i]。</p>
<table>
<thead>
<tr>
<th style="text-align:right">i</th>
<th style="text-align:right">更新前 prev</th>
<th style="text-align:right">更新前 curr</th>
<th style="text-align:right">更新后 prev</th>
<th style="text-align:right">更新后 curr</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align:right">3</td>
<td style="text-align:right">1</td>
<td style="text-align:right">2</td>
<td style="text-align:right">2</td>
<td style="text-align:right">3</td>
</tr>
<tr>
<td style="text-align:right">4</td>
<td style="text-align:right">2</td>
<td style="text-align:right">3</td>
<td style="text-align:right">3</td>
<td style="text-align:right">5</td>
</tr>
<tr>
<td style="text-align:right">5</td>
<td style="text-align:right">3</td>
<td style="text-align:right">5</td>
<td style="text-align:right">5</td>
<td style="text-align:right">8</td>
</tr>
<tr>
<td style="text-align:right">6</td>
<td style="text-align:right">5</td>
<td style="text-align:right">8</td>
<td style="text-align:right">8</td>
<td style="text-align:right">13</td>
</tr>
<tr>
<td style="text-align:right">7</td>
<td style="text-align:right">8</td>
<td style="text-align:right">13</td>
<td style="text-align:right">13</td>
<td style="text-align:right">21</td>
</tr>
</tbody>
</table>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number</span>} n 楼梯的总阶数
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 恰好到达第 n 阶的不同走法总数
 */</span>
<span class="hljs-keyword">var</span> climbStairs = <span class="hljs-keyword">function</span> (<span class="hljs-params">n</span>) {
  <span class="hljs-keyword">if</span> (n === <span class="hljs-number">1</span> || n === <span class="hljs-number">2</span>) <span class="hljs-keyword">return</span> n;

  <span class="hljs-keyword">let</span> prev = <span class="hljs-number">1</span>,
    curr = <span class="hljs-number">2</span>;

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">3</span>; i &lt;= n; i++) {
    [prev, curr] = [curr, prev + curr];
  }

  <span class="hljs-keyword">return</span> curr;
};
</code></pre>
</div>`,solution:``},{heading:`复杂度与边界`,anchor:`part-7d24df93b3`,html:`<table>
<thead>
<tr>
<th>版本</th>
<th>时间</th>
<th>辅助空间</th>
<th>删除入口判断后</th>
</tr>
</thead>
<tbody>
<tr>
<td>V1</td>
<td>O(n)</td>
<td>O(n)</td>
<td>n 为 1、2 时直接读已初始化的数组项，仍正确</td>
</tr>
<tr>
<td>V2</td>
<td>O(n)</td>
<td>O(1)</td>
<td>n 为 1、2 时循环均不执行，都会返回 2，n 为 1 时出错</td>
</tr>
</tbody>
</table>
<p>另一种初始化是把走到第 0 阶的空走法计为 1，令 prev 和 curr 都为 1，从 i = 2 开始更新。这样 n = 1 时可直接返回初始 curr。</p>
<p><strong>空间能否压缩取决于后续还需要哪些状态。</strong> 本题只需保留两项。若允许走 1 到 k 阶，用长度为 k 的滚动数组，k 固定为 100 时是 O(1)，k 由输入决定时是 O(k)。</p>
`,solution:``}];export{e as default};