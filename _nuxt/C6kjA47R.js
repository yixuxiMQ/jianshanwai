var e=[{heading:`先判断键是否存在`,anchor:`part-73a4a5325c`,html:`<p>检查自有属性时，即使值为 undefined，键也可以存在。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">const</span> data = { <span class="hljs-attr">name</span>: <span class="hljs-literal">undefined</span> }
<span class="hljs-title class_">Object</span>.<span class="hljs-title function_">hasOwn</span>(data, <span class="hljs-string">&quot;name&quot;</span>) <span class="hljs-comment">// true</span>
<span class="hljs-title class_">Object</span>.<span class="hljs-title function_">hasOwn</span>(data, <span class="hljs-string">&quot;age&quot;</span>)  <span class="hljs-comment">// false</span>
</code></pre>
</div>`,solution:``},{heading:`先说结论`,anchor:`part-1baccd4ef8`,html:`<p>选择遍历方式前，先确定是否要读取继承属性、不可枚举属性和 Symbol 键。判断一个字段有没有传入时，读取值和检查键是否存在回答的是两个问题。</p>
`,solution:``},{heading:`用一个对象对比七种遍历方式`,anchor:`part-00423bd52c`,html:`<p>以一个含继承属性的对象为例。原型提供 a、b、c，实例有可枚举的 d、不可枚举的 e 和可枚举的 Symbol(f)。注意 b 的<strong>值</strong>是 Symbol，b 的<strong>键</strong>仍是字符串。</p>
<table>
<thead>
<tr>
<th>写法</th>
<th>本例结果</th>
<th>规则</th>
</tr>
</thead>
<tbody>
<tr>
<td>Object.keys</td>
<td>d</td>
<td>自有、可枚举、字符串键</td>
</tr>
<tr>
<td>Object.values</td>
<td>ddd</td>
<td>同一组键对应的值</td>
</tr>
<tr>
<td>Object.entries</td>
<td>d 与 ddd 组成的键值对</td>
<td>同一组键和值</td>
</tr>
<tr>
<td>Object.getOwnPropertyNames</td>
<td>d、e</td>
<td>全部自有字符串键</td>
</tr>
<tr>
<td>Object.getOwnPropertySymbols</td>
<td>Symbol(f)</td>
<td>全部自有 Symbol 键</td>
</tr>
<tr>
<td>Reflect.ownKeys</td>
<td>d、e、Symbol(f)</td>
<td>全部自有键</td>
</tr>
<tr>
<td>for...in</td>
<td>d、a、b、c</td>
<td>自有和继承的可枚举字符串键</td>
</tr>
</tbody>
</table>
<p>普通对象默认没有迭代器。示例里的 for...of 遍历的是 Object.values 返回的数组。</p>
`,solution:``},{heading:`面试回答与追问`,anchor:`part-766f3d2e8d`,html:`<p><strong>表单增量更新时，字段值为 undefined 能否说明用户没传？</strong> 不能。练习里 age 已经存在，值却是 undefined。用 Object.hasOwn 检查自有键。in 还会检查原型链。直接调用 obj.hasOwnProperty 可能遇到同名字段或没有原型的字典。</p>
<p><strong>为什么 '1' 排在 '01' 前面？</strong> 普通对象先按数值升序列出数组索引键，再按创建顺序列出其他字符串键，最后按创建顺序列出 Symbol 键。'01' 不符合数组索引的规范写法。Object.keys 只保留其中可枚举的字符串键。</p>
`,solution:``},{heading:`自测`,anchor:`part-135da346e5`,html:`<p>for...in 可能读到原型上的属性吗？</p>
`,solution:`<p>可以，它会遍历可枚举的字符串属性，包括继承来的属性。</p>
`}];export{e as default};