var e=[{heading:`从相邻比较到合并区间`,anchor:`part-403d3fa82f`,html:`<p>第一次写时已经想到了按起点升序排序。卡住的地方是，合并两个区间以后，下一轮该拿谁去比较？</p>
<h3>先看草稿为什么会错</h3>
<p>草稿每次比较 <code>intervals[i]</code> 和 <code>intervals[i + 1]</code>，把这一对的结果放入答案。试着手算 <code>[[1,3],[2,5],[4,6]]</code>。</p>
<ul>
<li>第一轮得到 <code>[1,5]</code>。</li>
<li>第二轮拿原来的 <code>[2,5]</code> 和 <code>[4,6]</code> 比，得到 <code>[2,6]</code>。</li>
<li>两段答案仍然重叠。第二轮如果接着用 <code>[1,5]</code>，就能得到完整的 <code>[1,6]</code>。</li>
</ul>
<p>再看 <code>[[1,10],[2,3],[4,5]]</code>。后两段互不重叠，却都被第一段覆盖。<strong>上一条输入的终点是 3，已经合并出的覆盖范围却一直到 10。</strong> 所以需要把合并后的范围保存下来。</p>
<p>草稿还要求每次都有下一项才能进入循环。只有 <code>[[1,2]]</code> 时循环一次也不执行，最后一段独立时也可能漏掉。改成逐段处理，读到新的一段就先把它放进结果，后面再扩展它。</p>
<h3>为什么只需要看结果的最后一段</h3>
<p>假设已经得到 <code>[[1,6],[8,10]]</code>，当前读到 <code>[9,12]</code>。由于按起点排过序，当前和后续区间的起点都至少是 9，谁也碰不到终点为 6 的第一段。</p>
<p>一般地，结果里各段有序且互不重叠，最后一段之前的每一段都满足</p>
<div class="snippet"><div class="flex"><span>示例</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-text">更早段的终点 &lt; 最后一段的起点 &lt;= 当前段的起点
</code></pre>
</div><p>所以更早的区间已经确定。每轮只需维护 <code>result[result.length - 1]</code>，它代表目前最靠右的完整区间。</p>
<h3>把思路写成代码</h3>
<ol>
<li>按起点升序排序。<code>([a], [b]) =&gt; a - b</code> 分别取出两个区间的第一个数。</li>
<li>结果为空时直接加入 <code>[start, end]</code>，再用 <code>continue</code> 结束这一轮。</li>
<li>如果 <code>start &lt;= last[1]</code>，两段有交集。左端已经最小，右端取 <code>Math.max(end, last[1])</code>，防止包含关系让区间缩短。</li>
<li>如果 <code>start &gt; last[1]</code>，中间有空隙，加入新的区间。结束后直接返回，无须再补最后一段。</li>
</ol>
<p>以乱序输入 <code>[[8,10],[2,3],[10,12],[1,5],[4,6]]</code> 为例，排序后逐行读取。</p>
<table>
<thead>
<tr>
<th>当前段</th>
<th>判断</th>
<th>处理后的 result</th>
</tr>
</thead>
<tbody>
<tr>
<td>[1,5]</td>
<td>第一段直接加入</td>
<td>[[1,5]]</td>
</tr>
<tr>
<td>[2,3]</td>
<td>2 ≤ 5，右端保留 5</td>
<td>[[1,5]]</td>
</tr>
<tr>
<td>[4,6]</td>
<td>4 ≤ 5，右端扩展到 6</td>
<td>[[1,6]]</td>
</tr>
<tr>
<td>[8,10]</td>
<td>8 &gt; 6，另起一段</td>
<td>[[1,6],[8,10]]</td>
</tr>
<tr>
<td>[10,12]</td>
<td>10 = 10，共用端点</td>
<td>[[1,6],[8,12]]</td>
</tr>
</tbody>
</table>
<p>注意力扣 56 按闭区间的交集合并。<code>[1,4]</code> 和 <code>[4,5]</code> 共用 4，可以合并。<code>[1,4]</code> 和 <code>[5,6]</code> 没有交集，不能套用设备 ID 题的相邻整数合并规则。</p>
`,solution:``},{heading:`最终实现`,anchor:`part-156e2fecf0`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[][]</span>} intervals 每个区间由起点和终点组成，包含两个端点
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number[][]</span>} 合并后互不重叠且恰好覆盖原范围的区间数组
 */</span>
<span class="hljs-keyword">var</span> merge = <span class="hljs-keyword">function</span> (<span class="hljs-params">intervals</span>) {
  intervals.<span class="hljs-title function_">sort</span>(<span class="hljs-function">(<span class="hljs-params">[a], [b]</span>) =&gt;</span> a - b);
  <span class="hljs-keyword">const</span> result = [];

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> [start, end] <span class="hljs-keyword">of</span> intervals) {
    <span class="hljs-keyword">if</span> (result.<span class="hljs-property">length</span> === <span class="hljs-number">0</span>) {
      result.<span class="hljs-title function_">push</span>([start, end]);
      <span class="hljs-keyword">continue</span>;
    }

    <span class="hljs-keyword">const</span> last = result[result.<span class="hljs-property">length</span> - <span class="hljs-number">1</span>];
    <span class="hljs-keyword">if</span> (start &lt;= last[<span class="hljs-number">1</span>]) {
      last[<span class="hljs-number">1</span>] = <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">max</span>(end, last[<span class="hljs-number">1</span>]);
    } <span class="hljs-keyword">else</span> {
      result.<span class="hljs-title function_">push</span>([start, end]);
    }
  }

  <span class="hljs-keyword">return</span> result;
};
</code></pre>
</div><p><code>last</code> 和结果数组的最后一项指向同一个数组，修改 <code>last[1]</code> 后结果已经更新，再 <code>push(last)</code> 会多出一项。</p>
<p>V1 的 <code>sort</code> 会改变输入顺序。两处 <code>push([start, end])</code> 都创建了新数组，更新终点不会改到原区间。如果要求保留输入顺序，把排序和遍历改成下面两行，循环体保持不变。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">const</span> sorted = intervals.<span class="hljs-title function_">toSorted</span>(<span class="hljs-function">(<span class="hljs-params">[a], [b]</span>) =&gt;</span> a - b);
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> [start, end] <span class="hljs-keyword">of</span> sorted) {
  <span class="hljs-comment">// 沿用 V1 的循环体</span>
}
</code></pre>
</div>`,solution:``}];export{e as default};