var e=[{heading:`先说结论`,anchor:`part-1baccd4ef8`,html:`<p>读到一个变量，先找它属于哪一层作用域，再看执行到这一行时是否已经初始化。函数里的自由变量沿定义位置向外查找，调用位置的同名变量不会改变这条路径。</p>
<table>
<thead>
<tr>
<th>声明</th>
<th>本例中可见范围</th>
<th>执行声明前读取</th>
<th>重新赋值</th>
</tr>
</thead>
<tbody>
<tr>
<td>var</td>
<td>所在函数内，可跨普通代码块</td>
<td>undefined</td>
<td>可以</td>
</tr>
<tr>
<td>let</td>
<td>所在块内</td>
<td>ReferenceError</td>
<td>可以</td>
</tr>
<tr>
<td>const</td>
<td>所在块内</td>
<td>ReferenceError</td>
<td>不可以</td>
</tr>
</tbody>
</table>
`,solution:``},{heading:`对照声明与变量遮蔽`,anchor:`part-dd953ccbc2`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">function</span> <span class="hljs-title function_">compareDeclarations</span>(<span class="hljs-params"></span>) {
  <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(x); <span class="hljs-comment">// undefined</span>
  <span class="hljs-keyword">var</span> x = <span class="hljs-number">5</span>;
  <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(x); <span class="hljs-comment">// 5</span>

  <span class="hljs-keyword">const</span> name = <span class="hljs-string">&quot;外层&quot;</span>;
  {
    <span class="hljs-keyword">try</span> {
      <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(name); <span class="hljs-comment">// 已经找到内层绑定，但还没有初始化</span>
    } <span class="hljs-keyword">catch</span> (error) {
      <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(error.<span class="hljs-property">name</span>); <span class="hljs-comment">// ReferenceError</span>
    }
    <span class="hljs-keyword">let</span> name = <span class="hljs-string">&quot;内层&quot;</span>;
    <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(name); <span class="hljs-comment">// 内层</span>
  }
  <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(name); <span class="hljs-comment">// 外层</span>

  <span class="hljs-keyword">const</span> user = { <span class="hljs-attr">score</span>: <span class="hljs-number">0</span> };
  user.<span class="hljs-property">score</span>++;
  <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(user.<span class="hljs-property">score</span>); <span class="hljs-comment">// 1</span>
}

<span class="hljs-keyword">function</span> <span class="hljs-title function_">compareLoops</span>(<span class="hljs-params"></span>) {
  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">3</span>; i++) {
    <span class="hljs-keyword">let</span> i = <span class="hljs-string">&quot;abc&quot;</span>; <span class="hljs-comment">// 循环体里的新绑定</span>
    <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(i); <span class="hljs-comment">// 共三次</span>
  }

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">var</span> i = <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">3</span>; i++) {
    <span class="hljs-keyword">var</span> i = <span class="hljs-string">&quot;abc&quot;</span>; <span class="hljs-comment">// 给同一个变量重新赋值</span>
    <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(i); <span class="hljs-comment">// 仅一次</span>
  }
  <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(i); <span class="hljs-comment">// NaN</span>
}

<span class="hljs-title function_">compareDeclarations</span>();
<span class="hljs-title function_">compareLoops</span>();
</code></pre>
</div>`,solution:``},{heading:`最小示例与原理`,anchor:`part-26e8d68ef4`,html:`<p>在上面的声明示例中，外层 name 已有值，进入内层块时，内层 let 声明的绑定已经存在。初始化前访问它会触发暂时性死区，无法退回外层读取。面试时只说“let 没有提升”容易漏掉这一步。const 限制重新赋值，仍然能修改普通对象的属性。</p>
<h3>同样写 i = &quot;abc&quot;，为什么一次打印三次，一次只打印一次？</h3>
<ol>
<li>用 let 时，循环体里的 <code>let i</code> 遮住循环头的 i。循环体打印 abc，循环头的 i 仍从 0 递增到 3。</li>
<li>用 var 时，两次声明共用一个绑定。第一次执行后 i 是字符串 abc，更新表达式 i++ 做数值转换得到 NaN。</li>
<li>下一次判断 <code>NaN &lt; 3</code> 为 false，因此只打印一次 abc。</li>
</ol>
`,solution:``},{heading:`保存函数再调用`,anchor:`part-18d28ecf7a`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">function</span> <span class="hljs-title function_">F2</span>(<span class="hljs-params"></span>) {
  <span class="hljs-keyword">const</span> a = <span class="hljs-number">10</span>;
  <span class="hljs-keyword">return</span> <span class="hljs-keyword">function</span> (<span class="hljs-params"></span>) {
    <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(a);
  };
}

<span class="hljs-keyword">function</span> <span class="hljs-title function_">F3</span>(<span class="hljs-params">f2</span>) {
  <span class="hljs-keyword">const</span> a = <span class="hljs-number">20</span>;
  <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">f2</span>()); <span class="hljs-comment">// 先输出 10，再输出 undefined，因为 f2 没有 return</span>
}

<span class="hljs-keyword">const</span> f2 = <span class="hljs-title function_">F2</span>();
<span class="hljs-title function_">F3</span>(f2);

<span class="hljs-comment">// 先保存回调，循环完成后再执行，排除定时器的影响。</span>
<span class="hljs-keyword">const</span> perIteration = [];
<span class="hljs-keyword">const</span> shared = [];
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">5</span>; i++) {
  perIteration.<span class="hljs-title function_">push</span>(<span class="hljs-function">() =&gt;</span> i);
}
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">var</span> i = <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">5</span>; i++) {
  shared.<span class="hljs-title function_">push</span>(<span class="hljs-function">() =&gt;</span> i);
}
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(perIteration.<span class="hljs-title function_">map</span>(<span class="hljs-function">(<span class="hljs-params">read</span>) =&gt;</span> <span class="hljs-title function_">read</span>())); <span class="hljs-comment">// [0, 1, 2, 3, 4]</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(shared.<span class="hljs-title function_">map</span>(<span class="hljs-function">(<span class="hljs-params">read</span>) =&gt;</span> <span class="hljs-title function_">read</span>())); <span class="hljs-comment">// [5, 5, 5, 5, 5]</span>
</code></pre>
</div>`,solution:``},{heading:`面试回答与追问`,anchor:`part-766f3d2e8d`,html:`<p><strong>F3 中的 a 是 20，为什么 f2 打印 10？</strong> f2 在 F2 中创建，保留了对 F2 中 a 的访问。随后外层 console.log 还会打印 undefined，因为 f2 没有返回值。</p>
<p><strong>循环里注册按钮回调时，为什么可能全部拿到 5？</strong> 练习中先把回调放进数组，循环结束再执行。var 版本共同读取循环结束后的 i，let 版本每轮都有独立的绑定。定时器只是把读取推迟了。</p>
`,solution:``}];export{e as default};