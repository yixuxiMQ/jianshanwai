var e=[{heading:`先说结论`,anchor:`part-1baccd4ef8`,html:`<p>先明确要回答的问题。想知道值能不能直接当函数调用时，常用 <code>typeof value === &quot;function&quot;</code> 初筛，但 class 也会通过，直接调用仍会报错。判断数组用 <code>Array.isArray</code>，判断空值可以直接比较 <code>null</code> 和 <code>undefined</code>。</p>
`,solution:``},{heading:`对照类型标签与实际数组`,anchor:`part-ea73082c70`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">// 练习用的类型标签，适用于普通内置值。返回字符串，方便比较和测试。</span>
<span class="hljs-keyword">function</span> <span class="hljs-title function_">dataTypes</span>(<span class="hljs-params">data</span>) {
  <span class="hljs-keyword">return</span> <span class="hljs-title class_">Object</span>.<span class="hljs-property"><span class="hljs-keyword">prototype</span></span>.<span class="hljs-property">toString</span>.<span class="hljs-title function_">call</span>(data).<span class="hljs-title function_">slice</span>(<span class="hljs-number">8</span>, -<span class="hljs-number">1</span>).<span class="hljs-title function_">toLowerCase</span>();
}

<span class="hljs-comment">// 需要区分基本值和包装对象时，保留 typeof 提供的信息。</span>
<span class="hljs-keyword">function</span> <span class="hljs-title function_">type</span>(<span class="hljs-params">value</span>) {
  <span class="hljs-keyword">if</span> (value === <span class="hljs-literal">null</span>) <span class="hljs-keyword">return</span> <span class="hljs-string">&quot;null&quot;</span>;
  <span class="hljs-keyword">if</span> (<span class="hljs-keyword">typeof</span> value !== <span class="hljs-string">&quot;object&quot;</span>) <span class="hljs-keyword">return</span> <span class="hljs-keyword">typeof</span> value;

  <span class="hljs-keyword">const</span> tag = <span class="hljs-title function_">dataTypes</span>(value);
  <span class="hljs-keyword">if</span> ([<span class="hljs-string">&quot;string&quot;</span>, <span class="hljs-string">&quot;number&quot;</span>, <span class="hljs-string">&quot;boolean&quot;</span>, <span class="hljs-string">&quot;symbol&quot;</span>, <span class="hljs-string">&quot;bigint&quot;</span>].<span class="hljs-title function_">includes</span>(tag)) {
    <span class="hljs-keyword">return</span> tag + <span class="hljs-string">&quot; object&quot;</span>;
  }
  <span class="hljs-keyword">return</span> tag;
}

<span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> value <span class="hljs-keyword">of</span> [
  <span class="hljs-string">&quot;string&quot;</span>, <span class="hljs-number">123</span>, <span class="hljs-literal">true</span>, <span class="hljs-literal">undefined</span>, <span class="hljs-literal">null</span>, <span class="hljs-title class_">Symbol</span>(), <span class="hljs-number">1231231231231231n</span>,
  <span class="hljs-function">() =&gt;</span> {}, [], {}, <span class="hljs-keyword">new</span> <span class="hljs-title class_">Date</span>(<span class="hljs-number">0</span>), <span class="hljs-regexp">/s/</span>, <span class="hljs-keyword">new</span> <span class="hljs-title class_">Map</span>(), <span class="hljs-keyword">new</span> <span class="hljs-title class_">Set</span>(),
  <span class="hljs-keyword">new</span> <span class="hljs-title class_">String</span>(<span class="hljs-string">&quot;abc&quot;</span>), <span class="hljs-keyword">new</span> <span class="hljs-title class_">Number</span>(<span class="hljs-number">0</span>), <span class="hljs-keyword">new</span> <span class="hljs-title class_">Boolean</span>(<span class="hljs-literal">false</span>),
]) {
  <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">dataTypes</span>(value), <span class="hljs-title function_">type</span>(value));
}

<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">type</span>({ [<span class="hljs-title class_">Symbol</span>.<span class="hljs-property">toStringTag</span>]: <span class="hljs-string">&quot;Array&quot;</span> })); <span class="hljs-comment">// &quot;array&quot; 标签可以伪装</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title class_">Array</span>.<span class="hljs-title function_">isArray</span>({ [<span class="hljs-title class_">Symbol</span>.<span class="hljs-property">toStringTag</span>]: <span class="hljs-string">&quot;Array&quot;</span> })); <span class="hljs-comment">// false</span>
</code></pre>
</div>`,solution:``},{heading:`同一个值为什么有不同答案`,anchor:`part-111cc765d3`,html:`<table>
<thead>
<tr>
<th>值</th>
<th>typeof</th>
<th>dataTypes 的标签</th>
<th>type 的分类</th>
</tr>
</thead>
<tbody>
<tr>
<td>null</td>
<td>object</td>
<td>null</td>
<td>null</td>
</tr>
<tr>
<td>[]</td>
<td>object</td>
<td>array</td>
<td>array</td>
</tr>
<tr>
<td>Array</td>
<td>function</td>
<td>function</td>
<td>function</td>
</tr>
<tr>
<td>&quot;abc&quot;</td>
<td>string</td>
<td>string</td>
<td>string</td>
</tr>
<tr>
<td>new String(&quot;abc&quot;)</td>
<td>object</td>
<td>string</td>
<td>string object</td>
</tr>
<tr>
<td>new Date(0)</td>
<td>object</td>
<td>date</td>
<td>date</td>
</tr>
</tbody>
</table>
<p>表中结果都是字符串。旧版把 null 本身和类型名混在一起返回，又只列出五种对象标签，碰到 Date 或 RegExp 会得到 undefined。新版先用 <code>Object.prototype.toString.call(value)</code> 取标签，例如 <code>[object Date]</code>，再用 <code>slice(8, -1)</code> 去掉前后固定部分，转成小写。需要区分基本值和显式包装对象时，再结合 typeof。</p>
`,solution:``},{heading:`面试回答与追问`,anchor:`part-766f3d2e8d`,html:`<p><strong>为什么字符串能调用 substring？</strong> 读取基本值的属性时，可以按临时包装对象的模型理解原型查找。执行 <code>&quot;abc&quot;.substring(0, 2)</code> 得到 <code>&quot;ab&quot;</code>，原来的字符串仍是基本值。这个模型不要求引擎真的分配对象并立刻销毁。显式创建的 <code>Object(&quot;abc&quot;)</code> 可以一直被变量引用。</p>
<p><strong>为什么 new Boolean(false) 会进入 if 分支？</strong> 对象本身为真。用 <code>.valueOf()</code> 取出内部布尔值才得到 false。练习中把开关配置写成包装对象会让条件判断出错。</p>
<p><strong>标签能判断接口返回的是数组吗？</strong> 自定义 Symbol.toStringTag 可以伪装标签。运行上面的类型判断示例，比较两个结果。还要注意 <code>typeof null</code> 的结果始终是字符串 <code>&quot;object&quot;</code>，不能据此断言值可读取属性。</p>
`,solution:``}];export{e as default};