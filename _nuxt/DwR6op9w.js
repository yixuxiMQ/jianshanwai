var e=[{heading:`用样例走一遍`,anchor:`part-16dc1269d6`,html:`<div class="snippet"><div class="flex"><span>示例</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-text">下标   0  1  2  3  4  5
柱高   2  1  5  6  2  3
             ↑
         固定高度 5
</code></pre>
</div><p>以高度 <code>5</code> 为例，往左立刻遇到下标 <code>1</code> 的 <code>1</code>，它是左挡板。往右可以纳入高度为 <code>6</code> 的柱子，再往右遇到下标 <code>4</code> 的 <code>2</code> 就停。两块挡板之间是下标 <code>2、3</code>，宽度为 <code>4 - 1 - 1 = 2</code>，面积为 <code>5 × 2 = 10</code>。这个样例的最大面积就是 <code>10</code>。</p>
<p>左右两趟的完整结果如下。左边没有更矮的柱子时记 <code>-1</code>，右边没有时记 <code>n</code>，这里是 <code>6</code>。</p>
<table>
<thead>
<tr>
<th style="text-align:right">下标</th>
<th style="text-align:right">柱高</th>
<th style="text-align:right">左挡板</th>
<th style="text-align:right">右挡板</th>
<th style="text-align:right">宽度</th>
<th style="text-align:right">面积</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align:right">0</td>
<td style="text-align:right">2</td>
<td style="text-align:right">-1</td>
<td style="text-align:right">1</td>
<td style="text-align:right">1</td>
<td style="text-align:right">2</td>
</tr>
<tr>
<td style="text-align:right">1</td>
<td style="text-align:right">1</td>
<td style="text-align:right">-1</td>
<td style="text-align:right">6</td>
<td style="text-align:right">6</td>
<td style="text-align:right">6</td>
</tr>
<tr>
<td style="text-align:right">2</td>
<td style="text-align:right">5</td>
<td style="text-align:right">1</td>
<td style="text-align:right">4</td>
<td style="text-align:right">2</td>
<td style="text-align:right">10</td>
</tr>
<tr>
<td style="text-align:right">3</td>
<td style="text-align:right">6</td>
<td style="text-align:right">2</td>
<td style="text-align:right">4</td>
<td style="text-align:right">1</td>
<td style="text-align:right">6</td>
</tr>
<tr>
<td style="text-align:right">4</td>
<td style="text-align:right">2</td>
<td style="text-align:right">1</td>
<td style="text-align:right">6</td>
<td style="text-align:right">4</td>
<td style="text-align:right">8</td>
</tr>
<tr>
<td style="text-align:right">5</td>
<td style="text-align:right">3</td>
<td style="text-align:right">4</td>
<td style="text-align:right">6</td>
<td style="text-align:right">1</td>
<td style="text-align:right">3</td>
</tr>
</tbody>
</table>
`,solution:``},{heading:`两趟扫描怎么写`,anchor:`part-8af3da0a76`,html:`<p>从左往右扫时，栈里的候选都在当前位置左边，所以记录左挡板。从右往左扫时，候选都在右边，所以记录右挡板。两趟共用 <code>scan(start, end, step)</code>，每趟创建自己的栈。</p>
<ol>
<li>栈存下标。只要栈顶的柱高 <code>&gt;=</code> 当前柱高，就弹掉。它挡不住当前柱子，对后面的位置也可以由更近且不更高的当前柱子替代。</li>
<li>弹完后，栈顶若存在，就是这一侧最近的严格更矮柱子。记录它的下标，再把当前下标入栈。</li>
<li>左右两趟结束后，用 <code>heights[i] * (right[i] - left[i] - 1)</code> 算每根柱子撑起的最大面积，取其中最大值。</li>
</ol>
<p><code>start - step</code> 给出扫描起点外紧挨着的一格，所以正向是 <code>-1</code>，反向是 <code>n</code>。循环用 <code>i !== end</code>，因此反向调用的停止位置是 <code>-1</code>，下标 <code>0</code> 才会参与扫描。</p>
<p>每趟每个下标入栈一次，最多出栈一次。时间和额外空间都是 <code>O(n)</code>。</p>
`,solution:``},{heading:`从两趟优化到一趟`,anchor:`part-3e25567f7c`,html:`<p>两趟写法已经是 <code>O(n)</code>，但还要保存 <code>left</code>、<code>right</code> 两个数组，再遍历一次算面积。这次优化的起点是观察原来左扫中的一次弹栈。</p>
<p>用 <code>[1, 4, 2]</code> 举例。处理完 <code>1</code> 和 <code>4</code> 后，栈里的下标是 <code>[0, 1]</code>。扫到下标 <code>2</code> 的柱高 <code>2</code> 时，它会弹掉柱高 <code>4</code>，栈里露出下标 <code>0</code> 的柱高 <code>1</code>。原来的左扫会用 <code>1</code> 回答「当前的 <code>2</code> 左边有什么挡板」。这一步也能用来给<strong>刚弹出的 <code>4</code></strong> 算面积：</p>
<ul>
<li>右边界是触发弹栈的当前下标 <code>i = 2</code>。</li>
<li>左边界是弹出后露出的栈顶下标 <code>0</code>。如果栈空，就记为 <code>-1</code>。</li>
<li>宽度是 <code>2 - 0 - 1 = 1</code>，面积是 <code>4 × 1 = 4</code>。</li>
</ul>
<p>弹栈时两边的下标已经齐了，可以当场更新最大面积。这样能用一个栈完成计算，无需保存两份挡板数组。</p>
<h3>一个 for 加一个 while</h3>
<p><code>for</code> 每轮向右走一格，<code>while</code> 在同一个位置反复弹出并计算面积。比如 <code>[1, 4, 5, 2]</code> 扫到最后的 <code>2</code> 时，先弹出 <code>5</code>，再弹出 <code>4</code>。两次计算使用同一个右边界，每次都在弹栈之后重新读取左边界。</p>
<p>这个版本用 <code>&gt;=</code> 弹栈，所以等高的柱子也会触发计算。用 <code>[2, 2]</code> 举例，第二根 <code>2</code> 会先让第一根 <code>2</code> 算出宽度 <code>1</code>。第二根入栈后继承了继续向左扩展的机会，最后算出宽度 <code>2</code>、面积 <code>4</code>。</p>
<h3>实际踩过的坑：循环结束时还有柱子待结算</h3>
<p>初版只循环到 <code>i &lt; n</code>。<code>[4]</code> 中，唯一的柱子入栈后就结束了，面积一直没更新，结果是 <code>0</code>。递增数组也会留下待结算的柱子。</p>
<p>改成 <code>i &lt;= n</code>，在最后一轮令 <code>currentHeight = 0</code>。这个虚拟柱高会弹出所有剩余柱子，因为题目的真实柱高都非负，弹栈条件是 <code>&gt;=</code>。此时右边界 <code>n</code> 就是真实数组末尾之后的一格。循环末尾可以继续统一执行 <code>stack.push(i)</code>。最后压进去的虚拟下标不会再被读取，因为下一步循环就结束了。</p>
<p>每个真实下标依然只入栈一次，最多出栈一次。总时间和额外空间仍是 <code>O(n)</code>。相比两趟版，一趟版少了右扫、单独的算面积循环和两份挡板数组。</p>
`,solution:``},{heading:`弹栈时计算面积`,anchor:`part-e219c743df`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">var</span> largestRectangleArea = <span class="hljs-keyword">function</span> (<span class="hljs-params">heights</span>) {
  <span class="hljs-keyword">const</span> n = heights.<span class="hljs-property">length</span>;
  <span class="hljs-keyword">const</span> stack = [];
  <span class="hljs-keyword">let</span> maxArea = <span class="hljs-number">0</span>;

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt;= n; i++) {
    <span class="hljs-keyword">const</span> currentHeight = i === n ? <span class="hljs-number">0</span> : heights[i];

    <span class="hljs-keyword">while</span> (
      stack.<span class="hljs-property">length</span> &gt; <span class="hljs-number">0</span> &amp;&amp;
      heights[stack[stack.<span class="hljs-property">length</span> - <span class="hljs-number">1</span>]] &gt;= currentHeight
    ) {
      <span class="hljs-keyword">const</span> height = heights[stack.<span class="hljs-title function_">pop</span>()];
      <span class="hljs-keyword">const</span> left = stack.<span class="hljs-property">length</span> &gt; <span class="hljs-number">0</span> ? stack[stack.<span class="hljs-property">length</span> - <span class="hljs-number">1</span>] : -<span class="hljs-number">1</span>;
      <span class="hljs-keyword">const</span> width = i - left - <span class="hljs-number">1</span>;
      maxArea = <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">max</span>(maxArea, height * width);
    }

    stack.<span class="hljs-title function_">push</span>(i);
  }

  <span class="hljs-keyword">return</span> maxArea;
};
</code></pre>
</div>`,solution:``}];export{e as default};