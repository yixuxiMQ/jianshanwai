var e=[{heading:`解题过程`,anchor:`part-8a8e7486d2`,html:`<p>沿用 303 的定义，<code>prefix[i]</code> 是原数组前 <code>i</code> 个数的和。<code>prefix[j] - prefix[i]</code> 对应原数组从下标 <code>i</code> 到 <code>j - 1</code> 的区间和。只要 <code>i &lt; j</code>，这个区间就至少含有一个元素。</p>
<p>V1 先算前缀和，再用两层循环枚举所有 <code>i &lt; j</code>。一次区间求和只需做减法，结果正确。瓶颈是子数组数量仍为 <code>n(n + 1) / 2</code>，在题目长度上限 <code>20,000</code> 时要检查约 2 亿个区间。</p>
<h3>从两数之和想到查表</h3>
<p>固定右端对应的前缀下标 <code>j</code>，把等式移一下项。</p>
<div class="snippet"><div class="flex"><span>示例</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-text">prefix[j] - prefix[i] = k
prefix[i] = prefix[j] - k
</code></pre>
</div><p>这和 LeetCode 1《两数之和》的思路相通。两数之和给定当前数，要找历史记录里的 <code>target - 当前数</code>。这题给定当前前缀和，要找历史记录里的 <code>当前前缀和 - k</code>。</p>
<p>V2 初稿用 <code>map.has(要找的值)</code>，找到了就给结果加 <code>1</code>，并用 <code>map.set(前缀和, 下标)</code> 记录位置。这样重复的前缀和值会覆盖之前的下标。可是每个历史位置都是一个独立的子数组起点。定稿把 <code>Map</code> 的值改成<strong>出现次数</strong>，查到几次就给答案加几。</p>
`,solution:``},{heading:`V2 每一步怎么做`,anchor:`part-fcaa3669c6`,html:`<ol>
<li>先建立前缀和数组，共 <code>n + 1</code> 项，<code>prefix[0] = 0</code>。第一次扫描用 <code>prefix[i + 1] = prefix[i] + nums[i]</code> 逐项计算。</li>
<li>从 <code>prefix[0]</code> 开始扫描，<code>Map</code> 初始为空。处理当前前缀前，表中只记录更早的前缀。</li>
<li>查 <code>prefix[i] - k</code> 的出现次数，找不到就按 <code>0</code> 计，再把查到的次数加进答案。</li>
<li>把当前前缀的出现次数加 <code>1</code>，给后续位置使用。先查再存，保证计入答案的区间至少有一个元素。若先存，<code>k = 0</code> 时会把当前前缀跟自己配成空区间。</li>
</ol>
<h3>跟着重复前缀的用例走一遍</h3>
<p><code>nums = [0, 0]</code>、<code>k = 0</code>，得到 <code>prefix = [0, 0, 0]</code>。</p>
<table>
<thead>
<tr>
<th style="text-align:right">前缀下标</th>
<th style="text-align:right">当前前缀和</th>
<th style="text-align:right">查表前已经有几个 <code>0</code></th>
<th>本轮数到的原数组区间（两端包含）</th>
<th style="text-align:right">累计答案</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align:right">0</td>
<td style="text-align:right">0</td>
<td style="text-align:right">0</td>
<td>无，随后把空前缀记入表</td>
<td style="text-align:right">0</td>
</tr>
<tr>
<td style="text-align:right">1</td>
<td style="text-align:right">0</td>
<td style="text-align:right">1</td>
<td><code>[0, 0]</code>，只取第一个元素</td>
<td style="text-align:right">1</td>
</tr>
<tr>
<td style="text-align:right">2</td>
<td style="text-align:right">0</td>
<td style="text-align:right">2</td>
<td><code>[0, 1]</code> 取两个元素，<code>[1, 1]</code> 只取第二个</td>
<td style="text-align:right">3</td>
</tr>
</tbody>
</table>
<p>最后一轮的两个历史 <code>0</code> 分别位于 <code>prefix[0]</code> 和 <code>prefix[1]</code>，对应原数组的两个不同起点。如果每轮只用 <code>has</code> 判断存在并加 <code>1</code>，这组用例就会得到 <code>2</code>。</p>
<h3>为什么从 i = 1 开始时要先存空前缀</h3>
<p>对于 <code>nums = [2]</code>、<code>k = 2</code>，前缀和是 <code>[0, 2]</code>。处理 <code>prefix[1]</code> 时会查 <code>2 - 2 = 0</code>。这个 <code>0</code> 对应左端下标 <code>0</code>，即把第一个元素也纳入子数组。若从 <code>i = 1</code> 开始且表为空，就会漏掉这个答案。</p>
<p>定稿从 <code>i = 0</code> 开始，由第一轮把空前缀录入表。如果想直接从 <code>i = 1</code> 开始，可以用 <code>new Map([[0, 1]])</code> 初始化。两种写法都让空前缀在处理第一个元素时恰好出现一次。空前缀表示起点之前没有元素，计入答案的子数组仍须非空。</p>
`,solution:``},{heading:`最终实现`,anchor:`part-156e2fecf0`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} nums 输入的整数数组
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number</span>} k 目标区间和
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 和等于 k 的连续非空子数组数量
 */</span>
<span class="hljs-keyword">var</span> subarraySum = <span class="hljs-keyword">function</span> (<span class="hljs-params">nums, k</span>) {
  <span class="hljs-keyword">const</span> prefix = <span class="hljs-title class_">Array</span>(nums.<span class="hljs-property">length</span> + <span class="hljs-number">1</span>);
  prefix[<span class="hljs-number">0</span>] = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">const</span> map = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Map</span>();
  <span class="hljs-keyword">let</span> result = <span class="hljs-number">0</span>;

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; nums.<span class="hljs-property">length</span>; i++) {
    prefix[i + <span class="hljs-number">1</span>] = prefix[i] + nums[i];
  }

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; prefix.<span class="hljs-property">length</span>; i++) {
    result += map.<span class="hljs-title function_">get</span>(prefix[i] - k) ?? <span class="hljs-number">0</span>;
    map.<span class="hljs-title function_">set</span>(prefix[i], (map.<span class="hljs-title function_">get</span>(prefix[i]) ?? <span class="hljs-number">0</span>) + <span class="hljs-number">1</span>);
  }
  <span class="hljs-keyword">return</span> result;
};

<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">subarraySum</span>([<span class="hljs-number">1</span>, <span class="hljs-number">1</span>, <span class="hljs-number">1</span>], <span class="hljs-number">2</span>)); <span class="hljs-comment">// 预期 2</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">subarraySum</span>([<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>], <span class="hljs-number">3</span>)); <span class="hljs-comment">// 预期 2</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">subarraySum</span>([<span class="hljs-number">0</span>, <span class="hljs-number">0</span>], <span class="hljs-number">0</span>)); <span class="hljs-comment">// 预期 3</span>
</code></pre>
</div><p>V1 的时间为 <code>O(n²)</code>。按哈希表查询和更新平均 <code>O(1)</code> 估算，V2 的总时间为 <code>O(n)</code>。前缀和数组与出现次数表各最多存 <code>n + 1</code> 项，V2 的额外空间为 <code>O(n)</code>。</p>
`,solution:``}];export{e as default};