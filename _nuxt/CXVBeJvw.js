var e=[{heading:`怎么从暴力遍历想到栈`,anchor:`part-7dae8b1637`,html:`<p>先看 <code>[75, 71, 69, 72, 76]</code>。站在 71 这天，向右看过 69，直到 72 才能确定要等 2 天。站在 69 这天，又要看一次 72。如果每天都从头往右找，遇到连续降温就要比较 <code>(n-1) + (n-2) + ... + 1</code> 次，最坏为 O(n²)。</p>
<p>换个问法。读到 72 的时候，能不能一次解决好几天的问题？可以，69 和 71 都等到了升温，75 还得继续等。先把没等到升温的日期存起来，下一天就能接着处理。</p>
`,solution:``},{heading:`V1 从左向右，给之前的日期填答案`,anchor:`part-7b364f8bcc`,html:`<ol>
<li>用 0 填满答案数组。栈存下标，既能查当天温度，又能计算相隔几天。</li>
<li>今天比栈顶那天暖，就弹出那个下标 <code>index</code>，写入 <code>answer[index] = i - index</code>。继续检查新的栈顶，所以用 <code>while</code>。</li>
<li>停下时，栈顶温度大于等于今天，栈里更早的温度只会更高或相等，也都可以继续等。把今天压入栈，栈底到栈顶的温度保持单调不增。</li>
<li>扫描结束后，栈里的日期都没等到升温，保留初始值 0。</li>
</ol>
<table>
<thead>
<tr>
<th>下标与温度</th>
<th>本轮填入的答案</th>
<th>入栈后下标</th>
<th>对应温度，从栈底到栈顶</th>
</tr>
</thead>
<tbody>
<tr>
<td>0 · 75</td>
<td>—</td>
<td>[0]</td>
<td>[75]</td>
</tr>
<tr>
<td>1 · 71</td>
<td>—</td>
<td>[0,1]</td>
<td>[75,71]</td>
</tr>
<tr>
<td>2 · 69</td>
<td>—</td>
<td>[0,1,2]</td>
<td>[75,71,69]</td>
</tr>
<tr>
<td>3 · 72</td>
<td>下标 2 等 1 天，下标 1 等 2 天</td>
<td>[0,3]</td>
<td>[75,72]</td>
</tr>
<tr>
<td>4 · 76</td>
<td>下标 3 等 1 天，下标 0 等 4 天</td>
<td>[4]</td>
<td>[76]</td>
</tr>
</tbody>
</table>
<p><strong>为什么能确定是第一次升温？</strong> 如果 71 和 72 之间更早出现过高于 71 的温度，那天就会先弹出压在 71 上面、温度不超过 71 的日期，再弹出 71。它能留到今天，说明此前还没有更暖的一天。</p>
<p>写条件时先分清下标和值。下标 3 的 72 到来时，栈顶是 2。直接比较 <code>2 &lt; 72</code> 没有意义，应该比较 <code>temperatures[2] &lt; temperatures[3]</code>。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} temperatures 每天的温度
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number[]</span>} 每天距离下一次更高温度的天数，若不存在则为 0
 */</span>
<span class="hljs-keyword">var</span> dailyTemperatures = <span class="hljs-keyword">function</span> (<span class="hljs-params">temperatures</span>) {
  <span class="hljs-keyword">const</span> stack = [];
  <span class="hljs-keyword">const</span> answer = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Array</span>(temperatures.<span class="hljs-property">length</span>).<span class="hljs-title function_">fill</span>(<span class="hljs-number">0</span>);

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; temperatures.<span class="hljs-property">length</span>; i++) {
    <span class="hljs-keyword">while</span> (
      stack.<span class="hljs-property">length</span> &gt; <span class="hljs-number">0</span> &amp;&amp;
      temperatures[stack[stack.<span class="hljs-property">length</span> - <span class="hljs-number">1</span>]] &lt; temperatures[i]
    ) {
      <span class="hljs-keyword">const</span> index = stack.<span class="hljs-title function_">pop</span>();
      answer[index] = i - index;
    }

    stack.<span class="hljs-title function_">push</span>(i);
  }
  <span class="hljs-keyword">return</span> answer;
};
</code></pre>
</div>`,solution:``},{heading:`V2 从右向左，给今天找答案`,anchor:`part-e7ecb5df50`,html:`<p>V1 已经能在线性时间内解决问题。再练 V2 是为了理解另一种出栈理由。现在右侧都已看过，栈里存着未来可能用得上的日期。</p>
<ol>
<li>从最后一天往左扫。只要栈顶温度小于等于今天，就弹出。对今天而言它不够暖。对更左边的日期而言，今天至少和它一样暖，距离还更近。</li>
<li>淘汰后，栈顶是剩下的候选中距离最近、温度严格更高的那天。若栈为空，保留 0。</li>
<li>先填今天的答案，再把今天压栈，供左侧的日期使用。</li>
</ol>
<table>
<thead>
<tr>
<th>下标与温度</th>
<th>淘汰的下标</th>
<th>填答案前的栈</th>
<th>今天的答案</th>
<th>入栈后的栈</th>
</tr>
</thead>
<tbody>
<tr>
<td>4 · 76</td>
<td>—</td>
<td>[]</td>
<td>0</td>
<td>[4]</td>
</tr>
<tr>
<td>3 · 72</td>
<td>—</td>
<td>[4]</td>
<td>4 − 3 = 1</td>
<td>[4,3]</td>
</tr>
<tr>
<td>2 · 69</td>
<td>—</td>
<td>[4,3]</td>
<td>3 − 2 = 1</td>
<td>[4,3,2]</td>
</tr>
<tr>
<td>1 · 71</td>
<td>2</td>
<td>[4,3]</td>
<td>3 − 1 = 2</td>
<td>[4,3,1]</td>
</tr>
<tr>
<td>0 · 75</td>
<td>1、3</td>
<td>[4]</td>
<td>4 − 0 = 4</td>
<td>[4,0]</td>
</tr>
</tbody>
</table>
<p>两次扫描得到相同的 <code>[4,2,1,1,0]</code>。特别看下标 1，弹出的 69 已经被淘汰，留下的 72 才是答案。</p>
<h3>初稿为什么全是 0</h3>
<p>初稿漏写 <code>return answer</code>，直接运行得到 <code>undefined</code>。补上返回值后，用 <code>[30,40]</code> 可以单独定位顺序问题。</p>
<p>处理 30 时，栈里已有下标 1。若先执行 <code>stack.push(0)</code>，栈变成 <code>[1,0]</code>，读到的是今天自己，算出 <code>0 - 0</code>。任何一天先入栈都会得到 <code>i - i</code>。正确顺序是先算 <code>1 - 0 = 1</code>，再入栈。</p>
<p>修正时用过 <code>(stack[stack.length - 1] ?? i) - i</code>，空栈时回退到 i，结果也正确。最终版利用初始化的 0，只在栈非空时写答案。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} temperatures 每天的温度
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number[]</span>} 每天距离下一次更高温度的天数，若不存在则为 0
 */</span>
<span class="hljs-keyword">var</span> dailyTemperatures = <span class="hljs-keyword">function</span> (<span class="hljs-params">temperatures</span>) {
  <span class="hljs-keyword">const</span> len = temperatures.<span class="hljs-property">length</span>;
  <span class="hljs-keyword">const</span> stack = [];
  <span class="hljs-keyword">const</span> answer = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Array</span>(len).<span class="hljs-title function_">fill</span>(<span class="hljs-number">0</span>);

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = len - <span class="hljs-number">1</span>; i &gt;= <span class="hljs-number">0</span>; i--) {
    <span class="hljs-keyword">while</span> (
      stack.<span class="hljs-property">length</span> &gt; <span class="hljs-number">0</span> &amp;&amp;
      temperatures[i] &gt;= temperatures[stack[stack.<span class="hljs-property">length</span> - <span class="hljs-number">1</span>]]
    ) {
      stack.<span class="hljs-title function_">pop</span>();
    }

    <span class="hljs-keyword">if</span> (stack.<span class="hljs-property">length</span> &gt; <span class="hljs-number">0</span>) {
      answer[i] = stack[stack.<span class="hljs-property">length</span> - <span class="hljs-number">1</span>] - i;
    }
    stack.<span class="hljs-title function_">push</span>(i);
  }

  <span class="hljs-keyword">return</span> answer;
};
</code></pre>
</div>`,solution:``},{heading:`相等时为什么一个留、一个弹`,anchor:`part-2b0138a398`,html:`<p>用 <code>[70,73,73,76]</code> 自测，答案应为 <code>[1,2,1,0]</code>。</p>
<ul>
<li>V1 的两个 73 都还在等升温。第二个 73 如果把第一个弹掉，就会误报只等 1 天。等 76 到来，两天分别填 2 和 1。</li>
<li>V2 处理第一个 73 时，第二个 73 不够暖，必须先弹掉才能看到 76。对左边的 70，第一个 73 又更近，所以第二个 73 可以永久淘汰。</li>
</ul>
<table>
<thead>
<tr>
<th>对比</th>
<th>V1 等待升温</th>
<th>V2 筛选候选</th>
</tr>
</thead>
<tbody>
<tr>
<td>栈顶温度和今天比较</td>
<td>小于时弹出</td>
<td>小于或等于时弹出</td>
</tr>
<tr>
<td>谁获得答案</td>
<td>刚弹出的日期</td>
<td>今天</td>
</tr>
<tr>
<td>什么时候计算</td>
<td>每次弹出时</td>
<td>循环结束、今天入栈前</td>
</tr>
<tr>
<td>栈底到栈顶的温度</td>
<td>单调不增</td>
<td>严格递减</td>
</tr>
</tbody>
</table>
`,solution:``},{heading:`自测`,anchor:`part-135da346e5`,html:`<p>为什么最后还留在栈里的位置不需要处理？</p>
`,solution:`<p>遍历完毕也没有更暖的一天，初始化时的 0 正是答案。</p>
`}];export{e as default};