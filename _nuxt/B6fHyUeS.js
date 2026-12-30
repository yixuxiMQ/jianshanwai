var e=[{heading:`先预测时间线`,anchor:`part-bddfce4eb4`,html:`<p>等待时间设为 100 毫秒，在 0、30、80 毫秒分别触发。下面的实现让第一次事件启动定时器，等待期间忽略后两次。定时器执行时读取第一次调用的参数。这与不断重设计时起点的防抖不同。</p>
`,solution:``},{heading:`用开关隔开两次执行`,anchor:`part-1a81f8b4b2`,html:`<div class="snippet"><div class="flex"><span>JavaScript</span><button type="button" aria-live="polite">复制</button></div><pre><code class="language-js"><span class="hljs-keyword">function</span> <span class="hljs-title function_">throttle</span>(<span class="hljs-params">fn, delay = <span class="hljs-number">1000</span></span>) {
  <span class="hljs-keyword">let</span> run = <span class="hljs-literal">true</span>;
  <span class="hljs-keyword">return</span> <span class="hljs-keyword">function</span> (<span class="hljs-params"></span>) {
    <span class="hljs-keyword">if</span> (!run) {
      <span class="hljs-keyword">return</span>
    }
    run = <span class="hljs-literal">false</span>;
    <span class="hljs-built_in">setTimeout</span>(<span class="hljs-function">() =&gt;</span> {
      fn.<span class="hljs-title function_">apply</span>(<span class="hljs-variable language_">this</span>, <span class="hljs-variable language_">arguments</span>);
      run = <span class="hljs-literal">true</span>;
    }, delay);
  }
}
</code></pre>
</div>`,solution:``},{heading:`异常与恢复`,anchor:`part-90289c51d9`,html:`<p>原练习在回调之后才恢复开关。如果回调抛出异常，后续事件就会一直被忽略。可把调用放入 try 块，在 finally 中恢复开关。</p>
`,solution:``},{heading:`自测`,anchor:`part-135da346e5`,html:`<p>持续移动鼠标时，页面一定显示最后一次事件的坐标吗？</p>
`,solution:`<p>不一定。落在等待期内的最后一次事件会被忽略。若要保留它，需要在每次事件到来时更新待处理的参数。</p>
`}];export{e as default};