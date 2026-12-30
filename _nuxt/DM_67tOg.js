var e=[{heading:`先画时间线`,anchor:`part-9234a54a90`,html:`<p>输入框在第 0、80、180 毫秒触发三次输入。如果等待时间为 300 毫秒，前两个任务都会被取消，第三个任务最早约在第 480 毫秒执行。</p>
`,solution:``},{heading:`尾沿触发`,anchor:`part-5499186c8a`,html:`<p>把定时器放在闭包里，每次调用先清除上一次的任务。普通函数接收本次调用的 this，箭头函数保留这个值。</p>
<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">function</span> <span class="hljs-title function_">debounce</span>(<span class="hljs-params">fn, wait</span>) {
  <span class="hljs-keyword">let</span> timer
  <span class="hljs-keyword">return</span> <span class="hljs-keyword">function</span> (<span class="hljs-params">...args</span>) {
    <span class="hljs-built_in">clearTimeout</span>(timer)
    timer = <span class="hljs-built_in">setTimeout</span>(<span class="hljs-function">() =&gt;</span> fn.<span class="hljs-title function_">apply</span>(<span class="hljs-variable language_">this</span>, args), wait)
  }
}
</code></pre>
</div>`,solution:``},{heading:`使用边界`,anchor:`part-b59c77baa8`,html:`<p>防抖只能减少发起请求的次数。已经发出的旧请求仍可能晚于新请求返回，更新界面前还需要判断结果是否过期。</p>
`,solution:``},{heading:`自测`,anchor:`part-135da346e5`,html:`<p>如果每次输入时都重新创建 debounce 函数会怎样？</p>
`,solution:`<p>每个闭包各自保存定时器，无法取消上一次输入安排的任务。</p>
`}];export{e as default};