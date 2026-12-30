var e=[{heading:`V1 · 枚举窗口，每次重新求和`,anchor:`part-5b034654af`,html:`<p>长度为 <code>k</code> 的连续子数组可以看成一个窗口。<code>start</code> 和 <code>end</code> 分别指向窗口的两端，两端都包含，所以 <code>end = start + k - 1</code>。用 <code>p</code> 从左到右读入当前窗口的元素，到达 <code>end</code> 后计算平均数。然后窗口整体右移一格，把 <code>p</code> 拉回新的 <code>start</code>，并将 <code>sum</code> 清零。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} nums 输入的整数数组
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number</span>} k 连续子数组的长度
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 所有长度为 k 的连续子数组中的最大平均值
 */</span>
<span class="hljs-keyword">var</span> findMaxAverage = <span class="hljs-keyword">function</span> (<span class="hljs-params">nums, k</span>) {
  <span class="hljs-keyword">let</span> start = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">let</span> end = start + k - <span class="hljs-number">1</span>;
  <span class="hljs-keyword">let</span> maxAverage = -<span class="hljs-title class_">Infinity</span>;
  <span class="hljs-keyword">let</span> p = start;
  <span class="hljs-keyword">let</span> sum = <span class="hljs-number">0</span>;

  <span class="hljs-keyword">while</span> (end &lt; nums.<span class="hljs-property">length</span>) {
    sum += nums[p];
    <span class="hljs-keyword">if</span> (p === end) {
      maxAverage = <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">max</span>(sum / k, maxAverage);
      start++;
      end++;
      p = start;
      sum = <span class="hljs-number">0</span>;
      <span class="hljs-keyword">continue</span>;
    }
    p += <span class="hljs-number">1</span>;
  }

  <span class="hljs-keyword">return</span> maxAverage;
};

<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">findMaxAverage</span>([<span class="hljs-number">1</span>, <span class="hljs-number">12</span>, -<span class="hljs-number">5</span>, -<span class="hljs-number">6</span>, <span class="hljs-number">50</span>, <span class="hljs-number">3</span>], <span class="hljs-number">4</span>)); <span class="hljs-comment">// 预期：12.75</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">findMaxAverage</span>([<span class="hljs-number">5</span>], <span class="hljs-number">1</span>)); <span class="hljs-comment">// 预期：5</span>
</code></pre>
</div><p>这版可以找到正确答案，但相邻窗口共享 <code>k - 1</code> 个元素，每次清零都会把它们重新加一遍。共有 <code>n - k + 1</code> 个窗口，时间为 <code>O(k(n - k + 1))</code>，最坏是 <code>O(n²)</code>。额外空间是 <code>O(1)</code>。</p>
`,solution:``},{heading:`V2 · 让窗口和随窗口移动`,anchor:`part-4115c35936`,html:`<p>窗口向右挪一格时，中间的元素都留在窗口里。只需从旧窗口的和里减去左边出去的元素，再加上右边进来的元素。</p>
<p>用原题的 <code>nums = [1, 12, -5, -6, 50, 3]</code>、<code>k = 4</code> 手算。</p>
<table>
<thead>
<tr>
<th>窗口下标</th>
<th>窗口内容</th>
<th>窗口和</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>[0, 3]</code></td>
<td><code>[1, 12, -5, -6]</code></td>
<td>第一个窗口逐项累加，得到 <code>2</code>。</td>
</tr>
<tr>
<td><code>[1, 4]</code></td>
<td><code>[12, -5, -6, 50]</code></td>
<td>移出 <code>1</code>，加入 <code>50</code>，得到 <code>2 - 1 + 50 = 51</code>。</td>
</tr>
<tr>
<td><code>[2, 5]</code></td>
<td><code>[-5, -6, 50, 3]</code></td>
<td>移出 <code>12</code>，加入 <code>3</code>，得到 <code>51 - 12 + 3 = 42</code>。</td>
</tr>
</tbody>
</table>
<p>在这份代码里，「减掉旧左端」和「加上新右端」分在相邻两轮。以第一个窗口为例：</p>
<ol>
<li><code>p = 3</code> 时把 <code>-6</code> 加进来。此时 <code>p === end</code>，<code>sum = 2</code>，表示窗口完整，可以更新最大和。</li>
<li>执行 <code>sum = sum - nums[start]</code> 移出旧左端的 <code>1</code>。窗口边界各加一，<code>p</code> 也走到下一格。</li>
<li>下一轮把 <code>nums[4]</code> 的 <code>50</code> 加进来，<code>sum</code> 就变成新窗口的完整和 <code>51</code>。此时才能再次更新最大和。</li>
</ol>
<p>每个窗口都除以同一个正数 <code>k</code>，相同的除数不会改变大小顺序。因此循环里只比较窗口和，最后返回 <code>maxSum / k</code>。本例答案为 <code>51 / 4 = 12.75</code>。用 <code>-Infinity</code> 初始化 <code>maxSum</code>，这样全负数也能正确更新。例如 <code>[-8, -3, -5]</code>、<code>k = 2</code> 的两个窗口和分别是 <code>-11</code> 和 <code>-8</code>，最大平均值是 <code>-4</code>。</p>
<h3>最终代码</h3>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} nums 输入的整数数组
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number</span>} k 连续子数组的长度
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 所有长度为 k 的连续子数组中的最大平均值
 */</span>
<span class="hljs-keyword">var</span> findMaxAverage = <span class="hljs-keyword">function</span> (<span class="hljs-params">nums, k</span>) {
  <span class="hljs-keyword">let</span> start = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">let</span> end = start + k - <span class="hljs-number">1</span>;
  <span class="hljs-keyword">let</span> p = start;
  <span class="hljs-keyword">let</span> sum = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">let</span> maxSum = -<span class="hljs-title class_">Infinity</span>;

  <span class="hljs-keyword">while</span> (end &lt; nums.<span class="hljs-property">length</span>) {
    sum += nums[p];
    <span class="hljs-keyword">if</span> (p === end) {
      maxSum = <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">max</span>(sum, maxSum);
      sum = sum - nums[start];
      start++;
      end++;
    }
    p += <span class="hljs-number">1</span>;
  }

  <span class="hljs-keyword">return</span> maxSum / k;
};

<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">findMaxAverage</span>([<span class="hljs-number">1</span>, <span class="hljs-number">12</span>, -<span class="hljs-number">5</span>, -<span class="hljs-number">6</span>, <span class="hljs-number">50</span>, <span class="hljs-number">3</span>], <span class="hljs-number">4</span>)); <span class="hljs-comment">// 预期：12.75</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">findMaxAverage</span>([<span class="hljs-number">5</span>], <span class="hljs-number">1</span>)); <span class="hljs-comment">// 预期：5</span>
</code></pre>
</div><p><code>p</code> 只向右走，每个元素最多加入一次、移出一次，时间是 <code>O(n)</code>，额外空间是 <code>O(1)</code>。<code>k = 1</code> 时，每读一个数就能比较一次。<code>k = n</code> 时，只有唯一一个完整窗口。</p>
`,solution:``}];export{e as default};