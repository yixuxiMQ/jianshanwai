var e=[{heading:`解题过程`,anchor:`part-8a8e7486d2`,html:`<p>题目要的是一段连续的字符。可以先从枚举想起，选定一个起点，不断向右加字符，第一次遇到重复就停。换一个起点再试，又会检查很多已经看过的字符。</p>
<p>试着换个问法。每次读到一个新字符，<strong>以它结尾的最长无重复子串从哪里开始？</strong> 假设上轮窗口是 <code>&quot;pw&quot;</code>，这轮读到第二个 <code>w</code>。要保留新的 <code>w</code>，左端就要越过旧的 <code>w</code>。只删 <code>p</code> 还不够，因为窗口里仍然有两个 <code>w</code>。可以确定的是，任何从旧 <code>w</code> 或更早的位置开始、以新 <code>w</code> 结尾的子串，都会包含这两个 <code>w</code>。以后右端再往右扩，这两个 <code>w</code> 也仍会留在那些子串里，所以左端不必退回去。</p>
<p>由此得到可变窗口的规则。右端每轮处理一个新字符，发生重复时才向右移动左端，并且只移到重复解除为止。这样留下的就是该右端能得到的最长合法窗口。比较每轮的长度即可得到全局最大值。</p>
`,solution:``},{heading:`从 V1 到 V2`,anchor:`part-6d6abb7923`,html:`<table>
<thead>
<tr>
<th>版本</th>
<th>怎么找重复并缩窗</th>
<th>为什么继续改</th>
</tr>
</thead>
<tbody>
<tr>
<td>V1</td>
<td>用字符串 <code>str</code> 存窗口。追加右端字符后，从头找它第一次出现的位置。如果这个位置比末尾早，就用 <code>slice(index + 1)</code> 越过旧字符。</td>
<td>思路正确。初稿在发现重复后又查找了一次，随后复用了第一次得到的下标。但每轮仍要在 <code>str</code> 中逐个比较字符，遇到重复还要切出新的子串。</td>
</tr>
<tr>
<td>V2</td>
<td>用左右下标表示窗口，通过 <code>Set</code> 查询新字符是否已经在窗内。每移出一个左端字符，就从集合里删掉它。</td>
<td>原字符串可以直接通过 <code>s[left]</code> 和 <code>s[right]</code> 读取。窗内成员交给集合维护，省去了逐轮扫描字符串和截取子串。</td>
</tr>
</tbody>
</table>
<p>V1 在缩窗分支直接 <code>continue</code> 也成立。发生重复时，至少要删除一个旧字符，再加上新字符，所以缩完的窗口长度最多等于上一轮已经比较过的长度。V2 在每轮末尾统一更新 <code>max</code>，更容易看清更新答案的时机。</p>
`,solution:``},{heading:`V2 每一步怎么做`,anchor:`part-fcaa3669c6`,html:`<ol>
<li>初始化 <code>left = 0</code>、<code>max = 0</code> 和一个空的 <code>charSet</code>。每轮开始时，集合里的字符对应下标 <code>left</code> 到 <code>right - 1</code> 的窗口，窗口内没有重复。空字符串直接返回初始值 <code>0</code>。</li>
<li>用 <code>charSet.has(s[right])</code> 检查新字符。如果已经存在，就执行 <code>charSet.delete(s[left])</code> 和 <code>left++</code>，直到集合中没有这个字符。要用 <code>while</code>，因为第一个移出的字符可能还没到重复位置。</li>
<li>执行 <code>charSet.add(s[right])</code>。先处理重复，再加入新字符，集合中的每个字符才能和当前窗口里的一个位置对应上。</li>
<li>此时窗口两端都是有效位置，长度为 <code>right - left + 1</code>，用它更新 <code>max</code>。</li>
</ol>
<p><code>const charSet</code> 固定的是变量绑定。整个循环一直使用同一个集合，<code>add</code> 和 <code>delete</code> 仍然可以更新它的内容。</p>
<h3>跟着样例走一遍</h3>
<p><code>s = &quot;pwwkew&quot;</code>。</p>
<table>
<thead>
<tr>
<th style="text-align:right"><code>right</code></th>
<th>新字符</th>
<th>从左边移出的字符</th>
<th>加入后的窗口</th>
<th style="text-align:right">当前最大长度</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align:right">0</td>
<td><code>p</code></td>
<td>—</td>
<td><code>&quot;p&quot;</code></td>
<td style="text-align:right">1</td>
</tr>
<tr>
<td style="text-align:right">1</td>
<td><code>w</code></td>
<td>—</td>
<td><code>&quot;pw&quot;</code></td>
<td style="text-align:right">2</td>
</tr>
<tr>
<td style="text-align:right">2</td>
<td><code>w</code></td>
<td><code>p</code>、旧的 <code>w</code></td>
<td><code>&quot;w&quot;</code></td>
<td style="text-align:right">2</td>
</tr>
<tr>
<td style="text-align:right">3</td>
<td><code>k</code></td>
<td>—</td>
<td><code>&quot;wk&quot;</code></td>
<td style="text-align:right">2</td>
</tr>
<tr>
<td style="text-align:right">4</td>
<td><code>e</code></td>
<td>—</td>
<td><code>&quot;wke&quot;</code></td>
<td style="text-align:right">3</td>
</tr>
<tr>
<td style="text-align:right">5</td>
<td><code>w</code></td>
<td>旧的 <code>w</code></td>
<td><code>&quot;kew&quot;</code></td>
<td style="text-align:right">3</td>
</tr>
</tbody>
</table>
<p>第 3 轮移出 <code>p</code> 后，集合里还有 <code>w</code>，所以左端必须再移动一次。最后一轮左端恰好指着旧 <code>w</code>，只移一次就够。两轮执行的是同一个 <code>while</code> 条件。</p>
`,solution:``},{heading:`最终实现`,anchor:`part-156e2fecf0`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-comment">/**
 * <span class="hljs-doctag">@param</span> {<span class="hljs-type">string</span>} s 输入字符串
 * <span class="hljs-doctag">@return</span> {<span class="hljs-type">number</span>} 无重复字符的最长连续子串的长度
 */</span>
<span class="hljs-keyword">var</span> lengthOfLongestSubstring = <span class="hljs-keyword">function</span> (<span class="hljs-params">s</span>) {
  <span class="hljs-keyword">let</span> max = <span class="hljs-number">0</span>;
  <span class="hljs-keyword">const</span> charSet = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Set</span>();
  <span class="hljs-keyword">let</span> left = <span class="hljs-number">0</span>;

  <span class="hljs-keyword">for</span> (<span class="hljs-keyword">let</span> right = <span class="hljs-number">0</span>; right &lt; s.<span class="hljs-property">length</span>; right++) {
    <span class="hljs-keyword">while</span> (charSet.<span class="hljs-title function_">has</span>(s[right])) {
      charSet.<span class="hljs-title function_">delete</span>(s[left]);
      left++;
    }
    charSet.<span class="hljs-title function_">add</span>(s[right]);
    max = <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">max</span>(max, right - left + <span class="hljs-number">1</span>);
  }

  <span class="hljs-keyword">return</span> max;
};

<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">lengthOfLongestSubstring</span>(<span class="hljs-string">&quot;baaabca&quot;</span>)); <span class="hljs-comment">//3</span>

<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">lengthOfLongestSubstring</span>(<span class="hljs-string">&quot;cdcda&quot;</span>)); <span class="hljs-comment">//3</span>

<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">lengthOfLongestSubstring</span>(<span class="hljs-string">&quot;ccbbcc&quot;</span>)); <span class="hljs-comment">//2</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">lengthOfLongestSubstring</span>(<span class="hljs-string">&quot;bbba&quot;</span>)); <span class="hljs-comment">//2</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">lengthOfLongestSubstring</span>(<span class="hljs-string">&quot;abcabcbb&quot;</span>)); <span class="hljs-comment">// 预期：3</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">lengthOfLongestSubstring</span>(<span class="hljs-string">&quot;bbbbb&quot;</span>)); <span class="hljs-comment">// 预期：1</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">lengthOfLongestSubstring</span>(<span class="hljs-string">&quot;pwwkew&quot;</span>)); <span class="hljs-comment">// 预期：3</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">lengthOfLongestSubstring</span>(<span class="hljs-string">&quot;&quot;</span>)); <span class="hljs-comment">// 预期：0</span>
</code></pre>
</div><p>设 <code>n</code> 为字符串长度，<code>w</code> 为最长无重复子串的长度。按集合查询、插入和删除平均为 <code>O(1)</code> 计，每个位置最多进窗和出窗各一次，总时间为 <code>O(n)</code>，额外空间为 <code>O(w)</code>。</p>
`,solution:``}];export{e as default};