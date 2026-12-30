var e=[{heading:`先走一遍`,anchor:`part-c8542c4459`,html:`<p>从左上角出发，只能向右或向下。第一步，右边是 1，下边是 2。</p>
<div class="snippet"><div class="flex"><span>示例</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-text">1   1   9
2   9   1
</code></pre>
</div>`,solution:``},{heading:`检查反例`,anchor:`part-d8dc99007e`,html:`<p>这张表其实没能推翻贪心。右、下、右的代价是 12，下、右、右是 13。两条路都要经过 9。要让第一步真正产生差异，需要给第二行一条绕开的路。</p>
`,solution:``},{heading:`再加一行`,anchor:`part-86fa78a9c3`,html:`<p>现在先向右至少要经过一个 9。先向下再沿底边走，只要 6。</p>
<div class="snippet"><div class="flex"><span>示例</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-text">1   1   9
2   9   1
1   1   1
</code></pre>
</div>`,solution:``},{heading:`回到问题`,anchor:`part-8a626f5a38`,html:`<p>只比较相邻两格，无法看到后续代价。换个方向想，记录走到每格时已经付出的最小代价，就能比较完整路径。</p>
`,solution:``}];export{e as default};