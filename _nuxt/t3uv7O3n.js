var e=[{heading:`从统计次数到发现重复就停`,anchor:`part-8dee051190`,html:`<p>初稿想先知道每个数出现了几次，再看最高频次是否至少为 2。这个思路能得到正确答案。下面还原最初的关键逻辑，V1 文件里保留的是优化后的代码。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">const</span> map = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Map</span>();
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> value <span class="hljs-keyword">of</span> nums) {
  map.<span class="hljs-title function_">set</span>(value, (map.<span class="hljs-title function_">get</span>(value) ?? <span class="hljs-number">0</span>) + <span class="hljs-number">1</span>);
}
<span class="hljs-keyword">return</span> <span class="hljs-title class_">Array</span>.<span class="hljs-title function_">from</span>(map.<span class="hljs-title function_">values</span>()).<span class="hljs-title function_">sort</span>(<span class="hljs-function">(<span class="hljs-params">a, b</span>) =&gt;</span> b - a)[<span class="hljs-number">0</span>] &gt;= <span class="hljs-number">2</span>;
</code></pre>
</div><p>拿 <code>[1, 2, 1, 3]</code> 试一下。读完后得到频次 <code>[2, 1, 1]</code>，降序排列后取第一项 2，返回 true。回头看，<strong>读到第三个数 1 时，答案就确定了</strong>。后面无论接多少个数，前面两个 1 都还在。</p>
<p>可以分两步省掉多余的工作。</p>
<ol>
<li>每读一个数就检查它是否出现过。第二次遇到它就返回 true，省掉剩余遍历、复制频次数组和排序。</li>
<li>只有第一次见到的数才会走到写入那一行。此时 <code>map.get(value)</code> 一定是 undefined，直接写入 1 即可。</li>
</ol>
<h3>V1 用 Map 标记出现过的值</h3>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} nums 整数数组
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">boolean</span>} 是否有任一值出现至少两次
 */</span>
<span class="hljs-keyword">var</span> containsDuplicate = <span class="hljs-keyword">function</span> (<span class="hljs-params">nums</span>) {
  <span class="hljs-keyword">const</span> map = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Map</span>();

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> value <span class="hljs-keyword">of</span> nums) {
    <span class="hljs-keyword">if</span> (map.<span class="hljs-title function_">has</span>(value)) {
      <span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>;
    }
    map.<span class="hljs-title function_">set</span>(value, <span class="hljs-number">1</span>);
  }

  <span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>;
};
</code></pre>
</div><h3>V2 用 Set 表达“见过哪些数”</h3>
<p>V1 中的 1 从来没有被读取过。把 <code>map.set(value, 1)</code> 换成 <code>set.add(value)</code>，保留查询和返回逻辑即可。</p>
<table>
<thead>
<tr>
<th>当前值</th>
<th>查询前的 Set</th>
<th>怎么做</th>
<th>查询后</th>
</tr>
</thead>
<tbody>
<tr>
<td>第一个 1</td>
<td>空</td>
<td>没见过，加入</td>
<td>{1}</td>
</tr>
<tr>
<td>2</td>
<td>{1}</td>
<td>没见过，加入</td>
<td>{1, 2}</td>
</tr>
<tr>
<td>第二个 1</td>
<td>{1, 2}</td>
<td>已见过，返回 true</td>
<td>{1, 2}</td>
</tr>
<tr>
<td>3</td>
<td>—</td>
<td>不再读取</td>
<td>—</td>
</tr>
</tbody>
</table>
<p><strong>为什么先查再加？</strong> 检查下标 i 时，集合里恰好是下标 0 到 i − 1 出现过的值。查到就能保证有两个不同位置。先加再查的话，哪怕输入只有 <code>[7]</code>，也会把刚加进去的 7 当成重复值。</p>
<p><strong>为什么 false 写在循环外？</strong> 没查到只能说明当前值第一次出现。例如 <code>[1, 2, 1]</code> 的前两步都没查到，最后一步才发现重复。全部检查完才能断定没有重复。</p>
<h3>最终实现</h3>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} nums 整数数组
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">boolean</span>} 是否有任一值出现至少两次
 */</span>
<span class="hljs-keyword">var</span> containsDuplicate = <span class="hljs-keyword">function</span> (<span class="hljs-params">nums</span>) {
  <span class="hljs-keyword">const</span> set = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Set</span>();

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> value <span class="hljs-keyword">of</span> nums) {
    <span class="hljs-keyword">if</span> (set.<span class="hljs-title function_">has</span>(value)) {
      <span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>;
    }
    set.<span class="hljs-title function_">add</span>(value);
  }

  <span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>;
};
</code></pre>
</div>`,solution:``},{heading:`复杂度与面试选择`,anchor:`part-5f24b3c1c7`,html:`<p>设 n 是数组长度，m 是全数组不同值的数量，t 是实际读取的元素数。哈希操作按平均常数时间估算，初稿的排序按常见比较排序估算。</p>
<table>
<thead>
<tr>
<th>写法</th>
<th>时间</th>
<th>额外空间</th>
<th>什么时候停止</th>
</tr>
</thead>
<tbody>
<tr>
<td>初稿统计并排序</td>
<td>O(n + m log m)</td>
<td>O(m)</td>
<td>统计完并排好频次</td>
</tr>
<tr>
<td>V1 Map / V2 Set</td>
<td>O(t)</td>
<td>O(已存的不同值数量)，最多 O(n)</td>
<td>第一次遇到重复值或读完</td>
</tr>
<tr>
<td><code>new Set(nums).size !== nums.length</code></td>
<td>O(n)</td>
<td>O(m)</td>
<td>构造完整集合后比较</td>
</tr>
</tbody>
</table>
<p>初稿把 m 个频次复制到数组就要 O(m) 时间和空间。当 n 个数全不同时，排序的输入有 n 项，即使这些频次恰好都等于 1，也要在分析时交代排序成本。表中是通用上界，实际排序耗时取决于数据与实现。</p>
<p>面试优先写 V2。前两个数相同只读两项，最好 O(1)。全不同时读 n 项，存 n 个数。对比 LC1，两数之和要返回下标，所以需要 Map 保存位置。本题只需要判断是否见过，Set 就够了。</p>
`,solution:``}];export{e as default};