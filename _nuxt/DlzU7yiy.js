var e=[{heading:`从一个反例开始`,anchor:`part-a16ab4fcfa`,html:`<p>下面的 son 没有执行过 Person 构造函数，但它的直接原型恰好就是 Person.prototype。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Person</span> {}
<span class="hljs-keyword">const</span> son = <span class="hljs-title class_">Object</span>.<span class="hljs-title function_">create</span>(<span class="hljs-title class_">Person</span>.<span class="hljs-property"><span class="hljs-keyword">prototype</span></span>)
son <span class="hljs-keyword">instanceof</span> <span class="hljs-title class_">Person</span>  <span class="hljs-comment">// true</span>
</code></pre>
</div>`,solution:``},{heading:`先说结论`,anchor:`part-1baccd4ef8`,html:`<p>普通构造函数采用默认的 instanceof 判断时，从左侧对象的直接原型开始往上找。只要某一层与右侧构造函数的 prototype 是同一个对象，就返回 true。走到 null 仍没找到就返回 false。</p>
`,solution:``},{heading:`如何手写`,anchor:`part-2ab138d82b`,html:`<ol>
<li>明确范围。练习版接受普通构造函数和 class。右侧非法时先处理错误，左侧为基本值时返回 false。</li>
<li>保存 Constructor.prototype，检查它是否为对象或函数。用 Object.getPrototypeOf(value) 取得第一层原型。</li>
<li>每次比较对象身份，没找到就继续取上一层原型。到 null 终止。时间 O(h)，额外空间 O(1)，h 为原型链长度。</li>
</ol>
`,solution:``},{heading:`面试回答与追问`,anchor:`part-766f3d2e8d`,html:`<p><strong>为什么不直接比较 constructor？</strong> 示例给 cat 加了同名属性后，cat.constructor 已经改变，原型链却没变。constructor 可以被覆盖。若直接判断某对象是否位于原型链上，还可以用 <code>Object.prototype.isPrototypeOf.call(proto, value)</code>。</p>
<p><strong>手写版能完全替代原生操作符吗？</strong> 不能。原生允许自定义 Symbol.hasInstance，绑定函数也有特殊处理。例如 <code>const Bound = Father.bind(null)</code>，原生的 <code>son instanceof Bound</code> 为真，练习版检查 Bound.prototype 时会抛错。不要把这个简化版当成通用工具。</p>
`,solution:``},{heading:`手写核心循环`,anchor:`part-93cb64b4c6`,html:`<p>这里限定左侧为对象、右侧为普通构造函数。逐层比较引用是否相同。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">function</span> <span class="hljs-title function_">inherits</span>(<span class="hljs-params">value, Constructor</span>) {
  <span class="hljs-keyword">let</span> p = <span class="hljs-title class_">Object</span>.<span class="hljs-title function_">getPrototypeOf</span>(value)
  <span class="hljs-keyword">while</span> (p !== <span class="hljs-literal">null</span>) {
    <span class="hljs-keyword">if</span> (p === <span class="hljs-title class_">Constructor</span>.<span class="hljs-property"><span class="hljs-keyword">prototype</span></span>) <span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>
    p = <span class="hljs-title class_">Object</span>.<span class="hljs-title function_">getPrototypeOf</span>(p)
  }
  <span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>
}
</code></pre>
</div>`,solution:``},{heading:`自测`,anchor:`part-135da346e5`,html:`<p>如果给 son 添加同名 constructor 属性，默认判断会变化吗？</p>
`,solution:`<p>不会。实例的直接原型依旧指向 Person.prototype。</p>
`}];export{e as default};