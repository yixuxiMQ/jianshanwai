var e=[{heading:`从数组示例到链表`,anchor:`part-4086ec25fb`,html:`<p>力扣把输入显示成 <code>[1,2,3]</code>。最初想用 <code>head.length</code> 倒着遍历，但传进来的 <code>head</code> 只指向第一个节点。用 <code>current.val</code> 读值，用 <code>current.next</code> 找下一个节点。空链表传入 <code>null</code>。</p>
<div class="snippet"><div class="flex"><span>示例</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-text">原来  head → 1 → 2 → 3 → null
目标         1 ← 2 ← 3 ← 返回的头节点引用
</code></pre>
</div><p>节点里的值不用动。要改的是每个节点的 next，原来的头节点 1 最后要指向 null。</p>
`,solution:``},{heading:`V1 迭代，先保住后半段`,anchor:`part-91bf9bd6b7`,html:`<p>试着把第一个箭头反过来。直接写 <code>current.next = null</code> 后，从 1 就再也走不到 2 了。先把 2 存起来，就可以放心改 1 的指向。下一轮对 2 重复这个动作。</p>
<p>每轮开始时，<code>prev</code> 指向已经反转好的部分，<code>current</code> 指向尚未处理的第一个节点。以处理 2 的这一轮为例：</p>
<table>
<thead>
<tr>
<th>代码</th>
<th>执行结果</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>const next = current.next</code></td>
<td>保存 3，稍后从这里继续</td>
</tr>
<tr>
<td><code>current.next = prev</code></td>
<td>让 2 指向 1，此时 prev 仍指向 1</td>
</tr>
<tr>
<td><code>prev = current</code></td>
<td>已反转部分的头变成 2</td>
</tr>
<tr>
<td><code>current = next</code></td>
<td>从刚才保存的 3 继续</td>
</tr>
</tbody>
</table>
<p>若先执行 <code>prev = current</code> 再写 <code>current.next = prev</code>，两个变量都指向 2，结果是 2 指向自己。</p>
<table>
<thead>
<tr>
<th>时刻</th>
<th>从 prev 出发</th>
<th>从 current 出发</th>
</tr>
</thead>
<tbody>
<tr>
<td>初始</td>
<td>null</td>
<td>1 → 2 → 3 → null</td>
</tr>
<tr>
<td>处理 1 后</td>
<td>1 → null</td>
<td>2 → 3 → null</td>
</tr>
<tr>
<td>处理 2 后</td>
<td>2 → 1 → null</td>
<td>3 → null</td>
</tr>
<tr>
<td>处理 3 后</td>
<td>3 → 2 → 1 → null</td>
<td>null</td>
</tr>
</tbody>
</table>
<p>循环判断 <code>while (current)</code>。若写成 <code>while (current.next)</code>，到 3 就停了，漏掉最后一个节点，空链表还会报错。退出时 current 已经是 null，所以返回 prev。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">var</span> reverseList = <span class="hljs-keyword">function</span> (<span class="hljs-params">head</span>) {
  <span class="hljs-keyword">let</span> prev = <span class="hljs-literal">null</span>;
  <span class="hljs-keyword">let</span> current = head;

  <span class="hljs-keyword">while</span> (current) {
    <span class="hljs-keyword">const</span> next = current.<span class="hljs-property">next</span>;
    current.<span class="hljs-property">next</span> = prev;
    prev = current;
    current = next;
  }

  <span class="hljs-keyword">return</span> prev;
};
</code></pre>
</div>`,solution:``},{heading:`V2 递归，弄清每一层拿到了什么`,anchor:`part-403fbbe0c2`,html:`<p>迭代已经能满足题目要求。递归版用来练习如何在函数返回时接回当前节点。下文用数字代表节点，<code>reverseList(2)</code> 表示传入节点 2 的引用。</p>
<h3>往下调用时，哪一行在等结果？</h3>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">const</span> newHead = <span class="hljs-title function_">reverseList</span>(head.<span class="hljs-property">next</span>);
</code></pre>
</div><p>每层都有自己的 head。只有右侧函数返回后，这一层的 newHead 才能拿到值。</p>
<div class="snippet"><div class="flex"><span>示例</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-text">第 1 层 head = 1，等 reverseList(2)
  第 2 层 head = 2，等 reverseList(3)
    第 3 层 head = 3，等 reverseList(4)
      第 4 层 head = 4，等 reverseList(5)
        第 5 层 head = 5，next 为 null，直接返回节点 5
</code></pre>
</div><p>这时还没改动任何箭头。空链表也直接返回 head。先检查 head 是否为 null，利用逻辑或短路，避免读取 null.next。</p>
<h3>往回返回时，每层改哪两条箭头？</h3>
<p>回到第 4 层，head 是 4，head.next 和 newHead 恰好都指向 5。先让 5 指向 4，暂时形成 4 ⇄ 5，再让 4 指向 null。第 4 层返回 5。</p>
<p>回到第 3 层，这两个引用第一次指向了不同节点：</p>
<div class="snippet"><div class="flex"><span>示例</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-text">newHead → 5 → 4 → null
              ↑
       head → 3
</code></pre>
</div><p>第 4、5 层只处理了从 4 开始的部分，没人改过 3.next。因此 3 还指向 4。原先排在 3 后面的节点 4，反转后刚好成了尾节点。把两次属性访问拆开读：</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">const</span> tail = head.<span class="hljs-property">next</span>; <span class="hljs-comment">// 4</span>
tail.<span class="hljs-property">next</span> = head;       <span class="hljs-comment">// 4 → 3</span>
head.<span class="hljs-property">next</span> = <span class="hljs-literal">null</span>;       <span class="hljs-comment">// 3 → null，解除临时的环</span>
</code></pre>
</div><p>现在从 5 能走到 4、3。返回 5，上一层就能拿到整段的入口。接下来的每一层都用同样的办法找到尾节点。</p>
<table>
<thead>
<tr>
<th>返回到哪一层</th>
<th>head</th>
<th>改动前的 head.next</th>
<th>第一步</th>
<th>第二步</th>
<th>从返回节点出发</th>
</tr>
</thead>
<tbody>
<tr>
<td>第 5 层</td>
<td>5</td>
<td>null</td>
<td>直接返回</td>
<td>—</td>
<td>5</td>
</tr>
<tr>
<td>第 4 层</td>
<td>4</td>
<td>5</td>
<td>5 → 4</td>
<td>4 → null</td>
<td>5 → 4</td>
</tr>
<tr>
<td>第 3 层</td>
<td>3</td>
<td>4</td>
<td>4 → 3</td>
<td>3 → null</td>
<td>5 → 4 → 3</td>
</tr>
<tr>
<td>第 2 层</td>
<td>2</td>
<td>3</td>
<td>3 → 2</td>
<td>2 → null</td>
<td>5 → 4 → 3 → 2</td>
</tr>
<tr>
<td>第 1 层</td>
<td>1</td>
<td>2</td>
<td>2 → 1</td>
<td>1 → null</td>
<td>5 → 4 → 3 → 2 → 1</td>
</tr>
</tbody>
</table>
<h3>为什么不能直接写 newHead.next = head？</h3>
<p>用 <code>1 → 2</code> 测不出来，因为头尾都是 2。换成 <code>1 → 2 → 3</code>，回到第一层时已经有 <code>3 → 2 → null</code>，同时 1 仍指向 2。</p>
<ul>
<li>写 <code>newHead.next = head</code> 会把 3 → 2 覆盖为 3 → 1。断开 1 → 2 后，只能得到 <code>[3,1]</code>。</li>
<li>写 <code>head.next.next = head</code> 会让 2 → 1，保留 3 → 2。断开 1 → 2 后得到 <code>[3,2,1]</code>。</li>
</ul>
<p>如果仅把最后的 <code>return newHead</code> 换成 <code>return head</code>，箭头依然全部反转，但最外层返回了尾节点 1，只能读到 <code>[1]</code>。写 next 决定节点怎么连，return 决定从哪里开始访问。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">var</span> reverseList = <span class="hljs-keyword">function</span> (<span class="hljs-params">head</span>) {
  <span class="hljs-keyword">if</span> (head === <span class="hljs-literal">null</span> || head.<span class="hljs-property">next</span> === <span class="hljs-literal">null</span>) {
    <span class="hljs-keyword">return</span> head;
  }

  <span class="hljs-keyword">const</span> newHead = <span class="hljs-title function_">reverseList</span>(head.<span class="hljs-property">next</span>);
  head.<span class="hljs-property">next</span>.<span class="hljs-property">next</span> = head;
  head.<span class="hljs-property">next</span> = <span class="hljs-literal">null</span>;

  <span class="hljs-keyword">return</span> newHead;
};
</code></pre>
</div>`,solution:``},{heading:`面试选哪版？`,anchor:`part-4de2f6a82b`,html:`<table>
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
<td>V1 迭代</td>
<td>O(n)</td>
<td>O(1)</td>
<td>每次只保留常数个节点引用</td>
</tr>
<tr>
<td>V2 递归</td>
<td>O(n)</td>
<td>O(n)</td>
<td>最深时 n 层调用同时存在，每层保存常数个引用</td>
</tr>
</tbody>
</table>
<p>面试优先写 V1。V2 在递归返回之后还要改指向，外层函数必须保留执行状态。链表很长时可能超出调用栈限制。两版都复用原节点。若要求保留原链表，可以从头遍历，每轮用 <code>prev = new ListNode(current.val, prev)</code> 把新节点插在最前面。新链表占 O(n)，除输出外只需 O(1) 空间。</p>
`,solution:``}];export{e as default};