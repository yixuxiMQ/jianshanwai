var e=[{heading:`沿原型链逐层比较`,anchor:`part-f72407ba90`,html:`<p>对普通构造函数，从左侧对象的直接原型出发。比较的是对象身份，不是函数名，也不是可以被覆盖的 constructor 字段。</p>
`,solution:``},{heading:`普通构造函数的实现`,anchor:`part-7a22039697`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">function</span> <span class="hljs-title function_">myInstanceOf</span>(<span class="hljs-params">value, Constructor</span>) {
  <span class="hljs-keyword">if</span> (<span class="hljs-keyword">typeof</span> <span class="hljs-title class_">Constructor</span> !== <span class="hljs-string">&quot;function&quot;</span>) {
    <span class="hljs-keyword">throw</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">TypeError</span>(<span class="hljs-string">&quot;右侧需要是函数&quot;</span>);
  }
  <span class="hljs-keyword">if</span> (value === <span class="hljs-literal">null</span> || (<span class="hljs-keyword">typeof</span> value !== <span class="hljs-string">&quot;object&quot;</span> &amp;&amp; <span class="hljs-keyword">typeof</span> value !== <span class="hljs-string">&quot;function&quot;</span>)) {
    <span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>;
  }

  <span class="hljs-keyword">const</span> target = <span class="hljs-title class_">Constructor</span>.<span class="hljs-property"><span class="hljs-keyword">prototype</span></span>;
  <span class="hljs-keyword">if</span> (target === <span class="hljs-literal">null</span> || (<span class="hljs-keyword">typeof</span> target !== <span class="hljs-string">&quot;object&quot;</span> &amp;&amp; <span class="hljs-keyword">typeof</span> target !== <span class="hljs-string">&quot;function&quot;</span>)) {
    <span class="hljs-keyword">throw</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">TypeError</span>(<span class="hljs-string">&quot;构造函数的 prototype 必须是对象&quot;</span>);
  }

  <span class="hljs-keyword">let</span> current = <span class="hljs-title class_">Object</span>.<span class="hljs-title function_">getPrototypeOf</span>(value);
  <span class="hljs-keyword">while</span> (current !== <span class="hljs-literal">null</span>) {
    <span class="hljs-keyword">if</span> (current === target) <span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>;
    current = <span class="hljs-title class_">Object</span>.<span class="hljs-title function_">getPrototypeOf</span>(current);
  }
  <span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>;
}
</code></pre>
</div>`,solution:``},{heading:`自测`,anchor:`part-135da346e5`,html:`<p>这个版本能直接替代原生运算符吗？</p>
`,solution:`<p>不能。它没有处理自定义 Symbol.hasInstance，也没有实现绑定函数的特殊规则。可以对照原型链笔记，试试没有调用构造函数却仍然通过判断的对象。</p>
`}];export{e as default};