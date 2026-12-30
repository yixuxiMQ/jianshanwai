var e=[{heading:`从普通栈想到最小栈`,anchor:`part-6d9373ffe0`,html:`<p>普通栈的栈顶随手可取，但每次 getMin 都遍历一遍要 O(n)。如果用一个变量记最小值，入栈只需比较一次。真正的难点在出栈。比如 [5, 8, 3] 弹出 3 后，露出来的是 8，要恢复的最小值却是 5。<strong>弹出元素相当于撤销最近一次入栈。入栈时要留下足够的信息，让出栈能撤销这次变化。</strong></p>
<h3>V1 为每一层保存最小值</h3>
<p>设 minArr[i] 等于 stack[0…i] 的最小值。第一项直接存自己，以后只要取新值与上一层最小值中较小的那个。两个栈同步弹出，上一层的答案自动露出来。</p>
<div class="snippet"><div class="flex"><span>示例</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-text">主栈     [5, 8, 3]  →  [5, 8]
辅助栈   [5, 5, 3]  →  [5, 5]
</code></pre>
</div><p><strong>初稿的漏洞</strong>　同时维护 minArr 和 this.min，pop 只更新了数组。下面这个序列能复现问题。</p>
<table>
<thead>
<tr>
<th>操作</th>
<th>主栈</th>
<th>初稿的 minArr</th>
<th>初稿的 this.min</th>
</tr>
</thead>
<tbody>
<tr>
<td>push(5)</td>
<td>[5]</td>
<td>[5]</td>
<td>5</td>
</tr>
<tr>
<td>push(2)</td>
<td>[5,2]</td>
<td>[5,2]</td>
<td>2</td>
</tr>
<tr>
<td>pop()</td>
<td>[5]</td>
<td>[5]</td>
<td>2，已过期</td>
</tr>
<tr>
<td>push(4)</td>
<td>[5,4]</td>
<td>[5,2]</td>
<td>2，正确答案是 4</td>
</tr>
</tbody>
</table>
<p>为什么只在 pop 后查一次还看不出错误？getMin 读的是辅助栈，返回 5。下一次 push 才读到过期的 2。修正后的 V1 删掉了 this.min，直接读取辅助栈顶。本题 32 位整数可以用 Number 精确表示。</p>
<h3>V2 只记录会影响最小值的元素</h3>
<p>看 [5, 3, 6]。6 入栈时最小值仍是 3，6 出栈时也无需恢复任何东西，所以可以省掉这一条记录。再压入一个 3 就不同了。如果只记一次 3，弹出第二个 3 后就会提前露出 5。</p>
<table>
<thead>
<tr>
<th>操作</th>
<th>主栈</th>
<th>辅助栈</th>
<th>当前最小值</th>
</tr>
</thead>
<tbody>
<tr>
<td>push(5)</td>
<td>[5]</td>
<td>[5]</td>
<td>5</td>
</tr>
<tr>
<td>push(3)</td>
<td>[5,3]</td>
<td>[5,3]</td>
<td>3</td>
</tr>
<tr>
<td>push(6)</td>
<td>[5,3,6]</td>
<td>[5,3]</td>
<td>3</td>
</tr>
<tr>
<td>push(3)</td>
<td>[5,3,6,3]</td>
<td>[5,3,3]</td>
<td>3</td>
</tr>
<tr>
<td>pop() 弹出 3</td>
<td>[5,3,6]</td>
<td>[5,3]</td>
<td>3</td>
</tr>
<tr>
<td>pop() 弹出 6</td>
<td>[5,3]</td>
<td>[5,3]</td>
<td>3</td>
</tr>
<tr>
<td>pop() 弹出 3</td>
<td>[5]</td>
<td>[5]</td>
<td>5</td>
</tr>
</tbody>
</table>
<ol>
<li>push 总是写主栈。辅助栈为空或 val &lt;= 辅助栈顶时，再写一份 val。</li>
<li>pop 先取出主栈顶。只有弹出的值等于辅助栈顶时，才同步弹出一条最小值记录。</li>
<li>top 读主栈顶，getMin 读辅助栈顶。后进先出保证轮到某个元素出栈时，在它之后压入的记录都已撤销。</li>
</ol>
<h3>最终实现 · V2</h3>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/** 初始化最小栈 */</span>
<span class="hljs-keyword">var</span> <span class="hljs-title class_">MinStack</span> = <span class="hljs-keyword">function</span> (<span class="hljs-params"></span>) {
  <span class="hljs-variable language_">this</span>.<span class="hljs-property">stack</span> = [];
  <span class="hljs-variable language_">this</span>.<span class="hljs-property">minStack</span> = [];
};

<span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number</span>} val 入栈元素
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">void</span>}
 */</span>
<span class="hljs-title class_">MinStack</span>.<span class="hljs-property"><span class="hljs-keyword">prototype</span></span>.<span class="hljs-property">push</span> = <span class="hljs-keyword">function</span> (<span class="hljs-params">val</span>) {
  <span class="hljs-variable language_">this</span>.<span class="hljs-property">stack</span>.<span class="hljs-title function_">push</span>(val);

  <span class="hljs-keyword">if</span> (
    <span class="hljs-variable language_">this</span>.<span class="hljs-property">minStack</span>.<span class="hljs-property">length</span> === <span class="hljs-number">0</span> ||
    val &lt;= <span class="hljs-variable language_">this</span>.<span class="hljs-property">minStack</span>[<span class="hljs-variable language_">this</span>.<span class="hljs-property">minStack</span>.<span class="hljs-property">length</span> - <span class="hljs-number">1</span>]
  ) {
    <span class="hljs-variable language_">this</span>.<span class="hljs-property">minStack</span>.<span class="hljs-title function_">push</span>(val);
  }
};

<span class="hljs-comment">/** <span class="hljs-doctag">@return</span> {<span class="hljs-type">void</span>} */</span>
<span class="hljs-title class_">MinStack</span>.<span class="hljs-property"><span class="hljs-keyword">prototype</span></span>.<span class="hljs-property">pop</span> = <span class="hljs-keyword">function</span> (<span class="hljs-params"></span>) {
  <span class="hljs-keyword">const</span> last = <span class="hljs-variable language_">this</span>.<span class="hljs-property">stack</span>.<span class="hljs-title function_">pop</span>();

  <span class="hljs-keyword">if</span> (last === <span class="hljs-variable language_">this</span>.<span class="hljs-property">minStack</span>[<span class="hljs-variable language_">this</span>.<span class="hljs-property">minStack</span>.<span class="hljs-property">length</span> - <span class="hljs-number">1</span>]) {
    <span class="hljs-variable language_">this</span>.<span class="hljs-property">minStack</span>.<span class="hljs-title function_">pop</span>();
  }
};

<span class="hljs-comment">/** <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 栈顶元素 */</span>
<span class="hljs-title class_">MinStack</span>.<span class="hljs-property"><span class="hljs-keyword">prototype</span></span>.<span class="hljs-property">top</span> = <span class="hljs-keyword">function</span> (<span class="hljs-params"></span>) {
  <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.<span class="hljs-property">stack</span>[<span class="hljs-variable language_">this</span>.<span class="hljs-property">stack</span>.<span class="hljs-property">length</span> - <span class="hljs-number">1</span>];
};

<span class="hljs-comment">/** <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 当前栈中的最小值 */</span>
<span class="hljs-title class_">MinStack</span>.<span class="hljs-property"><span class="hljs-keyword">prototype</span></span>.<span class="hljs-property">getMin</span> = <span class="hljs-keyword">function</span> (<span class="hljs-params"></span>) {
  <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.<span class="hljs-property">minStack</span>[<span class="hljs-variable language_">this</span>.<span class="hljs-property">minStack</span>.<span class="hljs-property">length</span> - <span class="hljs-number">1</span>];
};
</code></pre>
</div><h3>版本取舍</h3>
<p>三版的 push 均摊 O(1)，其余操作 O(1)，总空间均为 O(n)。下表单独统计主栈以外的空间。</p>
<table>
<thead>
<tr>
<th>版本</th>
<th>辅助空间</th>
<th>什么时候选</th>
</tr>
</thead>
<tbody>
<tr>
<td>V1 同步双栈</td>
<td>O(n)</td>
<td>最容易推导，时间紧时直接写</td>
</tr>
<tr>
<td>V2 按需记录</td>
<td>O(1) 到 O(n)</td>
<td>面试首选，能解释重复值与空间取舍</td>
</tr>
<tr>
<td>V3 差值法</td>
<td>O(1)</td>
<td>明确要求只用一个栈和常数额外空间时</td>
</tr>
</tbody>
</table>
<p>连续压入严格递增序列时，V2 只保存第一个值。连续压入单调非增序列时，每个值都要保存，包括全相等的情况。减少辅助栈读写并不保证运行更快。</p>
`,solution:``}];export{e as default};