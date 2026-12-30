var e=[{heading:`V1 从子树推导递归`,anchor:`part-6ca1b096f9`,html:`<p>示例 1 中，容易误把左右子树的深度算成 2 和 3。这两个数字是叶子在整棵树中的层数。把左子树单独拿出来，只剩节点 9，所以深度是 1。右子树从 20 开始，走到 15 或 7，一共 2 层。</p>
<p>先约定 maxDepth(node) 只回答一个问题：从这个节点出发，往下最长能经过几个节点？</p>
<ol>
<li>空树没有节点，返回 0。检查的是 node 本身。值为 0 的节点仍然占一层。</li>
<li>左右孩子分别是两棵小树的根，直接把同一个问题交给它们。</li>
<li>一条向下的路径只能选一边，所以取较大值。再加上当前节点自己，得到 1 + max(左深度, 右深度)。</li>
</ol>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">var</span> maxDepth = <span class="hljs-keyword">function</span> (<span class="hljs-params">root</span>) {
  <span class="hljs-keyword">if</span> (root === <span class="hljs-literal">null</span>) <span class="hljs-keyword">return</span> <span class="hljs-number">0</span>;

  <span class="hljs-keyword">const</span> lDepth = <span class="hljs-title function_">maxDepth</span>(root.<span class="hljs-property">left</span>);
  <span class="hljs-keyword">const</span> rDepth = <span class="hljs-title function_">maxDepth</span>(root.<span class="hljs-property">right</span>);

  <span class="hljs-keyword">return</span> <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">max</span>(lDepth, rDepth) + <span class="hljs-number">1</span>;
};
</code></pre>
</div><h3>函数什么时候暂停，什么时候返回？</h3>
<p>进入 3 后，执行到求 lDepth 的那一行，必须等 9 的结果回来，才能开始算 20。每次调用都有自己的 lDepth 和 rDepth。下表按函数返回顺序排列。</p>
<table>
<thead>
<tr>
<th>当前节点</th>
<th style="text-align:right">左边返回</th>
<th style="text-align:right">右边返回</th>
<th>返回给谁</th>
</tr>
</thead>
<tbody>
<tr>
<td>9</td>
<td style="text-align:right">0</td>
<td style="text-align:right">0</td>
<td>交给 3 的 lDepth，值为 1</td>
</tr>
<tr>
<td>15</td>
<td style="text-align:right">0</td>
<td style="text-align:right">0</td>
<td>交给 20 的 lDepth，值为 1</td>
</tr>
<tr>
<td>7</td>
<td style="text-align:right">0</td>
<td style="text-align:right">0</td>
<td>交给 20 的 rDepth，值为 1</td>
</tr>
<tr>
<td>20</td>
<td style="text-align:right">1</td>
<td style="text-align:right">1</td>
<td>交给 3 的 rDepth，值为 2</td>
</tr>
<tr>
<td>3</td>
<td style="text-align:right">1</td>
<td style="text-align:right">2</td>
<td>最终返回 3</td>
</tr>
</tbody>
</table>
<p>第一次进入节点的顺序是 3、9、20、15、7。真正算出深度的顺序却是 9、15、7、20、3。父节点要等左右子树交回结果，这就是后序计算。</p>
`,solution:``},{heading:`V2 为什么还要按层遍历？`,anchor:`part-1b9bce617a`,html:`<p>V1 在本地遇到 10000 层的单链树时调用栈溢出。换个角度，每处理完一层就把深度加一。队列保证先发现的节点先处理，无需保留每一层的递归调用。</p>
<ol>
<li>空树直接返回 0。否则把根入队，head 指向下一个要处理的节点。</li>
<li>每层开头固定 size = queue.length - head。此时所有待处理节点恰好属于同一层。</li>
<li>读取 queue[head++]，将当前节点存在的左右孩子追加到队尾。只取 size 次，让新孩子留到下一轮。</li>
<li>内层循环结束才执行 depth++。当 head 等于数组长度时，所有节点都已处理。</li>
</ol>
<table>
<thead>
<tr>
<th>层</th>
<th>开始时数组（含已处理节点）</th>
<th style="text-align:right">head</th>
<th style="text-align:right">size</th>
<th>本轮处理</th>
<th style="text-align:right">结束后 depth</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>[3]</td>
<td style="text-align:right">0</td>
<td style="text-align:right">1</td>
<td>3</td>
<td style="text-align:right">1</td>
</tr>
<tr>
<td>2</td>
<td>[3,9,20]</td>
<td style="text-align:right">1</td>
<td style="text-align:right">2</td>
<td>9、20</td>
<td style="text-align:right">2</td>
</tr>
<tr>
<td>3</td>
<td>[3,9,20,15,7]</td>
<td style="text-align:right">3</td>
<td style="text-align:right">2</td>
<td>15、7</td>
<td style="text-align:right">3</td>
</tr>
</tbody>
</table>
<p>第二层若取 size = queue.length，就会多处理一个 15。若循环条件只看 queue.length，结束时数组长度仍为 5，循环无法正常结束。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">var</span> maxDepth = <span class="hljs-keyword">function</span> (<span class="hljs-params">root</span>) {
  <span class="hljs-keyword">if</span> (root === <span class="hljs-literal">null</span>) <span class="hljs-keyword">return</span> <span class="hljs-number">0</span>;
  <span class="hljs-keyword">const</span> queue = [root];
  <span class="hljs-keyword">let</span> head = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">let</span> depth = <span class="hljs-number">0</span>;

  <span class="hljs-keyword">while</span> (head &lt; queue.<span class="hljs-property">length</span>) {
    <span class="hljs-keyword">const</span> size = queue.<span class="hljs-property">length</span> - head;

    <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; size; i++) {
      <span class="hljs-keyword">const</span> current = queue[head++];

      <span class="hljs-keyword">if</span> (current.<span class="hljs-property">left</span>) queue.<span class="hljs-title function_">push</span>(current.<span class="hljs-property">left</span>);
      <span class="hljs-keyword">if</span> (current.<span class="hljs-property">right</span>) queue.<span class="hljs-title function_">push</span>(current.<span class="hljs-property">right</span>);
    }

    depth++;
  }

  <span class="hljs-keyword">return</span> depth;
};
</code></pre>
</div>`,solution:``},{heading:`四种遍历对照`,anchor:`part-f7f61d1958`,html:`<p>对示例 1，先左后右。DFS 的三种顺序取决于何时处理当前节点。</p>
<table>
<thead>
<tr>
<th>顺序</th>
<th>记录当前节点的时机</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>前序</td>
<td>左右递归之前</td>
<td>3、9、20、15、7</td>
</tr>
<tr>
<td>中序</td>
<td>左右递归之间</td>
<td>9、3、15、20、7</td>
</tr>
<tr>
<td>后序</td>
<td>左右递归之后</td>
<td>9、15、7、20、3</td>
</tr>
<tr>
<td>层序</td>
<td>每层按出队顺序</td>
<td>3、9、20、15、7</td>
</tr>
</tbody>
</table>
<p>这棵树的前序和层序碰巧相同。给 9 添加左孩子 4，前序前三个节点变成 3、9、4，层序前三个仍为 3、9、20。</p>
`,solution:``}];export{e as default};