var e=[{heading:`从剩下的牌想到拿走的牌`,anchor:`part-cec5fe4c98`,html:`<p>先用一组牌看清两种解法。对 <code>[1,2,3,4,5,6,1]</code> 取 3 张，如果先左后右再左，和先取左边两张再取右边一张，最后拿到的都是左端的 1、2 和右端的 1。<strong>只要确定左右各取几张，得分就确定了。</strong></p>
<h3>V1 固定剩余区间的长度</h3>
<p>每次只从两端拿，剩下的牌始终连在一起。设左边取了 x 张，那么右边取了 k - x 张，剩余区间从下标 x 开始，长度为 n - k。让 x 从 0 走到 k，恰好能枚举所有这样的区间。</p>
<p>示例中总和是 22，留下 4 张。按剩余区间从左到右移动，得到下表。</p>
<table>
<thead>
<tr>
<th>左取 / 右取</th>
<th>剩下的牌</th>
<th style="text-align:right">窗口和</th>
<th style="text-align:right">取牌得分</th>
</tr>
</thead>
<tbody>
<tr>
<td>0 / 3</td>
<td>1、2、3、4</td>
<td style="text-align:right">10</td>
<td style="text-align:right">12</td>
</tr>
<tr>
<td>1 / 2</td>
<td>2、3、4、5</td>
<td style="text-align:right">14</td>
<td style="text-align:right">8</td>
</tr>
<tr>
<td>2 / 1</td>
<td>3、4、5、6</td>
<td style="text-align:right">18</td>
<td style="text-align:right">4</td>
</tr>
<tr>
<td>3 / 0</td>
<td>4、5、6、1</td>
<td style="text-align:right">16</td>
<td style="text-align:right">6</td>
</tr>
</tbody>
</table>
<p>总和固定，最小窗口和为 10，所以最多拿到 22 - 10 = 12 分。</p>
<ol>
<li>求总和。若 k 等于 n，直接返回总和，避免把空窗口当成非空窗口处理。</li>
<li>每轮加入右端。窗口不足 n - k 张时，继续向右扩展。</li>
<li>凑齐后先记录最小和，再移出左端一张。下一轮只会补进一张，所以每轮最多移出一次。第一轮记下 10，减去 1，下一轮加上 5 就得到 14。</li>
<li>返回总和减最小和。走到这一步一定有至少一个完整窗口，最终版已去掉对 Infinity 的重复判断。</li>
</ol>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} cardPoints 按排列顺序给出的每张卡牌的点数
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number</span>} k 必须拿取的卡牌数量
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 可以获得的最大点数
 */</span>
<span class="hljs-keyword">var</span> maxScore = <span class="hljs-keyword">function</span> (<span class="hljs-params">cardPoints, k</span>) {
  <span class="hljs-keyword">const</span> len = cardPoints.<span class="hljs-property">length</span>;
  <span class="hljs-keyword">let</span> min = <span class="hljs-title class_">Infinity</span>,
    totalSum = <span class="hljs-number">0</span>,
    sum = <span class="hljs-number">0</span>,
    left = <span class="hljs-number">0</span>;

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; len; i++) {
    totalSum += cardPoints[i];
  }

  <span class="hljs-keyword">if</span> (len === k) {
    <span class="hljs-keyword">return</span> totalSum;
  }

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> right = <span class="hljs-number">0</span>; right &lt; len; right++) {
    sum += cardPoints[right];
    <span class="hljs-keyword">if</span> (right - left + <span class="hljs-number">1</span> &lt; len - k) {
      <span class="hljs-keyword">continue</span>;
    }

    min = <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">min</span>(min, sum);
    sum -= cardPoints[left];
    left++;
  }

  <span class="hljs-keyword">return</span> totalSum - min;
};
</code></pre>
</div><h3>V2 为什么可以只看两端</h3>
<p>V1 能通过题目，但十万张牌只取三张时，求总和仍然要读十万张。此时只有最左三张和最右三张可能入选。直接从全取左边开始，每轮用一张右边的牌替换左边的一张，就能复用上轮得分。</p>
<p><strong>先想清楚 i 表示什么。</strong> 进入第 i 轮时，右边已经取了 i 张，左边取了 k - i 张。左边选中的下标从 0 到 k - i - 1，所以移出 <code>k - 1 - i</code>。右边已经取了从 n - i 到 n - 1 的牌，紧挨着它们的下一张在 <code>n - 1 - i</code>。换完后右边才是 i + 1 张。</p>
<table>
<thead>
<tr>
<th>i</th>
<th>换完后左取 / 右取</th>
<th>移出下标及点数</th>
<th>加入下标及点数</th>
<th>当前和</th>
<th style="text-align:right">最大和</th>
</tr>
</thead>
<tbody>
<tr>
<td>初始化</td>
<td>3 / 0</td>
<td>—</td>
<td>—</td>
<td>1 + 2 + 3 = 6</td>
<td style="text-align:right">6</td>
</tr>
<tr>
<td>0</td>
<td>2 / 1</td>
<td>2 → 3</td>
<td>6 → 1</td>
<td>6 - 3 + 1 = 4</td>
<td style="text-align:right">6</td>
</tr>
<tr>
<td>1</td>
<td>1 / 2</td>
<td>1 → 2</td>
<td>5 → 6</td>
<td>4 - 2 + 6 = 8</td>
<td style="text-align:right">8</td>
</tr>
<tr>
<td>2</td>
<td>0 / 3</td>
<td>0 → 1</td>
<td>4 → 5</td>
<td>8 - 1 + 5 = 12</td>
<td style="text-align:right">12</td>
</tr>
</tbody>
</table>
<p>对照 V1 的表，四种得分恰好倒序出现。初始化覆盖全左，循环 k 次覆盖右侧取 1 到 k 张。用第一种合法得分初始化 max，也适用于允许负分的扩展题。若 k 等于 n，每次移出和加入的下标相同，无需特判。</p>
<h3>面试推荐代码</h3>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} cardPoints 按排列顺序给出的每张卡牌的点数
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number</span>} k 必须拿取的卡牌数量
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 可以获得的最大点数
 */</span>
<span class="hljs-keyword">var</span> maxScore = <span class="hljs-keyword">function</span> (<span class="hljs-params">cardPoints, k</span>) {
  <span class="hljs-keyword">let</span> sum = <span class="hljs-number">0</span>;

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; k; i++) {
    sum += cardPoints[i];
  }
  <span class="hljs-keyword">let</span> max = sum;

  <span class="hljs-comment">// 从右侧取的数量</span>
  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; k; i++) {
    <span class="hljs-keyword">const</span> deleteIndex = k - <span class="hljs-number">1</span> - i;
    <span class="hljs-keyword">const</span> addIndex = cardPoints.<span class="hljs-property">length</span> - <span class="hljs-number">1</span> - i;
    sum = sum - cardPoints[deleteIndex] + cardPoints[addIndex];
    max = <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">max</span>(max, sum);
  }

  <span class="hljs-keyword">return</span> max;
};
</code></pre>
</div><h3>复杂度与验证</h3>
<table>
<thead>
<tr>
<th>版本</th>
<th>时间</th>
<th>额外空间</th>
<th>原因</th>
</tr>
</thead>
<tbody>
<tr>
<td>V1</td>
<td>O(n)</td>
<td>O(1)</td>
<td>求总和、滑动固定窗口各扫描一次</td>
</tr>
<tr>
<td>V2</td>
<td>O(k)</td>
<td>O(1)</td>
<td>初始化累加 k 次，随后换牌 k 次</td>
</tr>
</tbody>
</table>
<p>当 k 远小于 n 时，V2 访问的牌更少。若 k 等于 n，两版都为线性时间，V1 求和后即可返回。</p>
`,solution:``}];export{e as default};