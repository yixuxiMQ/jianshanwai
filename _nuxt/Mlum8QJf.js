var e=[{heading:`为什么累加正差价就是最大利润？`,anchor:`part-13a00e50cf`,html:`<p>以 [2, 6, 3, 8, 5, 9] 为例，逐日差价为 [+4, −3, +5, −3, +4]。从头持有到尾赚 9 − 2 = 7。把全部差价加起来也是 7，因为中间各天的价格都出现一次正号、一次负号，恰好抵消。</p>
<ol>
<li><strong>上限</strong>。任意一笔交易都能这样拆开。最多持有一股，每段相邻两天的涨幅最多赚一次。去掉负差价，任何交易方案的总利润都不会超过 4 + 5 + 4 = 13。</li>
<li><strong>能达到</strong>。按 2 买 6 卖、3 买 8 卖、5 买 9 卖，恰好赚 13。一般情况下，每段连续上涨都能合并为一笔交易，跌价期间空仓。题目没有手续费、冷冻期和交易次数限制，因此这些收益能同时拿到。</li>
</ol>
`,solution:``},{heading:`V1 贪心`,anchor:`part-93921e6f86`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} prices 每天的股价
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 多次交易可获得的最大总利润
 */</span>
<span class="hljs-keyword">var</span> maxProfit = <span class="hljs-keyword">function</span> (<span class="hljs-params">prices</span>) {
  <span class="hljs-keyword">let</span> sum = <span class="hljs-number">0</span>;

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">1</span>; i &lt; prices.<span class="hljs-property">length</span>; i++) {
    sum += <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">max</span>(<span class="hljs-number">0</span>, prices[i] - prices[i - <span class="hljs-number">1</span>]);
  }

  <span class="hljs-keyword">return</span> sum;
};
</code></pre>
</div><p>从下标 1 开始比较相邻价格。Math.max 的另一个参数固定为 0，所以下跌不会扣减利润。只有一天时循环不执行。时间 O(n)，辅助空间 O(1)，不修改输入。</p>
`,solution:``}];export{e as default};