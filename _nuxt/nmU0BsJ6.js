var e=[{heading:`从闭合顺序想到栈`,anchor:`part-29585e1906`,html:`<p>先看 <code>({})</code> 和 <code>({)}</code>。两串中每种括号的数量都相同，读完前两个字符时，也都还有 <code>(</code> 和 <code>{</code> 等着闭合。区别出现在第三个字符。</p>
<ul>
<li>遇到 <code>}</code>，正好闭合最近的 <code>{</code>。外层的 <code>(</code> 可以继续等。</li>
<li>遇到 <code>)</code>，虽然前面有 <code>(</code>，但中间的 <code>{</code> 还没闭合。跳过它就会造成交叉，后面再补字符也无法挽回。</li>
</ul>
<p>所以，每次遇到右括号，只能检查<strong>最近一个还没匹配的左括号</strong>。它正好位于栈顶。每一步开始前，栈从底到顶依次保存前面尚未闭合的左括号。</p>
`,solution:``},{heading:`一步步写出判断条件`,anchor:`part-afec8b0cfb`,html:`<ol>
<li>每对括号占两个字符。长度为奇数时可以直接返回 false。偶数仍要检查，例如 <code>)(</code>。</li>
<li>建立右括号到左括号的映射。例如 <code>map.get(&quot;]&quot;)</code> 得到 <code>[</code>。这样同一张表既能识别右括号，也能查出它期待的栈顶。</li>
<li>如果 <code>!map.has(s[i])</code>，根据题目限定的六种字符，可以确定它是左括号，直接入栈。</li>
<li>遇到右括号，先查空栈。空栈表示没有左括号可以匹配。否则弹出栈顶，检查实际弹出的左括号和期待的左括号是否相同。</li>
<li>遍历结束后检查栈是否为空。用 <code>((</code> 测试，长度是偶数，循环中一次匹配也没触发，最后仍有两个左括号未闭合。</li>
</ol>
<h3>手推一次 <code>([]){}</code></h3>
<p>下表右侧是栈顶。一个完整的括号组闭合后还可以开始下一组。</p>
<table>
<thead>
<tr>
<th>下标</th>
<th>当前字符</th>
<th>操作</th>
<th>操作后的栈</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td><code>(</code></td>
<td>入栈</td>
<td><code>(</code></td>
</tr>
<tr>
<td>1</td>
<td><code>[</code></td>
<td>入栈</td>
<td><code>([</code></td>
</tr>
<tr>
<td>2</td>
<td><code>]</code></td>
<td>期待 <code>[</code>，弹出 <code>[</code></td>
<td><code>(</code></td>
</tr>
<tr>
<td>3</td>
<td><code>)</code></td>
<td>期待 <code>(</code>，弹出 <code>(</code></td>
<td>空</td>
</tr>
<tr>
<td>4</td>
<td><code>{</code></td>
<td>入栈</td>
<td><code>{</code></td>
</tr>
<tr>
<td>5</td>
<td><code>}</code></td>
<td>期待 <code>{</code>，弹出 <code>{</code></td>
<td>空</td>
</tr>
</tbody>
</table>
<p>如果把输入改成 <code>([)]</code>，下标 2 的 <code>)</code> 期待 <code>(</code>，实际弹出 <code>[</code>，当场返回 false。</p>
`,solution:``},{heading:`改写时为什么连最简单的用例都失败了`,anchor:`part-b6258e2b8b`,html:`<p>初稿已能正确匹配。后来加了奇数判断，将嵌套分支改成 if / else if，并显式判断空栈。改写时漏掉了一次查表。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">// 改写时的错误</span>
stack.<span class="hljs-title function_">pop</span>() !== s[i]

<span class="hljs-comment">// 修正后</span>
stack.<span class="hljs-title function_">pop</span>() !== map.<span class="hljs-title function_">get</span>(s[i])
</code></pre>
</div><p>用 <code>&quot;()&quot;</code> 就能定位问题。读到 <code>)</code> 时，错误版本比较的是 <code>&quot;(&quot; !== &quot;)&quot;</code>，于是误判。修正后比较的是 <code>&quot;(&quot; !== &quot;(&quot;</code>，这一对成功抵消。两行是不同版本的条件片段，每次匹配只弹栈一次。</p>
`,solution:``},{heading:`最终实现`,anchor:`part-156e2fecf0`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">string</span>} s 仅包含三种括号的字符串
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">boolean</span>} 括号是否有效
 */</span>
<span class="hljs-keyword">var</span> isValid = <span class="hljs-keyword">function</span> (<span class="hljs-params">s</span>) {
  <span class="hljs-keyword">if</span> (s.<span class="hljs-property">length</span> % <span class="hljs-number">2</span> !== <span class="hljs-number">0</span>) <span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>;

  <span class="hljs-keyword">const</span> map = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Map</span>([
    [<span class="hljs-string">&quot;)&quot;</span>, <span class="hljs-string">&quot;(&quot;</span>],
    [<span class="hljs-string">&quot;]&quot;</span>, <span class="hljs-string">&quot;[&quot;</span>],
    [<span class="hljs-string">&quot;}&quot;</span>, <span class="hljs-string">&quot;{&quot;</span>],
  ]);
  <span class="hljs-keyword">const</span> stack = [];

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; s.<span class="hljs-property">length</span>; i++) {
    <span class="hljs-keyword">if</span> (!map.<span class="hljs-title function_">has</span>(s[i])) {
      stack.<span class="hljs-title function_">push</span>(s[i]);
    } <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> (stack.<span class="hljs-property">length</span> === <span class="hljs-number">0</span> || stack.<span class="hljs-title function_">pop</span>() !== map.<span class="hljs-title function_">get</span>(s[i])) {
      <span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>;
    }
  }

  <span class="hljs-keyword">return</span> stack.<span class="hljs-property">length</span> === <span class="hljs-number">0</span>;
};
</code></pre>
</div><p>原版省略空栈判断也能工作，因为空数组 pop 返回 undefined，与映射得到的左括号一定不同。最终版保留空栈判断，利用 <code>||</code> 短路，空栈时直接返回 false。</p>
<ul>
<li>时间复杂度为 O(n)。每个字符只读一轮，每个左括号最多入栈、出栈各一次。奇数长度直接返回，耗时 O(1)。</li>
<li>辅助空间复杂度最坏为 O(n)。映射固定只有三项，栈的空间取决于同时等待匹配的左括号数量。全是左括号且长度为偶数时，会全部入栈。</li>
</ul>
`,solution:``},{heading:`变式 · 只有圆括号时能省掉栈吗？`,anchor:`part-8516d0d82a`,html:`<p>最初想到从中间向两边配对。试试 <code>()(())</code>，中间两个字符都是 <code>(</code>，但整个串合法。多个括号组可以并排出现，不需要围绕同一个中心对称。</p>
<p>回头看栈。只有圆括号时，栈里存的全是 <code>(</code>，只要知道栈的长度就能决定下一步。用 count 表示尚未闭合的左括号数，入栈对应加一，出栈对应减一。</p>
<table>
<thead>
<tr>
<th>输入</th>
<th>计数变化</th>
<th>判断</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>()(())</code></td>
<td>1 → 0 → 1 → 2 → 1 → 0</td>
<td>每一步都合法，最终归零</td>
</tr>
<tr>
<td><code>)(()</code></td>
<td>第一步就到 −1</td>
<td>右括号没有左括号可配，立即失败</td>
</tr>
<tr>
<td><code>((()</code></td>
<td>1 → 2 → 3 → 2</td>
<td>还欠两个右括号</td>
</tr>
</tbody>
</table>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">// 仅适用于输入只含圆括号的变式</span>
<span class="hljs-keyword">var</span> isValidRound = <span class="hljs-keyword">function</span> (<span class="hljs-params">s</span>) {
  <span class="hljs-keyword">if</span> (s.<span class="hljs-property">length</span> % <span class="hljs-number">2</span> !== <span class="hljs-number">0</span>) <span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>;

  <span class="hljs-keyword">let</span> count = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> char <span class="hljs-keyword">of</span> s) {
    count += char === <span class="hljs-string">&quot;(&quot;</span> ? <span class="hljs-number">1</span> : -<span class="hljs-number">1</span>;
    <span class="hljs-keyword">if</span> (count &lt; <span class="hljs-number">0</span>) <span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>;
  }

  <span class="hljs-keyword">return</span> count === <span class="hljs-number">0</span>;
};
</code></pre>
</div><p>时间 O(n)，辅助空间 O(1)。回到原题，即使给每种括号一个计数器，<code>({)}</code> 也能让各计数始终非负、最终归零。计数丢掉了嵌套顺序，所以原题保留栈。</p>
`,solution:``}];export{e as default};