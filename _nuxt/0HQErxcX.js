var e=[{heading:`从岛屿数量到同时扩散`,anchor:`part-840e1fe3ac`,html:`<p>LC200 岛屿数量 每发现一座岛就单独搜索，只需知道能走到哪里。这题要知道每个橘子<strong>最早哪一分钟</strong>被感染。所有初始腐烂橘子都从第 0 分钟开始，因此第一次扫描就把它们全部入队，顺便统计新鲜橘子数 <code>fresh</code>。</p>
<h3>手推两个起点</h3>
<p>用一行 <code>[[2,1,1,1,2]]</code>，表中只写列下标。<code>head</code> 指向下一个待处理位置。</p>
<table>
<thead>
<tr>
<th>时刻</th>
<th>网格</th>
<th>队列数组</th>
<th style="text-align:right">head</th>
<th style="text-align:right">fresh</th>
</tr>
</thead>
<tbody>
<tr>
<td>初始</td>
<td>2 1 1 1 2</td>
<td>[0,4]</td>
<td style="text-align:right">0</td>
<td style="text-align:right">3</td>
</tr>
<tr>
<td>第 1 分钟结束</td>
<td>2 2 1 2 2</td>
<td>[0,4,1,3]</td>
<td style="text-align:right">2</td>
<td style="text-align:right">1</td>
</tr>
<tr>
<td>第 2 分钟结束</td>
<td>2 2 2 2 2</td>
<td>[0,4,1,3,2]</td>
<td style="text-align:right">4</td>
<td style="text-align:right">0</td>
</tr>
</tbody>
</table>
<p>每轮开始时固定 <code>size = queue.length - head</code>。第一轮新增的 1、3 要等到第二轮才能扩散。第二轮中，列 1 先感染列 2 并立即将其改为数字 2，列 3 再检查时就不会重复扣减 fresh。此时列 2 还在等待处理，但已经没有新鲜橘子，答案是 2 分钟。</p>
<h3>为什么第一次感染就是最早时间？</h3>
<p>每走一条相邻橘子之间的边需要一分钟。第 0 层包含全部起点。假设第 t 层包含最早在第 t 分钟腐烂的橘子，它们发现的新鲜邻居能在第 t+1 分钟被感染。若有更短路径，前面某层就已经将其标记。因此每个橘子第一次入队的层数就是它到最近起点的最短距离。全部可达时，最后一个新鲜橘子的感染时间就是答案。</p>
`,solution:``},{heading:`V1 实现`,anchor:`part-cdad22aa12`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[][]</span>} grid 0 为空格，1 为新鲜橘子，2 为腐烂的橘子
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 所需的最少分钟数，无法全部腐烂时返回 -1
 */</span>
<span class="hljs-keyword">var</span> orangesRotting = <span class="hljs-keyword">function</span> (<span class="hljs-params">grid</span>) {
  <span class="hljs-keyword">const</span> m = grid.<span class="hljs-property">length</span>,
    n = grid[<span class="hljs-number">0</span>].<span class="hljs-property">length</span>;
  <span class="hljs-keyword">const</span> queue = [];
  <span class="hljs-keyword">let</span> fresh = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">let</span> minutes = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">const</span> directions = [
    [-<span class="hljs-number">1</span>, <span class="hljs-number">0</span>],
    [<span class="hljs-number">1</span>, <span class="hljs-number">0</span>],
    [<span class="hljs-number">0</span>, -<span class="hljs-number">1</span>],
    [<span class="hljs-number">0</span>, <span class="hljs-number">1</span>],
  ];

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; m; i++) {
    <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> j = <span class="hljs-number">0</span>; j &lt; n; j++) {
      <span class="hljs-keyword">const</span> current = grid[i][j];
      <span class="hljs-keyword">if</span> (current === <span class="hljs-number">1</span>) {
        fresh++;
      } <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> (current === <span class="hljs-number">2</span>) {
        queue.<span class="hljs-title function_">push</span>([i, j]);
      }
    }
  }

  <span class="hljs-keyword">let</span> head = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">while</span> (head &lt; queue.<span class="hljs-property">length</span> &amp;&amp; fresh &gt; <span class="hljs-number">0</span>) {
    <span class="hljs-keyword">const</span> size = queue.<span class="hljs-property">length</span> - head;

    <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; size; i++) {
      <span class="hljs-keyword">const</span> [row, col] = queue[head++];

      <span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> [dx, dy] <span class="hljs-keyword">of</span> directions) {
        <span class="hljs-keyword">const</span> nextRow = row + dx;
        <span class="hljs-keyword">const</span> nextCol = col + dy;

        <span class="hljs-keyword">if</span> (
          nextRow &gt;= <span class="hljs-number">0</span> &amp;&amp;
          nextRow &lt; m &amp;&amp;
          nextCol &gt;= <span class="hljs-number">0</span> &amp;&amp;
          nextCol &lt; n &amp;&amp;
          grid[nextRow][nextCol] === <span class="hljs-number">1</span>
        ) {
          queue.<span class="hljs-title function_">push</span>([nextRow, nextCol]);
          grid[nextRow][nextCol] = <span class="hljs-number">2</span>;
          fresh--;
        }
      }
    }
    minutes++;
  }

  <span class="hljs-keyword">return</span> fresh &gt; <span class="hljs-number">0</span> ? -<span class="hljs-number">1</span> : minutes;
};
</code></pre>
</div>`,solution:``},{heading:`循环什么时候结束？`,anchor:`part-95a7847c99`,html:`<ul>
<li><code>[[2,1]]</code> 只需 1 分钟。若只检查队列，最后一个橘子还会多处理一轮。用 <code>fresh &gt; 0</code> 避免多计，也自然覆盖初始没有新鲜橘子的情况。</li>
<li><code>[[2,1,1]]</code> 起初只有一个待处理坐标，仍能传播两轮。推导时提出的 <code>head !== queue.length - 1</code> 会直接跳过第一轮。</li>
<li><code>[[2,1,0,1]]</code> 第二轮没有新感染，minutes 仍增至 2。此时队列已耗尽且 fresh 为 1，所以返回 -1。失败分支不会使用 minutes。</li>
</ul>
`,solution:``}];export{e as default};