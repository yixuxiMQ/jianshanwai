var e=[{heading:`v1 逐步更新坐标`,anchor:`part-67356b0bff`,html:`<p>这一题每个字符已经给出了移动方向，可以用同样的办法表示横纵坐标的变化。取 <code>x</code> 向右为正、<code>y</code> 向上为正，这样 <code>U</code> 对应 <code>[0, 1]</code>，<code>L</code> 对应 <code>[-1, 0]</code>。</p>
<p>先用 <code>&quot;URDL&quot;</code> 手算一遍：</p>
<table>
<thead>
<tr>
<th>步骤</th>
<th>指令</th>
<th>移动后的坐标</th>
</tr>
</thead>
<tbody>
<tr>
<td>起点</td>
<td>—</td>
<td><code>(0, 0)</code></td>
</tr>
<tr>
<td>第 1 步</td>
<td><code>U</code></td>
<td><code>(0, 1)</code></td>
</tr>
<tr>
<td>第 2 步</td>
<td><code>R</code></td>
<td><code>(1, 1)</code></td>
</tr>
<tr>
<td>第 3 步</td>
<td><code>D</code></td>
<td><code>(1, 0)</code></td>
</tr>
<tr>
<td>第 4 步</td>
<td><code>L</code></td>
<td><code>(0, 0)</code></td>
</tr>
</tbody>
</table>
<p>实现时先建立方向表，把两个坐标都设为零。遍历每个字符，用 <code>directions[move]</code> 取这一条指令对应的变化量，分别加到两个坐标上。循环结束后，再检查两个坐标是否都为零。例如 <code>&quot;UDR&quot;</code> 中途回到原点，最后向右走一步，仍然要返回 <code>false</code>。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">var</span> judgeCircle = <span class="hljs-keyword">function</span> (<span class="hljs-params">moves</span>) {
  <span class="hljs-keyword">const</span> directions = {
    <span class="hljs-attr">U</span>: [<span class="hljs-number">0</span>, <span class="hljs-number">1</span>],
    <span class="hljs-attr">D</span>: [<span class="hljs-number">0</span>, -<span class="hljs-number">1</span>],
    <span class="hljs-attr">R</span>: [<span class="hljs-number">1</span>, <span class="hljs-number">0</span>],
    <span class="hljs-attr">L</span>: [-<span class="hljs-number">1</span>, <span class="hljs-number">0</span>],
  };

  <span class="hljs-keyword">let</span> positionX = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">let</span> positionY = <span class="hljs-number">0</span>;

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> move <span class="hljs-keyword">of</span> moves) {
    positionX += directions[move][<span class="hljs-number">0</span>];
    positionY += directions[move][<span class="hljs-number">1</span>];
  }

  <span class="hljs-keyword">return</span> positionX === <span class="hljs-number">0</span> &amp;&amp; positionY === <span class="hljs-number">0</span>;
};
</code></pre>
</div>`,solution:``},{heading:`v2 统计相反方向的次数`,anchor:`part-f72ddde50b`,html:`<p>v1 能算出每一步的位置。这题只问终点，所以可以只保留每个方向走了几次。步幅都相同，横向净位移就是 <code>R - L</code>，纵向净位移就是 <code>U - D</code>。例如 <code>&quot;URDL&quot;</code> 四个方向各走一次，两个方向的净位移都为零。</p>
<p>实现时先把四个计数初始化为 <code>0</code>。每读到一个字符，就把对应的 <code>count[move]</code> 加一。遍历结束后比较左右和上下两组次数。比如 <code>&quot;UD&quot;</code> 里左右都没走，直接比较两个零即可。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">var</span> judgeCircle = <span class="hljs-keyword">function</span> (<span class="hljs-params">moves</span>) {
  <span class="hljs-keyword">const</span> count = { <span class="hljs-attr">U</span>: <span class="hljs-number">0</span>, <span class="hljs-attr">D</span>: <span class="hljs-number">0</span>, <span class="hljs-attr">R</span>: <span class="hljs-number">0</span>, <span class="hljs-attr">L</span>: <span class="hljs-number">0</span> };

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> move <span class="hljs-keyword">of</span> moves) {
    count[move]++;
  }

  <span class="hljs-keyword">return</span> count.<span class="hljs-property">R</span> === count.<span class="hljs-property">L</span> &amp;&amp; count.<span class="hljs-property">U</span> === count.<span class="hljs-property">D</span>;
};
</code></pre>
</div>`,solution:``},{heading:`v3 用 switch 直接更新一个坐标`,anchor:`part-b8a5dfb8fb`,html:`<p>v1 和 v2 都只需遍历一遍。它们每步都要用字符访问对象属性，v1 还会读取两个变化量。观察方向表可知，每条指令其实只会改变一个坐标。这就可以写成直接分支。</p>
<ol>
<li>先把 <code>x</code>、<code>y</code> 初始化为 <code>0</code>。</li>
<li>用下标读取 <code>moves[i]</code>。遇到 <code>R</code> 或 <code>L</code> 就更新 <code>x</code>，遇到 <code>U</code> 或 <code>D</code> 就更新 <code>y</code>。每个分支用 <code>break</code> 结束当前的 <code>switch</code>，外层循环继续处理下一条指令。</li>
<li>走完全部指令后，用 <code>x === 0 &amp;&amp; y === 0</code> 判断是否回到原点。</li>
</ol>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">var</span> judgeCircle = <span class="hljs-keyword">function</span> (<span class="hljs-params">moves</span>) {
  <span class="hljs-keyword">let</span> x = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">let</span> y = <span class="hljs-number">0</span>;

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; moves.<span class="hljs-property">length</span>; i++) {
    <span class="hljs-keyword">switch</span> (moves[i]) {
      <span class="hljs-keyword">case</span> <span class="hljs-string">&quot;R&quot;</span>:
        x++;
        <span class="hljs-keyword">break</span>;
      <span class="hljs-keyword">case</span> <span class="hljs-string">&quot;L&quot;</span>:
        x--;
        <span class="hljs-keyword">break</span>;
      <span class="hljs-keyword">case</span> <span class="hljs-string">&quot;U&quot;</span>:
        y++;
        <span class="hljs-keyword">break</span>;
      <span class="hljs-keyword">case</span> <span class="hljs-string">&quot;D&quot;</span>:
        y--;
        <span class="hljs-keyword">break</span>;
    }
  }

  <span class="hljs-keyword">return</span> x === <span class="hljs-number">0</span> &amp;&amp; y === <span class="hljs-number">0</span>;
};
</code></pre>
</div>`,solution:``}];export{e as default};