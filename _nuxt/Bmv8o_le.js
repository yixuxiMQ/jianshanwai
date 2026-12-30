var e=[{heading:`从重复一个字母到处理嵌套`,anchor:`part-944857b7fe`,html:`<p>先问自己，读到右括号时，<strong>哪一段要重复，哪一段只保留一次？</strong></p>
<ol>
<li><code>3[a]</code> 中要重复的是 <code>a</code>，结果为 <code>aaa</code>。</li>
<li><code>abc3[cd]</code> 中只有 <code>cd</code> 重复三次。<code>abc</code> 是进入括号前已经得到的前缀，只拼一次，结果为 <code>abccdcdcd</code>。</li>
<li><code>3[a2[c]]</code> 中，外层需要重复的内容还没算完。先暂停外层，把 <code>a2[c]</code> 算成 <code>acc</code>，再重复三次。最后暂停的那层最先恢复，这就是使用栈的原因。</li>
</ol>
`,solution:``},{heading:`每读一个字符，手里要记住什么`,anchor:`part-43c7dba99e`,html:`<p><code>decodeStr</code> 始终表示<strong>当前层已经解码好的部分</strong>。<code>num</code> 暂存正在读取的次数。<code>stack</code> 帮我们记住暂停的外层。</p>
<table>
<thead>
<tr>
<th>读到</th>
<th>代码</th>
<th>原因</th>
</tr>
</thead>
<tbody>
<tr>
<td>数字</td>
<td><code>num = num * 10 + Number(char)</code></td>
<td>读完 3 再读 2，原来的 3 移到十位，得到 32。0 也要参与计算</td>
</tr>
<tr>
<td>字母</td>
<td><code>decodeStr += char</code></td>
<td>当前层又多了一个普通字符</td>
</tr>
<tr>
<td>左括号</td>
<td><code>stack.push(num, decodeStr)</code>，再将两者重置为 0 和空串</td>
<td>保存次数与前缀，内层从空串开始，避免把前缀一起重复</td>
</tr>
<tr>
<td>右括号</td>
<td>先弹出前缀，再弹出次数，执行 <code>decodeStr = prefix + decodeStr.repeat(count)</code></td>
<td>把内层结果接回外层，后续字符还要接着用它</td>
</tr>
</tbody>
</table>
<p><code>push(num, decodeStr)</code> 一次压入两个独立元素。比如压入 <code>2, &quot;a&quot;</code>，栈顶就是 <code>&quot;a&quot;</code>，需要两次 <code>pop()</code> 才能取回这一层的两项信息。</p>
`,solution:``},{heading:`手推 3[a2[c]]`,anchor:`part-92bb04071b`,html:`<p>下表记录每个字符<strong>处理后</strong>的状态，栈顶在右边。</p>
<table>
<thead>
<tr>
<th>字符</th>
<th style="text-align:right">num</th>
<th>decodeStr</th>
<th>stack</th>
</tr>
</thead>
<tbody>
<tr>
<td>3</td>
<td style="text-align:right">3</td>
<td><code>&quot;&quot;</code></td>
<td><code>[]</code></td>
</tr>
<tr>
<td>[</td>
<td style="text-align:right">0</td>
<td><code>&quot;&quot;</code></td>
<td><code>[3,&quot;&quot;]</code></td>
</tr>
<tr>
<td>a</td>
<td style="text-align:right">0</td>
<td><code>&quot;a&quot;</code></td>
<td><code>[3,&quot;&quot;]</code></td>
</tr>
<tr>
<td>2</td>
<td style="text-align:right">2</td>
<td><code>&quot;a&quot;</code></td>
<td><code>[3,&quot;&quot;]</code></td>
</tr>
<tr>
<td>[</td>
<td style="text-align:right">0</td>
<td><code>&quot;&quot;</code></td>
<td><code>[3,&quot;&quot;,2,&quot;a&quot;]</code></td>
</tr>
<tr>
<td>c</td>
<td style="text-align:right">0</td>
<td><code>&quot;c&quot;</code></td>
<td><code>[3,&quot;&quot;,2,&quot;a&quot;]</code></td>
</tr>
<tr>
<td>]</td>
<td style="text-align:right">0</td>
<td><code>&quot;acc&quot;</code></td>
<td><code>[3,&quot;&quot;]</code></td>
</tr>
<tr>
<td>]</td>
<td style="text-align:right">0</td>
<td><code>&quot;accaccacc&quot;</code></td>
<td><code>[]</code></td>
</tr>
</tbody>
</table>
<p>第一个 <code>]</code> 算出 <code>&quot;a&quot; + &quot;c&quot;.repeat(2)</code>。这里的 <code>a</code> 对内层来说是前缀，对外层来说却属于需要重复的内容。第二个 <code>]</code> 拿到完整的 <code>acc</code>，算出 <code>&quot;&quot; + &quot;acc&quot;.repeat(3)</code>。如果第一次合并后清空字符串，第二次就只能重复空串了。</p>
`,solution:``},{heading:`初稿为什么出错`,anchor:`part-ff60fc0878`,html:`<table>
<thead>
<tr>
<th>用例</th>
<th>初稿</th>
<th>正确结果</th>
<th>修正</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>3[a]</code></td>
<td><code>a</code></td>
<td><code>aaa</code></td>
<td>当时重复了空前缀，应重复当前层的 <code>a</code></td>
</tr>
<tr>
<td><code>a2[c]</code></td>
<td><code>acaa</code></td>
<td><code>acc</code></td>
<td>入栈后清空当前串。出栈时用合并结果覆盖当前串，避免重复拼接</td>
</tr>
<tr>
<td><code>10[a]</code></td>
<td><code>0a0</code></td>
<td><code>aaaaaaaaaa</code></td>
<td>原判断漏掉 0，修正数字范围，同时修正重复对象</td>
</tr>
</tbody>
</table>
`,solution:``},{heading:`最终实现`,anchor:`part-156e2fecf0`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">string</span>} s 经过编码的字符串
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">string</span>} 解码后的字符串
 */</span>
<span class="hljs-keyword">var</span> decodeString = <span class="hljs-keyword">function</span> (<span class="hljs-params">s</span>) {
  <span class="hljs-keyword">const</span> stack = [];
  <span class="hljs-keyword">let</span> num = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">let</span> decodeStr = <span class="hljs-string">&quot;&quot;</span>;

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> char <span class="hljs-keyword">of</span> s) {
    <span class="hljs-keyword">if</span> (char &gt;= <span class="hljs-string">&quot;0&quot;</span> &amp;&amp; char &lt;= <span class="hljs-string">&quot;9&quot;</span>) {
      num = num * <span class="hljs-number">10</span> + <span class="hljs-title class_">Number</span>(char);
    } <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> (char === <span class="hljs-string">&quot;[&quot;</span>) {
      stack.<span class="hljs-title function_">push</span>(num, decodeStr);
      num = <span class="hljs-number">0</span>;
      decodeStr = <span class="hljs-string">&quot;&quot;</span>;
    } <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> (char === <span class="hljs-string">&quot;]&quot;</span>) {
      <span class="hljs-keyword">const</span> prefix = stack.<span class="hljs-title function_">pop</span>();
      <span class="hljs-keyword">const</span> count = stack.<span class="hljs-title function_">pop</span>();
      decodeStr = prefix + decodeStr.<span class="hljs-title function_">repeat</span>(count);
    } <span class="hljs-keyword">else</span> {
      decodeStr += char;
    }
  }

  <span class="hljs-keyword">return</span> decodeStr;
};
</code></pre>
</div>`,solution:``},{heading:`复杂度`,anchor:`part-58735af7f1`,html:`<p>设输入长度为 n，输出长度为 L，最大嵌套深度为 d。扫描输入需要 O(n)，栈中最多有 2d 个元素。按每次真实复制字符串计算，时间还要加上历次拼接、重复产生的字符串长度之和。多层嵌套可能反复复制内层结果。连同中间字符串，峰值空间为 O(d + L)。</p>
`,solution:``}];export{e as default};