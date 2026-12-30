var e=[{heading:`typeof 与 ReturnType`,anchor:`part-3511ba566f`,html:`<h4>Q1: <code>typeof</code> 有什么作用？</h4>
<p><strong>答：</strong> 获取变量的类型（不是值），通常用于 typeof 函数以配合 ReturnType。</p>
<h4>Q2: <code>ReturnType&lt;typeof fn&gt;</code> 是什么？</h4>
<p><strong>答：</strong> TypeScript 工具类型之一，返回函数的返回值类型。</p>
<h4>Q3: 在 inject 中使用 ReturnType 有什么优势？</h4>
<p><strong>答：</strong> 类型自动推导、维护性好，不易出错。</p>
`,solution:``},{heading:`从函数推导类型`,anchor:`part-9df6de0caf`,html:`<p>在类型位置使用 typeof 得到函数签名，再用 ReturnType 提取返回值。这样组合函数增加字段后，使用方无需重复维护一份接口。</p>
<div class="snippet"><div class="flex"><span>TypeScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-ts"><span class="hljs-keyword">function</span> <span class="hljs-title function_">useCounter</span>(<span class="hljs-params"></span>) {
  <span class="hljs-keyword">let</span> count = <span class="hljs-number">0</span>
  <span class="hljs-keyword">return</span> { <span class="hljs-attr">read</span>: <span class="hljs-function">() =&gt;</span> count, <span class="hljs-attr">add</span>: <span class="hljs-function">() =&gt;</span> ++count }
}
<span class="hljs-keyword">type</span> <span class="hljs-title class_">Counter</span> = <span class="hljs-title class_">ReturnType</span>&lt;<span class="hljs-keyword">typeof</span> useCounter&gt;
<span class="hljs-keyword">function</span> <span class="hljs-title function_">report</span>(<span class="hljs-params"><span class="hljs-attr">counter</span>: <span class="hljs-title class_">Counter</span></span>) {
  <span class="hljs-keyword">return</span> counter.<span class="hljs-title function_">read</span>()
}
</code></pre>
</div><p>这个示例只演示类型推导。普通局部变量不会自动触发视图更新，类型推导也不会改变运行时行为。</p>
`,solution:``},{heading:`自测`,anchor:`part-135da346e5`,html:`<p>如果把 read 的返回值换成字符串，report 的推导结果会怎样？</p>
`,solution:`<p>推导结果跟着变为字符串。若调用方要求数字，类型检查会提示不匹配。</p>
`}];export{e as default};