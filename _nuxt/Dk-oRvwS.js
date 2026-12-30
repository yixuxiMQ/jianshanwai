var e=[{heading:`从归并排序想到合并链表`,anchor:`part-d570ebf7d0`,html:`<p>归并排序合并两个有序数组时，每次只比较两个还没处理的部分的第一项。链表也一样。每条链的头节点都是这条链中最小的节点，因此两个头里较小的那个，一定可以排在所有剩余节点的最前面。</p>
<p>数组里选中一项后移动下标。链表里要把这个节点接到结果末尾，再沿它的 next 前进。值相同也要保留两个节点。</p>
`,solution:``},{heading:`V1 迭代`,anchor:`part-e10498206e`,html:`<h3>第一个节点还没选，怎么写 tail.next？</h3>
<p>先创建一个虚拟节点 head，让 tail 指向它。head 始终留在原处，tail 负责记住已经排好位置的最后一个节点。这样第一轮和之后的每一轮都可以写 <code>tail.next = 选中的节点</code>。返回 head.next 就能跳过虚拟节点。</p>
<p>用 A、B 标明两个输入的来源。下表只列已经确定顺序的部分，tail.next 还可能连着原链的后续节点。</p>
<table>
<thead>
<tr>
<th>比较</th>
<th>接到 tail 后面</th>
<th>list1 剩余</th>
<th>list2 剩余</th>
<th>已确定的顺序</th>
</tr>
</thead>
<tbody>
<tr>
<td>1A、1B</td>
<td>1A</td>
<td>2A → 4A</td>
<td>1B → 3B → 4B</td>
<td>1A</td>
</tr>
<tr>
<td>2A、1B</td>
<td>1B</td>
<td>2A → 4A</td>
<td>3B → 4B</td>
<td>1A → 1B</td>
</tr>
<tr>
<td>2A、3B</td>
<td>2A</td>
<td>4A</td>
<td>3B → 4B</td>
<td>1A → 1B → 2A</td>
</tr>
<tr>
<td>4A、3B</td>
<td>3B</td>
<td>4A</td>
<td>4B</td>
<td>1A → 1B → 2A → 3B</td>
</tr>
<tr>
<td>4A、4B</td>
<td>4A</td>
<td>空</td>
<td>4B</td>
<td>1A → 1B → 2A → 3B → 4A</td>
</tr>
<tr>
<td>退出循环</td>
<td>接上 4B</td>
<td></td>
<td></td>
<td>1A → 1B → 2A → 3B → 4A → 4B</td>
</tr>
</tbody>
</table>
<p>第二轮最能看出为什么不会断链。原来 1A.next 指向 2A，改成指向 1B 后，仍然能通过第一轮已经前移的 list1 找到 2A。每轮只移动被选中的那条链，最后再让 tail 前进。</p>
<h3>两条链一样长，为什么也会有剩余？</h3>
<p>上例两条链各三个节点，最后仍剩下 4B。循环每轮只取一个节点，一条链耗尽就无法继续比较。剩余链本身有序，且它的头不小于最后选中的节点，所以可以整段接上。<code>list1 ?? list2</code> 在 list1 为 null 时取 list2，两个都为空时结果也是 null。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">var</span> mergeTwoLists = <span class="hljs-keyword">function</span> (<span class="hljs-params">list1, list2</span>) {
  <span class="hljs-keyword">const</span> head = <span class="hljs-keyword">new</span> <span class="hljs-title class_">ListNode</span>();
  <span class="hljs-keyword">let</span> tail = head;

  <span class="hljs-keyword">while</span> (list1 &amp;&amp; list2) {
    <span class="hljs-keyword">if</span> (list1.<span class="hljs-property">val</span> &gt; list2.<span class="hljs-property">val</span>) {
      tail.<span class="hljs-property">next</span> = list2;
      list2 = list2.<span class="hljs-property">next</span>;
    } <span class="hljs-keyword">else</span> {
      tail.<span class="hljs-property">next</span> = list1;
      list1 = list1.<span class="hljs-property">next</span>;
    }

    tail = tail.<span class="hljs-property">next</span>;
  }

  tail.<span class="hljs-property">next</span> = list1 ?? list2;

  <span class="hljs-keyword">return</span> head.<span class="hljs-property">next</span>;
};
</code></pre>
</div>`,solution:``},{heading:`V2 递归`,anchor:`part-d5a8d44a1c`,html:`<p>V1 已经能用常数辅助空间解决问题。V2 用来练习一个关键问题：<strong>这一层返回的头节点是谁？</strong></p>
<p>约定 <code>mergeTwoLists(a, b)</code> 返回两条链合并后的第一个节点。若一条链为空，另一条链已经是答案。否则选出较小的头节点，把剩下的两条链交给下一层。</p>
<p>以 <code>3 → 5</code> 和 <code>2 → 4 → 6</code> 为例。选中 2 后，3 还没用过，第二条链从 4 开始。若仍传入原来的 list1 和 list2，问题不会变小。若两边一起前进，就会漏掉 3。</p>
<h3>递下去，记录每层选了谁</h3>
<table>
<thead>
<tr>
<th>层</th>
<th>list1</th>
<th>list2</th>
<th>这一层的任务</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>3 → 5</td>
<td>2 → 4 → 6</td>
<td>选 2，等待剩余结果接到 2.next</td>
</tr>
<tr>
<td>2</td>
<td>3 → 5</td>
<td>4 → 6</td>
<td>选 3，等待接到 3.next</td>
</tr>
<tr>
<td>3</td>
<td>5</td>
<td>4 → 6</td>
<td>选 4，等待接到 4.next</td>
</tr>
<tr>
<td>4</td>
<td>5</td>
<td>6</td>
<td>选 5，等待接到 5.next</td>
</tr>
<tr>
<td>5</td>
<td>空</td>
<td>6</td>
<td>直接返回 6</td>
</tr>
</tbody>
</table>
<h3>归回来，看看每层返回谁</h3>
<table>
<thead>
<tr>
<th>层</th>
<th>接回下一层的结果</th>
<th>从本层返回的节点出发</th>
</tr>
</thead>
<tbody>
<tr>
<td>4</td>
<td>5.next 指向 6</td>
<td>5 → 6</td>
</tr>
<tr>
<td>3</td>
<td>4.next 指向 5</td>
<td>4 → 5 → 6</td>
</tr>
<tr>
<td>2</td>
<td>3.next 指向 4</td>
<td>3 → 4 → 5 → 6</td>
</tr>
<tr>
<td>1</td>
<td>2.next 指向 3</td>
<td>2 → 3 → 4 → 5 → 6</td>
</tr>
</tbody>
</table>
<p>第一层曾考虑返回 list2.next。此时 list2 指向 2，list2.next 指向 3。返回后者会跳过刚选出来的 2。<strong>谁被选为当前层的头，就修改谁的 next，最后返回谁。</strong></p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">var</span> mergeTwoLists = <span class="hljs-keyword">function</span> (<span class="hljs-params">list1, list2</span>) {
  <span class="hljs-keyword">if</span> (list1 === <span class="hljs-literal">null</span>) <span class="hljs-keyword">return</span> list2;
  <span class="hljs-keyword">if</span> (list2 === <span class="hljs-literal">null</span>) <span class="hljs-keyword">return</span> list1;

  <span class="hljs-keyword">if</span> (list1.<span class="hljs-property">val</span> &lt;= list2.<span class="hljs-property">val</span>) {
    list1.<span class="hljs-property">next</span> = <span class="hljs-title function_">mergeTwoLists</span>(list1.<span class="hljs-property">next</span>, list2);
    <span class="hljs-keyword">return</span> list1;
  }
  list2.<span class="hljs-property">next</span> = <span class="hljs-title function_">mergeTwoLists</span>(list1, list2.<span class="hljs-property">next</span>);
  <span class="hljs-keyword">return</span> list2;
};
</code></pre>
</div>`,solution:``},{heading:`与 LC206 的递归对比`,anchor:`part-d743b85d3c`,html:`<p>两题都用节点 1、2、3。假设当前处理 1，下一层已经完成了对 2 和 3 的处理。</p>
<ul>
<li>LC206 反转链表 的原链为 1 → 2 → 3。把 1 接到 2 后面，得到 3 → 2 → 1。下一层返回的 3 仍是头，继续返回 newHead。</li>
<li>LC21 的输入为 1 → 3 和 2，下一层返回 2 → 3。当前选中的 1 要放在最前面，接好 1.next 后得到 1 → 2 → 3。头变成了 1，返回当前选中的节点。</li>
</ul>
<p>遇到递归先说清函数返回什么，再确定终止条件。假设下一层已经返回正确结果，画出当前节点要接在哪里，最后从目标结果的第一个节点确定 return。</p>
`,solution:``}];export{e as default};