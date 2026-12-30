var e=[{heading:`先约定更新语义`,anchor:`part-c8c1580bd8`,html:`<p>假设一个编辑器允许局部更新昵称。未传 nickname 表示保留旧值，传空字符串表示清空。下面这种写法会让清空操作失效。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">const</span> name = patch.<span class="hljs-property">nickname</span> || oldName
</code></pre>
</div>`,solution:``},{heading:`改一个判断`,anchor:`part-d614cc3cfd`,html:`<p>先检查字段是否存在，再按约定校验类型。这里约定只接受字符串。空字符串可以通过校验，undefined 会被拒绝。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">if</span> (<span class="hljs-title class_">Object</span>.<span class="hljs-title function_">hasOwn</span>(patch, <span class="hljs-string">&quot;nickname&quot;</span>)) {
  <span class="hljs-keyword">if</span> (<span class="hljs-keyword">typeof</span> patch.<span class="hljs-property">nickname</span> !== <span class="hljs-string">&quot;string&quot;</span>) {
    <span class="hljs-keyword">throw</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">TypeError</span>(<span class="hljs-string">&quot;昵称应为字符串&quot;</span>)
  }
  user.<span class="hljs-property">nickname</span> = patch.<span class="hljs-property">nickname</span>
}
</code></pre>
</div>`,solution:``},{heading:`把约定写成测试`,anchor:`part-33f323610a`,html:`<p>至少覆盖空对象、空字符串、新昵称和 null 四种输入。若数据还需要经过 JSON 序列化，记得对象上值为 undefined 的字段会被略去。</p>
`,solution:``}];export{e as default};