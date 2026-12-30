var e=[{heading:`定义状态`,anchor:`part-9578b0003a`,html:`<p>设 dp[i] 表示前 i 间房能取得的最大总额。放弃当前房间就沿用前一项，选择它就只能加上前 i − 2 间的最优值。</p>
`,solution:``},{heading:`V1 一维数组`,anchor:`part-3c8c7010dd`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} nums 每间房屋的金额
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 不选相邻房屋时的最大金额总和
 */</span>
<span class="hljs-keyword">var</span> rob = <span class="hljs-keyword">function</span> (<span class="hljs-params">nums</span>) {
  <span class="hljs-keyword">const</span> dp = [<span class="hljs-number">0</span>, nums[<span class="hljs-number">0</span>]];

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">2</span>; i &lt;= nums.<span class="hljs-property">length</span>; i++) {
    dp[i] = <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">max</span>(dp[i - <span class="hljs-number">1</span>], dp[i - <span class="hljs-number">2</span>] + nums[i - <span class="hljs-number">1</span>]);
  }

  <span class="hljs-keyword">return</span> dp[nums.<span class="hljs-property">length</span>];
};
</code></pre>
</div>`,solution:``},{heading:`V2 滚动变量`,anchor:`part-579b46eeeb`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} nums 每间房屋的金额
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 不选相邻房屋时的最大金额总和
 */</span>
<span class="hljs-keyword">var</span> rob = <span class="hljs-keyword">function</span> (<span class="hljs-params">nums</span>) {
  <span class="hljs-keyword">let</span> prev = <span class="hljs-number">0</span>,
    current = nums[<span class="hljs-number">0</span>];

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">2</span>; i &lt;= nums.<span class="hljs-property">length</span>; i++) {
    [prev, current] = [current, <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">max</span>(current, prev + nums[i - <span class="hljs-number">1</span>])];
  }

  <span class="hljs-keyword">return</span> current;
};
</code></pre>
</div><p>进入第 i 轮时，prev 保存 dp[i-2]，current 保存 dp[i-1]。解构赋值先计算右侧的两个值，因此计算新收益时还能读到旧 prev。只有一间时，两版都直接返回初始金额。</p>
<p>两版时间均为 O(n)。面试首选 V1，辅助空间 O(n)，方便解释和还原方案。只求金额时可以改用 V2，辅助空间 O(1)。</p>
`,solution:``},{heading:`如何还原一种最优方案？`,anchor:`part-e62bd50e13`,html:`<p>从 i = n 开始。若 dp[i] 等于 dp[i-1]，可以跳过第 i 间，向前退一间。若严格大于，则记录第 i 间，向前退两间。到 i ≤ 0 时结束。</p>
<p>示例中 dp 为 [0, 2, 7, 11, 11, 12]。依次选第 5、3、1 间，逆序得到 [1, 3, 5]。金额相等时也可能有多个最优方案。</p>
`,solution:``},{heading:`自测`,anchor:`part-135da346e5`,html:`<p>如果只关心最大总额，必须保留整张表吗？</p>
`,solution:`<p>只用维护前两个状态即可。需要回溯选了哪些房间时，保留表会更直观。</p>
`}];export{e as default};