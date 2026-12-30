var e=[{heading:`解题过程`,anchor:`part-8a8e7486d2`,html:`<p>V1 在 <code>sumRange(left, right)</code> 里从 <code>left</code> 加到 <code>right</code>，两端都计入，结果正确。问题在于每次查询都要重新加一遍。例如查询 <code>[0, 2]</code> 后再查 <code>[0, 5]</code>，前三个数会被加两次。数组在多次查询之间保持不变，可以把这些常用的累加结果提前算好。</p>
<h3>1. 在构造函数里算前缀和</h3>
<p>让 <code>prefix[i]</code> 表示<strong>原数组前 <code>i</code> 个数的和</strong>，覆盖下标 <code>0</code> 到 <code>i - 1</code>。前 0 个数的和是 0，所以先写 <code>prefix[0] = 0</code>。每读到一个 <code>nums[i]</code>，就在前 <code>i</code> 个数的和上加它，得到前 <code>i + 1</code> 个数的和。</p>
<table>
<thead>
<tr>
<th><code>i</code>（取了几个数）</th>
<th style="text-align:right">0</th>
<th style="text-align:right">1</th>
<th style="text-align:right">2</th>
<th style="text-align:right">3</th>
<th style="text-align:right">4</th>
<th style="text-align:right">5</th>
<th style="text-align:right">6</th>
</tr>
</thead>
<tbody>
<tr>
<td>本次加进来的数</td>
<td style="text-align:right">—</td>
<td style="text-align:right">-2</td>
<td style="text-align:right">0</td>
<td style="text-align:right">3</td>
<td style="text-align:right">-5</td>
<td style="text-align:right">2</td>
<td style="text-align:right">-1</td>
</tr>
<tr>
<td><code>prefix[i]</code></td>
<td style="text-align:right">0</td>
<td style="text-align:right">-2</td>
<td style="text-align:right">-2</td>
<td style="text-align:right">1</td>
<td style="text-align:right">-4</td>
<td style="text-align:right">-2</td>
<td style="text-align:right">-3</td>
</tr>
</tbody>
</table>
<p>原题样例有 6 个数，前缀和从「取 0 个数」一直存到「取 6 个数」，所以需要 7 个位置。一般长度就是 <code>nums.length + 1</code>。</p>
<h3>2. 在查询时用两个前缀作差</h3>
<p>求 <code>sumRange(2, 5)</code> 时，先拿前 6 个数的和 <code>prefix[6] = -3</code>，它包含下标 0 到 5。再减去前 2 个数的和 <code>prefix[2] = -2</code>，也就是去掉下标 0 和 1。剩下的恰好是下标 2 到 5，结果为 <code>-3 - (-2) = -1</code>。</p>
<table>
<thead>
<tr>
<th>要保留的区间</th>
<th>先取到哪里</th>
<th>减去哪部分</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>[left, right]</code>（两端都包含）</td>
<td><code>prefix[right + 1]</code>，包含下标 <code>right</code></td>
<td><code>prefix[left]</code>，仅包含下标 <code>left</code> 之前的元素</td>
</tr>
</tbody>
</table>
<p>当 <code>left = 0</code> 时，减去的就是 <code>prefix[0] = 0</code>，所以从数组开头查也能用同一条公式。若 <code>left = right</code>，两个前缀刚好相差该位置的一个数。</p>
`,solution:``},{heading:`从 V1 到 V2`,anchor:`part-6d6abb7923`,html:`<table>
<thead>
<tr>
<th>版本</th>
<th>做法</th>
<th>为什么继续改</th>
</tr>
</thead>
<tbody>
<tr>
<td>V1</td>
<td>构造时保存原数组，每次查询遍历指定区间。</td>
<td>正确，但多次查询会重复累加。一次全区间查询需要 <code>O(n)</code> 时间。</td>
</tr>
<tr>
<td>V2</td>
<td>构造时预计算前缀和，查询时直接作差。</td>
<td>一次预计算之后，每次查询只需要读取两项并相减。</td>
</tr>
</tbody>
</table>
<p>V2 初稿从 <code>[0]</code> 开始，用一个运行中的 <code>sum</code> 记录累计值，再逐项 <code>push</code>。定稿提前确定数组长度，直接用 <code>prefix[i + 1] = prefix[i] + nums[i]</code> 写出递推，省去了单独的 <code>sum</code> 变量。循环从 <code>i = 0</code> 开始，每轮只读已经计算好的前缀，写入下一项。两种构造方式的时间和空间复杂度相同。</p>
`,solution:``},{heading:`一维前缀和模板`,anchor:`part-8063c3d432`,html:`<p>采用「<code>prefix[i]</code> 是前 <code>i</code> 个数的和」这一定义时，可以直接记下三行。</p>
<div class="snippet"><div class="flex"><span>示例</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-text">prefix[0] = 0
prefix[i + 1] = prefix[i] + nums[i]
区间 [left, right] 的和 = prefix[right + 1] - prefix[left]
</code></pre>
</div><p>后面遇到连续区间求和，先写清左右端点是否包含在内，再看题目给了什么。303 给了两端，直接算差值。下一道 724 给了一个候选下标，需要把它左侧和右侧分别写成区间，同时跳过该下标自身。</p>
`,solution:``},{heading:`最终实现`,anchor:`part-156e2fecf0`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} nums 用于初始化查询对象的整数数组
 */</span>
<span class="hljs-keyword">var</span> <span class="hljs-title class_">NumArray</span> = <span class="hljs-keyword">function</span> (<span class="hljs-params">nums</span>) {
  <span class="hljs-variable language_">this</span>.<span class="hljs-property">prefix</span> = <span class="hljs-title class_">Array</span>(nums.<span class="hljs-property">length</span> + <span class="hljs-number">1</span>);
  <span class="hljs-variable language_">this</span>.<span class="hljs-property">prefix</span>[<span class="hljs-number">0</span>] = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; nums.<span class="hljs-property">length</span>; i++) {
    <span class="hljs-variable language_">this</span>.<span class="hljs-property">prefix</span>[i + <span class="hljs-number">1</span>] = <span class="hljs-variable language_">this</span>.<span class="hljs-property">prefix</span>[i] + nums[i];
  }
};

<span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number</span>} left 区间左端下标
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number</span>} right 区间右端下标
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 包含两端的区间元素和
 */</span>
<span class="hljs-title class_">NumArray</span>.<span class="hljs-property"><span class="hljs-keyword">prototype</span></span>.<span class="hljs-property">sumRange</span> = <span class="hljs-keyword">function</span> (<span class="hljs-params">left, right</span>) {
  <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.<span class="hljs-property">prefix</span>[right + <span class="hljs-number">1</span>] - <span class="hljs-variable language_">this</span>.<span class="hljs-property">prefix</span>[left];
};

<span class="hljs-keyword">const</span> numArray = <span class="hljs-keyword">new</span> <span class="hljs-title class_">NumArray</span>([-<span class="hljs-number">2</span>, <span class="hljs-number">0</span>, <span class="hljs-number">3</span>, -<span class="hljs-number">5</span>, <span class="hljs-number">2</span>, -<span class="hljs-number">1</span>]);
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(numArray.<span class="hljs-title function_">sumRange</span>(<span class="hljs-number">0</span>, <span class="hljs-number">2</span>)); <span class="hljs-comment">// 预期 1</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(numArray.<span class="hljs-title function_">sumRange</span>(<span class="hljs-number">2</span>, <span class="hljs-number">5</span>)); <span class="hljs-comment">// 预期 -1</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(numArray.<span class="hljs-title function_">sumRange</span>(<span class="hljs-number">0</span>, <span class="hljs-number">5</span>)); <span class="hljs-comment">// 预期 -3</span>
</code></pre>
</div><p>设 <code>n</code> 为数组长度，<code>q</code> 为查询次数。V1 最坏用时 <code>O(nq)</code>。V2 构造用时 <code>O(n)</code>，单次查询用时 <code>O(1)</code>，总时间为 <code>O(n + q)</code>，额外空间为 <code>O(n)</code>。</p>
`,solution:``}];export{e as default};