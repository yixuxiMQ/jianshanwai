var e=[{heading:`一座岛只数一次`,anchor:`part-1927b436b9`,html:`<p>两层 for 逐格寻找起点，搜索负责把起点能到达的全部陆地改成 <code>'0'</code>。搜索结束后，这座岛不会再产生新起点。其他岛之间有水隔开，仍能被后续扫描发现。</p>
<p>假设陆地位于左上角的 2 × 2 方块、(2,2)、(3,3) 和 (3,4)，其余格子为水。从左上角开始，一次搜索清掉左上四格。接下来发现 (2,2)，它和右下两格只在对角线上相邻。最后从 (3,3) 访问 (3,4)，共启动三次搜索。</p>
`,solution:``},{heading:`V1 · 递归 DFS`,anchor:`part-cb96f3d287`,html:`<p>推导时写过 <code>grid[i][j] !== i</code>，其中 i 是行号。先排除越界，再判断格子是否为字符 <code>'1'</code>。递归前立即标记，否则左右两格会互相调用。递归只负责标记，不需要返回数量。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">character[][]</span>} grid 二维网格，&#x27;1&#x27; 表示陆地，&#x27;0&#x27; 表示水
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 岛屿数量
 */</span>
<span class="hljs-keyword">var</span> numIslands = <span class="hljs-keyword">function</span> (<span class="hljs-params">grid</span>) {
  <span class="hljs-keyword">const</span> m = grid.<span class="hljs-property">length</span>,
    n = grid[<span class="hljs-number">0</span>].<span class="hljs-property">length</span>;

  <span class="hljs-keyword">const</span> dfs = <span class="hljs-keyword">function</span> (<span class="hljs-params">i, j</span>) {
    <span class="hljs-keyword">if</span> (i &lt; <span class="hljs-number">0</span> || i &gt;= m || j &lt; <span class="hljs-number">0</span> || j &gt;= n || grid[i][j] !== <span class="hljs-string">&quot;1&quot;</span>) {
      <span class="hljs-keyword">return</span>;
    }

    grid[i][j] = <span class="hljs-string">&quot;0&quot;</span>;
    <span class="hljs-title function_">dfs</span>(i - <span class="hljs-number">1</span>, j);
    <span class="hljs-title function_">dfs</span>(i + <span class="hljs-number">1</span>, j);
    <span class="hljs-title function_">dfs</span>(i, j - <span class="hljs-number">1</span>);
    <span class="hljs-title function_">dfs</span>(i, j + <span class="hljs-number">1</span>);
  };

  <span class="hljs-keyword">let</span> res = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; m; i++) {
    <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> j = <span class="hljs-number">0</span>; j &lt; n; j++) {
      <span class="hljs-keyword">if</span> (grid[i][j] === <span class="hljs-string">&quot;1&quot;</span>) {
        <span class="hljs-title function_">dfs</span>(i, j);
        res += <span class="hljs-number">1</span>;
      }
    }
  }

  <span class="hljs-keyword">return</span> res;
};
</code></pre>
</div>`,solution:``},{heading:`V2 · 队列 BFS`,anchor:`part-e17ac0abe3`,html:`<p>为避开深递归，把要继续探索的坐标放进队列。起点和邻格都在入队时标记。每轮取出一对坐标，检查新坐标的边界。这里只关心能否到达，不需要记录层数。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">character[][]</span>} grid 二维网格，&#x27;1&#x27; 表示陆地，&#x27;0&#x27; 表示水
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 岛屿数量
 */</span>
<span class="hljs-keyword">var</span> numIslands = <span class="hljs-keyword">function</span> (<span class="hljs-params">grid</span>) {
  <span class="hljs-keyword">const</span> m = grid.<span class="hljs-property">length</span>,
    n = grid[<span class="hljs-number">0</span>].<span class="hljs-property">length</span>;

  <span class="hljs-keyword">const</span> directions = [
    [-<span class="hljs-number">1</span>, <span class="hljs-number">0</span>],
    [<span class="hljs-number">1</span>, <span class="hljs-number">0</span>],
    [<span class="hljs-number">0</span>, -<span class="hljs-number">1</span>],
    [<span class="hljs-number">0</span>, <span class="hljs-number">1</span>],
  ];

  <span class="hljs-keyword">let</span> res = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; m; i++) {
    <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> j = <span class="hljs-number">0</span>; j &lt; n; j++) {
      <span class="hljs-keyword">if</span> (grid[i][j] !== <span class="hljs-string">&quot;1&quot;</span>) {
        <span class="hljs-keyword">continue</span>;
      }

      res += <span class="hljs-number">1</span>;
      <span class="hljs-keyword">const</span> queue = [[i, j]];
      grid[i][j] = <span class="hljs-string">&quot;0&quot;</span>;
      <span class="hljs-keyword">let</span> head = <span class="hljs-number">0</span>;

      <span class="hljs-keyword">while</span> (head &lt; queue.<span class="hljs-property">length</span>) {
        <span class="hljs-keyword">const</span> [row, col] = queue[head];

        <span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> [dx, dy] <span class="hljs-keyword">of</span> directions) {
          <span class="hljs-keyword">const</span> nextRow = row + dx;
          <span class="hljs-keyword">const</span> nextCol = col + dy;

          <span class="hljs-keyword">if</span> (
            nextRow &gt;= <span class="hljs-number">0</span> &amp;&amp;
            nextRow &lt; m &amp;&amp;
            nextCol &gt;= <span class="hljs-number">0</span> &amp;&amp;
            nextCol &lt; n &amp;&amp;
            grid[nextRow][nextCol] === <span class="hljs-string">&quot;1&quot;</span>
          ) {
            queue.<span class="hljs-title function_">push</span>([nextRow, nextCol]);
            grid[nextRow][nextCol] = <span class="hljs-string">&quot;0&quot;</span>;
          }
        }

        head++;
      }
    }
  }

  <span class="hljs-keyword">return</span> res;
};
</code></pre>
</div><h3>用三格陆地推演队列</h3>
<p>输入为 <code>[[&quot;1&quot;,&quot;1&quot;],[&quot;1&quot;,&quot;0&quot;]]</code>。按上、下、左、右的顺序检查。</p>
<table>
<thead>
<tr>
<th>操作结束后</th>
<th>数组中保留的坐标</th>
<th style="text-align:right">head</th>
<th style="text-align:right">待处理数</th>
</tr>
</thead>
<tbody>
<tr>
<td>起点入队</td>
<td>(0,0)</td>
<td style="text-align:right">0</td>
<td style="text-align:right">1</td>
</tr>
<tr>
<td>处理左上</td>
<td>(0,0)、(1,0)、(0,1)</td>
<td style="text-align:right">1</td>
<td style="text-align:right">2</td>
</tr>
<tr>
<td>处理左下</td>
<td>同上</td>
<td style="text-align:right">2</td>
<td style="text-align:right">1</td>
</tr>
<tr>
<td>处理右上</td>
<td>同上</td>
<td style="text-align:right">3</td>
<td style="text-align:right">0</td>
</tr>
</tbody>
</table>
<p><strong>迁移到 LC695 最大面积</strong>。待处理数是 <code>queue.length - head</code>，本岛累计发现的陆地数是 <code>queue.length</code>。每岛使用新数组，每格只入队一次，移动 head 保留历史坐标，因此 while 结束后可用 <code>maxArea = Math.max(maxArea, queue.length)</code>。若使用 shift()，需要另行计数。LC695 使用数字 0 和 1。这里只做口头推导。</p>
`,solution:``}];export{e as default};