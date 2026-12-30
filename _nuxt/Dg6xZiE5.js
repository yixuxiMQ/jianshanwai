var e=[{heading:`解题过程`,anchor:`part-8a8e7486d2`,html:`<p>中心下标把数组分成三部分。以 <code>[1, 7, 3, 6, 5, 6]</code> 的下标 <code>3</code> 为例，左边是 <code>[1, 7, 3]</code>，中间是 <code>6</code>，右边是 <code>[5, 6]</code>。左右两边的和都是 <code>11</code>。从左往右依次检查，遇到的第一个合法下标就是题目要求的最左答案。</p>
<p>最直接的做法是每检查一个下标就重新算左右两边的和。但相邻下标之间只隔一个位置，没必要把走过的元素反复加起来。这道题可以先用前缀和写出左右两边，再看哪些信息值得保留。</p>
`,solution:``},{heading:`V1 用前缀和数组算左右两边`,anchor:`part-03ea28f613`,html:`<p>沿用上一题的定义，<code>prefix[i]</code> 是前 <code>i</code> 个元素的和。对于候选下标 <code>i</code>：</p>
<ul>
<li>左侧包含下标 <code>0</code> 到 <code>i - 1</code>，和为 <code>prefix[i]</code>。</li>
<li><code>prefix[i + 1]</code> 已经加上了 <code>nums[i]</code>。用总和 <code>prefix[n]</code> 减去它，剩下的就是右侧，也就是 <code>prefix[n] - prefix[i + 1]</code>。</li>
</ul>
<p>V1 初稿先用 <code>prefix[i + 1] - nums[i]</code> 算左侧。这个式子成立，定稿用等价的 <code>prefix[i]</code> 直接读取，含义更清楚。两端也能用同一套公式，<code>i = 0</code> 时左侧是 <code>prefix[0] = 0</code>，<code>i = n - 1</code> 时右侧是 <code>prefix[n] - prefix[n] = 0</code>。 V1 源码</p>
`,solution:``},{heading:`V2 只保留当前的左侧和`,anchor:`part-1995c49368`,html:`<p>把 V1 的右侧公式展开。因为 <code>prefix[i + 1] = prefix[i] + nums[i]</code>，所以：</p>
<div class="snippet"><div class="flex"><span>示例</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-text">总和 = 左侧和 + 当前元素 + 右侧和
右侧和 = 总和 - 当前元素 - 左侧和
</code></pre>
</div><p>第二遍扫描时，每轮只用到当前下标的左侧和。它从 <code>0</code> 开始，向右移一格就加上刚检查过的元素，因此可以用一个变量 <code>leftS</code> 保存它。</p>
<ol>
<li>第一遍遍历求总和 <code>s</code>。</li>
<li>第二遍遍历到 <code>i</code> 时，<code>leftS</code> 已经包括下标 <code>0</code> 到 <code>i - 1</code> 的元素。计算 <code>s - nums[i] - leftS</code> 得到右侧和。</li>
<li>两边相等就返回 <code>i</code>。否则执行 <code>leftS += nums[i]</code>，给检查下一个下标准备左侧和。</li>
<li>扫完整个数组还没找到就返回 <code>-1</code>。</li>
</ol>
<p><strong>先比较，再累加当前元素。</strong> 例如检查下标 <code>3</code> 时，左侧只有 <code>1 + 7 + 3 = 11</code>。如果先把当前的 <code>6</code> 加进去，就会用 <code>17</code> 参与比较，把中心元素也算进了左侧。V2 初稿在累加处将 <code>leftS</code> 写成了 <code>lefts</code>，触发了 <code>ReferenceError</code>。定稿已统一变量名。</p>
<h3>跟着样例走一遍</h3>
<p><code>nums = [1, 7, 3, 6, 5, 6]</code>，总和 <code>s = 28</code>。</p>
<table>
<thead>
<tr>
<th style="text-align:right"><code>i</code></th>
<th style="text-align:right">当前元素</th>
<th style="text-align:right">比较时的 <code>leftS</code></th>
<th style="text-align:right">右侧和 <code>28 - nums[i] - leftS</code></th>
<th>本轮结果</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align:right">0</td>
<td style="text-align:right">1</td>
<td style="text-align:right">0</td>
<td style="text-align:right">27</td>
<td>不相等，下一轮左侧和是 1</td>
</tr>
<tr>
<td style="text-align:right">1</td>
<td style="text-align:right">7</td>
<td style="text-align:right">1</td>
<td style="text-align:right">20</td>
<td>不相等，下一轮左侧和是 8</td>
</tr>
<tr>
<td style="text-align:right">2</td>
<td style="text-align:right">3</td>
<td style="text-align:right">8</td>
<td style="text-align:right">17</td>
<td>不相等，下一轮左侧和是 11</td>
</tr>
<tr>
<td style="text-align:right">3</td>
<td style="text-align:right">6</td>
<td style="text-align:right">11</td>
<td style="text-align:right">11</td>
<td>相等，返回下标 3</td>
</tr>
</tbody>
</table>
`,solution:``},{heading:`两版的时间与额外空间`,anchor:`part-c6927e3b3c`,html:`<table>
<thead>
<tr>
<th>版本</th>
<th>时间</th>
<th>额外空间</th>
<th>空间由什么决定</th>
</tr>
</thead>
<tbody>
<tr>
<td>V1</td>
<td><code>O(n)</code></td>
<td><code>O(n)</code></td>
<td><code>prefix</code> 留下了全部 <code>n + 1</code> 项前缀和。</td>
</tr>
<tr>
<td>V2</td>
<td><code>O(n)</code></td>
<td><code>O(1)</code></td>
<td>总和、左侧和、循环下标始终只需要固定几个位置。</td>
</tr>
</tbody>
</table>
<p>判断额外空间时，看运行中<strong>最多同时保存多少额外数据</strong>，以及它是否随输入规模增长。<code>leftS</code> 更新 <code>n</code> 次仍然只存一个数。长度固定为 2 的辅助数组也只占 <code>O(1)</code> 空间。输入本身的 <code>nums</code> 不计入这两版的额外空间。</p>
`,solution:``},{heading:`最终实现`,anchor:`part-156e2fecf0`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">number[]</span>} nums 输入的整数数组
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 最左侧的中心下标，无解时返回 -1
 */</span>
<span class="hljs-keyword">var</span> pivotIndex = <span class="hljs-keyword">function</span> (<span class="hljs-params">nums</span>) {
  <span class="hljs-keyword">let</span> s = <span class="hljs-number">0</span>;

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; nums.<span class="hljs-property">length</span>; i++) {
    s += nums[i];
  }

  <span class="hljs-comment">// 假设元素和为 s，假设中心坐标为 i，左侧元素和为 leftS</span>
  <span class="hljs-comment">// leftS = nums[0] + nums[1] + nums[2] + ... + nums[i-1]</span>
  <span class="hljs-comment">// 那么右侧元素和就是 s - nums[i] - leftS</span>
  <span class="hljs-comment">// 因为题目要求 左侧元素和 = 右侧元素和</span>
  <span class="hljs-comment">// 所以：leftS = s - nums[i] - leftS</span>
  <span class="hljs-comment">// 在遍历寻找中心坐标时，随着目标坐标的移动 累加左侧元素和</span>
  <span class="hljs-keyword">let</span> leftS = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> i = <span class="hljs-number">0</span>; i &lt; nums.<span class="hljs-property">length</span>; i++) {
    <span class="hljs-keyword">if</span> (leftS === s - nums[i] - leftS) {
      <span class="hljs-keyword">return</span> i;
    }
    leftS += nums[i];
  }
  <span class="hljs-keyword">return</span> -<span class="hljs-number">1</span>;
};

<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">pivotIndex</span>([<span class="hljs-number">1</span>, <span class="hljs-number">7</span>, <span class="hljs-number">3</span>, <span class="hljs-number">6</span>, <span class="hljs-number">5</span>, <span class="hljs-number">6</span>])); <span class="hljs-comment">// 预期 3</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">pivotIndex</span>([<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>])); <span class="hljs-comment">// 预期 -1</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">pivotIndex</span>([<span class="hljs-number">2</span>, <span class="hljs-number">1</span>, -<span class="hljs-number">1</span>])); <span class="hljs-comment">// 预期 0</span>
</code></pre>
</div>`,solution:``}];export{e as default};