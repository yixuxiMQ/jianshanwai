var e=[{heading:`V1 · 怎样知道自己绕回来了？`,anchor:`part-9d30ae8a40`,html:`<p>第一反应是把走过的节点记下来。以示例 1 为例，给每个节点起个名字，括号里是值。</p>
<div class="snippet"><div class="flex"><span>示例</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-text">A(3) → B(2) → C(0) → D(-4)
         ↑             │
         └─────────────┘
</code></pre>
</div><p>访问顺序是 A、B、C、D、B。第二次碰到 B 时，它的 next 仍然指向 C，继续走只会重复 B、C、D。此时已经能返回 true。</p>
<p>最初想到 Map。只需要回答“这个节点来过吗”，用 Set 保存节点引用就够了。</p>
<ol>
<li>从 head 出发。只要 current 还有节点，就检查 <code>set.has(current)</code>。</li>
<li>查到就返回 true。先查再存，否则第一个节点就会命中自己。</li>
<li>没查到就保存 current，再前进到 current.next。</li>
<li>走到 null，说明链表有尽头，返回 false。空链表也走这条路径。</li>
</ol>
<p>用 <code>1 → 2ₐ → 3 → 2ᵦ → null</code> 检验记录的内容。两个 2 的值相同，却是各自独立的节点。存 <code>current.val</code> 会误判，存 <code>current</code> 才能区分。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">var</span> hasCycle = <span class="hljs-keyword">function</span> (<span class="hljs-params">head</span>) {
  <span class="hljs-keyword">const</span> set = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Set</span>();
  <span class="hljs-keyword">let</span> current = head;

  <span class="hljs-keyword">while</span> (current) {
    <span class="hljs-keyword">if</span> (set.<span class="hljs-title function_">has</span>(current)) {
      <span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>;
    }
    set.<span class="hljs-title function_">add</span>(current);
    current = current.<span class="hljs-property">next</span>;
  }

  <span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>;
};
</code></pre>
</div><p>按 Set 查询与插入平均 O(1) 计算，时间 O(n)，辅助空间 O(n)。这一版满足基本要求。进阶要求只用常量空间，所以接下来要想办法在不保存历史的情况下发现重复。</p>
`,solution:``},{heading:`V2 · 让两个指针在环里相遇`,anchor:`part-3bf2c04c81`,html:`<p>一个指针再经过 B 时，不存历史就很难认出它。换个角度，如果两个走了不同步数的指针同时指向 B，就能直接比较它们。无环链表中每个节点距头部只有一个步数，两者移动后不可能到达同一个节点。</p>
<h3>两个指针各走各的</h3>
<p>起初想用 current 和计数器控制速度。两个指针本身就能记住各自的位置。从 head 同时出发，每轮 slow 沿 next 走一次，fast 沿 next 走两次。仍用示例 1，快指针一栏列出完整路线。</p>
<table>
<thead>
<tr>
<th>轮次</th>
<th>slow 到达</th>
<th>fast 这一轮怎么走</th>
<th>比较结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>A</td>
<td>从 A 出发</td>
<td>起点相同，先不比较</td>
</tr>
<tr>
<td>1</td>
<td>B</td>
<td>A → B → C</td>
<td>B ≠ C</td>
</tr>
<tr>
<td>2</td>
<td>C</td>
<td>C → D → B</td>
<td>C ≠ B</td>
</tr>
<tr>
<td>3</td>
<td>D</td>
<td>B → C → D</td>
<td>D = D，返回 true</td>
</tr>
</tbody>
</table>
<p>注意第 1 轮，fast 途中经过 B，但这一轮结束时它在 C。比较的是两者移动完成后的位置。第 3 轮相遇在 D，环入口却是 B。</p>
<h3>循环条件保护了哪两次读取？</h3>
<ul>
<li><code>fast</code> 为 null 时不能读 <code>fast.next</code>。空链表或偶数长度的无环链表会出现这种情况。</li>
<li><code>fast.next</code> 为 null 时不能再读它的 next。单节点或奇数长度的无环链表会出现这种情况。</li>
<li><code>fast.next.next</code> 可以等于 null。例如 <code>1 → 2 → null</code>，第一轮 slow 到 2，fast 到 null，下一轮条件不成立，返回 false。</li>
<li>两者从同一起点出发，快指针能走两步时，慢指针至少还能走一步。一定要先移动再比较，否则两个指针在起点就相等，连上面的两节点无环链表也会误判。</li>
</ul>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">var</span> hasCycle = <span class="hljs-keyword">function</span> (<span class="hljs-params">head</span>) {
  <span class="hljs-keyword">let</span> slow = head,
    fast = head;

  <span class="hljs-keyword">while</span> (fast &amp;&amp; fast.<span class="hljs-property">next</span>) {
    slow = slow.<span class="hljs-property">next</span>;
    fast = fast.<span class="hljs-property">next</span>.<span class="hljs-property">next</span>;

    <span class="hljs-keyword">if</span> (slow === fast) <span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>;
  }

  <span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>;
};
</code></pre>
</div><h3>有环时为什么仍是 O(n)？</h3>
<p>设进入环前有 a 个节点，环长 b，能到达的不同节点数 n = a + b。</p>
<ol>
<li>slow 走 a 轮到达入口，此时 fast 也在环内。</li>
<li>从 fast 沿前进方向数到 slow，假设还差 2 步。下一轮 fast 走 2 步，slow 走 1 步，还差 1 步。再一轮就相遇。相对距离每轮恰好减 1，不会从正数直接跳过 0。</li>
<li>两者都在环内后，最多再走 b 轮。即使从同一个环内节点起步，移动后才判断，绕一圈也能追上。总轮数至多 a + b，每轮只做常数次操作。</li>
</ol>
<p>无环时 fast 最多走完 n 个节点。有环和无环的最坏时间都是 O(n)，只用两个指针，辅助空间 O(1)。</p>
<h3>追问：快指针每轮走三步，还能保证相遇吗？</h3>
<p><strong>从同一个 head 同时出发，可以。</strong> 此时每轮多走两步，不能直接套用上面的逐步追赶证明。</p>
<p>第 k 轮结束，slow 走了 k 步，fast 走了 3k 步。只要 k ≥ a，二者都已入环，距入口的步数分别为 k − a 和 3k − a。二者相差 2k 步。这个差是 b 的整数倍，就落在环上同一位置。</p>
<p>让 k 取 b 的正整数倍，且 k ≥ a，就一定满足条件。例如 a = 1、b = 4，第 2 轮两者走了 2 步和 6 步，相差 4，正好一圈。取 k = 4 也成立，所以这种取法能证明一定相遇，不一定给出第一次相遇的轮次。</p>
<p>如果改成从环上任意两个位置出发，结论就可能改变。长为 4 的环中，若一开始相差 1 步，每轮相对移动 2 步，间距只会在 1 和 3 之间切换。面试推荐一步和两步，证明简单，判空也更直接。</p>
`,solution:``}];export{e as default};