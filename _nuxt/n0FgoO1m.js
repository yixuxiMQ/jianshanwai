var e=[{heading:`解题过程`,anchor:`part-8a8e7486d2`,html:`<p>前两题给定窗口长度，每次往右移一格，就加入一个数、移出一个数。这题给定的是窗口和的下限，长度要自己找。可以从枚举入手，固定一个右端，问「从哪里开始，才能让这段区间既达标又尽量短？」</p>
<p>题目给定的元素全是正整数。右端每加入一个数，窗口和就变大。固定右端后，从左边每移出一个数，窗口和就变小。因此窗口达标后可以逐个试着移出左端。一旦试算发现移出后会低于 <code>target</code>，继续移除只会让和更小，当前窗口就是这轮能得到的最短达标窗口。</p>
<p>已经移出的左端也不用再回头。移出时，以那个位置开头的窗口已经达标，更短的达标窗口也会在同一轮被检查到。以后把右端再往右移，任何从旧位置开头的窗口只会比当时更长，无法刷新已经找到的最短长度。</p>
`,solution:``},{heading:`从 V1 到 V2`,anchor:`part-6d6abb7923`,html:`<table>
<thead>
<tr>
<th>版本</th>
<th>怎么实现</th>
<th>为什么继续改</th>
</tr>
</thead>
<tbody>
<tr>
<td>V1</td>
<td>用一个 <code>while</code> 轮流扩右端、缩左端。达标就记录长度并移出左端，下一轮继续检查同一个右端。</td>
<td>同一个右端可能被处理多轮，所以要用 <code>lastEnd</code> 防止重复加数。结果正确，但阅读时要同时跟踪两个指针、窗口和以及 <code>lastEnd</code>。</td>
</tr>
<tr>
<td>V2</td>
<td>外层 <code>for</code> 每轮加入一个右端，内层 <code>while</code> 负责连续缩左端。先试算移出后的和，缩到不能再缩后，只记录一次长度。</td>
<td>每个右端天然只加入一次，可以省掉 <code>lastEnd</code>。同一个右端只需要留下最短的达标窗口，所以也省去了记录较长候选的步骤。</td>
</tr>
</tbody>
</table>
<h3>V2 每一步怎么做</h3>
<ol>
<li>用 <code>left</code> 和 <code>right</code> 表示当前窗口的两端，<code>s</code> 保存窗口内的元素和。每轮先执行 <code>s += nums[right]</code>。</li>
<li>检查 <code>s - nums[left] &gt;= target</code>。减掉左端后仍达标，就实际移出它并执行 <code>left++</code>。一直重复到移出下一个数会低于目标。只剩一个数时，移出后和为 <code>0</code>，由于 <code>target &gt; 0</code>，这一步也会自然停下来。</li>
<li>循环结束后检查 <code>s &gt;= target</code>。这一步仍然需要，因为本轮的窗口可能从一开始就没达标。达标时用 <code>right - left + 1</code> 更新最短长度，两个下标都包含在窗口里。长度为 <code>1</code> 就可以直接返回。</li>
<li><code>min</code> 初始为 <code>n + 1</code>，比任何合法长度都大。遍历结束时，如果它还大于 <code>n</code>，说明没有记录过达标窗口，返回 <code>0</code>。</li>
</ol>
<h3>用样例走一遍</h3>
<p><code>target = 7</code>，<code>nums = [2, 3, 1, 2, 4, 3]</code>。</p>
<table>
<thead>
<tr>
<th style="text-align:right"><code>right</code></th>
<th>加入后窗口（和）</th>
<th>缩完左端后的窗口（和）</th>
<th style="text-align:right">当前最短长度</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align:right">0</td>
<td><code>[2]</code>（2）</td>
<td><code>[2]</code>（2）</td>
<td style="text-align:right">未找到</td>
</tr>
<tr>
<td style="text-align:right">1</td>
<td><code>[2, 3]</code>（5）</td>
<td><code>[2, 3]</code>（5）</td>
<td style="text-align:right">未找到</td>
</tr>
<tr>
<td style="text-align:right">2</td>
<td><code>[2, 3, 1]</code>（6）</td>
<td><code>[2, 3, 1]</code>（6）</td>
<td style="text-align:right">未找到</td>
</tr>
<tr>
<td style="text-align:right">3</td>
<td><code>[2, 3, 1, 2]</code>（8）</td>
<td><code>[2, 3, 1, 2]</code>（8）</td>
<td style="text-align:right">4</td>
</tr>
<tr>
<td style="text-align:right">4</td>
<td><code>[2, 3, 1, 2, 4]</code>（12）</td>
<td><code>[1, 2, 4]</code>（7）</td>
<td style="text-align:right">3</td>
</tr>
<tr>
<td style="text-align:right">5</td>
<td><code>[1, 2, 4, 3]</code>（10）</td>
<td><code>[4, 3]</code>（7）</td>
<td style="text-align:right">2</td>
</tr>
</tbody>
</table>
<p>最后一轮，移出 <code>1</code> 后还剩 <code>9</code>，再移出 <code>2</code> 后还剩 <code>7</code>。如果继续移出 <code>4</code>，就只剩 <code>3</code>。因此停在 <code>[4, 3]</code>，记录长度 <code>2</code>。这里用 <code>&gt;=</code> 保证窗口和刚好等于目标时也算达标。</p>
`,solution:``},{heading:`最终实现`,anchor:`part-156e2fecf0`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number</span>} target 子数组元素和需要达到的下限
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} nums 正整数数组
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 符合条件的最短子数组长度，无解时返回 0
 */</span>
<span class="hljs-keyword">var</span> minSubArrayLen = <span class="hljs-keyword">function</span> (<span class="hljs-params">target, nums</span>) {
  <span class="hljs-keyword">const</span> n = nums.<span class="hljs-property">length</span>;
  <span class="hljs-keyword">let</span> min = n + <span class="hljs-number">1</span>;
  <span class="hljs-keyword">let</span> s = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">let</span> left = <span class="hljs-number">0</span>;

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> right = <span class="hljs-number">0</span>; right &lt; n; right++) {
    s += nums[right];

    <span class="hljs-keyword">while</span> (s - nums[left] &gt;= target) {
      s -= nums[left];
      left++;
    }

    <span class="hljs-keyword">if</span> (s &gt;= target) {
      <span class="hljs-keyword">if</span> (right - left + <span class="hljs-number">1</span> === <span class="hljs-number">1</span>) <span class="hljs-keyword">return</span> <span class="hljs-number">1</span>;
      min = <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">min</span>(min, right - left + <span class="hljs-number">1</span>);
    }
  }

  <span class="hljs-keyword">return</span> min &lt;= n ? min : <span class="hljs-number">0</span>;
};

<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">minSubArrayLen</span>(<span class="hljs-number">7</span>, [<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">4</span>, <span class="hljs-number">3</span>])); <span class="hljs-comment">// 预期：2</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">minSubArrayLen</span>(<span class="hljs-number">4</span>, [<span class="hljs-number">1</span>, <span class="hljs-number">4</span>, <span class="hljs-number">4</span>])); <span class="hljs-comment">// 预期：1</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">minSubArrayLen</span>(<span class="hljs-number">11</span>, [<span class="hljs-number">1</span>, <span class="hljs-number">1</span>, <span class="hljs-number">1</span>, <span class="hljs-number">1</span>, <span class="hljs-number">1</span>, <span class="hljs-number">1</span>, <span class="hljs-number">1</span>, <span class="hljs-number">1</span>])); <span class="hljs-comment">// 预期：0</span>
</code></pre>
</div><p>右端最多前进 <code>n</code> 次，左端总共也最多前进 <code>n</code> 次。虽然内层有 <code>while</code>，左端不会为每个右端重新从头扫描。时间复杂度为 <code>O(n)</code>，额外空间复杂度为 <code>O(1)</code>。</p>
`,solution:``}];export{e as default};