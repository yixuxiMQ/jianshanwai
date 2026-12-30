var e=[{heading:`先确定右端点算不算候选`,anchor:`part-15c97e0780`,html:`<p>每轮开始时，如果目标存在，它一定在当前区间里。升序保证中间值偏小时，mid 及其左边都可以排除。中间值偏大时，mid 及其右边都可以排除。两版都用向下取整的中点。</p>
<table>
<thead>
<tr>
<th>判断</th>
<th>V1 左闭右闭</th>
<th>V2 左闭右开</th>
</tr>
</thead>
<tbody>
<tr>
<td>初始区间</td>
<td>[0, n-1]</td>
<td>[0, n)</td>
</tr>
<tr>
<td>还有候选</td>
<td>left &lt;= right</td>
<td>left &lt; right</td>
</tr>
<tr>
<td>中间值偏小</td>
<td>left = mid + 1</td>
<td>left = mid + 1</td>
</tr>
<tr>
<td>中间值偏大</td>
<td>right = mid - 1</td>
<td>right = mid</td>
</tr>
<tr>
<td>未命中时的终态</td>
<td>left = right + 1</td>
<td>left = right</td>
</tr>
</tbody>
</table>
`,solution:``},{heading:`V1 · 左闭右闭`,anchor:`part-8b36f13f32`,html:`<p>最初想用 <code>left = mid</code>。在 [1,3] 中找 3，第一次 mid 为 0，这样更新后区间仍是 [0,1]，会无限重复。改为 <code>left = mid + 1</code> 后还剩 [1,1]，必须再查一次才能找到 3。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} nums 严格升序的整数数组
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number</span>} target 目标值
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 目标值的下标，找不到时返回 -1
 */</span>
<span class="hljs-keyword">var</span> search = <span class="hljs-keyword">function</span> (<span class="hljs-params">nums, target</span>) {
  <span class="hljs-keyword">let</span> left = <span class="hljs-number">0</span>,
    right = nums.<span class="hljs-property">length</span> - <span class="hljs-number">1</span>;

  <span class="hljs-keyword">while</span> (left &lt;= right) {
    <span class="hljs-keyword">const</span> mid = <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">floor</span>((left + right) / <span class="hljs-number">2</span>);

    <span class="hljs-keyword">if</span> (nums[mid] &gt; target) {
      right = mid - <span class="hljs-number">1</span>;
    } <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> (nums[mid] &lt; target) {
      left = mid + <span class="hljs-number">1</span>;
    } <span class="hljs-keyword">else</span> {
      <span class="hljs-keyword">return</span> mid;
    }
  }

  <span class="hljs-keyword">return</span> -<span class="hljs-number">1</span>;
};
</code></pre>
</div>`,solution:``},{heading:`V2 · 左闭右开`,anchor:`part-162f05d55a`,html:`<p>进入循环时 <code>left &lt;= mid &lt; right</code>。即使 right 初始为数组长度，mid 仍是合法下标。中间值偏大时，区间缩为 [left, mid)，已经排除了 mid。中间值偏小时，mid 可能等于 left，必须向右再走一格。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} nums 严格升序的整数数组
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number</span>} target 目标值
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 目标值的下标，找不到时返回 -1
 */</span>
<span class="hljs-keyword">var</span> search = <span class="hljs-keyword">function</span> (<span class="hljs-params">nums, target</span>) {
  <span class="hljs-keyword">let</span> left = <span class="hljs-number">0</span>,
    right = nums.<span class="hljs-property">length</span>;

  <span class="hljs-keyword">while</span> (left &lt; right) {
    <span class="hljs-keyword">const</span> mid = <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">floor</span>((left + right) / <span class="hljs-number">2</span>);

    <span class="hljs-keyword">if</span> (nums[mid] &gt; target) {
      right = mid;
    } <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> (nums[mid] &lt; target) {
      left = mid + <span class="hljs-number">1</span>;
    } <span class="hljs-keyword">else</span> {
      <span class="hljs-keyword">return</span> mid;
    }
  }

  <span class="hljs-keyword">return</span> -<span class="hljs-number">1</span>;
};
</code></pre>
</div><h3>查找失败后两个指针停在哪里？</h3>
<p>在 [1,3,5,7,9] 中找 4。两版第一轮都检查下标 2，值为 5。</p>
<table>
<thead>
<tr>
<th>轮次</th>
<th>V1 当前区间</th>
<th style="text-align:right">V1 检查值</th>
<th>V2 当前区间</th>
<th style="text-align:right">V2 检查值</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>[0,4]</td>
<td style="text-align:right">5</td>
<td>[0,5)</td>
<td style="text-align:right">5</td>
</tr>
<tr>
<td>2</td>
<td>[0,1]</td>
<td style="text-align:right">1</td>
<td>[0,2)</td>
<td style="text-align:right">3</td>
</tr>
<tr>
<td>3</td>
<td>[1,1]</td>
<td style="text-align:right">3</td>
<td>[2,2) 已空</td>
<td style="text-align:right">—</td>
</tr>
<tr>
<td>结束</td>
<td>left=2，right=1</td>
<td style="text-align:right">—</td>
<td>left=2，right=2</td>
<td style="text-align:right">—</td>
</tr>
</tbody>
</table>
<p>两版都返回 -1。此时 left 左边的数都小于 4，从 left 开始的数都大于 4，所以插入位置是 2。若改做 LC35，在元素互异的前提下，将循环后的返回值换成 left 即可。若数组允许重复，命中就返回无法保证找到第一次出现的位置。</p>
`,solution:``}];export{e as default};