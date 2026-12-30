var e=[{heading:`从示例看每个节点要做什么`,anchor:`part-3aca35f4c8`,html:`<p>先看只有左孩子的 <code>[1,2]</code>。翻转后应该得到 <code>[1,null,2]</code>。如果只把每层的值倒过来，第二层仍然只有一个 2，看不出它换到了右边。真正需要改变的是父节点的 <code>left</code> 和 <code>right</code>，其中一边为 <code>null</code> 也要交换。</p>
<p>再看层序表示为 <code>[4,2,7,1,3,6,9]</code> 的树。把大树拆成三个局部操作，就能看出递归规律。</p>
<table>
<thead>
<tr>
<th>处理的节点</th>
<th>交换前的左右孩子</th>
<th>交换后</th>
<th>此时整棵树的层序表示</th>
</tr>
</thead>
<tbody>
<tr>
<td>4</td>
<td>2、7</td>
<td>7、2</td>
<td>[4,7,2,6,9,1,3]</td>
</tr>
<tr>
<td>7</td>
<td>6、9</td>
<td>9、6</td>
<td>[4,7,2,9,6,1,3]</td>
</tr>
<tr>
<td>2</td>
<td>1、3</td>
<td>3、1</td>
<td>[4,7,2,9,6,3,1]</td>
</tr>
</tbody>
</table>
<p>节点 4 交换时，7 会带着 6、9 一起移动，但 6、9 的左右顺序还没变。因此还要进入子树做同样的事。叶子的两个孩子都是 <code>null</code>，交换后不变。</p>
`,solution:``},{heading:`V1 从复制节点到原地递归`,anchor:`part-b9338a9620`,html:`<h3>第一次为什么创建新节点</h3>
<p>最初担心写入 <code>root.left</code> 会丢掉原左子树，于是用 <code>new TreeNode(left.val, left.left, left.right)</code> 临时保存它，右边也做同样处理。这个写法能得到正确的树形，但一棵非空树最终会额外创建 n−1 个节点，外部保存的旧孩子引用也不会指向翻转后的新孩子。</p>
<h3>保存引用就够了</h3>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">const</span> tmp = root.<span class="hljs-property">right</span>;  <span class="hljs-comment">// tmp 指向 7</span>
root.<span class="hljs-property">right</span> = root.<span class="hljs-property">left</span>;  <span class="hljs-comment">// 两个属性暂时都指向 2，tmp 仍指向 7</span>
root.<span class="hljs-property">left</span> = tmp;         <span class="hljs-comment">// 左边是 7，右边是 2</span>
</code></pre>
</div><p>解构赋值会先求出右侧两个引用，再写入左侧两个属性。与之前交换数组元素的方法相同，整个过程没有复制树节点。</p>
<h3>为什么递归调用不用接收返回值</h3>
<p>JavaScript 传入的是对象引用的副本。<code>root.left = null</code> 会修改调用者也能看到的节点属性。<code>root = null</code> 只会让局部参数改指向，原树的两条边都还在。</p>
<p>本题中，父节点 4 的左边已经指向 7。递归调用修改 7 自己的两个属性，4 仍然指向同一个 7，所以不用再把返回值写回。最外层按题目要求返回根节点。</p>
<h3>最终实现</h3>
<p>先处理根，再递归两侧，属于前序写法。空树直接返回，其他节点各交换一次。两棵子树互不共享节点，所以先递归哪一边都可以。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">TreeNode|null</span>} root 二叉树的根节点
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">TreeNode|null</span>} 翻转后的根节点
 */</span>
<span class="hljs-keyword">var</span> invertTree = <span class="hljs-keyword">function</span> (<span class="hljs-params">root</span>) {
  <span class="hljs-keyword">if</span> (root === <span class="hljs-literal">null</span>) <span class="hljs-keyword">return</span> root;

  [root.<span class="hljs-property">left</span>, root.<span class="hljs-property">right</span>] = [root.<span class="hljs-property">right</span>, root.<span class="hljs-property">left</span>];
  <span class="hljs-comment">// const tmp = root.right;</span>
  <span class="hljs-comment">// root.right = root.left;</span>
  <span class="hljs-comment">// root.left = tmp;</span>

  <span class="hljs-title function_">invertTree</span>(root.<span class="hljs-property">left</span>);
  <span class="hljs-title function_">invertTree</span>(root.<span class="hljs-property">right</span>);

  <span class="hljs-keyword">return</span> root;
};
</code></pre>
</div><h3>中序遍历容易把同一棵子树翻两次</h3>
<p>后序可以先处理两棵子树，最后交换。中序需要跟踪交换前后的引用。以节点 4 为例，假如按“递归左边 → 交换 → 递归右边”执行：</p>
<ol>
<li>先处理 2，它的孩子从 1、3 变成 3、1。</li>
<li>交换 4 的两条边，左边变成 7，右边变成 2。</li>
<li>再访问 <code>root.right</code> 就会回到 2，把它的孩子改回 1、3，7 却一直没被处理。</li>
</ol>
<p>若要按原树的中序操作，第三步应访问交换后的 <code>root.left</code>。两次都写 <code>root.left</code>，第一次指向 2，第二次指向 7。也可以在交换前保存原右子树的引用。</p>
`,solution:``},{heading:`V2 用队列遍历`,anchor:`part-94a40e3083`,html:`<p>LC102 要把每一层装进单独的数组，因此每轮先固定 <code>size</code>。这道题只要让每个节点执行一次交换，就可以省去分层循环。</p>
<ol>
<li>空树直接返回，否则把根放进队列。</li>
<li>用 <code>i</code> 指向下一个待处理节点。每次交换它的左右孩子，再把非空孩子追加到队尾。</li>
<li>循环每次都读取最新的 <code>queue.length</code>。示例 1 中，处理 4 后队列为 <code>[4,7,2]</code>，处理 7 后变成 <code>[4,7,2,9,6]</code>。如果一开始把长度固定为 1，就只处理了根。</li>
<li>树中每个非根节点只有一个父节点，所以每个孩子只会入队一次。最终 <code>i</code> 追上队列长度，返回原根。</li>
</ol>
<h3>最终实现</h3>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">TreeNode|null</span>} root 二叉树的根节点
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">TreeNode|null</span>} 翻转后的根节点
 */</span>
<span class="hljs-keyword">var</span> invertTree = <span class="hljs-keyword">function</span> (<span class="hljs-params">root</span>) {
  <span class="hljs-keyword">if</span> (root === <span class="hljs-literal">null</span>) <span class="hljs-keyword">return</span> root;
  <span class="hljs-keyword">const</span> queue = [root];

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; queue.<span class="hljs-property">length</span>; i++) {
    <span class="hljs-keyword">const</span> current = queue[i];
    [current.<span class="hljs-property">left</span>, current.<span class="hljs-property">right</span>] = [current.<span class="hljs-property">right</span>, current.<span class="hljs-property">left</span>];

    <span class="hljs-keyword">if</span> (current.<span class="hljs-property">left</span>) queue.<span class="hljs-title function_">push</span>(current.<span class="hljs-property">left</span>);
    <span class="hljs-keyword">if</span> (current.<span class="hljs-property">right</span>) queue.<span class="hljs-title function_">push</span>(current.<span class="hljs-property">right</span>);
  }

  <span class="hljs-keyword">return</span> root;
};
</code></pre>
</div>`,solution:``},{heading:`复杂度与面试选择`,anchor:`part-5f24b3c1c7`,html:`<table>
<thead>
<tr>
<th>版本</th>
<th>时间</th>
<th>辅助空间</th>
<th>原因</th>
</tr>
</thead>
<tbody>
<tr>
<td>V1 递归</td>
<td>O(n)</td>
<td>O(h)</td>
<td>调用栈深度取决于树高 h。平衡时为 O(log n)，单侧链最坏为 O(n)</td>
</tr>
<tr>
<td>V2 队列</td>
<td>O(n)</td>
<td>O(n)</td>
<td>i 只移动读取位置，数组保留全部 n 个节点引用</td>
</tr>
</tbody>
</table>
`,solution:``}];export{e as default};