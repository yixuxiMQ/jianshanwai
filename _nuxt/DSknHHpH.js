var e=[{heading:`分两次收集参数`,anchor:`part-43e667b823`,html:`<p>第一次调用保存函数、接收者和预置参数，返回的新函数在第二次调用时补上剩余参数。下面摘录普通调用练习，展示如何用闭包保存这些值。实际应用直接使用原生方法。</p>
`,solution:``},{heading:`只处理普通调用`,anchor:`part-5e539965cc`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-title class_">Function</span>.<span class="hljs-property"><span class="hljs-keyword">prototype</span></span>.<span class="hljs-property">simpleBind</span> = <span class="hljs-keyword">function</span> (<span class="hljs-params">context, ...bindArgs</span>) {
  <span class="hljs-keyword">const</span> _this = <span class="hljs-variable language_">this</span>;

  <span class="hljs-keyword">return</span> <span class="hljs-keyword">function</span> (<span class="hljs-params">...callArgs</span>) {
    <span class="hljs-keyword">return</span> _this.<span class="hljs-title function_">apply</span>(context, [...bindArgs, ...callArgs]);
  };
};
</code></pre>
</div>`,solution:``},{heading:`构造调用的边界`,anchor:`part-fc20e179b7`,html:`<p>如果执行 new，原生绑定函数会把构造动作交给目标函数，忽略之前绑定的接收者。下面的练习版始终用 apply 调用目标，因此不能覆盖这个场景。</p>
`,solution:``},{heading:`自测`,anchor:`part-135da346e5`,html:`<p>预先绑定参数 1，再传入 2 和 3，目标函数会收到什么？</p>
`,solution:`<p>按顺序收到 1、2、3。预置参数放在调用时传入的参数之前。</p>
`}];export{e as default};