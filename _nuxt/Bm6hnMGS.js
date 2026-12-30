var e=[{heading:`从合并链表想到竖式加法`,anchor:`part-e800120bf0`,html:`<p>LC21 每轮选一个较小的节点接到尾部。本题每轮要算出一位新数字，所以可以沿用哨兵和尾指针，但要同时读取两边同一位上的数字。</p>
<p>先看 342 + 465。平时写竖式从个位开始，而链表的头节点恰好就是个位。顺着 next 走，自然就能对齐个位、十位、百位，无需反转，也避开了把 100 位整数转成 Number 的精度问题。</p>
<table>
<thead>
<tr>
<th>位</th>
<th>l1</th>
<th>l2</th>
<th>上轮进位</th>
<th>sum</th>
<th>写入 sum % 10</th>
<th>下轮进位</th>
</tr>
</thead>
<tbody>
<tr>
<td>个</td>
<td>2</td>
<td>5</td>
<td>0</td>
<td>7</td>
<td>7</td>
<td>0</td>
</tr>
<tr>
<td>十</td>
<td>4</td>
<td>6</td>
<td>0</td>
<td>10</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>百</td>
<td>3</td>
<td>4</td>
<td>1</td>
<td>8</td>
<td>8</td>
<td>0</td>
</tr>
</tbody>
</table>
<p>十位得到 10，十位上写 0，把 1 留给百位。每轮结束时，结果链表已经保存了算完的所有低位，下一轮只需要知道 carry。</p>
`,solution:``},{heading:`一步一步写`,anchor:`part-49895f3fb9`,html:`<ol>
<li>创建哨兵 head，让 tail 指向它。head 固定，tail 始终指向结果的末尾，第一位也能直接接到 tail.next。</li>
<li>每轮先用上次的进位初始化 sum。分别用两个独立的 if 读取两条链表，取完值就沿 next 前进一步。某一边已结束时，跳过它等于补 0。如果写成 else if，两边都有节点时就只加了一边。</li>
<li>每位最大为 9，初始进位为 0，此后每轮最多得到 9 + 9 + 1 = 19。所以用 Math.floor(sum / 10) 得到的进位只可能是 0 或 1。</li>
<li>把 sum % 10 存入新节点，接到 tail.next，再移动 tail。最后返回 head.next，跳过哨兵。</li>
</ol>
<h3>为什么两个指针都走完了还可能继续？</h3>
<p>用 99 + 1 一次检验两个边界。表中横线表示这条链表已走完。</p>
<table>
<thead>
<tr>
<th>轮次</th>
<th>l1</th>
<th>l2</th>
<th>带入</th>
<th>sum</th>
<th>新的 carry</th>
<th>已生成的链表</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>9</td>
<td>1</td>
<td>0</td>
<td>10</td>
<td>1</td>
<td>0</td>
</tr>
<tr>
<td>2</td>
<td>9</td>
<td>—</td>
<td>1</td>
<td>10</td>
<td>1</td>
<td>0 → 0</td>
</tr>
<tr>
<td>3</td>
<td>—</td>
<td>—</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>0 → 0 → 1</td>
</tr>
</tbody>
</table>
<p>第一轮后直接接上剩余的 9，会得到 0 → 9，代表 90。第二轮后只看两个指针就退出，会得到 0 → 0，漏掉百位。用 <code>while (l1 || l2 || carry)</code> 就能自然处理第三轮。</p>
`,solution:``},{heading:`V1 修改前后`,anchor:`part-ae259b99a1`,html:`<p>初稿用 <code>(count ? count-- : 0)</code> 取出旧进位并清零，遇到 sum ≥ 10 时再执行 count++。这个写法能算对，但要跟踪两次修改，才能知道下一轮带入什么。</p>
<p>定稿把旧进位读入 sum，再从完整的和直接算出新进位。这样即使上一轮有进位、本轮没有，也会明确写回 0。两次写法的时间复杂度相同。</p>
`,solution:``},{heading:`最终实现`,anchor:`part-156e2fecf0`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">function</span> <span class="hljs-title function_">ListNode</span>(<span class="hljs-params">val = <span class="hljs-number">0</span>, next = <span class="hljs-literal">null</span></span>) {
  <span class="hljs-variable language_">this</span>.<span class="hljs-property">val</span> = val;
  <span class="hljs-variable language_">this</span>.<span class="hljs-property">next</span> = next;
}

<span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">ListNode</span>} l1 第一个数的链表头节点
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">ListNode</span>} l2 第二个数的链表头节点
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">ListNode</span>} 表示两数之和的链表头节点
 */</span>
<span class="hljs-keyword">var</span> addTwoNumbers = <span class="hljs-keyword">function</span> (<span class="hljs-params">l1, l2</span>) {
  <span class="hljs-comment">// 哨兵节点</span>
  <span class="hljs-keyword">const</span> head = <span class="hljs-keyword">new</span> <span class="hljs-title class_">ListNode</span>();
  <span class="hljs-keyword">let</span> tail = head;
  <span class="hljs-keyword">let</span> carry = <span class="hljs-number">0</span>;

  <span class="hljs-keyword">while</span> (l1 || l2 || carry) {
    <span class="hljs-keyword">let</span> sum = carry;

    <span class="hljs-keyword">if</span> (l1) {
      sum += l1.<span class="hljs-property">val</span>;
      l1 = l1.<span class="hljs-property">next</span>;
    }

    <span class="hljs-keyword">if</span> (l2) {
      sum += l2.<span class="hljs-property">val</span>;
      l2 = l2.<span class="hljs-property">next</span>;
    }

    carry = <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">floor</span>(sum / <span class="hljs-number">10</span>);
    tail.<span class="hljs-property">next</span> = <span class="hljs-keyword">new</span> <span class="hljs-title class_">ListNode</span>(sum % <span class="hljs-number">10</span>);
    tail = tail.<span class="hljs-property">next</span>;
  }

  <span class="hljs-keyword">return</span> head.<span class="hljs-property">next</span>;
};
</code></pre>
</div>`,solution:``},{heading:`复杂度与节点复用`,anchor:`part-3ca764ff79`,html:`<p>两条链表长度为 m、n。较长的链表走完后最多再处理一位，时间 O(max(m, n))。辅助空间 O(1)，计入结果链表则为 O(max(m, n))。</p>
<p>若允许修改输入，可以优先改写 l1，走完后复用 l2 剩余节点。没有进位时可以直接接上剩余链。这样会改变调用者持有的链表，后续业务可能读到被改过的值。保留 V1，复用方案只作口述讨论。</p>
`,solution:``}];export{e as default};