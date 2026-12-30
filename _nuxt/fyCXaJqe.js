var e=[{heading:`从题意到分组`,anchor:`part-1761f2cff1`,html:`<p>看到「重新排列」时，可以先想两个单词怎么判断是不是一组。<code>&quot;eat&quot;</code> 和 <code>&quot;tea&quot;</code> 的字母出现次数完全一样，只是顺序不同。把字母都按同一种顺序排列，它们就都会变成 <code>&quot;aet&quot;</code>。反过来，两个字符串排完完全相同，就意味着每个字母出现的次数相同，它们也就能通过重排变成彼此。</p>
<p>因此可以用排序后的字符串作为 Map 的键，用原字符串组成的数组作为值。每处理一个单词，只需要算出它的键，再查这个键对应的分组。这样就省掉了逐组找代表单词来比较的过程。</p>
<p>用原题第一组输入手算。</p>
<table>
<thead>
<tr>
<th>原字符串</th>
<th>排序后的键</th>
<th>该键对应的分组</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>&quot;eat&quot;</code></td>
<td><code>&quot;aet&quot;</code></td>
<td><code>[&quot;eat&quot;]</code></td>
</tr>
<tr>
<td><code>&quot;tea&quot;</code></td>
<td><code>&quot;aet&quot;</code></td>
<td><code>[&quot;eat&quot;, &quot;tea&quot;]</code></td>
</tr>
<tr>
<td><code>&quot;tan&quot;</code></td>
<td><code>&quot;ant&quot;</code></td>
<td><code>[&quot;tan&quot;]</code></td>
</tr>
<tr>
<td><code>&quot;ate&quot;</code></td>
<td><code>&quot;aet&quot;</code></td>
<td><code>[&quot;eat&quot;, &quot;tea&quot;, &quot;ate&quot;]</code></td>
</tr>
<tr>
<td><code>&quot;nat&quot;</code></td>
<td><code>&quot;ant&quot;</code></td>
<td><code>[&quot;tan&quot;, &quot;nat&quot;]</code></td>
</tr>
<tr>
<td><code>&quot;bat&quot;</code></td>
<td><code>&quot;abt&quot;</code></td>
<td><code>[&quot;bat&quot;]</code></td>
</tr>
</tbody>
</table>
<p>排序只用来生成键。加入分组时要保留原字符串，例如把 <code>&quot;tea&quot;</code> 加进 <code>&quot;aet&quot;</code> 对应的数组。遇到 <code>&quot;&quot;</code> 时，排序后的键也是 <code>&quot;&quot;</code>，<code>Map.has(&quot;&quot;)</code> 可以正常判断该分组是否存在。输入中有重复字符串时，每次都要加入分组，保留原来的出现次数。</p>
`,solution:``},{heading:`初稿和定稿的区别`,anchor:`part-7c02f3b33c`,html:`<p>初稿的分组逻辑已经正确。最后用 <code>Array.from(sortedStrSet).map(([, strArr]) =&gt; strArr)</code> 收集结果。它先把 Map 转成一组 <code>[键, 分组]</code> 条目，再遍历条目取出分组。</p>
<p>定稿将变量改名为 <code>sortedStrMap</code>，并用 <code>Array.from(sortedStrMap.values())</code> 收集结果。Map 的每个值已经是一个分组，直接迭代值就能得到最终的二维数组，也省掉了中间的键值对数组。</p>
`,solution:``},{heading:`完整实现`,anchor:`part-a18ff6d0a7`,html:`<ol>
<li>对每个 <code>str</code> 用 <code>split(&quot;&quot;).toSorted().join(&quot;&quot;)</code> 生成分组键。</li>
<li>键已存在时，把 <code>str</code> 加进已有分组。第一次遇到该键时，创建分组 <code>[str]</code>。</li>
<li>遍历结束后，用 <code>Array.from(sortedStrMap.values())</code> 返回所有分组。</li>
</ol>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">string[]</span>} strs 待分组的字符串数组
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">string[][]</span>} 字母异位词分组
 */</span>
<span class="hljs-keyword">var</span> groupAnagrams = <span class="hljs-keyword">function</span> (<span class="hljs-params">strs</span>) {
  <span class="hljs-keyword">const</span> sortedStrMap = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Map</span>();

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> str <span class="hljs-keyword">of</span> strs) {
    <span class="hljs-keyword">const</span> sortedStr = str.<span class="hljs-title function_">split</span>(<span class="hljs-string">&quot;&quot;</span>).<span class="hljs-title function_">toSorted</span>().<span class="hljs-title function_">join</span>(<span class="hljs-string">&quot;&quot;</span>);
    sortedStrMap.<span class="hljs-title function_">has</span>(sortedStr)
      ? sortedStrMap.<span class="hljs-title function_">get</span>(sortedStr).<span class="hljs-title function_">push</span>(str)
      : sortedStrMap.<span class="hljs-title function_">set</span>(sortedStr, [str]);
  }

  <span class="hljs-keyword">return</span> <span class="hljs-title class_">Array</span>.<span class="hljs-title function_">from</span>(sortedStrMap.<span class="hljs-title function_">values</span>());
};
</code></pre>
</div><p>设字符串数量为 <code>n</code>，最长字符串长度为 <code>k</code>。按常见的比较排序复杂度估算，每个字符串生成键最多需要 <code>O(k log k)</code>，整体时间为 <code>O(n k log k)</code>（当 <code>k ≥ 2</code>），全部字符串长度至多为 1 时为 <code>O(n)</code>。最多为每个分组保留一个长度不超过 <code>k</code> 的键，另有分组数组、原字符串的引用和当前字符串的临时字符数组。</p>
<p><code>split(&quot;&quot;)</code> 已经创建了临时数组，所以也可以在它上面调用 <code>sort()</code>，省掉 <code>toSorted()</code> 创建的另一份字符数组。这只是生成键时的开销差异，当前定稿保留了 <code>toSorted()</code>。</p>
<p>复习时试着解释两件事。为什么 <code>&quot;ab&quot;</code> 和 <code>&quot;aab&quot;</code> 会落在不同的组里？为什么 <code>&quot;ba&quot;</code> 应该原样放进 <code>&quot;ab&quot;</code> 对应的分组？</p>
`,solution:``}];export{e as default};