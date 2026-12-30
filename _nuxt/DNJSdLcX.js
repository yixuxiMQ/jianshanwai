var e=[{heading:`先看两个容易漏掉的输入`,anchor:`part-0679c81573`,html:`<p>把函数临时挂到对象上，借助方法调用传入接收者。下面保留原练习来找边界，避免在业务代码中修改内置原型。先想想传入 0 和函数抛错时分别会发生什么。</p>
`,solution:``},{heading:`练习初版与隐患`,anchor:`part-62b1614411`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-title class_">Function</span>.<span class="hljs-property"><span class="hljs-keyword">prototype</span></span>.<span class="hljs-property">myCall</span> = <span class="hljs-keyword">function</span> (<span class="hljs-params">context, ...args</span>) {
  <span class="hljs-comment">// 1. 处理context为null和undefined的情况</span>
  <span class="hljs-comment">// 如果是null或者undefined，就默认为全局对象</span>
  <span class="hljs-comment">// 使用globalThis可以兼容浏览器和node环境</span>
  context = context || globalThis;

  <span class="hljs-comment">// 2. 确保context是一个对象（因为原始值不会被当做this的目标，需要转换成对象）</span>
  <span class="hljs-comment">// 比如，如果传入的是数字1，this应该指向Number(1)</span>
  context = <span class="hljs-title class_">Object</span>(context);

  <span class="hljs-comment">// 3. 将当前函数（this）设置为context的一个唯一属性</span>
  <span class="hljs-comment">// 使用symbol可以避免属性名冲突</span>
  <span class="hljs-keyword">const</span> fnKey = <span class="hljs-title class_">Symbol</span>(<span class="hljs-string">&quot;fn&quot;</span>);
  context[fnKey] = <span class="hljs-variable language_">this</span>;

  <span class="hljs-comment">// 4. 执行函数并传入剩余参数</span>
  <span class="hljs-keyword">const</span> result = context[fnKey](...args);

  <span class="hljs-comment">// 5. 执行完毕，删除临时添加的属性</span>
  <span class="hljs-keyword">delete</span> context[fnKey];

  <span class="hljs-comment">// 6. 返回函数执行的结果</span>
  <span class="hljs-keyword">return</span> result;
};
</code></pre>
</div>`,solution:``},{heading:`改进临时属性的处理`,anchor:`part-80a8edf463`,html:`<p>用空值合并保留 0、false 和空字符串，再用 finally 确保清理。这仍是普通非严格函数的教学模型，无法精确模拟严格函数、代理和不可扩展的接收者。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">function</span> <span class="hljs-title function_">invoke</span>(<span class="hljs-params">fn, value, ...args</span>) {
  <span class="hljs-keyword">const</span> target = <span class="hljs-title class_">Object</span>(value ?? globalThis)
  <span class="hljs-keyword">const</span> key = <span class="hljs-title class_">Symbol</span>()
  <span class="hljs-title class_">Object</span>.<span class="hljs-title function_">defineProperty</span>(target, key, { <span class="hljs-attr">value</span>: fn, <span class="hljs-attr">configurable</span>: <span class="hljs-literal">true</span> })
  <span class="hljs-keyword">try</span> {
    <span class="hljs-keyword">return</span> target[key](...args)
  } <span class="hljs-keyword">finally</span> {
    <span class="hljs-keyword">delete</span> target[key]
  }
}
</code></pre>
</div>`,solution:``},{heading:`自测`,anchor:`part-135da346e5`,html:`<p>用箭头函数读取 this，还能通过临时属性改变它吗？</p>
`,solution:`<p>不能。箭头函数捕获外层的 this，不接受调用位置传入的新接收者。</p>
`}];export{e as default};