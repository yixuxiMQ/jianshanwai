var e=[{heading:`从枚举到双指针`,anchor:`part-45be67da7e`,html:`<p>任选两个下标 <code>left &lt; right</code>。宽度是坐标差，不用加 1。水面超过短边就会溢出，中间的线不影响所选容器的容量。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">const</span> high = <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">min</span>(height[left], height[right]);
<span class="hljs-keyword">const</span> width = right - left;
<span class="hljs-keyword">const</span> area = high * width;
</code></pre>
</div><p>枚举所有配对需要算 n(n − 1)/2 次。10 万条线就有近 50 亿对。想减少计算，先问自己，<strong>固定某条边，有没有可能一次就算出它能装的最大水量？</strong></p>
<h3>为什么可以丢掉短边</h3>
<p>先取最远的两端。假设左边高 1，右边高 7，间距为 8，容量就是 8。即使把右端换成一条高 100 的内侧线，左边仍然只能挡住 1，宽度至多为 7。所有保留这个左端的剩余配对都可以跳过。</p>
<p>推广到任意一轮，若左高不超过右高，对任何内部下标 k 都有</p>
<div class="snippet"><div class="flex"><span>示例</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-text">容量(left, k) = min(height[left], height[k]) × (k - left)
              ≤ height[left] × (k - left)
              ≤ height[left] × (right - left)
              = 容量(left, right)
</code></pre>
</div><p>第一步限制水位，第二步限制宽度。先把当前容量计入最大值，再移动左端，就不会丢失更大的答案。右边较矮时同理。每轮都能排除一个端点，直到不足两条线。</p>
<h3>等高时双移会漏掉什么</h3>
<p>用 <code>[6, 100, 100, 6]</code> 验证。先算下标 (0, 3)，容量为 18。</p>
<table>
<thead>
<tr>
<th>配对</th>
<th style="text-align:right">最大容量</th>
<th>处理</th>
</tr>
</thead>
<tbody>
<tr>
<td>保留左边的 6，换右边，即 (0, 1)、(0, 2)</td>
<td style="text-align:right">12</td>
<td>可以跳过</td>
</tr>
<tr>
<td>保留右边的 6，换左边，即 (1, 3)、(2, 3)</td>
<td style="text-align:right">12</td>
<td>可以跳过</td>
</tr>
<tr>
<td>两端都换，即 (1, 2)</td>
<td style="text-align:right">100</td>
<td>双移后恰好检查这一对</td>
</tr>
</tbody>
</table>
<p>等高时两个端点都符合短边的证明。只求最大容量时可以同时移动。V1 选择只移动右端，也正确，无需为这个分支再写一版。</p>
`,solution:``},{heading:`最终实现`,anchor:`part-156e2fecf0`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} height 每条垂线的高度
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 容器可以储存的最大水量
 */</span>
<span class="hljs-keyword">var</span> maxArea = <span class="hljs-keyword">function</span> (<span class="hljs-params">height</span>) {
  <span class="hljs-keyword">let</span> max = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">let</span> left = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">let</span> right = height.<span class="hljs-property">length</span> - <span class="hljs-number">1</span>;

  <span class="hljs-keyword">while</span> (left &lt; right) {
    <span class="hljs-keyword">const</span> high = <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">min</span>(height[left], height[right]);
    <span class="hljs-keyword">const</span> width = right - left;
    max = <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">max</span>(max, high * width);
    <span class="hljs-keyword">if</span> (height[left] &gt;= height[right]) {
      right--;
    } <span class="hljs-keyword">else</span> {
      left++;
    }
  }

  <span class="hljs-keyword">return</span> max;
};

<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">maxArea</span>([<span class="hljs-number">1</span>, <span class="hljs-number">8</span>, <span class="hljs-number">6</span>, <span class="hljs-number">2</span>, <span class="hljs-number">5</span>, <span class="hljs-number">4</span>, <span class="hljs-number">8</span>, <span class="hljs-number">3</span>, <span class="hljs-number">7</span>])); <span class="hljs-comment">// 49</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">maxArea</span>([<span class="hljs-number">1</span>, <span class="hljs-number">1</span>])); <span class="hljs-comment">// 1</span>
</code></pre>
</div><p>时间 O(n)，额外空间 O(1)。每轮间距减 1，共 n − 1 轮。</p>
`,solution:``},{heading:`追问延伸 · 返回一对最优下标`,anchor:`part-e9d23438bf`,html:`<p>保留原来的移动规则。将循环前的 <code>max</code> 初始化为 -1，并声明 <code>maxLeft</code> 和 <code>maxRight</code>。用下面的判断替换更新最大值的那一行，循环结束返回 <code>[maxLeft, maxRight]</code>。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">const</span> area = high * width;
<span class="hljs-keyword">if</span> (area &gt; max) {
  max = area;
  maxLeft = left;
  maxRight = right;
}
</code></pre>
</div><p>若初值为 0 且下标尚未赋值，输入 <code>[0, 0]</code> 时严格大于永远不成立。初值设为 -1 就能记录第一对合法下标。只返回容量时原代码的初值 0 完全正确。</p>
`,solution:``}];export{e as default};