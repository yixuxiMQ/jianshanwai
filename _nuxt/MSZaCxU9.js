var e=[{heading:`V1 · 枚举两个位置`,anchor:`part-d2b225bef5`,html:`<p>先固定 <code>slow</code>，让 <code>fast</code> 从 <code>slow + 1</code> 扫到末尾。右边试完后，<code>slow</code> 前进一步，再把 <code>fast</code> 放到新的 <code>slow + 1</code>。找到目标和就把两个 JavaScript 下标各加 1 后返回。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} numbers 按非递减顺序排列的整数数组
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number</span>} target 两个元素之和的目标值
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number[]</span>} 从 1 开始计数的两个位置，按升序返回
 */</span>
<span class="hljs-keyword">var</span> twoSum = <span class="hljs-keyword">function</span> (<span class="hljs-params">numbers, target</span>) {
  <span class="hljs-keyword">let</span> slow = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">let</span> fast = slow + <span class="hljs-number">1</span>;

  <span class="hljs-keyword">while</span> (slow &lt; numbers.<span class="hljs-property">length</span>) {
    <span class="hljs-keyword">if</span> (numbers[slow] + numbers[fast] === target) {
      <span class="hljs-keyword">return</span> [slow + <span class="hljs-number">1</span>, fast + <span class="hljs-number">1</span>];
    }
    <span class="hljs-keyword">if</span> (fast === numbers.<span class="hljs-property">length</span> - <span class="hljs-number">1</span>) {
      slow += <span class="hljs-number">1</span>;
      fast = slow + <span class="hljs-number">1</span>;
      <span class="hljs-keyword">continue</span>;
    }
    fast++;
  }
};

<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">twoSum</span>([<span class="hljs-number">2</span>, <span class="hljs-number">7</span>, <span class="hljs-number">11</span>, <span class="hljs-number">15</span>], <span class="hljs-number">9</span>)); <span class="hljs-comment">// 预期：[1, 2]</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">twoSum</span>([<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">4</span>], <span class="hljs-number">6</span>)); <span class="hljs-comment">// 预期：[1, 3]</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">twoSum</span>([-<span class="hljs-number">1</span>, <span class="hljs-number">0</span>], -<span class="hljs-number">1</span>)); <span class="hljs-comment">// 预期：[1, 2]</span>
</code></pre>
</div><p>V1 能找到题目保证的唯一答案，额外空间是 <code>O(1)</code>。最坏要比较 <code>n(n - 1) / 2</code> 对，时间为 <code>O(n²)</code>。原因是每次比较只尝试了一个数对，数组的有序性还没用上。LeetCode 1「两数之和」曾用 Map 在一次遍历中找补数，这道题有 <code>O(1)</code> 额外空间要求，所以可以改用有序数组本身来排除候选位置。 两数之和题解</p>
`,solution:``},{heading:`V2 · 左右指针从两端向内收缩`,anchor:`part-f190c218a3`,html:`<p>把左指针放在下标 0，右指针放在末尾。任意一轮，<code>left</code> 和 <code>right</code> 分别指向当前候选范围内的最小值和最大值。</p>
<ul>
<li><strong>和太大，排除右边。</strong> 当前最小值和右端相加都大于目标。右端和范围内其他更大或相等的数相加，和只会更大或相等。因此答案不可能使用这个右端，执行 <code>right--</code>。</li>
<li><strong>和太小，排除左边。</strong> 当前最大值和左端相加都小于目标。左端和范围内其他更小或相等的数相加，和只会更小或相等。因此答案不可能使用这个左端，执行 <code>left++</code>。</li>
<li><strong>和正好等于目标，返回。</strong> 循环条件 <code>left &lt; right</code> 保证两个位置不同。返回 <code>[left + 1, right + 1]</code> 转成从 1 开始的位置。</li>
</ul>
<p>用 <code>numbers = [1, 2, 4, 7, 11]</code>、<code>target = 9</code> 手算一遍。表里的指针值是 JavaScript 下标。</p>
<table>
<thead>
<tr>
<th style="text-align:right"><code>left</code></th>
<th style="text-align:right"><code>right</code></th>
<th>当前和</th>
<th>操作</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align:right">0</td>
<td style="text-align:right">4</td>
<td><code>1 + 11 = 12</code></td>
<td>太大，排除下标 4。</td>
</tr>
<tr>
<td style="text-align:right">0</td>
<td style="text-align:right">3</td>
<td><code>1 + 7 = 8</code></td>
<td>太小，排除下标 0。</td>
</tr>
<tr>
<td style="text-align:right">1</td>
<td style="text-align:right">3</td>
<td><code>2 + 7 = 9</code></td>
<td>找到答案，返回 <code>[2, 4]</code>。</td>
</tr>
</tbody>
</table>
<h3>最终代码</h3>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} numbers 按非递减顺序排列的整数数组
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number</span>} target 两个元素之和的目标值
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number[]</span>} 从 1 开始计数的两个位置，按升序返回
 */</span>
<span class="hljs-keyword">var</span> twoSum = <span class="hljs-keyword">function</span> (<span class="hljs-params">numbers, target</span>) {
  <span class="hljs-keyword">let</span> left = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">let</span> right = numbers.<span class="hljs-property">length</span> - <span class="hljs-number">1</span>;

  <span class="hljs-keyword">while</span> (left &lt; right) {
    <span class="hljs-keyword">const</span> sum = numbers[left] + numbers[right];
    <span class="hljs-keyword">if</span> (sum &gt; target) {
      right--;
      <span class="hljs-keyword">continue</span>;
    }
    <span class="hljs-keyword">if</span> (sum &lt; target) {
      left++;
      <span class="hljs-keyword">continue</span>;
    }
    <span class="hljs-keyword">return</span> [left + <span class="hljs-number">1</span>, right + <span class="hljs-number">1</span>];
  }
};

<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">twoSum</span>([<span class="hljs-number">2</span>, <span class="hljs-number">7</span>, <span class="hljs-number">11</span>, <span class="hljs-number">15</span>], <span class="hljs-number">9</span>)); <span class="hljs-comment">// 预期：[1, 2]</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">twoSum</span>([<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">4</span>], <span class="hljs-number">6</span>)); <span class="hljs-comment">// 预期：[1, 3]</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">twoSum</span>([-<span class="hljs-number">1</span>, <span class="hljs-number">0</span>], -<span class="hljs-number">1</span>)); <span class="hljs-comment">// 预期：[1, 2]</span>
</code></pre>
</div><p>每次未命中时，两指针之间的距离都会缩短 1，总共最多比较 <code>n - 1</code> 次，所以时间是 <code>O(n)</code>，额外空间是 <code>O(1)</code>。数组有重复值也可以，比如 <code>[3, 3]</code>、目标 6，两个相等的值来自不同位置，答案是 <code>[1, 2]</code>。</p>
`,solution:``}];export{e as default};