var e=[{heading:`V1 · 枚举两个下标`,anchor:`part-cb796edaea`,html:`<p>拿到题目时，可以先把问题拆成两步。外层选第一个下标 <code>i</code>，内层让 <code>j</code> 从 <code>i + 1</code> 开始，逐个判断两数之和是否等于目标。这样同一个下标只会在一对中用一次，<code>(i, j)</code> 也只会检查一次。命中后直接返回。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} <span class="hljs-variable">nums</span>
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number</span>} <span class="hljs-variable">target</span>
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number[]</span>}
 */</span>
<span class="hljs-keyword">var</span> twoSum = <span class="hljs-keyword">function</span> (<span class="hljs-params">nums, target</span>) {
  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; nums.<span class="hljs-property">length</span>; i++) {
    <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> j = i + <span class="hljs-number">1</span>; j &lt; nums.<span class="hljs-property">length</span>; j++) {
      <span class="hljs-keyword">if</span> (nums[i] + nums[j] === target) {
        <span class="hljs-keyword">return</span> [i, j];
      }
    }
  }
};
</code></pre>
</div><p>最坏要检查 <code>n × (n - 1) / 2</code> 对。长度为 10,000 时最多检查 49,995,000 对。时间复杂度是 <code>O(n²)</code>，额外空间是 <code>O(1)</code>。</p>
`,solution:``},{heading:`V2 · 用 Map 一次遍历`,anchor:`part-33dc98cf15`,html:`<p>从等式 <code>nums[i] + nums[j] = target</code> 出发，扫描到 <code>nums[i]</code> 时，需要的另一个数已经确定了，就是 <code>target - nums[i]</code>。V1 每次都要遍历其他位置确认这个数在不在。用 <code>Map</code> 保存已经看过的数字及其下标，就可以直接查。</p>
<ol>
<li>用 <code>target - nums[i]</code> 算出配对数字 <code>complement</code>。</li>
<li>用 <code>map.has(complement)</code> 检查它是否已经出现。找到就用 <code>map.get(complement)</code> 取出下标，与当前下标一起返回。</li>
<li>查不到就执行 <code>map.set(nums[i], i)</code>，让后面的数字可以和当前位置配对。</li>
</ol>
<p>用 <code>nums = [3, 3]</code>、<code>target = 6</code> 手算一遍。</p>
<table>
<thead>
<tr>
<th style="text-align:right">当前下标</th>
<th style="text-align:right">当前数字</th>
<th style="text-align:right">要找的数</th>
<th>查找结果</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align:right">0</td>
<td style="text-align:right">3</td>
<td style="text-align:right">3</td>
<td>Map 为空。查不到，存入 <code>3 → 0</code>。</td>
</tr>
<tr>
<td style="text-align:right">1</td>
<td style="text-align:right">3</td>
<td style="text-align:right">3</td>
<td>查到另一个 <code>3</code> 在下标 <code>0</code>，返回 <code>[1, 0]</code>。</td>
</tr>
</tbody>
</table>
<p>如果先存再查，第一个 <code>3</code> 就会找到自己，得到无效的 <code>[0, 0]</code>。先查再存保证 Map 里的下标都小于当前下标。对于任意一对有效答案，遍历到靠右的位置时，靠左的配对数字就已经在 Map 里。</p>
<h3>下标 0 会让 if 判断为假</h3>
<p>上例第二轮中，<code>map.get(3)</code> 得到的是有效下标 <code>0</code>。写成 <code>if (map.get(3))</code> 或 <code>if (matchIndex)</code> 时，JavaScript 会把 <code>0</code> 当成假值，跳过返回，漏掉这组答案。</p>
<ul>
<li>用 <code>map.has(complement)</code> 判断键是否存在，命中后再用 <code>map.get(complement)</code> 取下标。</li>
<li>也可以只调用一次 <code>get</code>，并判断 <code>matchIndex !== undefined</code>。这里 Map 中存的都是数字下标，键缺失时 <code>get</code> 才会返回 <code>undefined</code>。</li>
</ul>
<h3>完整实现</h3>
<p>V2 曾把 <code>target - nums[i]</code> 写成 <code>target = nums[i]</code>，导致目标值被覆盖。例如 <code>[2, 7, 11, 15]</code>、目标 <code>9</code>，遍历到 <code>7</code> 时会去查 <code>7</code>，漏掉已经存入的 <code>2</code>。改回减法后，此时查到的配对数字是 <code>2</code>。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} <span class="hljs-variable">nums</span>
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number</span>} <span class="hljs-variable">target</span>
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number[]</span>}
 */</span>
<span class="hljs-keyword">var</span> twoSum = <span class="hljs-keyword">function</span> (<span class="hljs-params">nums, target</span>) {
  <span class="hljs-keyword">const</span> map = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Map</span>();

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; nums.<span class="hljs-property">length</span>; i++) {
    <span class="hljs-keyword">const</span> complement = target - nums[i];

    <span class="hljs-keyword">if</span> (map.<span class="hljs-title function_">has</span>(complement)) {
      <span class="hljs-keyword">return</span> [i, map.<span class="hljs-title function_">get</span>(complement)];
    }

    map.<span class="hljs-title function_">set</span>(nums[i], i);
  }
};
</code></pre>
</div>`,solution:``},{heading:`两版对比`,anchor:`part-5fd38c6d86`,html:`<table>
<thead>
<tr>
<th>版本</th>
<th>如何寻找配对</th>
<th>时间复杂度</th>
<th>额外空间</th>
</tr>
</thead>
<tbody>
<tr>
<td>V1</td>
<td>枚举每一对不同的下标</td>
<td><code>O(n²)</code></td>
<td><code>O(1)</code></td>
</tr>
<tr>
<td>V2</td>
<td>算出配对数字后直接查 Map</td>
<td>平均 <code>O(n)</code></td>
<td><code>O(n)</code></td>
</tr>
</tbody>
</table>
<p>复习时先试着从等式推导出 <code>target - nums[i]</code>，再用 <code>[3, 3]</code> 手算，检查自己能否解释为什么先查再存、为什么下标 <code>0</code> 需要显式判断。</p>
`,solution:``}];export{e as default};