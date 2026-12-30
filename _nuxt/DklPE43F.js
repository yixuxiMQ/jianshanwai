var e=[{heading:`V1 · 遇到零就删掉并追加到末尾`,anchor:`part-1600a11fd0`,html:`<p><code>left</code> 指向当前要检查的元素，<code>right</code> 用来缩小扫描范围。遇到 0 时，用 <code>splice</code> 删掉它并追加到末尾。此时后一个元素移到了 <code>left</code>，所以下一轮仍从这个位置检查。遇到非零元素才移动 <code>left</code>。整个过程保持非零元素的相对顺序。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} nums 要原地移动零的整数数组
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">void</span>} 直接修改 nums
 */</span>
<span class="hljs-keyword">var</span> moveZeroes = <span class="hljs-keyword">function</span> (<span class="hljs-params">nums</span>) {
  <span class="hljs-keyword">let</span> left = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">let</span> right = nums.<span class="hljs-property">length</span> - <span class="hljs-number">1</span>;

  <span class="hljs-keyword">while</span> (left &lt; right) {
    <span class="hljs-keyword">if</span> (nums[left] === <span class="hljs-number">0</span>) {
      nums.<span class="hljs-title function_">push</span>(...nums.<span class="hljs-title function_">splice</span>(left, <span class="hljs-number">1</span>));
      right--;
    } <span class="hljs-keyword">else</span> {
      left++;
    }

    <span class="hljs-keyword">if</span> (nums[right] === <span class="hljs-number">0</span>) {
      right--;
    }
  }
};

<span class="hljs-keyword">const</span> nums1 = [<span class="hljs-number">0</span>, <span class="hljs-number">1</span>, <span class="hljs-number">0</span>, <span class="hljs-number">3</span>, <span class="hljs-number">12</span>];
<span class="hljs-title function_">moveZeroes</span>(nums1);
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(nums1); <span class="hljs-comment">// 预期：[1, 3, 12, 0, 0]</span>

<span class="hljs-keyword">const</span> nums2 = [<span class="hljs-number">0</span>];
<span class="hljs-title function_">moveZeroes</span>(nums2);
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(nums2); <span class="hljs-comment">// 预期：[0]</span>
</code></pre>
</div><p><code>nums.splice(left, 1)</code> 会创建一个装着被删元素的临时数组，<code>...</code> 再把里面的 0 传给 <code>push</code>。每次只删一个元素，所以单个返回数组始终长为 1，其峰值额外空间仍是 <code>O(1)</code>。更主要的开销是每次从中间删除都可能挪动后面的元素。许多零在前面时，同一批元素会被反复挪动，最坏时间是 <code>O(n²)</code>。</p>
`,solution:``},{heading:`V2 · 快慢指针原地写入`,anchor:`part-c788e5eeb9`,html:`<p>先想结果的形状。示例 <code>[0, 1, 0, 3, 12]</code> 的前面应该依次写入 <code>1、3、12</code>，剩下的两个位置补零。</p>
<ol>
<li><code>read</code> 是快指针，每轮都前进，负责读当前元素。</li>
<li><code>write</code> 是慢指针，指向下一个非零元素该写的位置。遇到非零元素时，执行 <code>nums[write] = nums[read]</code>，再把 <code>write</code> 加一。遇到 0 时，只继续读。</li>
<li>第一趟结束时，<code>write</code> 等于非零元素的数量。从 <code>write</code> 一路写零到数组末尾。</li>
</ol>
<table>
<thead>
<tr>
<th style="text-align:right"><code>read</code></th>
<th style="text-align:right">读到的值</th>
<th>动作</th>
<th style="text-align:right"><code>write</code> 更新后</th>
<th>已写好的非零前缀</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align:right">0</td>
<td style="text-align:right">0</td>
<td>跳过</td>
<td style="text-align:right">0</td>
<td><code>[]</code></td>
</tr>
<tr>
<td style="text-align:right">1</td>
<td style="text-align:right">1</td>
<td>写到下标 0</td>
<td style="text-align:right">1</td>
<td><code>[1]</code></td>
</tr>
<tr>
<td style="text-align:right">2</td>
<td style="text-align:right">0</td>
<td>跳过</td>
<td style="text-align:right">1</td>
<td><code>[1]</code></td>
</tr>
<tr>
<td style="text-align:right">3</td>
<td style="text-align:right">3</td>
<td>写到下标 1</td>
<td style="text-align:right">2</td>
<td><code>[1, 3]</code></td>
</tr>
<tr>
<td style="text-align:right">4</td>
<td style="text-align:right">12</td>
<td>写到下标 2</td>
<td style="text-align:right">3</td>
<td><code>[1, 3, 12]</code></td>
</tr>
</tbody>
</table>
<p>最后从下标 3 开始补零，得到 <code>[1, 3, 12, 0, 0]</code>。</p>
<p><strong>为什么写入时不会覆盖还没读过的数？</strong> 每次写入前，<code>write</code> 等于前面已经读到的非零元素数量，最多等于当前下标 <code>read</code>。所以写入的位置只会在 <code>read</code> 左边或当前格。非零元素按读取顺序写入，原有相对顺序也就保住了。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} nums 要原地移动零的整数数组
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">void</span>} 直接修改 nums
 */</span>
<span class="hljs-keyword">var</span> moveZeroes = <span class="hljs-keyword">function</span> (<span class="hljs-params">nums</span>) {
  <span class="hljs-keyword">let</span> write = <span class="hljs-number">0</span>;

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> read = <span class="hljs-number">0</span>; read &lt; nums.<span class="hljs-property">length</span>; read++) {
    <span class="hljs-keyword">if</span> (nums[read] !== <span class="hljs-number">0</span>) {
      nums[write] = nums[read];
      write++;
    }
  }

  <span class="hljs-keyword">while</span> (write &lt; nums.<span class="hljs-property">length</span>) {
    nums[write] = <span class="hljs-number">0</span>;
    write++;
  }
};

<span class="hljs-keyword">const</span> nums1 = [<span class="hljs-number">0</span>, <span class="hljs-number">1</span>, <span class="hljs-number">0</span>, <span class="hljs-number">3</span>, <span class="hljs-number">12</span>];
<span class="hljs-title function_">moveZeroes</span>(nums1);
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(nums1); <span class="hljs-comment">// 预期：[1, 3, 12, 0, 0]</span>

<span class="hljs-keyword">const</span> nums2 = [<span class="hljs-number">0</span>];
<span class="hljs-title function_">moveZeroes</span>(nums2);
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(nums2); <span class="hljs-comment">// 预期：[0]</span>
</code></pre>
</div><p>V2 两趟合计用 <code>O(n)</code> 时间，额外空间为 <code>O(1)</code>。函数直接修改传入的数组，示例在调用后打印数组。若想进一步减少写入，可以在 <code>write === read</code> 时跳过自赋值，补零时跳过原本就是 0 的位置，仍然按当前逻辑移动指针。</p>
`,solution:``}];export{e as default};