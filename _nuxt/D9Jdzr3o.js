var e={"data-types":`先说结论 先明确要回答的问题。想知道值能不能直接当函数调用时，常用 typeof value === &quot;function&quot; 初筛，但 class 也会通过，直接调用仍会报错。判断数组用 Array.isArray，判断空值可以直接比较 null 和 undefined。
  对照类型标签与实际数组 JavaScript复制// 练习用的类型标签，适用于普通内置值。返回字符串，方便比较和测试。
function dataTypes(data) {
  return Object.prototype.toString.call(data).slice(8, -1).toLowerCase();
}

// 需要区分基本值和包装对象时，保留 typeof 提供的信息。
function type(value) {
  if (value === null) return &quot;null&quot;;
  if (typeof value !== &quot;object&quot;) return typeof value;

  const tag = dataTypes(value);
  if ([&quot;string&quot;, &quot;number&quot;, &quot;boolean&quot;, &quot;symbol&quot;, &quot;bigint&quot;].includes(tag)) {
    return tag + &quot; object&quot;;
  }
  return tag;
}

for (const value of [
  &quot;string&quot;, 123, true, undefined, null, Symbol(), 1231231231231231n,
  () => {}, [], {}, new Date(0), /s/, new Map(), new Set(),
  new String(&quot;abc&quot;), new Number(0), new Boolean(false),
]) {
  console.log(dataTypes(value), type(value));
}

console.log(type({ [Symbol.toStringTag]: &quot;Array&quot; })); // &quot;array&quot; 标签可以伪装
console.log(Array.isArray({ [Symbol.toStringTag]: &quot;Array&quot; })); // false

  同一个值为什么有不同答案 


值
typeof
dataTypes 的标签
type 的分类




null
object
null
null


[]
object
array
array


Array
function
function
function


&quot;abc&quot;
string
string
string


new String(&quot;abc&quot;)
object
string
string object


new Date(0)
object
date
date



表中结果都是字符串。旧版把 null 本身和类型名混在一起返回，又只列出五种对象标签，碰到 Date 或 RegExp 会得到 undefined。新版先用 Object.prototype.toString.call(value) 取标签，例如 [object Date]，再用 slice(8, -1) 去掉前后固定部分，转成小写。需要区分基本值和显式包装对象时，再结合 typeof。
  面试回答与追问 为什么字符串能调用 substring？ 读取基本值的属性时，可以按临时包装对象的模型理解原型查找。执行 &quot;abc&quot;.substring(0, 2) 得到 &quot;ab&quot;，原来的字符串仍是基本值。这个模型不要求引擎真的分配对象并立刻销毁。显式创建的 Object(&quot;abc&quot;) 可以一直被变量引用。
为什么 new Boolean(false) 会进入 if 分支？ 对象本身为真。用 .valueOf() 取出内部布尔值才得到 false。练习中把开关配置写成包装对象会让条件判断出错。
标签能判断接口返回的是数组吗？ 自定义 Symbol.toStringTag 可以伪装标签。运行上面的类型判断示例，比较两个结果。还要注意 typeof null 的结果始终是字符串 &quot;object&quot;，不能据此断言值可读取属性。
 `,scope:`先说结论 读到一个变量，先找它属于哪一层作用域，再看执行到这一行时是否已经初始化。函数里的自由变量沿定义位置向外查找，调用位置的同名变量不会改变这条路径。



声明
本例中可见范围
执行声明前读取
重新赋值




var
所在函数内，可跨普通代码块
undefined
可以


let
所在块内
ReferenceError
可以


const
所在块内
ReferenceError
不可以



  对照声明与变量遮蔽 JavaScript复制function compareDeclarations() {
  console.log(x); // undefined
  var x = 5;
  console.log(x); // 5

  const name = &quot;外层&quot;;
  {
    try {
      console.log(name); // 已经找到内层绑定，但还没有初始化
    } catch (error) {
      console.log(error.name); // ReferenceError
    }
    let name = &quot;内层&quot;;
    console.log(name); // 内层
  }
  console.log(name); // 外层

  const user = { score: 0 };
  user.score++;
  console.log(user.score); // 1
}

function compareLoops() {
  for (let i = 0; i < 3; i++) {
    let i = &quot;abc&quot;; // 循环体里的新绑定
    console.log(i); // 共三次
  }

  for (var i = 0; i < 3; i++) {
    var i = &quot;abc&quot;; // 给同一个变量重新赋值
    console.log(i); // 仅一次
  }
  console.log(i); // NaN
}

compareDeclarations();
compareLoops();

  最小示例与原理 在上面的声明示例中，外层 name 已有值，进入内层块时，内层 let 声明的绑定已经存在。初始化前访问它会触发暂时性死区，无法退回外层读取。面试时只说“let 没有提升”容易漏掉这一步。const 限制重新赋值，仍然能修改普通对象的属性。
同样写 i = &quot;abc&quot;，为什么一次打印三次，一次只打印一次？

用 let 时，循环体里的 let i 遮住循环头的 i。循环体打印 abc，循环头的 i 仍从 0 递增到 3。
用 var 时，两次声明共用一个绑定。第一次执行后 i 是字符串 abc，更新表达式 i++ 做数值转换得到 NaN。
下一次判断 NaN < 3 为 false，因此只打印一次 abc。

  保存函数再调用 JavaScript复制function F2() {
  const a = 10;
  return function () {
    console.log(a);
  };
}

function F3(f2) {
  const a = 20;
  console.log(f2()); // 先输出 10，再输出 undefined，因为 f2 没有 return
}

const f2 = F2();
F3(f2);

// 先保存回调，循环完成后再执行，排除定时器的影响。
const perIteration = [];
const shared = [];
for (let i = 0; i < 5; i++) {
  perIteration.push(() => i);
}
for (var i = 0; i < 5; i++) {
  shared.push(() => i);
}
console.log(perIteration.map((read) => read())); // [0, 1, 2, 3, 4]
console.log(shared.map((read) => read())); // [5, 5, 5, 5, 5]

  面试回答与追问 F3 中的 a 是 20，为什么 f2 打印 10？ f2 在 F2 中创建，保留了对 F2 中 a 的访问。随后外层 console.log 还会打印 undefined，因为 f2 没有返回值。
循环里注册按钮回调时，为什么可能全部拿到 5？ 练习中先把回调放进数组，循环结束再执行。var 版本共同读取循环结束后的 i，let 版本每轮都有独立的绑定。定时器只是把读取推迟了。
 `,proto:`从一个反例开始 下面的 son 没有执行过 Person 构造函数，但它的直接原型恰好就是 Person.prototype。
JavaScript复制class Person {}
const son = Object.create(Person.prototype)
son instanceof Person  // true

  先说结论 普通构造函数采用默认的 instanceof 判断时，从左侧对象的直接原型开始往上找。只要某一层与右侧构造函数的 prototype 是同一个对象，就返回 true。走到 null 仍没找到就返回 false。
  如何手写 
明确范围。练习版接受普通构造函数和 class。右侧非法时先处理错误，左侧为基本值时返回 false。
保存 Constructor.prototype，检查它是否为对象或函数。用 Object.getPrototypeOf(value) 取得第一层原型。
每次比较对象身份，没找到就继续取上一层原型。到 null 终止。时间 O(h)，额外空间 O(1)，h 为原型链长度。

  面试回答与追问 为什么不直接比较 constructor？ 示例给 cat 加了同名属性后，cat.constructor 已经改变，原型链却没变。constructor 可以被覆盖。若直接判断某对象是否位于原型链上，还可以用 Object.prototype.isPrototypeOf.call(proto, value)。
手写版能完全替代原生操作符吗？ 不能。原生允许自定义 Symbol.hasInstance，绑定函数也有特殊处理。例如 const Bound = Father.bind(null)，原生的 son instanceof Bound 为真，练习版检查 Bound.prototype 时会抛错。不要把这个简化版当成通用工具。
  手写核心循环 这里限定左侧为对象、右侧为普通构造函数。逐层比较引用是否相同。
JavaScript复制function inherits(value, Constructor) {
  let p = Object.getPrototypeOf(value)
  while (p !== null) {
    if (p === Constructor.prototype) return true
    p = Object.getPrototypeOf(p)
  }
  return false
}

  自测 如果给 son 添加同名 constructor 属性，默认判断会变化吗？
 不会。实例的直接原型依旧指向 Person.prototype。
`,keys:`先判断键是否存在 检查自有属性时，即使值为 undefined，键也可以存在。
JavaScript复制const data = { name: undefined }
Object.hasOwn(data, &quot;name&quot;) // true
Object.hasOwn(data, &quot;age&quot;)  // false

  先说结论 选择遍历方式前，先确定是否要读取继承属性、不可枚举属性和 Symbol 键。判断一个字段有没有传入时，读取值和检查键是否存在回答的是两个问题。
  用一个对象对比七种遍历方式 以一个含继承属性的对象为例。原型提供 a、b、c，实例有可枚举的 d、不可枚举的 e 和可枚举的 Symbol(f)。注意 b 的值是 Symbol，b 的键仍是字符串。



写法
本例结果
规则




Object.keys
d
自有、可枚举、字符串键


Object.values
ddd
同一组键对应的值


Object.entries
d 与 ddd 组成的键值对
同一组键和值


Object.getOwnPropertyNames
d、e
全部自有字符串键


Object.getOwnPropertySymbols
Symbol(f)
全部自有 Symbol 键


Reflect.ownKeys
d、e、Symbol(f)
全部自有键


for...in
d、a、b、c
自有和继承的可枚举字符串键



普通对象默认没有迭代器。示例里的 for...of 遍历的是 Object.values 返回的数组。
  面试回答与追问 表单增量更新时，字段值为 undefined 能否说明用户没传？ 不能。练习里 age 已经存在，值却是 undefined。用 Object.hasOwn 检查自有键。in 还会检查原型链。直接调用 obj.hasOwnProperty 可能遇到同名字段或没有原型的字典。
为什么 '1' 排在 '01' 前面？ 普通对象先按数值升序列出数组索引键，再按创建顺序列出其他字符串键，最后按创建顺序列出 Symbol 键。'01' 不符合数组索引的规范写法。Object.keys 只保留其中可枚举的字符串键。
  自测 for...in 可能读到原型上的属性吗？
 可以，它会遍历可枚举的字符串属性，包括继承来的属性。
`,copy:`从一道面试追问开始 已经用 toSorted 保留了原数组的顺序，为什么合并区间后原数组里的数字还会变？
JavaScript复制const intervals = [[2, 6], [1, 3]];
const sorted = intervals.toSorted(([a], [b]) => a - b);
const result = [sorted[0]];
const last = result[result.length - 1];

console.log(sorted === intervals);       // false
console.log(sorted[0] === intervals[1]); // true
console.log(last === intervals[1]);      // true

last[1] = 6;
console.log(result);    // [[1, 6]]
console.log(sorted);    // [[1, 6], [2, 6]]
console.log(intervals); // [[2, 6], [1, 6]]

按执行顺序画出来，修改前只有两份内层数组。
示例复制intervals[0] ────────────────→ [2, 6] ←── sorted[1]

intervals[1] ──┐
sorted[0] ─────┤
result[0] ─────┼─────────────→ [1, 3]
last ──────────┘


排序创建了新的外层数组。原来的第二段排到最前面，所以要比较 sorted[0] 和 intervals[1]。
result 也是新数组，但放进去的是 sorted[0] 已经指向的那一段。
取出 last 又多了一个名字。last[1] = 6 改动了它们共同指向的数组，沿任何一条箭头读取都会看到 6。

  赋值、浅拷贝和深拷贝怎么区分 对于下面这种由普通对象组成的数据，先看外层是否相同，再逐层检查要修改的对象。
JavaScript复制const original = { name: &quot;小明&quot;, info: { score: 80 } };
const alias = original;
const shallow = { ...original };
const deep = structuredClone(original);

console.log(alias === original);             // true
console.log(shallow === original);           // false
console.log(shallow.info === original.info); // true
console.log(deep.info === original.info);    // false

shallow.name = &quot;小红&quot;;
shallow.info.score = 90;
deep.info.score = 100;
console.log(original.name, original.info.score); // 小明 90




操作
外层
内层 info
对原数据的影响




赋值 alias = original
共享
共享
通过 alias 改属性，两层都可见


浅拷贝 { ...original }
新建
共享
改 name 独立，改 info.score 会传回原对象


深拷贝 structuredClone(original)
新建
新建
这里的两层修改都独立



常见的数组浅拷贝有 [...arr]、arr.slice() 和 arr.toSorted(...)。对象展开和 Object.assign({}, obj) 也只复制一层可枚举自有属性。若元素全是数字，一层复制就能让两边独立修改。
为什么换掉一项和修改一项表现不同
JavaScript复制const source = [[1, 3]];
const copy = [...source];
let item = copy[0];

item[1] = 6;       // 修改共享数组，source[0] 和 copy[0] 都变成 [1, 6]
item = [1, 8];     // 只让局部变量指向新数组
copy[0] = [1, 9];  // 只替换 copy 的第一个位置
console.log(source[0], copy[0], item); // [1, 6] [1, 9] [1, 8]

看等号左边。item 是局部变量，copy[0] 是新外层数组的一个位置，item[1] 则是内层数组的一个位置。const 只限制变量重新赋值，仍可以修改数组元素。
  回到 LC56，四种写法有什么区别 每次都从新的 [[2,6],[1,3]] 开始，先排序，再把第一段放入结果，最后把它的右端扩展到 6。



方案
排序
放入结果
合并后的原输入
改了什么




A
sort
push(interval)
[[1,6],[2,6]]
顺序和终点


B（本次 V1）
sort
push([start,end])
[[1,3],[2,6]]
只有顺序


C
toSorted
push(interval)
[[2,6],[1,6]]
只有终点


D
toSorted
push([start,end])
[[2,6],[1,3]]
两者都保留



可以直接运行这个实验。每次调用都重新创建输入，避免上一轮修改影响下一轮。
JavaScript复制function experiment(keepOrder, copyPair) {
  const intervals = [[2, 6], [1, 3]];
  const compare = ([a], [b]) => a - b;
  const sorted = keepOrder ? intervals.toSorted(compare) : intervals.sort(compare);
  const result = [];
  const interval = sorted[0];
  const [start, end] = interval;
  result.push(copyPair ? [start, end] : interval);
  const last = result[0];
  last[1] = Math.max(last[1], sorted[1][1]);
  return intervals;
}

console.log(experiment(false, false)); // A
console.log(experiment(false, true));  // B
console.log(experiment(true, false));  // C
console.log(experiment(true, true));   // D

要求完全保留输入时，选 D。 每次开始一个新区间才创建一对数字。解构读取了两个数字，真正创建新数组的是 [start, end]。如果区间还带有对象类型的备注，直接把备注放进新数组仍会共享它。
另一种办法是先用 intervals.map(([s, e]) => [s, e]) 复制全部区间，再对副本调用 sort。这种做法适合固定的两层数字数组。map(x => x) 仍会共享原区间，复制到哪一层取决于回调返回了什么。
  更复杂的数据怎么选 
只修改一条路径。把沿途会被写入的对象逐层复制，其他部分可以共享。比如 const next = { ...user, info: { ...user.info, score: 100 } }。
需要独立副本。数据类型支持时可以用 structuredClone，它支持 Date、Map、Set 和循环引用。函数无法直接克隆，自定义类实例也不能指望保留原型方法。
JSON 往返。只在数据符合 JSON 语义时考虑。对象里的 undefined 和函数会被省略，日期通常变成字符串，循环引用会报错。序列化再解析还会丢失原来的共享关系。

深拷贝之后，副本内部仍可以保留共享关系。下面两条路径在副本中仍指向同一份资料，但已经与原资料分离。
JavaScript复制const profile = { score: 80 };
const data = { a: profile, b: profile };
data.self = data;
const cloned = structuredClone(data);

console.log(cloned.a === profile); // false
console.log(cloned.a === cloned.b); // true
console.log(cloned.self === cloned); // true

  自测 如果直接对 b.tags 赋值一个新数组，a.tags 会变吗？
 不会。赋值改变的是 b 的属性指向，原数组没有被修改。
`,instance:`沿原型链逐层比较 对普通构造函数，从左侧对象的直接原型出发。比较的是对象身份，不是函数名，也不是可以被覆盖的 constructor 字段。
  普通构造函数的实现 JavaScript复制function myInstanceOf(value, Constructor) {
  if (typeof Constructor !== &quot;function&quot;) {
    throw new TypeError(&quot;右侧需要是函数&quot;);
  }
  if (value === null || (typeof value !== &quot;object&quot; && typeof value !== &quot;function&quot;)) {
    return false;
  }

  const target = Constructor.prototype;
  if (target === null || (typeof target !== &quot;object&quot; && typeof target !== &quot;function&quot;)) {
    throw new TypeError(&quot;构造函数的 prototype 必须是对象&quot;);
  }

  let current = Object.getPrototypeOf(value);
  while (current !== null) {
    if (current === target) return true;
    current = Object.getPrototypeOf(current);
  }
  return false;
}

  自测 这个版本能直接替代原生运算符吗？
 不能。它没有处理自定义 Symbol.hasInstance，也没有实现绑定函数的特殊规则。可以对照原型链笔记，试试没有调用构造函数却仍然通过判断的对象。
`,call:`先看两个容易漏掉的输入 把函数临时挂到对象上，借助方法调用传入接收者。下面保留原练习来找边界，避免在业务代码中修改内置原型。先想想传入 0 和函数抛错时分别会发生什么。
  练习初版与隐患 JavaScript复制Function.prototype.myCall = function (context, ...args) {
  // 1. 处理context为null和undefined的情况
  // 如果是null或者undefined，就默认为全局对象
  // 使用globalThis可以兼容浏览器和node环境
  context = context || globalThis;

  // 2. 确保context是一个对象（因为原始值不会被当做this的目标，需要转换成对象）
  // 比如，如果传入的是数字1，this应该指向Number(1)
  context = Object(context);

  // 3. 将当前函数（this）设置为context的一个唯一属性
  // 使用symbol可以避免属性名冲突
  const fnKey = Symbol(&quot;fn&quot;);
  context[fnKey] = this;

  // 4. 执行函数并传入剩余参数
  const result = context[fnKey](...args);

  // 5. 执行完毕，删除临时添加的属性
  delete context[fnKey];

  // 6. 返回函数执行的结果
  return result;
};

  改进临时属性的处理 用空值合并保留 0、false 和空字符串，再用 finally 确保清理。这仍是普通非严格函数的教学模型，无法精确模拟严格函数、代理和不可扩展的接收者。
JavaScript复制function invoke(fn, value, ...args) {
  const target = Object(value ?? globalThis)
  const key = Symbol()
  Object.defineProperty(target, key, { value: fn, configurable: true })
  try {
    return target[key](...args)
  } finally {
    delete target[key]
  }
}

  自测 用箭头函数读取 this，还能通过临时属性改变它吗？
 不能。箭头函数捕获外层的 this，不接受调用位置传入的新接收者。
`,bind:`分两次收集参数 第一次调用保存函数、接收者和预置参数，返回的新函数在第二次调用时补上剩余参数。下面摘录普通调用练习，展示如何用闭包保存这些值。实际应用直接使用原生方法。
  只处理普通调用 JavaScript复制Function.prototype.simpleBind = function (context, ...bindArgs) {
  const _this = this;

  return function (...callArgs) {
    return _this.apply(context, [...bindArgs, ...callArgs]);
  };
};

  构造调用的边界 如果执行 new，原生绑定函数会把构造动作交给目标函数，忽略之前绑定的接收者。下面的练习版始终用 apply 调用目标，因此不能覆盖这个场景。
  自测 预先绑定参数 1，再传入 2 和 3，目标函数会收到什么？
 按顺序收到 1、2、3。预置参数放在调用时传入的参数之前。
`,debounce:`先画时间线 输入框在第 0、80、180 毫秒触发三次输入。如果等待时间为 300 毫秒，前两个任务都会被取消，第三个任务最早约在第 480 毫秒执行。
  尾沿触发 把定时器放在闭包里，每次调用先清除上一次的任务。普通函数接收本次调用的 this，箭头函数保留这个值。
JavaScript复制function debounce(fn, wait) {
  let timer
  return function (...args) {
    clearTimeout(timer)
    timer = setTimeout(() => fn.apply(this, args), wait)
  }
}

  使用边界 防抖只能减少发起请求的次数。已经发出的旧请求仍可能晚于新请求返回，更新界面前还需要判断结果是否过期。
  自测 如果每次输入时都重新创建 debounce 函数会怎样？
 每个闭包各自保存定时器，无法取消上一次输入安排的任务。
`,throttle:`先预测时间线 等待时间设为 100 毫秒，在 0、30、80 毫秒分别触发。下面的实现让第一次事件启动定时器，等待期间忽略后两次。定时器执行时读取第一次调用的参数。这与不断重设计时起点的防抖不同。
  用开关隔开两次执行 JavaScript复制function throttle(fn, delay = 1000) {
  let run = true;
  return function () {
    if (!run) {
      return
    }
    run = false;
    setTimeout(() => {
      fn.apply(this, arguments);
      run = true;
    }, delay);
  }
}

  异常与恢复 原练习在回调之后才恢复开关。如果回调抛出异常，后续事件就会一直被忽略。可把调用放入 try 块，在 finally 中恢复开关。
  自测 持续移动鼠标时，页面一定显示最后一次事件的坐标吗？
 不一定。落在等待期内的最后一次事件会被忽略。若要保留它，需要在每次事件到来时更新待处理的参数。
`,"vue-ts":`typeof 与 ReturnType Q1: typeof 有什么作用？
答： 获取变量的类型（不是值），通常用于 typeof 函数以配合 ReturnType。
Q2: ReturnType<typeof fn> 是什么？
答： TypeScript 工具类型之一，返回函数的返回值类型。
Q3: 在 inject 中使用 ReturnType 有什么优势？
答： 类型自动推导、维护性好，不易出错。
  从函数推导类型 在类型位置使用 typeof 得到函数签名，再用 ReturnType 提取返回值。这样组合函数增加字段后，使用方无需重复维护一份接口。
TypeScript复制function useCounter() {
  let count = 0
  return { read: () => count, add: () => ++count }
}
type Counter = ReturnType<typeof useCounter>
function report(counter: Counter) {
  return counter.read()
}

这个示例只演示类型推导。普通局部变量不会自动触发视图更新，类型推导也不会改变运行时行为。
  自测 如果把 read 的返回值换成字符串，report 的推导结果会怎样？
 推导结果跟着变为字符串。若调用方要求数字，类型检查会提示不匹配。
`,"stack-base":`先用撤销操作理解栈 假设你在编辑器里依次输入 A、B、C，每次输入都记录一条操作。第一次撤销应该撤掉 C，第二次才轮到 B。这个顺序叫后进先出（LIFO）。
示例复制初始状态       push(&quot;C&quot;)       peek() 返回 C     pop() 返回 C
                  C                 C
    B             B                 B                 B
    A             A                 A                 A
每列的最下方是栈底，最上方的元素是栈顶。

peek() 只看栈顶，pop() 取出栈顶并删除。用一张表跟踪状态，约定左边是栈底、右边是栈顶。



操作
返回值
操作后的栈
size()




new Stack()
栈实例
[]
0


push(&quot;A&quot;)
undefined
[A]
1


push(&quot;B&quot;)
undefined
[A, B]
2


push(&quot;C&quot;)
undefined
[A, B, C]
3


peek()
&quot;C&quot;
[A, B, C]
3


pop()
&quot;C&quot;
[A, B]
2


toString()
&quot;A,B&quot;
[A, B]
2


clear()
undefined
[]
0


isEmpty()
true
[]
0


pop() 或 peek()
undefined
[]
0



这里的 push 沿用我们自己写的接口，调用后没有显式返回值。原生数组的 push 则会返回新长度。
  第一版：用对象一步步实现 2.1 为什么要有 count？
用普通对象保存数据，每个元素占用一个连续的下标。执行三次入栈后，内部状态如下。
示例复制下标       0    1    2    3
元素       A    B    C    ·
                    ↑    ↑
                   栈顶  下一次写入的位置

对象没有自动维护数组长度的机制。约定 #count 始终等于栈内元素个数，已有元素占用 0 到 #count - 1。由此可以直接推出三条规则。

入栈时先写入 #items[#count]，再让数量加一。
查看栈顶时读 #items[#count - 1]，数量不变。
出栈时先确认栈非空，再让数量减一。此时新的 #count 正好指向旧栈顶。

2.2 为什么 pop 先减一，再读取，最后删除？
以取出 C 为例，最初 #count = 3。



代码
执行后发生了什么




this.#count--;
数量变为 2，刚好得到 C 的下标


const res = this.#items[this.#count];
把 C 保存下来，稍后返回


delete this.#items[this.#count];
删掉键 2，释放栈对该值的引用


return res;
调用者拿到 C，此时栈顶是下标 1 的 B



如果先读 #items[3]，会读到尚未写入的位置。如果只减数量，旧属性就会留在对象里。空栈时更要先返回，否则数量会变成 -1。
2.3 为什么把 items 和 count 都改成私有字段？
如果允许外部直接改 stack.count = 100，栈里明明只有两个元素，下一次 peek() 却会去读下标 99。数组版也有类似问题，外部可以用 stack.items.shift() 直接拿走栈底。
用 #items 和 #count 后，外部无法直接读写这两个私有字段。即使写入 stack.items = []，也只是给实例添加了一个同名的公开属性。类内部仍在访问 this.#items。
封装保护的是容器结构。若放进去的是对象，peek() 返回的仍是同一个对象引用，外部可以修改它的内容。
2.4 对象版定稿
重点看 push 和 pop 更新数量的先后顺序，以及 clear 如何同时重置两个字段。
JavaScript复制class Stack {
  #count = 0;
  #items = {};

  push(value) {
    this.#items[this.#count] = value;
    this.#count++;
  }

  pop() {
    if (this.isEmpty()) {
      return undefined;
    }

    this.#count--;
    const res = this.#items[this.#count];
    delete this.#items[this.#count];
    return res;
  }

  peek() {
    if (this.isEmpty()) {
      return undefined;
    }

    return this.#items[this.#count - 1];
  }

  clear() {
    this.#count = 0;
    this.#items = {};
  }

  toString() {
    if (this.isEmpty()) {
      return &quot;&quot;;
    }

    let objString = String(this.#items[0]);

    for (let i = 1; i < this.#count; i++) {
      objString = \`\${objString},\${String(this.#items[i])}\`;
    }

    return objString;
  }

  size() {
    return this.#count;
  }

  isEmpty() {
    return this.#count === 0;
  }
}

const stack = new Stack();
const str = &quot;abcdef&quot;;
for (let i = 0; i < str.length; i++) {
  stack.push(str[i]);
}
stack.push(null);
stack.push(undefined);
console.log(stack.toString());

  第二版：数组替我们维护了什么？ 对象版已经能正确工作。换成数组的目的，是看看哪些操作可以直接交给数组完成。把数组末尾当作栈顶，就能逐个替换。



操作
对象版
数组版




入栈
写入下标，数量加一
this.#items.push(value)


出栈
判空、减一、取值、删除、返回
return this.#items.pop()


查看栈顶
this.#items[this.#count - 1]
this.#items[this.#items.length - 1]


获取数量
this.#count
this.#items.length


清空
重置对象和数量
换成新数组 []



为什么数组版的 peek() 没写判空？空数组长度为 0，计算出的下标是 -1。方括号访问 arr[-1] 会查找名为 &quot;-1&quot; 的属性。我们的栈从未设置过这个属性，所以得到 undefined。原生数组的 pop() 在空数组上也会返回 undefined。
数组版定稿
两份代码都声明了 Stack，请分别运行。
JavaScript复制class Stack {
  #items = [];

  push(value) {
    this.#items.push(value);
  }

  pop() {
    return this.#items.pop();
  }

  peek() {
    return this.#items[this.#items.length - 1];
  }

  clear() {
    this.#items = [];
  }

  toString() {
    let result = &quot;&quot;;

    this.#items.forEach((item, index) => {
      if (index > 0) {
        result += &quot;,&quot;;
      }
      result += String(item);
    });

    return result;
  }

  size() {
    return this.#items.length;
  }

  isEmpty() {
    return this.#items.length === 0;
  }
}

const stack = new Stack();
const str = &quot;abcdef&quot;;
for (let i = 0; i < str.length; i++) {
  stack.push(str[i]);
}
stack.push(null);
stack.push(undefined);
console.log(stack.toString());

  实际踩过的坑与补充边界 


容易出错的写法
表现与原因
修正




if (this.isEmpty)
取到函数本身，条件始终为真。入栈后仍打印空串，出栈和查看栈顶都返回 undefined
调用 this.isEmpty()


对象版 clear 把存储改成 []
清空前后的容器类型不一致，普通示例不一定暴露问题
重新赋值 {} 并把数量归零


stack.items.toString()
调用方依赖内部存储，私有化后无法沿用
对外统一调用 stack.toString()


声明 result，拼接时写成 res
空栈不进循环，看不出错误。只要压入一个值就会抛出 ReferenceError
累加和返回都用 result


补充自测：用 peek() === undefined 判断空栈
压入 undefined 后，栈顶的确是 undefined，但栈内还有一项
用 isEmpty() 或 size() 判断



  复杂度与选择 设栈中有 n 个元素，最终输出长度为 L。以下按常见 JavaScript 引擎的操作成本估算。



操作
数组版
对象版




push
均摊 O(1)，偶尔需要扩容
平均 O(1)


pop、peek
O(1)
平均 O(1)


size、isEmpty
O(1)
O(1)


clear
O(1) 更换引用
O(1) 更换引用和重置计数


toString
遍历 n 项
遍历 n 项


存储 n 个元素
O(n)
O(n)



clear 的估算不含后续垃圾回收。字符串输出占用 O(L) 空间，实际耗时还取决于元素转字符串的成本和引擎对连续拼接的处理。若每轮都完整复制已有字符串，等长短元素的累计复制量可能达到 O(n²)。
日常刷题用数组末尾做栈顶最直接。对象版适合手推下标、计数和删除逻辑。若要观察栈中元素，可以像这两个版本一样从底向顶遍历，避免破坏原栈。
 `,queue:`从栈想到队列 假设上传任务 10、20、30 依次进入等待区，每次取一个任务开始处理。先来的 10 应该最先被取出。如果像栈一样从末尾取，拿到的却是 30。
示例复制出队 ← 10   20   30 ← 新任务入队
       队头       队尾元素

数组的 push() 和 shift() 能直接表达这个顺序。但频繁删除首项时，后续元素可能需要重新排列。我们希望取走 10 后，20 和 30 仍留在原来的位置。
由此可以想到，把队头的位置单独记下来。 出队时删掉当前队头，再把队头下标向右移一格。入队时还需要知道新元素写在哪里，因此再记一个尾指针。数组也能采用类似办法，这次只实现对象版。
  先看懂两个指针 JavaScript复制#items = {}; // 保存元素，下标作为键
#head = 0;   // 非空时指向最先入队的剩余元素
#tail = 0;   // 下一次入队要写入的位置

入队 10、20、30，再出队一次，最后入队 40。观察下标 1 和 2 上的值。
示例复制下标                0    1    2    3    4
入队 10、20、30    10   20   30    ·    ·     head = 0, tail = 3
出队 10             ·   20   30    ·    ·     head = 1, tail = 3
入队 40             ·   20   30   40    ·     head = 1, tail = 4

最后一行中，对象里只有 { 1: 20, 2: 30, 3: 40 }。队尾元素 40 的下标是 3，tail 的值却是 4，因为 4 是留给下一位的位置。



要解决的问题
从最后一行推导
通用写法




队头在哪里？
下标 1，值为 20
非空时读 this.#items[this.#head]


下一次入队写在哪？
下标 4
写入 this.#items[this.#tail]


有多少个元素？
下标 1、2、3，共 4 − 1 = 3 个
this.#tail - this.#head


什么时候为空？
两个指针之间没有位置
this.#head === this.#tail


遍历到哪里停止？
处理完下标 3 就停
从 head 开始，保持 i < tail



  把规则写成方法 入队与查看队头
入队先写后移。假设 tail = 3，先把 40 存进下标 3，再把 tail 更新为 4。若先加一，就跳过了下标 3。
peek() 只读队头，不删除属性，也不移动指针。连续调用两次应看到同一个值。空队列返回 undefined，但不能反过来用 peek() === undefined 判空，因为 undefined 本身也可以入队。
出队为什么要判空两次？
第一次判空回答「现在有元素可取吗？」。空队列直接返回，防止 head 越过 tail。非空时按顺序执行三步。
JavaScript复制const result = this.#items[this.#head];
delete this.#items[this.#head];
this.#head++;

先保存返回值，再删除对象里的引用，最后让下一项成为队头。如果先移动指针再删除，就会删错元素。
第二次判空回答「刚才取走的是最后一项吗？」。沿用刚才的例子，继续出队。



操作
返回值
操作后的 head
操作后的 tail
剩余元素




起始状态
—
1
4
20、30、40


dequeue()
20
2
4
30、40


dequeue()
30
3
4
40


dequeue()
40
0
0
空


再次 dequeue()
undefined
0
0
空


enqueue(50)
undefined
0
1
50



取走 40 后，head 先从 3 变成 4，与 tail 相等。此时 [4, 4) 已经表示空队列。你最后加的优化把它重置为 [0, 0)，让下一轮从下标 0 开始。
重置只会在队列排空时触发。 如果每次都先入队再出队，始终至少剩一项，下标仍会增长。需要在固定容量里循环复用位置时，可以进一步学习循环队列。
为什么排空时只重置指针，clear 却要换对象？
逐个出队时，每个属性都已被 delete 删除，最后只需重置两个指针。主动调用 clear() 时可能还有很多元素，直接把 #items 换成空对象并重置指针，就能一次清空。若只重置指针，旧对象仍会持有那些尚未被覆盖的值。
toString 为什么从 head 开始拼接？
在 [1, 4) 里，第一项的下标是 1。如果沿用数组栈的 i > 0，第一次就会加逗号，得到 &quot;,20,30,40&quot;。



i
i > head
本轮拼接后




1
否
&quot;20&quot;


2
是
&quot;20,30&quot;


3
是
&quot;20,30,40&quot;



所以逗号判断用 i > this.#head。也不能用已拼接的字符串是否为空来判断，因为第一个元素可能就是 &quot;&quot;。沿用栈里的 String(value)，可以保留 null、undefined 的字样，也能处理 Symbol。空队列不进入循环，自然返回空字符串。
  完整实现 下面收录对象队列定稿，包含原文件里的测试示例。三个私有字段只由类内部维护，调用方通过公开方法操作队列。
JavaScript复制class Queue {
  #items = {};
  #head = 0; // 当前队头的位置
  #tail = 0; // 下一次入队的位置

  /** @param {*} value 加入队尾的元素 */
  enqueue(value) {
    this.#items[this.#tail] = value;
    this.#tail++;
  }

  /** @returns {*} 移除并返回队头元素，空队列返回 undefined */
  dequeue() {
    if (this.isEmpty()) {
      return undefined;
    }

    const result = this.#items[this.#head];
    delete this.#items[this.#head];
    this.#head++;

    // 当最后一个元素出队时，将两个指针重置为 0，避免长期反复使用时下标持续增长。
    if (this.isEmpty()) {
      this.#head = 0;
      this.#tail = 0;
    }

    return result;
  }

  /** @returns {*} 查看队头元素，不移除，空队列返回 undefined */
  peek() {
    if (this.isEmpty()) {
      return undefined;
    }

    return this.#items[this.#head];
  }

  /** 清空队列，重置头尾指针 */
  clear() {
    this.#head = 0;
    this.#tail = 0;
    this.#items = {};
  }

  /** @returns {number} 当前元素数量 */
  size() {
    return this.#tail - this.#head;
  }

  /** @returns {boolean} 队列是否为空 */
  isEmpty() {
    return this.#head === this.#tail;
  }

  /** @returns {string} 从队头到队尾用逗号分隔，空队列返回空字符串 */
  toString() {
    let objString = &quot;&quot;;

    for (let i = this.#head; i < this.#tail; i++) {
      if (i > this.#head) {
        objString += &quot;,&quot;;
      }
      objString += String(this.#items[i]);
    }

    return objString;
  }
}

const queue = new Queue();

console.log(queue.isEmpty()); // true
console.log(queue.dequeue()); // undefined

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);
console.log(queue.peek()); // 10
console.log(queue.size()); // 3
console.log(queue.dequeue()); // 10

queue.enqueue(40);
console.log(queue.toString()); // &quot;20,30,40&quot;
console.log(queue.peek()); // 20
console.log(queue.size()); // 3

queue.clear();
console.log(queue.size()); // 0
console.log(queue.toString()); // &quot;&quot;
console.log(queue.peek()); // undefined

queue.enqueue(0);
console.log(queue.isEmpty()); // false
console.log(queue.dequeue()); // 0
console.log(queue.isEmpty()); // true

  复杂度与取舍 设当前队列有 n 个元素，输出字符串的长度为 L。按普通对象属性读写和删除的平均成本估算。



方法
时间成本
原因




enqueue、dequeue、peek
平均 O(1)
操作固定数量的属性，其他元素留在原位


size、isEmpty
O(1)
只计算或比较两个下标


clear
O(1)，不计垃圾回收
更换引用并重置指针


toString
遍历 n 项，另计转换与拼接
每项转换一次，输出占 O(L) 空间



队列保存 n 个有效元素和两个指针，逻辑存储量为 O(n)。引擎何时回收内存、是否立即收缩对象的底层存储，不能从 delete 推断。连续拼接字符串的实际开销也取决于引擎实现。
 `,deque:`从普通队列出发，缺哪两个操作？ 普通队列已经会从队尾加入、从队头取出。假设队里有 20、30，现在要把 10 放到最前面，再把最后的 30 撤回，就需要 addFront 和 removeBack。
示例复制                  队头         队尾
  addFront(x) →  [ 20 | 30 | 40 ]  ← addBack(y)
removeFront() ←                    → removeBack()

如果只使用 addBack 和 removeFront，先加入的先出来，就是普通队列。如果只使用 addBack 和 removeBack，最后加入的先出来，就是栈。
  队头已经在 0，怎么再往前插？ 先看定稿文件里的四次入队。每一行都表示操作完成后的状态，· 表示这个位置没有元素。



操作
键 -2
键 -1
键 0
键 1
有效区间
长度




初始化
·
·
·
·
[0, 0)
0


addBack(20)
·
·
20
·
[0, 1)
1


addFront(10)
·
10
20
·
[-1, 1)
2


addFront(0)
0
10
20
·
[-2, 1)
3


addBack(30)
0
10
20
30
[-2, 2)
4



第二次操作是关键。20 已经占用了键 0。如果把 10 也写到 0，就会覆盖 20。普通对象允许用 -1 访问名为 &quot;-1&quot; 的属性，于是先让 head 从 0 减到 -1，再把 10 写进去。20 从头到尾都留在原位。
最后一行可以直接推出四个方法。

peekFront() 读 items[head]，即 items[-2]，得到 0。
peekBack() 读 items[tail - 1]，即 items[1]，得到 30。
size() 返回 tail - head，也就是 2 - (-2) = 4。
isEmpty() 比较 head === tail。两个指针相遇时，有效区间里没有元素。

注意队头的值可以是 0、false，甚至 undefined。判断队列是否为空要看指针，不能靠元素的真假。
  四个操作的顺序是怎么来的？ 先问自己，指针现在指向的位置能不能直接读或写？



操作
指针现在指向哪里
第一步
第二步




addFront
当前队头
head-- 腾出新位置
写入 items[head]


removeFront
当前队头
保存并删除 items[head]
head++


addBack
队尾后面的空位
写入 items[tail]
tail++


removeBack
队尾后面的空位
tail-- 回到最后一项
保存并删除 items[tail]



两个删除方法都要先判空。以刚才的 [-2, 2) 为起点，接着手推。



操作
取出时访问的键
返回值
操作后的区间
剩余元素




removeFront()
-2
0
[-1, 2)
10、20、30


removeBack()
1
30
[-1, 1)
10、20


removeFront()
-1
10
[0, 1)
20


removeBack()
0
20
[0, 0)
空



只剩 20 时，head = 0 且 tail - 1 = 0，所以两端查看的是同一个元素。删除后再判一次空，用 clear() 统一归零并换成空对象，方便下一轮复用。若队列始终有元素，指针仍可能继续向同一方向增长。
初稿到定稿改了哪两处？
第一处，空队列也能直接从队头加入。 初稿会在空队列时调用 addBack(value)。试着从空队列直接执行 addFront(10)，区间从 [0, 0) 变成 [-1, 0)，长度为 1，两端都指向键 -1。由此可知，空队列也适用同一条插入规则。
第二处，队尾删除时先移动指针。 初稿读取和删除时都写 this.#tail - 1，最后才递减。定稿先执行 this.#tail--，再用新下标读和删。两种写法结果相同，定稿少写了两次偏移计算。注意 peekBack() 只查看，不移动指针，所以仍要用 tail - 1。
  书里为什么要把元素整体右移？ 书中 lowestCount 对应这里的 head，count 对应 tail。作者在说明里明确提到负数键可行，随后为了演示数组式插入，选用了非负下标方案。

队列为空时，直接从队尾插入。
head > 0 时，复用队头前面的空位。
队列非空且 head === 0 时，把所有元素向右挪一格。

假设最后一种情况要在 [20, 30, 40] 前加 10。右移时从后往前复制，才能保住尚未读取的旧值。
示例复制初始                [20, 30, 40,  ·]
items[3] = items[2] [20, 30, 40, 40]
items[2] = items[1] [20, 30, 30, 40]
items[1] = items[0] [20, 20, 30, 40]
items[0] = 10       [10, 20, 30, 40]

如果从前往后，第一步 items[1] = items[0] 就会覆盖 30，下一步只能把 20 继续复制下去。



操作
书中的非负下标方案
本次对象负数键方案




队头前还有空位
复用前一个位置
复用前一个位置


非空且 head 为 0 时队头插入
移动 n 个元素，O(n)
写一个新属性，平均 O(1)


从空队列连续执行 n 次队头插入
共移动 0 + 1 + … + (n − 1) 次，O(n²)
共写入 n 次，平均 O(n)



这两种方案的差别在于是否允许向负数方向扩展。普通数组也可以配合循环下标复用位置，整体搬移只是书中为演示选择的一种做法。
  为什么 toString 不能直接用 Object.values？ 把第 2 节的四次入队还原成普通对象的属性写入，观察实际顺序。
JavaScript复制const items = {};
items[0] = 20;
items[-1] = 10;
items[-2] = 0;
items[1] = 30;

console.log(Object.keys(items));   // [&quot;0&quot;, &quot;1&quot;, &quot;-1&quot;, &quot;-2&quot;]
console.log(Object.values(items)); // [20, 30, 10, 0]

const ordered = [];
for (let i = -2; i < 2; i++) {
  ordered.push(items[i]);
}
console.log(ordered); // [0, 10, 20, 30]

&quot;0&quot; 和 &quot;1&quot; 是数组索引键，按数值升序排在前面。&quot;-1&quot; 和 &quot;-2&quot; 是其他字符串键，按创建顺序排在后面。双端队列需要的顺序则是 -2 → -1 → 0 → 1。知道某个键能读到值，不代表枚举对象时会按队列顺序读到它。
因此，定稿从 head 递增到 tail 之前，按下标逐个读。逗号判断用 i > head，即使队头为负数、第一项是空字符串，分隔符也不会出错。显式调用 String(value) 可以保留 null、undefined 的字样，也能转换 Symbol。
  完整实现 以下为 objDeque.js 的定稿，包含原有示例。阅读时先看四个增删方法，再用上面的表格核对每一步。
JavaScript复制class Deque {
  #items = {};
  #head = 0; // 非空时指向队头元素
  #tail = 0; // 下一次从队尾插入的位置

  /** @param {*} value 从队头加入的元素 */
  addFront(value) {
    this.#head--;
    this.#items[this.#head] = value;
  }

  /** @param {*} value 从队尾加入的元素 */
  addBack(value) {
    this.#items[this.#tail] = value;
    this.#tail++;
  }

  /** @returns {*} 移除并返回队头元素，空队列返回 undefined */
  removeFront() {
    if (this.isEmpty()) {
      return undefined;
    }

    const result = this.#items[this.#head];
    delete this.#items[this.#head];
    this.#head++;

    if (this.isEmpty()) {
      this.clear();
    }

    return result;
  }

  /** @returns {*} 移除并返回队尾元素，空队列返回 undefined */
  removeBack() {
    if (this.isEmpty()) {
      return undefined;
    }

    this.#tail--;
    const result = this.#items[this.#tail];
    delete this.#items[this.#tail];

    if (this.isEmpty()) {
      this.clear();
    }

    return result;
  }

  /** @returns {*} 查看队头元素，不移除，空队列返回 undefined */
  peekFront() {
    if (this.isEmpty()) {
      return undefined;
    }

    return this.#items[this.#head];
  }

  /** @returns {*} 查看队尾元素，不移除，空队列返回 undefined */
  peekBack() {
    if (this.isEmpty()) {
      return undefined;
    }

    return this.#items[this.#tail - 1];
  }

  /** @returns {number} 当前元素数量 */
  size() {
    return this.#tail - this.#head;
  }

  /** @returns {boolean} 是否为空 */
  isEmpty() {
    return this.#tail === this.#head;
  }

  /** 清空双端队列并重置头尾指针 */
  clear() {
    this.#items = {};
    this.#head = 0;
    this.#tail = 0;
  }

  /** @returns {string} 从队头到队尾以逗号分隔，空队列返回空字符串 */
  toString() {
    let resString = &quot;&quot;;

    for (let i = this.#head; i < this.#tail; i++) {
      if (i > this.#head) {
        resString += &quot;,&quot;;
      }
      resString += String(this.#items[i]);
    }

    return resString;
  }
}

const deque = new Deque();

// 空队列
console.log(deque.isEmpty()); // true
console.log(deque.removeFront()); // undefined
console.log(deque.removeBack()); // undefined

// 从两端连续加入
deque.addBack(20);
deque.addFront(10);
deque.addFront(0);
deque.addBack(30);
console.log(deque.toString()); // &quot;0,10,20,30&quot;
console.log(deque.peekFront()); // 0
console.log(deque.peekBack()); // 30
console.log(deque.size()); // 4

// 从两端交替删除，直到只剩一个元素
console.log(deque.removeFront()); // 0
console.log(deque.removeBack()); // 30
console.log(deque.removeFront()); // 10
console.log(deque.peekFront()); // 20
console.log(deque.peekBack()); // 20
console.log(deque.removeBack()); // 20
console.log(deque.isEmpty()); // true

// 排空后从队头加入，验证特殊值
deque.addFront(undefined);
deque.addBack(null);
deque.addFront(Symbol(&quot;x&quot;));
console.log(deque.toString()); // &quot;Symbol(x),undefined,null&quot;
console.log(deque.size()); // 3

// 清空后复用
deque.clear();
console.log(deque.toString()); // &quot;&quot;
console.log(deque.peekBack()); // undefined
deque.addFront(false);
console.log(deque.removeFront()); // false
console.log(deque.size()); // 0

 `,circularQueue:`为什么普通队列的写法需要调整？ 普通对象队列出队后，队头下标一直向右移动。现在换成容量固定为 5 的数组，约定只使用下标 0 到 4。先放入 10、20、30、40、50，再取走前三个元素。
示例复制下标          0    1    2    3    4
数组         [·]  [·]  [·] [40] [50]
逻辑顺序     40 → 50

若沿用只往右走的尾指针，下次就要写到下标 5。前面明明有三个空位，却因为到了数组末端而无法继续写入，这叫假溢出。JavaScript 允许写入下标 5，但那样数组就会扩容，违背了这里的固定容量约定。
解决办法是让最后一个位置的下一格回到 0。容量为 5 时，指针移动顺序为 0 → 1 → 2 → 3 → 4 → 0。通常加 1 即可，只有走到 5 时才需要变成 0，恰好能用余数统一表达。
JavaScript复制this.#tail = (this.#tail + 1) % this.#items.length;
this.#head = (this.#head + 1) % this.#items.length;

这两行分别用于成功入队和成功出队。单独写 tail % capacity 只计算余数，必须把结果赋回指针。
  为什么多维护一个 count？ 本实现允许使用全部格子。head 表示非空时从哪里取，tail 表示有空间时往哪里写。它们绕回后，仅凭两个下标无法判断队列里有多少项。



操作
数组从下标 0 到 4 的内容
head
tail
count




初始化
[·, ·, ·, ·, ·]
0
0
0


放入 10、20、30、40
[10, 20, 30, 40, ·]
0
4
4


放入 50，尾指针绕回
[10, 20, 30, 40, 50]
0
0
5


尝试放入 60，返回 false
[10, 20, 30, 40, 50]
0
0
5


取走 10、20、30
[·, ·, ·, 40, 50]
3
0
2


放入 60
[60, ·, ·, 40, 50]
3
1
3


放入 70、80
[60, 70, 80, 40, 50]
3
3
5



对照第一行和第三行，两次都是 head = 0、tail = 0，但一次为空，一次已满。因此可以直接用计数判断状态。

size() 直接返回 #count。
isEmpty() 判断 #count === 0。
isFull() 判断 #count === #items.length。
入队成功才加一，出队成功才减一。操作失败时，数据和指针全部保持原状。

手算时还可以用 tail === (head + count) % capacity 检查状态。最后一行代入得到 (3 + 5) % 5 = 3。此时下标 3 存着最早的 40，若绕回就直接写入，会覆盖尚未出队的元素。
  从状态推导每个方法 入队、出队和查看

入队先调用 isFull()。队满返回 false。有空位就写入 tail，移动尾指针，增加计数，返回 true。
出队先判断是否为空。非空时先保存 items[head]，再把这个位置设为 undefined，解除对原值的引用。接下来移动头指针，减少计数，返回保存的值。
查看队头只读 items[head]。空队列的 peek() 和 dequeue() 都返回 undefined。如果允许存入 undefined，要用 isEmpty() 区分队空和队头值恰好为 undefined。

自然排空和主动清空
容量为 5 时，入队一次再出队一次，head 和 tail 都会停在 1，count 等于 0。下一次直接往下标 1 写就可以了。指针始终在合法范围内，因此最后一项出队时无须再调用 clear()。
主动调用 clear() 时，队列里可能仍有元素。定稿把三个数归零，再创建同样长度的数组，避免保留旧引用。若换成 []，长度变成 0，isFull() 会立即返回 true，之后无法再入队。
  toString 为什么对容量取模？ 回到表中刚放入 60 的那一行。head = 3、count = 3、capacity = 5，应该依次看到 40、50、60。



从队头起的偏移 i
head + i
错用 % count
正确用 % capacity
读到的值




0
3
0
3
40


1
4
1
4
50


2
5
2
0
60



count 决定走几步，capacity 决定在哪里绕回。 队满时两者相同，错误公式也能碰巧通过。要验证遍历公式，应专门测试已经绕回且还没满的情况。
JavaScript复制for (let i = 0; i < this.#count; i++) {
  const index = (this.#head + i) % this.#items.length;
  // i 是逻辑偏移，index 是实际数组下标
}

普通队列里的 i < tail 在这里也不适用。上例从 3 开始，而 tail 是 1，循环一次都不会执行。逗号应按逻辑位置判断，i + 1 < count 表示后面还有元素。即使跨过数组末尾，分隔符的位置也不受影响。
  完整实现 以下收录 circularQueue.js 的完整定稿和原有示例。构造参数约定为正整数，队满时拒绝写入。
JavaScript复制class CircularQueue {
  #items;
  #head = 0; // 当前队头
  #tail = 0; // 下一次入队的位置
  #count = 0; // 当前元素数量

  /** @param {number} capacity 固定容量，保证为正整数 */
  constructor(capacity) {
    this.#items = new Array(capacity);
  }

  /**
   * @param {*} value 要加入队尾的元素
   * @returns {boolean} 入队成功返回 true，队满返回 false，保留原有元素
   */
  enqueue(value) {
    if (this.isFull()) {
      return false;
    }

    this.#items[this.#tail] = value;
    this.#tail = (this.#tail + 1) % this.#items.length;
    this.#count++;

    return true;
  }

  /** @returns {*} 移除并返回队头元素，队空返回 undefined */
  dequeue() {
    if (this.isEmpty()) {
      return undefined;
    }

    const result = this.#items[this.#head];
    this.#items[this.#head] = undefined;
    this.#head = (this.#head + 1) % this.#items.length;
    this.#count--;

    return result;
  }

  /** @returns {*} 查看队头元素，队空返回 undefined */
  peek() {
    if (this.isEmpty()) {
      return undefined;
    }

    return this.#items[this.#head];
  }

  /** @returns {number} 当前元素数量 */
  size() {
    return this.#count;
  }

  /** @returns {boolean} 队列是否为空 */
  isEmpty() {
    return this.#count === 0;
  }

  /** @returns {boolean} 队列是否已满 */
  isFull() {
    return this.#count === this.#items.length;
  }

  /** 清空队列，保持原有容量 */
  clear() {
    this.#head = 0;
    this.#tail = 0;
    this.#count = 0;
    this.#items = new Array(this.#items.length);
  }

  /** @returns {string} 按出队顺序用逗号分隔，队空返回空字符串 */
  toString() {
    let resStr = &quot;&quot;;

    for (let i = 0; i < this.#count; i++) {
      const index = (i + this.#head) % this.#items.length;
      resStr += String(this.#items[index]);

      if (i + 1 < this.#count) {
        resStr += &quot;,&quot;;
      }
    }

    return resStr;
  }
}

const queue = new CircularQueue(3);
console.log(queue.isEmpty()); // true
console.log(queue.dequeue()); // undefined
console.log(queue.enqueue(10)); // true
console.log(queue.enqueue(20)); // true
console.log(queue.enqueue(30)); // true
console.log(queue.isFull()); // true
console.log(queue.enqueue(40)); // false

console.log(queue.dequeue()); // 10
console.log(queue.enqueue(40)); // true
console.log(queue.peek()); // 20
console.log(queue.toString()); // &quot;20,30,40&quot;
console.log(queue.size()); // 3

queue.clear();
console.log(queue.isEmpty()); // true
console.log(queue.isFull()); // false

const single = new CircularQueue(1);
console.log(single.enqueue(0)); // true
console.log(single.isFull()); // true
console.log(single.dequeue()); // 0
console.log(single.isEmpty()); // true

 `,bubbleSort:`从一个问题开始：怎样把最大值移到最后？ 把 [5, 3, 8, 4, 2] 升序排列。先只做一件事，每次比较两个相邻元素，让较大的那个留在右边。



j
比较
操作
操作后的数组




0
5 和 3
交换
[3, 5, 8, 4, 2]


1
5 和 8
保持
[3, 5, 8, 4, 2]


2
8 和 4
交换
[3, 5, 4, 8, 2]


3
8 和 2
交换
[3, 5, 4, 2, 8]



为什么最后一定是最大值？ 第一次比较后，下标 1 保存前两个元素的最大值。下一次，这个最大值会与第三个元素比较，较大者留在下标 2。如此继续，每次比较结束后，j + 1 处都是目前扫描过的最大值。
因此第二轮只用处理 [3, 5, 4, 2]。先比较 3 和 5，保持不变。接着 5 依次与 4、2 交换，最终停在 8 前面。



轮次
i
比较次数
轮末结果，竖线右边的位置已确定




第一轮
0
4
3 5 4 2 │ 8


第二轮
1
3
3 4 2 │ 5 8


第三轮
2
2
3 2 │ 4 5 8


第四轮
3
1
2 │ 3 4 5 8



最后只剩一个元素，它的位置也随之确定。
  从比较次数写出循环边界 设数组长度为 n，代码中用 len 表示。i 从 0 开始，代表此前已经完成的轮数。

外层最多执行 n - 1 轮。初稿写成 i < len 时结果仍然正确，但最后一轮内层循环执行 0 次，可以省掉。
内层先扣除末尾已经确定的 i 个元素，剩下 n - i 个元素。相邻两两比较，只有 n - i - 1 对，因此写成 j < len - 1 - i。

举例看第二轮。len = 5，i = 1，所以 j < 3。实际比较的下标对是 (0,1)、(1,2)、(2,3)。下标 4 的 8 不再参与。
JavaScript复制// 基础版，先不加提前退出
function bubbleSortBasic(nums) {
  const len = nums.length;
  for (let i = 0; i < len - 1; i++) {
    for (let j = 0; j < len - 1 - i; j++) {
      if (nums[j] > nums[j + 1]) {
        [nums[j], nums[j + 1]] = [nums[j + 1], nums[j]];
      }
    }
  }
  return nums;
}

解构赋值会先取出右侧的两个旧值，再把它们按相反顺序写回原数组。函数返回的仍是调用时传入的数组。
  为什么要加 swapped？ 基础版对 [1, 2, 3, 4, 5] 仍会比较 4 + 3 + 2 + 1 = 10 次。第一轮其实已经检查了所有相邻元素，整轮都没交换，说明每一对都满足左边小于等于右边。后续轮次也一样，未排序部分已升序，右边又是之前放好的最大值，因此全数组有序。
swapped 只记录当前这一轮是否交换过。

进入外层循环时置为 false。若只在函数开头初始化，第一轮交换过后，后面就无法再识别无交换的轮次。
发生交换时置为 true。随后遇到不交换的元素对，也不能把它改回去。
内层循环全部结束后再判断。比如 [1, 3, 2] 的第一对已经有序，但后面的 3 和 2 仍需交换。




输入
基础版比较次数
定稿比较次数
原因




[1, 2, 3, 4, 5]
10
4
第一轮没有交换


[2, 1, 3, 4, 5]
10
7
第一轮排好，第二轮再比较 3 次确认


[2, 3, 1, 4, 5]
10
9
1 每轮向左走一格，第三轮确认


[5, 4, 3, 2, 1]
10
10
每一轮都有交换



  为什么用 >，改成 >= 会怎样？ 稳定排序会保留相同关键字元素原有的相对顺序。 想象两位同学成绩都是 90，A 原来排在 B 前面。用 90ₐ 和 90ᵦ 标记身份，比较时只看成绩。
用最短的例子 [90ₐ, 90ᵦ]。数组长度为 2，只进行一次比较，这一轮的结果就是最终顺序。



条件
是否交换
最终顺序
成绩升序
保留原顺序




>
否
[90ₐ, 90ᵦ]
是
是


>=
是
[90ᵦ, 90ₐ]
是
否



冒泡排序只交换相邻元素。两个同分元素若要互换前后顺序，必须在相邻时直接交换。严格大于才交换，就排除了这种可能。
注意要看完整排序后的顺序。以 [2ₐ, 2ᵦ, 3] 为例，使用 >= 时第一轮两个 2 会交换，第二轮又换回来。这组输入无法证明最终顺序被破坏。上面长度为 2 的反例就足以证明 >= 版本不稳定。
相等也交换还会影响提前退出。对 [1, 1, 1, 1, 1]，使用 > 比较 4 次就返回，使用 >= 时每轮都会把 swapped 设为 true，共比较 10 次。
  完整定稿与示例 JavaScript复制/**
 * 使用冒泡排序将整数数组原地升序排列，不调用内置 sort。
 * @param {number[]} nums 待排序的整数数组
 * @return {number[]} 排序后的原数组
 */
function bubbleSort(nums) {
  const len = nums.length;

  for (let i = 0; i < len - 1; i++) {
    let swapped = false;

    for (let j = 0; j < len - 1 - i; j++) {
      if (nums[j] > nums[j + 1]) {
        swapped = true;
        [nums[j], nums[j + 1]] = [nums[j + 1], nums[j]];
      }
    }
    if (!swapped) {
      return nums;
    }
  }

  return nums;
}

console.log(bubbleSort([5, 3, 8, 4, 2])); // [2, 3, 4, 5, 8]
console.log(bubbleSort([3, -1, 3, 0])); // [-1, 0, 3, 3]
console.log(bubbleSort([1, 2, 3])); // [1, 2, 3]
console.log(bubbleSort([4, 3, 2, 1])); // [1, 2, 3, 4]
console.log(bubbleSort([7])); // [7]
console.log(bubbleSort([])); // []

  复杂度和适用场景 


指标
基础版
提前退出版




最好时间
O(n²)
O(n)，已有序时比较 n − 1 次（n ≥ 1）


平均时间
O(n²)
O(n²)


最坏时间
O(n²)
O(n²)，逆序时比较 n(n − 1) / 2 次


额外空间
O(1)
O(1)


稳定性
稳定
稳定


原地排序
是
是



最坏情况下，每轮的比较次数从 n − 1 递减到 1。把首尾两项相加得到 n，所有项的总和为 n(n - 1) / 2。随着 n 增长，主要开销来自平方项。平均复杂度按随机排列分析。
适合用小数组理解相邻交换和提前退出。判断它对具体输入是否有效，还要看小元素需要向左移动多远。比如 [2, 3, 4, 5, 1] 只有末尾的 1 位置明显偏离，但从左向右扫描时，1 每轮最多向左走一步，依然要比较 10 次。
 `,selectionSort:`从第一轮开始手推 给 [5, 3, 8, 4, 2] 升序排序。第一轮的目标是填好下标 0。先假设 5 最小，让 minIndex = 0。记录下标是为了等会儿能找到原来的位置，把 5 换过去。



j
本次比较
比较后 minIndex
当前最小值




1
5 > 3，更新
1
3


2
3 > 8 不成立
1
3


3
3 > 4 不成立
1
3


4
3 > 2，更新
4
2



扫描过程中，数组始终保持原样。若在看到 3 时就交换，遇到 2 时又要交换。等全部看完，只需交换下标 0 和 4。
示例复制下标      0  1  2  3  4
交换前   [5, 3, 8, 4, 2]
交换后   [2, 3, 8, 4, 5]

第二轮从下标 1 开始，先把 3 当成最小值，再依次检查 8、4、5。没有更小的值，所以 3 留在原位。此时 8、4、5 仍然需要排序。



轮次
i
j 依次取值
最终 minIndex
轮末结果，竖线左侧已经确定




第一轮
0
1、2、3、4
4
2 │ 3 8 4 5


第二轮
1
2、3、4
1
2 3 │ 8 4 5


第三轮
2
3、4
3
2 3 4 │ 8 5


第四轮
3
4
4
2 3 4 5 │ 8



总共比较 10 次，交换 3 次。最后一个元素自然就位。
  如何从手推过程写出两层循环？ 每轮开始时，[0, i) 已经放好了最小的 i 个元素。接下来只需在 [i, len) 中选出最小值放到下标 i。每轮结束后，已确定区域就向右扩展一格。



代码
从手推过程看原因




i < len - 1
剩一个位置时无须比较。空数组、单元素数组也会直接跳过循环


let minIndex = i
这一轮的候选值必须来自剩余区间，每轮重新选起点


let j = i + 1
下标 i 已是第一个候选，无需和自己比较


j < len
要检查到最后一个元素，最小值可能正好在那里


nums[minIndex] > nums[j]
始终和目前找到的最小值比较，发现更小值才更新下标


minIndex !== i
扫描结束后再判断，最小值已经就位就省去这次交换



为什么不能照搬冒泡排序的右边界？
这次推导时容易把内层写成 j < len - 1 - i。代入第一轮，j 只能取 1、2、3，恰好漏掉末尾的 2，错误地选了 3。



对比
从左往右的冒泡排序
本次选择排序




已确定的位置
右侧最大的一批元素
左侧最小的一批元素


每轮变化
右边界向左缩
左边界向右移


内层访问
nums[j] 和 nums[j + 1]
nums[minIndex] 和 nums[j]


内层循环
j = 0; j < len - 1 - i; j++
j = i + 1; j < len; j++



为什么没有交换也不能提前结束？
最小反例是 [1, 3, 2]。第一轮只比较了 1 和 3、1 和 2，完全没比较 3 和 2。此时只能确定 1 在正确位置。如果直接返回，3 和 2 就会保持逆序。
冒泡排序能提前结束，是因为完整一轮检查了未排序区域内的每一对相邻元素。选择排序只在寻找最小值。一次扫描能证明什么，决定了能否提前退出。
  完整定稿与示例 以下为 selectionSort.js 中的原地升序实现。
JavaScript复制/**
 * 使用选择排序将整数数组原地升序排列，不调用内置 sort。
 * @param {number[]} nums 待排序的整数数组
 * @return {number[]} 排序后的原数组
 */
function selectionSort(nums) {
  const len = nums.length;

  for (let i = 0; i < len - 1; i++) {
    let minIndex = i;

    for (let j = i + 1; j < len; j++) {
      if (nums[minIndex] > nums[j]) {
        minIndex = j;
      }
    }

    if (minIndex !== i) {
      [nums[minIndex], nums[i]] = [nums[i], nums[minIndex]];
    }
  }

  return nums;
}

console.log(selectionSort([5, 3, 8, 4, 2])); // [2, 3, 4, 5, 8]
console.log(selectionSort([3, -1, 3, 0])); // [-1, 0, 3, 3]
console.log(selectionSort([1, 2, 3])); // [1, 2, 3]
console.log(selectionSort([4, 3, 2, 1])); // [1, 2, 3, 4]
console.log(selectionSort([7])); // [7]
console.log(selectionSort([])); // []

  明明相等时不交换，为什么仍然不稳定？ 稳定性要求相同关键字的元素在排序后保持原先的相对顺序。给两个 2 分别标记 A 和 B，只按数值比较。
示例复制下标       0    1    2
初始      [2ₐ,  2ᵦ,  1]
第一轮    [1,   2ᵦ,  2ₐ]   交换下标 0 和 2，中间的 2ᵦ 留在原地
第二轮    [1,   2ᵦ,  2ₐ]   2 > 2 不成立，无交换

第一次手推时容易写出 [1, 2ₐ, 2ᵦ]。再看代码里的解构赋值，它只改了下标 0 和 2，原来在下标 1 的 B 根本没有移动。A 一步跨过了 B，所以这份实现不稳定。
冒泡排序只交换相邻元素，若两个相等元素想改变前后顺序，就必须直接交换。选择排序允许远距离交换，因此只看比较条件还不够。
  如果想保持稳定，需要付出什么代价？ 保留每轮找到的第一个最小值，先把它保存起来，再把 [i, minIndex) 中的元素从后往前各挪一格，最后将最小值填回 i。以 [5, 3, 4, 1, 8] 的第一轮为例。
示例复制保存 1     [5, 3, 4, 1, 8]
4 右移     [5, 3, 4, 4, 8]
3 右移     [5, 3, 3, 4, 8]
5 右移     [5, 5, 3, 4, 8]
填入 1     [1, 5, 3, 4, 8]

从后往前复制，可以在覆盖某个位置之前先保存它原来的值。5、3、4 的相对顺序保留，最小值后面的 8 完全不用动。这一轮右移插入写了 4 次，直接交换只写 2 次。
下面的稳定变式用于对照。选择最小值时仍要严格比较，确保相等时保留最靠前的候选。
JavaScript复制function stableSelectionSort(nums) {
  const len = nums.length;

  for (let i = 0; i < len - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < len; j++) {
      if (nums[minIndex] > nums[j]) {
        minIndex = j;
      }
    }

    if (minIndex === i) continue;

    const min = nums[minIndex];
    for (let j = minIndex; j > i; j--) {
      nums[j] = nums[j - 1];
    }
    nums[i] = min;
  }

  return nums;
}

  复杂度与取舍 长度为 n 的数组，每轮比较次数依次是 n − 1、n − 2、…、1。总次数固定为 n(n - 1) / 2。即使输入已经升序，也要扫描剩余元素才能确认最小值。



指标
直接交换版
右移插入版




最好、平均、最坏时间
均为 O(n²)
均为 O(n²)


最坏情况下的数组写入量
O(n)，每轮最多写两个位置
O(n²)，逆序时每轮要移动整个剩余区间内最小值之前的元素


额外空间
O(1)
O(1)


原地排序
是
是


稳定性
不稳定
稳定



交换次数少是直接交换版的优势。写入次数减少不保证总耗时一定更短，还要看比较、写入各自的成本。和插入排序对比时，留意先选谁：稳定选择排序先从剩余区间选最小值，插入排序则取下一个待处理元素，在左侧有序区间找它的位置。
 `,insertionSort:`左边有序，位置就确定了吗？ 用 [5, 3, 8, 4, 2] 手推。竖线左边是已经排好序的部分。单独一个 5 天然有序，所以从下标 1 开始。



待插入值
从右往左比较
本轮结束




3
5 右移，到达开头
[3, 5 ｜ 8, 4, 2]


8
5 比 8 小，停下
[3, 5, 8 ｜ 4, 2]


4
8、5 右移，遇到 3 停下
[3, 4, 5, 8 ｜ 2]


2
8、5、4、3 全部右移
[2, 3, 4, 5, 8]



第二轮的 8 已经在合适的位置，后面的 4 和 2 仍能让它右移。插入排序每轮保证左边多一个元素有序，不能据此提前结束。
  把插入 4 的动作翻译成代码 此时 i = 3。先把 4 存到 current，否则第一次右移就会用 8 覆盖它。下面的 □ 表示可覆盖的位置，实际数组里仍有旧值。



动作
数组示意
下一次要看的下标 j




暂存 4
[3, 5, 8, □, 2]
2


把 8 写到下标 3
[3, 5, □, 8, 2]
1


把 5 写到下标 2
[3, □, 5, 8, 2]
0


3 小于 4，停止
[3, □, 5, 8, 2]
0


把 4 写到下标 1
[3, 4, 5, 8, 2]
本轮结束




为什么从右往左移？ 先移动 5 会覆盖还没搬走的 8。先搬 8，原来的位置就能留给 5。
为什么先写 j >= 0？ 利用短路求值，越过数组左端后就不再读取 nums[-1]。
为什么写回 j + 1？ 每移动一次，空位就来到原来的 j，接着 j--，所以空位始终在新 j 的右边。下一轮插入 2 时，j 最终变成 -1，同一个公式刚好得到下标 0。

  完整定稿与示例 JavaScript复制/**
 * 使用插入排序将整数数组原地升序排列，不调用内置 sort。
 * @param {number[]} nums 待排序的整数数组
 * @return {number[]} 排序后的原数组
 */
function insertionSort(nums) {
  const len = nums.length;

  for (let i = 1; i < len; i++) {
    const current = nums[i];
    let j = i - 1;

    while (j >= 0 && nums[j] > current) {
      nums[j + 1] = nums[j];
      j--;
    }

    nums[j + 1] = current;
  }

  return nums;
}

console.log(insertionSort([5, 3, 8, 4, 2])); // [2, 3, 4, 5, 8]
console.log(insertionSort([3, -1, 3, 0])); // [-1, 0, 3, 3]
console.log(insertionSort([1, 2, 3])); // [1, 2, 3]
console.log(insertionSort([4, 3, 2, 1])); // [1, 2, 3, 4]
console.log(insertionSort([7])); // [7]
console.log(insertionSort([])); // []

  相等时为什么停下来？ 给三个 4 标上到达顺序。把最后的 4꜀ 插入 [2, 4ₐ, 4ᵦ, 6]。



右移条件
被右移的元素
结果




nums[j] > current
6
[2, 4ₐ, 4ᵦ, 4꜀, 6]


nums[j] >= current
6、4ᵦ、4ₐ
[2, 4꜀, 4ₐ, 4ᵦ, 6]



两种写法都能得到升序。只有第一种保留了相同元素的先后顺序。普通选择排序即使只用严格小于来选最小值，远距离交换也可能让相等元素互相跨过，例如 [2ₐ, 2ᵦ, 1] 第一轮就会变成 [1, 2ᵦ, 2ₐ]。
  用二分查找找到位置，为什么还要 O(n²)？ 把 5 插入 [2, 4, 6, 8, 10, 12]。普通插入排序依次比较 12、10、8、6、4，边比较边搬。二分可以先找到位置，再搬元素。



查找范围（右端不含）
中点的值
下一步




[0, 6)
8
8 大于 5，令 right = 3


[0, 3)
4
4 小于等于 5，令 left = 2


[2, 3)
6
6 大于 5，令 right = 2



左右指针在下标 2 相遇。比较从 5 次降到 3 次，但 12、10、8、6 仍要各向右移动一格。
之前做 LLM 路由统计时，找第一个 大于等于 目标值的位置。这里要让新来的 4 排在已有的 4 后面，所以找第一个 严格大于 当前值的位置。相等时继续向右，找不到更大的数就插在 i。
JavaScript复制function binaryInsertionSort(nums) {
  for (let i = 1; i < nums.length; i++) {
    const current = nums[i];
    if (nums[i - 1] <= current) continue;

    let left = 0;
    let right = i;

    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      if (nums[mid] <= current) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }

    for (let j = i; j > left; j--) {
      nums[j] = nums[j - 1];
    }
    nums[left] = current;
  }

  return nums;
}

  复杂度怎么算？ 逆序输入 [5, 4, 3, 2, 1] 每次都要插到最前面，依次右移 1、2、3、4 次。推广到 n 个元素，右移总次数为 1 + 2 + … + (n - 1) = n(n - 1) / 2。仅移动元素就需要 O(n²) 时间。



版本
最好时间
平均时间
最坏时间
最坏比较次数量级
辅助空间




普通插入
O(n)
O(n²)
O(n²)
O(n²)
O(1)


上面的二分插入
O(n)
O(n²)
O(n²)
O(n log n)
O(1)



二分版的 continue 让已经有序的输入每轮只比较一次。去掉这一行，每轮都要二分，最好时间也会变成 O(n log n)。普通版对接近有序的数组很合适，比较代价高时可以考虑二分版。
 `,mergeSort:`为什么只看两个指针就够了？ 假设左边是 [3, 5, 8]，右边是 [2, 4, 7]。要找六个数中最小的那个，先问它可能藏在哪里。
左边升序，5 和 8 都不会小于 3。右边同理，4 和 7 都不会小于 2。所以只用比较 3 和 2。取走 2 后，右边还剩 [4, 7]，它仍然有序，下一轮就可以用同样的办法。
用 L 和 R 分别指向两边第一个还没放进结果的元素。哪边的元素被取走，就只移动哪边的指针。



比较
取走
移动后的 (L, R)
result




3 和 2
右边的 2
(0, 1)
[2]


3 和 4
左边的 3
(1, 1)
[2, 3]


5 和 4
右边的 4
(1, 2)
[2, 3, 4]


5 和 7
左边的 5
(2, 2)
[2, 3, 4, 5]


8 和 7
右边的 7
(2, 3)
[2, 3, 4, 5, 7]


右边用完
追加左边的 8
(3, 3)
[2, 3, 4, 5, 7, 8]



从手推过程写出三个 while

L < left.length && R < right.length 保证两边都有元素可比。只要一边用完，就停止比较。
L < left.length 时，依次追加左边剩下的元素。
R < right.length 时，依次追加右边剩下的元素。

每次取走的都是当时剩余元素中的最小值，最后留下的一段自然不会小于结果末尾，而且内部已经有序。两个追加循环最多只有一个会执行循环体。
为什么不能比较 L 和 R 的大小？ 试着合并 [1, 4, 5] 和 [2]。依次取走 1 和 2 后，L = R = 1，但左侧还剩 4、5。两个指针各自记录已取走几个元素，必须和各自的数组长度比较。
相等时为什么用 <=？
给相同的 4 加上原始顺序标记。左半段是 [2, 4ₐ, 6]，右半段是 [4ᵦ, 5]。原数组中左半段整体在右半段之前。



左侧胜出的条件
合并结果
相对顺序




left[L] <= right[R]
[2, 4ₐ, 4ᵦ, 5, 6]
保持


left[L] < right[R]
[2, 4ᵦ, 4ₐ, 5, 6]
颠倒



插入排序遇到相等的元素就停止右移，归并排序遇到相等的元素先取左边。两者都让原先靠前的元素继续排在前面。
  输入无序，两个有序数组从哪里来？ [5, 3, 8, 4] 从中间切开得到 [5, 3] 和 [8, 4]。如果直接合并，第一步比较 5 和 8 就会取走 5，漏掉藏在后面的 3。必须先让两半分别有序。
把任务交给同一个函数。约定 mergeSort(nums) 返回排好序的数组。按实际执行顺序追踪一次调用。
示例复制mergeSort([5, 3, 8, 4])
  ① 先调用 mergeSort([5, 3])
       [5] 和 [3] 分别直接返回
       merge([5], [3]) 返回 [3, 5] → 保存到 sortedLeft
  ② 再调用 mergeSort([8, 4])
       [8] 和 [4] 分别直接返回
       merge([8], [4]) 返回 [4, 8] → 保存到 sortedRight
  ③ merge([3, 5], [4, 8]) 返回 [3, 4, 5, 8]

写代码时依次解决三个问题。

何时停？ nums.length <= 1 时直接返回原数组。只判断等于 1 会让空数组不断拆出空数组。
怎么切？ 下标 mid 属于右半段。长度为 5 时 mid = 2，slice(0, mid) 取前两项，slice(mid) 取后三项，没有遗漏或重复。
为什么接收返回值？ 当前实现用 result 存合并结果，传入的 left 和 right 保持原样。只调用递归却丢掉返回值，最后拿到的仍是两段未排序的数组。

  完整定稿与示例 JavaScript复制/**
 * 使用归并排序将整数数组升序排列，不调用内置 sort。
 * @param {number[]} nums 待排序的整数数组
 * @return {number[]} 排序后的数组
 */
function mergeSort(nums) {
  if (nums.length <= 1) return nums;

  const mid = Math.floor(nums.length / 2);
  const left = nums.slice(0, mid);
  const right = nums.slice(mid);

  const sortedLeft = mergeSort(left);
  const sortedRight = mergeSort(right);

  const merge = function (left, right) {
    const result = [];
    let L = 0;
    let R = 0;

    while (L < left.length && R < right.length) {
      if (left[L] <= right[R]) {
        result.push(left[L]);
        L++;
      } else {
        result.push(right[R]);
        R++;
      }
    }

    while (L < left.length) {
      result.push(left[L]);
      L++;
    }

    while (R < right.length) {
      result.push(right[R]);
      R++;
    }

    return result;
  };

  return merge(sortedLeft, sortedRight);
}

console.log(mergeSort([5, 3, 8, 4, 2])); // [2, 3, 4, 5, 8]
console.log(mergeSort([3, -1, 3, 0])); // [-1, 0, 3, 3]
console.log(mergeSort([1, 2, 3])); // [1, 2, 3]
console.log(mergeSort([4, 3, 2, 1])); // [1, 2, 3, 4]
console.log(mergeSort([7])); // [7]
console.log(mergeSort([])); // []

  为什么时间复杂度还要乘一个 n？ 先用 8 个元素来算。拆分深度是 3，说明要向上合并 3 层。再看每层到底做了多少工作。



从底往上
合并次数
每次写入 result 的元素数
本层写入总数




1 项 + 1 项
4
2
8


2 项 + 2 项
2
4
8


4 项 + 4 项
1
8
8



合计写入 8 × 3 = 24 次。这个数字统计的是写入次数，某一边提前用完时，比较次数会更少。
当 n 是 2 的幂时，从顶往下第 d 层有 2ᵈ 个数组，每个长 n / 2ᵈ。两者相乘仍然是 n。一般情况下，拆分深度最多为 ⌈log₂ n⌉，每层至多处理 n 个元素。slice 复制元素也会花费线性时间，不改变总的复杂度。
当前版本即使接收已经有序的数组，也会逐层拆分、合并。最好、平均、最坏时间复杂度均为 O(n log n)。
  每层都创建数组，为什么辅助空间是 O(n)？ 回到这两行。第一行返回之后，第二行才开始执行。
JavaScript复制const sortedLeft = mergeSort(left);
const sortedRight = mergeSort(right);

以 8 个元素为例，先沿最左边一路向下。每一层都会切出左右两份，右半份暂时等着。



当前处理的长度
新切出的两份
这条路径累计切出的元素数




8
4 + 4
8


4
2 + 2
12


2
1 + 1
14



这里的 14 只统计第一次向下拆分产生的副本。还要考虑递归返回时保留的结果。
处理右半段时，要保留左半段排好的结果，但左半段内部的临时数组已经可以释放。合并时还要创建 result。对长度为 m 的一次调用，切片、保留的结果和合并缓冲加起来至多占用常数倍的 m 个位置。同时活跃的调用长度大致依次减半，因此峰值仍是线性量级。



统计对象
量级
理由




全程累计分配的数组元素位置
O(n log n)
每层都产生切片和合并结果


同时需要保留的额外数组空间
O(n)
沿递归路径按 n + n/2 + n/4 + … 缩小


递归调用栈
O(log n)
取最大递归深度


总辅助空间
O(n)
数组空间占主导



这里按算法同时需要的存储量分析。JavaScript 垃圾回收的实际时机可能让运行时测得的内存峰值更高。
 `,quickSort:`为什么分完区就不用合并了？ 拿 [5, 3, 8, 4, 2, 7, 1, 6] 举例。为了方便手推，假设随机选中了第一个元素 5。
示例复制分区后       [3, 4, 2, 1]    [5]    [8, 7, 6]
左右排好后   [1, 2, 3, 4]    [5]    [6, 7, 8]

有 4 个数比 5 小，所以即使左右还没排好，也已经知道 5 最终在下标 4。归并排序按下标切开，左右两半的值可能交错，需要逐个比较合并。快速排序提前按大小分区，左右排好之后直接按顺序放在一起即可。
如果输入是 [5, 5, 5, 5]，所有元素都进中间组，一轮就结束。再对中间组递归会重复处理同一个问题，区间永远不会缩小。
  V1 用三个数组表达分区 
数组长度不超过 1，直接返回。
随机选出一个基准值。middle 初始为空，所以要从下标 0 遍历所有元素，基准值本身也要放进去。
根据比较结果分别追加到 left、middle、right。
接收左右递归的返回值，按左、中、右的顺序拼接。

JavaScript复制/**
 * 使用快速排序将整数数组升序排列，不调用内置 sort。
 * @param {number[]} nums 待排序的整数数组
 * @return {number[]} 排序后的数组
 */
function quickSort(nums) {
  if (nums.length <= 1) return nums;

  const pivot = nums[Math.floor(Math.random() * nums.length)];

  const left = [];
  const middle = [];
  const right = [];

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] < pivot) {
      left.push(nums[i]);
    } else if (nums[i] === pivot) {
      middle.push(nums[i]);
    } else {
      right.push(nums[i]);
    }
  }

  const sortedLeft = quickSort(left);
  const sortedRight = quickSort(right);

  return [...sortedLeft, ...middle, ...sortedRight];
}

console.log(quickSort([5, 3, 8, 4, 2])); // [2, 3, 4, 5, 8]
console.log(quickSort([3, -1, 3, 0])); // [-1, 0, 3, 3]
console.log(quickSort([5, 5, 5, 5])); // [5, 5, 5, 5]
console.log(quickSort([1, 2, 3])); // [1, 2, 3]
console.log(quickSort([4, 3, 2, 1])); // [1, 2, 3, 4]
console.log(quickSort([7])); // [7]
console.log(quickSort([])); // []

为什么还要写 V2？ V1 每轮都要创建三个数组，返回时还要拼出新数组。既然只需要让三类元素各占一段，就可以在原数组里交换元素，用下标记录每一段的位置。
  从「移动 5」到维护四个区域 最初的想法是遇到小的就与 5 交换，遇到大的先跳过。用前四个数试一下。
示例复制[5, 3, 8, 4]  3 比 5 小，交换
[3, 5, 8, 4]  跳过 8，再让 4 和 5 交换
[3, 4, 8, 5]  8 留在了 5 左边

问题出在跳过了 8。既然知道它大于 5，就先把它交换到未处理区域的末尾。这样左侧和中间都能保持连续。
三个指针各管哪里？
在当前闭区间 [left, right] 内，把随机选中的元素换到 left，保存它的值作为 pivot。此时已经确认了一个等于基准值的元素。



区域
下标范围
初始内容




小于
[left, lt)
空


等于
[lt, i)
刚放到 left 的基准值


未处理
[i, gt]
其余元素


大于
(gt, right]
空



所以 lt = left，i = left + 1，gt = right。每轮只看 nums[i]，让未处理区域减少一格。



当前值
交换谁
移动谁
为什么




小于 pivot
i 和 lt
lt++、i++
换回来的是已确认等于基准值的元素


等于 pivot
不交换
i++
直接并入等于区域


大于 pivot
i 和 gt
gt--
末尾换回来的值还没检查，i 留在原地



手推一整轮，观察 i 什么时候不动
仍选 5。表里的四列是同一个数组中的连续区域，— 表示空。指针值记录每步操作结束后的状态。



本步操作
小于
等于
未处理
大于
(lt, i, gt)




初始化
—
5
3, 8, 4, 2, 7, 1, 6
—
(0, 1, 7)


3 与 5 换
3
5
8, 4, 2, 7, 1, 6
—
(1, 2, 7)


8 与 6 换
3
5
6, 4, 2, 7, 1
8
(1, 2, 6)


6 与 1 换
3
5
1, 4, 2, 7
6, 8
(1, 2, 5)


1 与 5 换
3, 1
5
4, 2, 7
6, 8
(2, 3, 5)


4 与 5 换
3, 1, 4
5
2, 7
6, 8
(3, 4, 5)


2 与 5 换
3, 1, 4, 2
5
7
6, 8
(4, 5, 5)


7 与自己换
3, 1, 4, 2
5
—
7, 6, 8
(4, 5, 4)



观察下标 2，先后检查了 8、6、1。前两次只移动 gt。最后剩下 7 时 i === gt，仍有一个数要处理，所以循环条件必须包含等号。
碰到多个 5 时，小数和哪个 5 换？ 选第一个，也就是 lt 指向的 5。这样小于区域才会连续。
示例复制交换前   [3, 1]     [5, 5, 5]   [4, 2, 7]   [6, 8]
交换后   [3, 1, 4]  [5, 5, 5]   [2, 7]      [6, 8]

  V2 如何把一轮分区接到递归上？ 
外层函数接收数组。 quickSort(nums) 定义内部函数后，必须用 sort(0, nums.length - 1) 发起第一次调用。漏掉这行，函数就会原样返回输入。
内层函数接收下标。 sort(left, right) 始终操作同一个 nums。每轮用当前的左右边界初始化指针。left >= right 表示区间为空或只剩一个元素。
跳过整段相等元素。 循环结束时 i = gt + 1，等于区域就是 [lt, gt]。只递归处理 [left, lt - 1] 和 [gt + 1, right]。上表对应 sort(0, 3) 和 sort(5, 7)。
外层返回原数组。 交换已经改变了 nums，内部函数不需要返回数组，也不用展开拼接。

为什么随机选完还要交换到最左边？
早期固定取首元素时，逆序数组每次都选到最大值。分区规模从 n 变成 n − 1，曾在 1 万个逆序元素上触发调用栈溢出。随机选取能降低连续出现这种情况的概率。
以 [5, 12] 为例。闭区间长度为 12 - 5 + 1 = 8，随机偏移量为 0～7，加上起点 5 才得到下标 5～12。因为 i 从 left + 1 开始，必须先把选中的元素换到 left，否则被跳过的第一个元素未必等于基准值。
  V2 完整定稿与示例 JavaScript复制/**
 * 使用三路快速排序将整数数组原地升序排列，不调用内置 sort。
 * @param {number[]} nums 待排序的整数数组
 * @return {number[]} 排序后的原数组
 */
function quickSort(nums) {
  const sort = function (left, right) {
    if (left >= right) return;

    const randomIndex = left + Math.floor(Math.random() * (right - left + 1));
    [nums[left], nums[randomIndex]] = [nums[randomIndex], nums[left]];
    const pivot = nums[left];
    let lt = left;
    let i = lt + 1;
    let gt = right;

    while (i <= gt) {
      if (nums[i] < pivot) {
        [nums[lt], nums[i]] = [nums[i], nums[lt]];
        lt++;
        i++;
      } else if (nums[i] > pivot) {
        [nums[i], nums[gt]] = [nums[gt], nums[i]];
        gt--;
      } else {
        i++;
      }
    }

    sort(left, lt - 1);
    sort(gt + 1, right);
  };

  sort(0, nums.length - 1);

  return nums;
}

console.log(quickSort([5, 3, 8, 4, 2])); // [2, 3, 4, 5, 8]
console.log(quickSort([3, -1, 3, 0])); // [-1, 0, 3, 3]
console.log(quickSort([5, 5, 5, 5])); // [5, 5, 5, 5]
console.log(quickSort([1, 2, 3])); // [1, 2, 3]
console.log(quickSort([4, 3, 2, 1])); // [1, 2, 3, 4]
console.log(quickSort([7])); // [7]
console.log(quickSort([])); // []
console.log(quickSort([2, 1])); // [1, 2]
console.log(quickSort([5, 5, 8, 4, 5, 2])); // [2, 4, 5, 5, 5, 8]

 `,lc217:`从统计次数到发现重复就停 初稿想先知道每个数出现了几次，再看最高频次是否至少为 2。这个思路能得到正确答案。下面还原最初的关键逻辑，V1 文件里保留的是优化后的代码。
JavaScript复制const map = new Map();
for (const value of nums) {
  map.set(value, (map.get(value) ?? 0) + 1);
}
return Array.from(map.values()).sort((a, b) => b - a)[0] >= 2;

拿 [1, 2, 1, 3] 试一下。读完后得到频次 [2, 1, 1]，降序排列后取第一项 2，返回 true。回头看，读到第三个数 1 时，答案就确定了。后面无论接多少个数，前面两个 1 都还在。
可以分两步省掉多余的工作。

每读一个数就检查它是否出现过。第二次遇到它就返回 true，省掉剩余遍历、复制频次数组和排序。
只有第一次见到的数才会走到写入那一行。此时 map.get(value) 一定是 undefined，直接写入 1 即可。

V1 用 Map 标记出现过的值
JavaScript复制/**
 * @param {number[]} nums 整数数组
 * @return {boolean} 是否有任一值出现至少两次
 */
var containsDuplicate = function (nums) {
  const map = new Map();

  for (const value of nums) {
    if (map.has(value)) {
      return true;
    }
    map.set(value, 1);
  }

  return false;
};

V2 用 Set 表达“见过哪些数”
V1 中的 1 从来没有被读取过。把 map.set(value, 1) 换成 set.add(value)，保留查询和返回逻辑即可。



当前值
查询前的 Set
怎么做
查询后




第一个 1
空
没见过，加入
{1}


2
{1}
没见过，加入
{1, 2}


第二个 1
{1, 2}
已见过，返回 true
{1, 2}


3
—
不再读取
—



为什么先查再加？ 检查下标 i 时，集合里恰好是下标 0 到 i − 1 出现过的值。查到就能保证有两个不同位置。先加再查的话，哪怕输入只有 [7]，也会把刚加进去的 7 当成重复值。
为什么 false 写在循环外？ 没查到只能说明当前值第一次出现。例如 [1, 2, 1] 的前两步都没查到，最后一步才发现重复。全部检查完才能断定没有重复。
最终实现
JavaScript复制/**
 * @param {number[]} nums 整数数组
 * @return {boolean} 是否有任一值出现至少两次
 */
var containsDuplicate = function (nums) {
  const set = new Set();

  for (const value of nums) {
    if (set.has(value)) {
      return true;
    }
    set.add(value);
  }

  return false;
};

  复杂度与面试选择 设 n 是数组长度，m 是全数组不同值的数量，t 是实际读取的元素数。哈希操作按平均常数时间估算，初稿的排序按常见比较排序估算。



写法
时间
额外空间
什么时候停止




初稿统计并排序
O(n + m log m)
O(m)
统计完并排好频次


V1 Map / V2 Set
O(t)
O(已存的不同值数量)，最多 O(n)
第一次遇到重复值或读完


new Set(nums).size !== nums.length
O(n)
O(m)
构造完整集合后比较



初稿把 m 个频次复制到数组就要 O(m) 时间和空间。当 n 个数全不同时，排序的输入有 n 项，即使这些频次恰好都等于 1，也要在分析时交代排序成本。表中是通用上界，实际排序耗时取决于数据与实现。
面试优先写 V2。前两个数相同只读两项，最好 O(1)。全不同时读 n 项，存 n 个数。对比 LC1，两数之和要返回下标，所以需要 Map 保存位置。本题只需要判断是否见过，Set 就够了。
 `,lc1:`V1 · 枚举两个下标 拿到题目时，可以先把问题拆成两步。外层选第一个下标 i，内层让 j 从 i + 1 开始，逐个判断两数之和是否等于目标。这样同一个下标只会在一对中用一次，(i, j) 也只会检查一次。命中后直接返回。
JavaScript复制/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
};

最坏要检查 n × (n - 1) / 2 对。长度为 10,000 时最多检查 49,995,000 对。时间复杂度是 O(n²)，额外空间是 O(1)。
  V2 · 用 Map 一次遍历 从等式 nums[i] + nums[j] = target 出发，扫描到 nums[i] 时，需要的另一个数已经确定了，就是 target - nums[i]。V1 每次都要遍历其他位置确认这个数在不在。用 Map 保存已经看过的数字及其下标，就可以直接查。

用 target - nums[i] 算出配对数字 complement。
用 map.has(complement) 检查它是否已经出现。找到就用 map.get(complement) 取出下标，与当前下标一起返回。
查不到就执行 map.set(nums[i], i)，让后面的数字可以和当前位置配对。

用 nums = [3, 3]、target = 6 手算一遍。



当前下标
当前数字
要找的数
查找结果




0
3
3
Map 为空。查不到，存入 3 → 0。


1
3
3
查到另一个 3 在下标 0，返回 [1, 0]。



如果先存再查，第一个 3 就会找到自己，得到无效的 [0, 0]。先查再存保证 Map 里的下标都小于当前下标。对于任意一对有效答案，遍历到靠右的位置时，靠左的配对数字就已经在 Map 里。
下标 0 会让 if 判断为假
上例第二轮中，map.get(3) 得到的是有效下标 0。写成 if (map.get(3)) 或 if (matchIndex) 时，JavaScript 会把 0 当成假值，跳过返回，漏掉这组答案。

用 map.has(complement) 判断键是否存在，命中后再用 map.get(complement) 取下标。
也可以只调用一次 get，并判断 matchIndex !== undefined。这里 Map 中存的都是数字下标，键缺失时 get 才会返回 undefined。

完整实现
V2 曾把 target - nums[i] 写成 target = nums[i]，导致目标值被覆盖。例如 [2, 7, 11, 15]、目标 9，遍历到 7 时会去查 7，漏掉已经存入的 2。改回减法后，此时查到的配对数字是 2。
JavaScript复制/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (nums, target) {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (map.has(complement)) {
      return [i, map.get(complement)];
    }

    map.set(nums[i], i);
  }
};

  两版对比 


版本
如何寻找配对
时间复杂度
额外空间




V1
枚举每一对不同的下标
O(n²)
O(1)


V2
算出配对数字后直接查 Map
平均 O(n)
O(n)



复习时先试着从等式推导出 target - nums[i]，再用 [3, 3] 手算，检查自己能否解释为什么先查再存、为什么下标 0 需要显式判断。
 `,lc49:`从题意到分组 看到「重新排列」时，可以先想两个单词怎么判断是不是一组。&quot;eat&quot; 和 &quot;tea&quot; 的字母出现次数完全一样，只是顺序不同。把字母都按同一种顺序排列，它们就都会变成 &quot;aet&quot;。反过来，两个字符串排完完全相同，就意味着每个字母出现的次数相同，它们也就能通过重排变成彼此。
因此可以用排序后的字符串作为 Map 的键，用原字符串组成的数组作为值。每处理一个单词，只需要算出它的键，再查这个键对应的分组。这样就省掉了逐组找代表单词来比较的过程。
用原题第一组输入手算。



原字符串
排序后的键
该键对应的分组




&quot;eat&quot;
&quot;aet&quot;
[&quot;eat&quot;]


&quot;tea&quot;
&quot;aet&quot;
[&quot;eat&quot;, &quot;tea&quot;]


&quot;tan&quot;
&quot;ant&quot;
[&quot;tan&quot;]


&quot;ate&quot;
&quot;aet&quot;
[&quot;eat&quot;, &quot;tea&quot;, &quot;ate&quot;]


&quot;nat&quot;
&quot;ant&quot;
[&quot;tan&quot;, &quot;nat&quot;]


&quot;bat&quot;
&quot;abt&quot;
[&quot;bat&quot;]



排序只用来生成键。加入分组时要保留原字符串，例如把 &quot;tea&quot; 加进 &quot;aet&quot; 对应的数组。遇到 &quot;&quot; 时，排序后的键也是 &quot;&quot;，Map.has(&quot;&quot;) 可以正常判断该分组是否存在。输入中有重复字符串时，每次都要加入分组，保留原来的出现次数。
  初稿和定稿的区别 初稿的分组逻辑已经正确。最后用 Array.from(sortedStrSet).map(([, strArr]) => strArr) 收集结果。它先把 Map 转成一组 [键, 分组] 条目，再遍历条目取出分组。
定稿将变量改名为 sortedStrMap，并用 Array.from(sortedStrMap.values()) 收集结果。Map 的每个值已经是一个分组，直接迭代值就能得到最终的二维数组，也省掉了中间的键值对数组。
  完整实现 
对每个 str 用 split(&quot;&quot;).toSorted().join(&quot;&quot;) 生成分组键。
键已存在时，把 str 加进已有分组。第一次遇到该键时，创建分组 [str]。
遍历结束后，用 Array.from(sortedStrMap.values()) 返回所有分组。

JavaScript复制/**
 * @param {string[]} strs 待分组的字符串数组
 * @return {string[][]} 字母异位词分组
 */
var groupAnagrams = function (strs) {
  const sortedStrMap = new Map();

  for (const str of strs) {
    const sortedStr = str.split(&quot;&quot;).toSorted().join(&quot;&quot;);
    sortedStrMap.has(sortedStr)
      ? sortedStrMap.get(sortedStr).push(str)
      : sortedStrMap.set(sortedStr, [str]);
  }

  return Array.from(sortedStrMap.values());
};

设字符串数量为 n，最长字符串长度为 k。按常见的比较排序复杂度估算，每个字符串生成键最多需要 O(k log k)，整体时间为 O(n k log k)（当 k ≥ 2），全部字符串长度至多为 1 时为 O(n)。最多为每个分组保留一个长度不超过 k 的键，另有分组数组、原字符串的引用和当前字符串的临时字符数组。
split(&quot;&quot;) 已经创建了临时数组，所以也可以在它上面调用 sort()，省掉 toSorted() 创建的另一份字符数组。这只是生成键时的开销差异，当前定稿保留了 toSorted()。
复习时试着解释两件事。为什么 &quot;ab&quot; 和 &quot;aab&quot; 会落在不同的组里？为什么 &quot;ba&quot; 应该原样放进 &quot;ab&quot; 对应的分组？
 `,lc283:`V1 · 遇到零就删掉并追加到末尾 left 指向当前要检查的元素，right 用来缩小扫描范围。遇到 0 时，用 splice 删掉它并追加到末尾。此时后一个元素移到了 left，所以下一轮仍从这个位置检查。遇到非零元素才移动 left。整个过程保持非零元素的相对顺序。
JavaScript复制/**
 * @param {number[]} nums 要原地移动零的整数数组
 * @return {void} 直接修改 nums
 */
var moveZeroes = function (nums) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    if (nums[left] === 0) {
      nums.push(...nums.splice(left, 1));
      right--;
    } else {
      left++;
    }

    if (nums[right] === 0) {
      right--;
    }
  }
};

const nums1 = [0, 1, 0, 3, 12];
moveZeroes(nums1);
console.log(nums1); // 预期：[1, 3, 12, 0, 0]

const nums2 = [0];
moveZeroes(nums2);
console.log(nums2); // 预期：[0]

nums.splice(left, 1) 会创建一个装着被删元素的临时数组，... 再把里面的 0 传给 push。每次只删一个元素，所以单个返回数组始终长为 1，其峰值额外空间仍是 O(1)。更主要的开销是每次从中间删除都可能挪动后面的元素。许多零在前面时，同一批元素会被反复挪动，最坏时间是 O(n²)。
  V2 · 快慢指针原地写入 先想结果的形状。示例 [0, 1, 0, 3, 12] 的前面应该依次写入 1、3、12，剩下的两个位置补零。

read 是快指针，每轮都前进，负责读当前元素。
write 是慢指针，指向下一个非零元素该写的位置。遇到非零元素时，执行 nums[write] = nums[read]，再把 write 加一。遇到 0 时，只继续读。
第一趟结束时，write 等于非零元素的数量。从 write 一路写零到数组末尾。




read
读到的值
动作
write 更新后
已写好的非零前缀




0
0
跳过
0
[]


1
1
写到下标 0
1
[1]


2
0
跳过
1
[1]


3
3
写到下标 1
2
[1, 3]


4
12
写到下标 2
3
[1, 3, 12]



最后从下标 3 开始补零，得到 [1, 3, 12, 0, 0]。
为什么写入时不会覆盖还没读过的数？ 每次写入前，write 等于前面已经读到的非零元素数量，最多等于当前下标 read。所以写入的位置只会在 read 左边或当前格。非零元素按读取顺序写入，原有相对顺序也就保住了。
JavaScript复制/**
 * @param {number[]} nums 要原地移动零的整数数组
 * @return {void} 直接修改 nums
 */
var moveZeroes = function (nums) {
  let write = 0;

  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) {
      nums[write] = nums[read];
      write++;
    }
  }

  while (write < nums.length) {
    nums[write] = 0;
    write++;
  }
};

const nums1 = [0, 1, 0, 3, 12];
moveZeroes(nums1);
console.log(nums1); // 预期：[1, 3, 12, 0, 0]

const nums2 = [0];
moveZeroes(nums2);
console.log(nums2); // 预期：[0]

V2 两趟合计用 O(n) 时间，额外空间为 O(1)。函数直接修改传入的数组，示例在调用后打印数组。若想进一步减少写入，可以在 write === read 时跳过自赋值，补零时跳过原本就是 0 的位置，仍然按当前逻辑移动指针。
 `,lc167:`V1 · 枚举两个位置 先固定 slow，让 fast 从 slow + 1 扫到末尾。右边试完后，slow 前进一步，再把 fast 放到新的 slow + 1。找到目标和就把两个 JavaScript 下标各加 1 后返回。
JavaScript复制/**
 * @param {number[]} numbers 按非递减顺序排列的整数数组
 * @param {number} target 两个元素之和的目标值
 * @return {number[]} 从 1 开始计数的两个位置，按升序返回
 */
var twoSum = function (numbers, target) {
  let slow = 0;
  let fast = slow + 1;

  while (slow < numbers.length) {
    if (numbers[slow] + numbers[fast] === target) {
      return [slow + 1, fast + 1];
    }
    if (fast === numbers.length - 1) {
      slow += 1;
      fast = slow + 1;
      continue;
    }
    fast++;
  }
};

console.log(twoSum([2, 7, 11, 15], 9)); // 预期：[1, 2]
console.log(twoSum([2, 3, 4], 6)); // 预期：[1, 3]
console.log(twoSum([-1, 0], -1)); // 预期：[1, 2]

V1 能找到题目保证的唯一答案，额外空间是 O(1)。最坏要比较 n(n - 1) / 2 对，时间为 O(n²)。原因是每次比较只尝试了一个数对，数组的有序性还没用上。LeetCode 1「两数之和」曾用 Map 在一次遍历中找补数，这道题有 O(1) 额外空间要求，所以可以改用有序数组本身来排除候选位置。 两数之和题解
  V2 · 左右指针从两端向内收缩 把左指针放在下标 0，右指针放在末尾。任意一轮，left 和 right 分别指向当前候选范围内的最小值和最大值。

和太大，排除右边。 当前最小值和右端相加都大于目标。右端和范围内其他更大或相等的数相加，和只会更大或相等。因此答案不可能使用这个右端，执行 right--。
和太小，排除左边。 当前最大值和左端相加都小于目标。左端和范围内其他更小或相等的数相加，和只会更小或相等。因此答案不可能使用这个左端，执行 left++。
和正好等于目标，返回。 循环条件 left < right 保证两个位置不同。返回 [left + 1, right + 1] 转成从 1 开始的位置。

用 numbers = [1, 2, 4, 7, 11]、target = 9 手算一遍。表里的指针值是 JavaScript 下标。



left
right
当前和
操作




0
4
1 + 11 = 12
太大，排除下标 4。


0
3
1 + 7 = 8
太小，排除下标 0。


1
3
2 + 7 = 9
找到答案，返回 [2, 4]。



最终代码
JavaScript复制/**
 * @param {number[]} numbers 按非递减顺序排列的整数数组
 * @param {number} target 两个元素之和的目标值
 * @return {number[]} 从 1 开始计数的两个位置，按升序返回
 */
var twoSum = function (numbers, target) {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left] + numbers[right];
    if (sum > target) {
      right--;
      continue;
    }
    if (sum < target) {
      left++;
      continue;
    }
    return [left + 1, right + 1];
  }
};

console.log(twoSum([2, 7, 11, 15], 9)); // 预期：[1, 2]
console.log(twoSum([2, 3, 4], 6)); // 预期：[1, 3]
console.log(twoSum([-1, 0], -1)); // 预期：[1, 2]

每次未命中时，两指针之间的距离都会缩短 1，总共最多比较 n - 1 次，所以时间是 O(n)，额外空间是 O(1)。数组有重复值也可以，比如 [3, 3]、目标 6，两个相等的值来自不同位置，答案是 [1, 2]。
 `,lc11:`从枚举到双指针 任选两个下标 left < right。宽度是坐标差，不用加 1。水面超过短边就会溢出，中间的线不影响所选容器的容量。
JavaScript复制const high = Math.min(height[left], height[right]);
const width = right - left;
const area = high * width;

枚举所有配对需要算 n(n − 1)/2 次。10 万条线就有近 50 亿对。想减少计算，先问自己，固定某条边，有没有可能一次就算出它能装的最大水量？
为什么可以丢掉短边
先取最远的两端。假设左边高 1，右边高 7，间距为 8，容量就是 8。即使把右端换成一条高 100 的内侧线，左边仍然只能挡住 1，宽度至多为 7。所有保留这个左端的剩余配对都可以跳过。
推广到任意一轮，若左高不超过右高，对任何内部下标 k 都有
示例复制容量(left, k) = min(height[left], height[k]) × (k - left)
              ≤ height[left] × (k - left)
              ≤ height[left] × (right - left)
              = 容量(left, right)

第一步限制水位，第二步限制宽度。先把当前容量计入最大值，再移动左端，就不会丢失更大的答案。右边较矮时同理。每轮都能排除一个端点，直到不足两条线。
等高时双移会漏掉什么
用 [6, 100, 100, 6] 验证。先算下标 (0, 3)，容量为 18。



配对
最大容量
处理




保留左边的 6，换右边，即 (0, 1)、(0, 2)
12
可以跳过


保留右边的 6，换左边，即 (1, 3)、(2, 3)
12
可以跳过


两端都换，即 (1, 2)
100
双移后恰好检查这一对



等高时两个端点都符合短边的证明。只求最大容量时可以同时移动。V1 选择只移动右端，也正确，无需为这个分支再写一版。
  最终实现 JavaScript复制/**
 * @param {number[]} height 每条垂线的高度
 * @return {number} 容器可以储存的最大水量
 */
var maxArea = function (height) {
  let max = 0;
  let left = 0;
  let right = height.length - 1;

  while (left < right) {
    const high = Math.min(height[left], height[right]);
    const width = right - left;
    max = Math.max(max, high * width);
    if (height[left] >= height[right]) {
      right--;
    } else {
      left++;
    }
  }

  return max;
};

console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7])); // 49
console.log(maxArea([1, 1])); // 1

时间 O(n)，额外空间 O(1)。每轮间距减 1，共 n − 1 轮。
  追问延伸 · 返回一对最优下标 保留原来的移动规则。将循环前的 max 初始化为 -1，并声明 maxLeft 和 maxRight。用下面的判断替换更新最大值的那一行，循环结束返回 [maxLeft, maxRight]。
JavaScript复制const area = high * width;
if (area > max) {
  max = area;
  maxLeft = left;
  maxRight = right;
}

若初值为 0 且下标尚未赋值，输入 [0, 0] 时严格大于永远不成立。初值设为 -1 就能记录第一对合法下标。只返回容量时原代码的初值 0 完全正确。
 `,lc15:`从三数之和拆成两数之和 直接枚举三个不同下标，最坏要 O(n³)。固定一个值 nums[i] 后，其余两个数的目标和就变成 -nums[i]。先把数组按数值升序排序，就能在 i 右边用「两数之和 II」的左右指针找配对。固定 i 后，从 i + 1 和末尾开始，和太小就移动左指针，和太大就移动右指针。因为始终有 i < left < right，三个下标互不相同。 两数之和 II 题解
  V1 · 搜完后用 Set 去重 排序使每个找到的三元组都按值升序排列。V1 找到一个结果就加入数组，最后把三元组转成字符串，用 Set 去重，再转回数组。JavaScript 的 Set 按对象身份比较数组，所以两个分别创建的 [-2, 0, 2] 要转成同一个字符串才能用这套写法合并。
例如 [-2, 0, 0, 2]，固定 -2 后，两个 0 都能与末尾的 2 配对。V1 命中时只把左指针向右移动一格，因此会先加入两次同样的三元组，最后再合并。
JavaScript复制/**
 * @param {number[]} nums 待查找的整数数组
 * @return {number[][]} 所有值不重复且和为 0 的三元组
 */
var threeSum = function (nums) {
  nums = nums.sort((a, b) => a - b);
  const result = [];

  for (let i = 0; i < nums.length; i++) {
    let left = i + 1;
    let right = nums.length - 1;

    while (left < right) {
      const target = -nums[i];
      const leftAndRight = nums[left] + nums[right];
      if (leftAndRight === target) {
        result.push([nums[i], nums[left], nums[right]]);
        left++;
        continue;
      }

      leftAndRight > target ? right-- : left++;
    }
    while (nums[i] === nums[i + 1]) {
      i++;
    }
  }

  const set = new Set(
    result.map((arr) => {
      return JSON.stringify(arr);
    }),
  );

  return Array.from(set).map((arr) => JSON.parse(arr));
};

// [-4, -1, -1, 0, 1, 2];
console.log(threeSum([-1, 0, 1, 2, -1, -4])); // 预期：[[-1, -1, 2], [-1, 0, 1]]
console.log(threeSum([0, 1, 1])); // 预期：[]
console.log(threeSum([0, 0, 0])); // 预期：[[0, 0, 0]]

  V2 · 搜索时跳过相同的值 去重发生在两处。

外层固定值去重。 一个值作为固定值搜完后，跳过后面紧挨着的相同值。第一次搜索的范围已经包含后面那些相同值，所以仍然能找到 [-1, -1, 2] 这样的三元组。
命中后去重。 固定值和左端值都已确定时，能配对的右端值只有一种。固定值和右端值都已确定时也一样。因此记录结果后可以同时移动两端，再跳过与刚用过的值相同的位置。左边和左邻比较，右边和右邻比较。

这样每次写入 result 的三元组都只出现一次，可以直接返回结果。V2 也把 target = -nums[i] 提到内层循环外，每个固定值只计算一次。
JavaScript复制/**
 * @param {number[]} nums 待查找的整数数组
 * @return {number[][]} 所有值不重复且和为 0 的三元组
 */
var threeSum = function (nums) {
  nums = nums.sort((a, b) => a - b);
  const result = [];

  for (let i = 0; i < nums.length; i++) {
    let L = i + 1;
    let R = nums.length - 1;
    const target = -nums[i];

    while (L < R) {
      const leftAndRight = nums[L] + nums[R];
      if (leftAndRight === target) {
        result.push([nums[i], nums[L], nums[R]]);
        L++;
        R--;

        while (L < R && nums[L] === nums[L - 1]) L++;
        while (L < R && nums[R] === nums[R + 1]) R--;

        continue;
      }

      leftAndRight > target ? R-- : L++;
    }
    while (nums[i] === nums[i + 1]) i++;
  }

  return result;
};

// [-4, -1, -1, 0, 1, 2];
console.log(threeSum([-1, 0, 1, 2, -1, -4])); // 预期：[[-1, -1, 2], [-1, 0, 1]]
console.log(threeSum([0, 1, 1])); // 预期：[]
console.log(threeSum([0, 0, 0])); // 预期：[[0, 0, 0]]

  V3 · 用最小和、最大和提前判断 对每个固定下标 i，最小的三数和取右边最小的两个值，最大的三数和取数组末尾的两个值。只枚举 i < n - 2，保证右侧至少还有两个位置，这两种组合都用的是不同下标。



检查
为什么可以提前跳过
代码动作




nums[i] + nums[i + 1] + nums[i + 2] > 0
当前最小和已经为正，后面固定值对应的最小和只会更大或相等。
break，结束整个搜索。


nums[i] + nums[n - 2] + nums[n - 1] < 0
当前最大和仍为负，换一个更大的固定值之后还有机会。
continue，换下一个固定值。



两条判断都是严格不等。最小和或最大和恰好等于 0 时，该组合本身就是答案，还要进入双指针扫描。
手算原题示例
[-1, 0, 1, 2, -1, -4] 排序后是 [-4, -1, -1, 0, 1, 2]。



当前固定值
发生了什么




下标 0 的 -4
最大和是 -4 + 1 + 2 = -1，只跳过这一轮。


下标 1 的 -1
左边另一个 -1 与右端 2 凑出 [-1, -1, 2]。两端向内走，接下来用 0 和 1 凑出 [-1, 0, 1]。


下标 2 的 -1
和上一个固定值相同，跳过。


下标 3 的 0
最小和是 0 + 1 + 2 = 3，结束搜索。



最终代码
JavaScript复制/**
 * @param {number[]} nums 待查找的整数数组
 * @return {number[][]} 所有值不重复且和为 0 的三元组
 */
var threeSum = function (nums) {
  nums = nums.sort((a, b) => a - b);
  const result = [];
  const n = nums.length;

  // 固定一个数后，右边至少还得剩两个位置，这样 nums[i + 1] 和 nums[i + 2] 才不会越界。
  for (let i = 0; i < n - 2; i++) {
    // 如果固定值和上一个固定值相同，就continue
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    // 因为已经对数组进行升序排列
    // 如果 最小的和 都大于0，就break
    // 最小和已大于 0，后面的最小和只会更大或相等，结束搜索。
    if (nums[i] + nums[i + 1] + nums[i + 2] > 0) break;
    // 如果当前固定值的 最大的和 都小于0，就continue
    // 最大和仍小于 0，当前 i 无解，换下一个 i 还有机会。
    if (nums[i] + nums[n - 2] + nums[n - 1] < 0) continue;

    let L = i + 1;
    let R = nums.length - 1;
    const target = -nums[i];

    while (L < R) {
      const leftAndRight = nums[L] + nums[R];
      if (leftAndRight === target) {
        result.push([nums[i], nums[L], nums[R]]);
        L++;
        R--;

        while (L < R && nums[L] === nums[L - 1]) L++;
        while (L < R && nums[R] === nums[R + 1]) R--;

        continue;
      }

      leftAndRight > target ? R-- : L++;
    }
  }

  return result;
};

// [-4, -1, -1, 0, 1, 2];
console.log(threeSum([-1, 0, 1, 2, -1, -4])); // 预期：[[-1, -1, 2], [-1, 0, 1]]
console.log(threeSum([0, 1, 1])); // 预期：[]
console.log(threeSum([0, 0, 0])); // 预期：[[0, 0, 0]]

三版都使用原地排序。排序后的双指针扫描最坏仍为 O(n²)，V3 少扫了能提前确认无解的范围。比如输入是 [1, 2, …, 3000] 时，V2 的内层循环会执行 4,495,501 次，V3 在第一个固定位置就结束。V3 的扫描部分除结果数组外只维护常数个变量，JavaScript 内置排序的额外空间由运行时实现决定。
 `,lc643:`V1 · 枚举窗口，每次重新求和 长度为 k 的连续子数组可以看成一个窗口。start 和 end 分别指向窗口的两端，两端都包含，所以 end = start + k - 1。用 p 从左到右读入当前窗口的元素，到达 end 后计算平均数。然后窗口整体右移一格，把 p 拉回新的 start，并将 sum 清零。
JavaScript复制/**
 * @param {number[]} nums 输入的整数数组
 * @param {number} k 连续子数组的长度
 * @return {number} 所有长度为 k 的连续子数组中的最大平均值
 */
var findMaxAverage = function (nums, k) {
  let start = 0;
  let end = start + k - 1;
  let maxAverage = -Infinity;
  let p = start;
  let sum = 0;

  while (end < nums.length) {
    sum += nums[p];
    if (p === end) {
      maxAverage = Math.max(sum / k, maxAverage);
      start++;
      end++;
      p = start;
      sum = 0;
      continue;
    }
    p += 1;
  }

  return maxAverage;
};

console.log(findMaxAverage([1, 12, -5, -6, 50, 3], 4)); // 预期：12.75
console.log(findMaxAverage([5], 1)); // 预期：5

这版可以找到正确答案，但相邻窗口共享 k - 1 个元素，每次清零都会把它们重新加一遍。共有 n - k + 1 个窗口，时间为 O(k(n - k + 1))，最坏是 O(n²)。额外空间是 O(1)。
  V2 · 让窗口和随窗口移动 窗口向右挪一格时，中间的元素都留在窗口里。只需从旧窗口的和里减去左边出去的元素，再加上右边进来的元素。
用原题的 nums = [1, 12, -5, -6, 50, 3]、k = 4 手算。



窗口下标
窗口内容
窗口和




[0, 3]
[1, 12, -5, -6]
第一个窗口逐项累加，得到 2。


[1, 4]
[12, -5, -6, 50]
移出 1，加入 50，得到 2 - 1 + 50 = 51。


[2, 5]
[-5, -6, 50, 3]
移出 12，加入 3，得到 51 - 12 + 3 = 42。



在这份代码里，「减掉旧左端」和「加上新右端」分在相邻两轮。以第一个窗口为例：

p = 3 时把 -6 加进来。此时 p === end，sum = 2，表示窗口完整，可以更新最大和。
执行 sum = sum - nums[start] 移出旧左端的 1。窗口边界各加一，p 也走到下一格。
下一轮把 nums[4] 的 50 加进来，sum 就变成新窗口的完整和 51。此时才能再次更新最大和。

每个窗口都除以同一个正数 k，相同的除数不会改变大小顺序。因此循环里只比较窗口和，最后返回 maxSum / k。本例答案为 51 / 4 = 12.75。用 -Infinity 初始化 maxSum，这样全负数也能正确更新。例如 [-8, -3, -5]、k = 2 的两个窗口和分别是 -11 和 -8，最大平均值是 -4。
最终代码
JavaScript复制/**
 * @param {number[]} nums 输入的整数数组
 * @param {number} k 连续子数组的长度
 * @return {number} 所有长度为 k 的连续子数组中的最大平均值
 */
var findMaxAverage = function (nums, k) {
  let start = 0;
  let end = start + k - 1;
  let p = start;
  let sum = 0;
  let maxSum = -Infinity;

  while (end < nums.length) {
    sum += nums[p];
    if (p === end) {
      maxSum = Math.max(sum, maxSum);
      sum = sum - nums[start];
      start++;
      end++;
    }
    p += 1;
  }

  return maxSum / k;
};

console.log(findMaxAverage([1, 12, -5, -6, 50, 3], 4)); // 预期：12.75
console.log(findMaxAverage([5], 1)); // 预期：5

p 只向右走，每个元素最多加入一次、移出一次，时间是 O(n)，额外空间是 O(1)。k = 1 时，每读一个数就能比较一次。k = n 时，只有唯一一个完整窗口。
 `,lc1423:`从剩下的牌想到拿走的牌 先用一组牌看清两种解法。对 [1,2,3,4,5,6,1] 取 3 张，如果先左后右再左，和先取左边两张再取右边一张，最后拿到的都是左端的 1、2 和右端的 1。只要确定左右各取几张，得分就确定了。
V1 固定剩余区间的长度
每次只从两端拿，剩下的牌始终连在一起。设左边取了 x 张，那么右边取了 k - x 张，剩余区间从下标 x 开始，长度为 n - k。让 x 从 0 走到 k，恰好能枚举所有这样的区间。
示例中总和是 22，留下 4 张。按剩余区间从左到右移动，得到下表。



左取 / 右取
剩下的牌
窗口和
取牌得分




0 / 3
1、2、3、4
10
12


1 / 2
2、3、4、5
14
8


2 / 1
3、4、5、6
18
4


3 / 0
4、5、6、1
16
6



总和固定，最小窗口和为 10，所以最多拿到 22 - 10 = 12 分。

求总和。若 k 等于 n，直接返回总和，避免把空窗口当成非空窗口处理。
每轮加入右端。窗口不足 n - k 张时，继续向右扩展。
凑齐后先记录最小和，再移出左端一张。下一轮只会补进一张，所以每轮最多移出一次。第一轮记下 10，减去 1，下一轮加上 5 就得到 14。
返回总和减最小和。走到这一步一定有至少一个完整窗口，最终版已去掉对 Infinity 的重复判断。

JavaScript复制/**
 * @param {number[]} cardPoints 按排列顺序给出的每张卡牌的点数
 * @param {number} k 必须拿取的卡牌数量
 * @return {number} 可以获得的最大点数
 */
var maxScore = function (cardPoints, k) {
  const len = cardPoints.length;
  let min = Infinity,
    totalSum = 0,
    sum = 0,
    left = 0;

  for (let i = 0; i < len; i++) {
    totalSum += cardPoints[i];
  }

  if (len === k) {
    return totalSum;
  }

  for (let right = 0; right < len; right++) {
    sum += cardPoints[right];
    if (right - left + 1 < len - k) {
      continue;
    }

    min = Math.min(min, sum);
    sum -= cardPoints[left];
    left++;
  }

  return totalSum - min;
};

V2 为什么可以只看两端
V1 能通过题目，但十万张牌只取三张时，求总和仍然要读十万张。此时只有最左三张和最右三张可能入选。直接从全取左边开始，每轮用一张右边的牌替换左边的一张，就能复用上轮得分。
先想清楚 i 表示什么。 进入第 i 轮时，右边已经取了 i 张，左边取了 k - i 张。左边选中的下标从 0 到 k - i - 1，所以移出 k - 1 - i。右边已经取了从 n - i 到 n - 1 的牌，紧挨着它们的下一张在 n - 1 - i。换完后右边才是 i + 1 张。



i
换完后左取 / 右取
移出下标及点数
加入下标及点数
当前和
最大和




初始化
3 / 0
—
—
1 + 2 + 3 = 6
6


0
2 / 1
2 → 3
6 → 1
6 - 3 + 1 = 4
6


1
1 / 2
1 → 2
5 → 6
4 - 2 + 6 = 8
8


2
0 / 3
0 → 1
4 → 5
8 - 1 + 5 = 12
12



对照 V1 的表，四种得分恰好倒序出现。初始化覆盖全左，循环 k 次覆盖右侧取 1 到 k 张。用第一种合法得分初始化 max，也适用于允许负分的扩展题。若 k 等于 n，每次移出和加入的下标相同，无需特判。
面试推荐代码
JavaScript复制/**
 * @param {number[]} cardPoints 按排列顺序给出的每张卡牌的点数
 * @param {number} k 必须拿取的卡牌数量
 * @return {number} 可以获得的最大点数
 */
var maxScore = function (cardPoints, k) {
  let sum = 0;

  for (let i = 0; i < k; i++) {
    sum += cardPoints[i];
  }
  let max = sum;

  // 从右侧取的数量
  for (let i = 0; i < k; i++) {
    const deleteIndex = k - 1 - i;
    const addIndex = cardPoints.length - 1 - i;
    sum = sum - cardPoints[deleteIndex] + cardPoints[addIndex];
    max = Math.max(max, sum);
  }

  return max;
};

复杂度与验证



版本
时间
额外空间
原因




V1
O(n)
O(1)
求总和、滑动固定窗口各扫描一次


V2
O(k)
O(1)
初始化累加 k 次，随后换牌 k 次



当 k 远小于 n 时，V2 访问的牌更少。若 k 等于 n，两版都为线性时间，V1 求和后即可返回。
 `,lc209:`解题过程 前两题给定窗口长度，每次往右移一格，就加入一个数、移出一个数。这题给定的是窗口和的下限，长度要自己找。可以从枚举入手，固定一个右端，问「从哪里开始，才能让这段区间既达标又尽量短？」
题目给定的元素全是正整数。右端每加入一个数，窗口和就变大。固定右端后，从左边每移出一个数，窗口和就变小。因此窗口达标后可以逐个试着移出左端。一旦试算发现移出后会低于 target，继续移除只会让和更小，当前窗口就是这轮能得到的最短达标窗口。
已经移出的左端也不用再回头。移出时，以那个位置开头的窗口已经达标，更短的达标窗口也会在同一轮被检查到。以后把右端再往右移，任何从旧位置开头的窗口只会比当时更长，无法刷新已经找到的最短长度。
  从 V1 到 V2 


版本
怎么实现
为什么继续改




V1
用一个 while 轮流扩右端、缩左端。达标就记录长度并移出左端，下一轮继续检查同一个右端。
同一个右端可能被处理多轮，所以要用 lastEnd 防止重复加数。结果正确，但阅读时要同时跟踪两个指针、窗口和以及 lastEnd。


V2
外层 for 每轮加入一个右端，内层 while 负责连续缩左端。先试算移出后的和，缩到不能再缩后，只记录一次长度。
每个右端天然只加入一次，可以省掉 lastEnd。同一个右端只需要留下最短的达标窗口，所以也省去了记录较长候选的步骤。



V2 每一步怎么做

用 left 和 right 表示当前窗口的两端，s 保存窗口内的元素和。每轮先执行 s += nums[right]。
检查 s - nums[left] >= target。减掉左端后仍达标，就实际移出它并执行 left++。一直重复到移出下一个数会低于目标。只剩一个数时，移出后和为 0，由于 target > 0，这一步也会自然停下来。
循环结束后检查 s >= target。这一步仍然需要，因为本轮的窗口可能从一开始就没达标。达标时用 right - left + 1 更新最短长度，两个下标都包含在窗口里。长度为 1 就可以直接返回。
min 初始为 n + 1，比任何合法长度都大。遍历结束时，如果它还大于 n，说明没有记录过达标窗口，返回 0。

用样例走一遍
target = 7，nums = [2, 3, 1, 2, 4, 3]。



right
加入后窗口（和）
缩完左端后的窗口（和）
当前最短长度




0
[2]（2）
[2]（2）
未找到


1
[2, 3]（5）
[2, 3]（5）
未找到


2
[2, 3, 1]（6）
[2, 3, 1]（6）
未找到


3
[2, 3, 1, 2]（8）
[2, 3, 1, 2]（8）
4


4
[2, 3, 1, 2, 4]（12）
[1, 2, 4]（7）
3


5
[1, 2, 4, 3]（10）
[4, 3]（7）
2



最后一轮，移出 1 后还剩 9，再移出 2 后还剩 7。如果继续移出 4，就只剩 3。因此停在 [4, 3]，记录长度 2。这里用 >= 保证窗口和刚好等于目标时也算达标。
  最终实现 JavaScript复制/**
 * @param {number} target 子数组元素和需要达到的下限
 * @param {number[]} nums 正整数数组
 * @return {number} 符合条件的最短子数组长度，无解时返回 0
 */
var minSubArrayLen = function (target, nums) {
  const n = nums.length;
  let min = n + 1;
  let s = 0;
  let left = 0;

  for (let right = 0; right < n; right++) {
    s += nums[right];

    while (s - nums[left] >= target) {
      s -= nums[left];
      left++;
    }

    if (s >= target) {
      if (right - left + 1 === 1) return 1;
      min = Math.min(min, right - left + 1);
    }
  }

  return min <= n ? min : 0;
};

console.log(minSubArrayLen(7, [2, 3, 1, 2, 4, 3])); // 预期：2
console.log(minSubArrayLen(4, [1, 4, 4])); // 预期：1
console.log(minSubArrayLen(11, [1, 1, 1, 1, 1, 1, 1, 1])); // 预期：0

右端最多前进 n 次，左端总共也最多前进 n 次。虽然内层有 while，左端不会为每个右端重新从头扫描。时间复杂度为 O(n)，额外空间复杂度为 O(1)。
 `,lc3:`解题过程 题目要的是一段连续的字符。可以先从枚举想起，选定一个起点，不断向右加字符，第一次遇到重复就停。换一个起点再试，又会检查很多已经看过的字符。
试着换个问法。每次读到一个新字符，以它结尾的最长无重复子串从哪里开始？ 假设上轮窗口是 &quot;pw&quot;，这轮读到第二个 w。要保留新的 w，左端就要越过旧的 w。只删 p 还不够，因为窗口里仍然有两个 w。可以确定的是，任何从旧 w 或更早的位置开始、以新 w 结尾的子串，都会包含这两个 w。以后右端再往右扩，这两个 w 也仍会留在那些子串里，所以左端不必退回去。
由此得到可变窗口的规则。右端每轮处理一个新字符，发生重复时才向右移动左端，并且只移到重复解除为止。这样留下的就是该右端能得到的最长合法窗口。比较每轮的长度即可得到全局最大值。
  从 V1 到 V2 


版本
怎么找重复并缩窗
为什么继续改




V1
用字符串 str 存窗口。追加右端字符后，从头找它第一次出现的位置。如果这个位置比末尾早，就用 slice(index + 1) 越过旧字符。
思路正确。初稿在发现重复后又查找了一次，随后复用了第一次得到的下标。但每轮仍要在 str 中逐个比较字符，遇到重复还要切出新的子串。


V2
用左右下标表示窗口，通过 Set 查询新字符是否已经在窗内。每移出一个左端字符，就从集合里删掉它。
原字符串可以直接通过 s[left] 和 s[right] 读取。窗内成员交给集合维护，省去了逐轮扫描字符串和截取子串。



V1 在缩窗分支直接 continue 也成立。发生重复时，至少要删除一个旧字符，再加上新字符，所以缩完的窗口长度最多等于上一轮已经比较过的长度。V2 在每轮末尾统一更新 max，更容易看清更新答案的时机。
  V2 每一步怎么做 
初始化 left = 0、max = 0 和一个空的 charSet。每轮开始时，集合里的字符对应下标 left 到 right - 1 的窗口，窗口内没有重复。空字符串直接返回初始值 0。
用 charSet.has(s[right]) 检查新字符。如果已经存在，就执行 charSet.delete(s[left]) 和 left++，直到集合中没有这个字符。要用 while，因为第一个移出的字符可能还没到重复位置。
执行 charSet.add(s[right])。先处理重复，再加入新字符，集合中的每个字符才能和当前窗口里的一个位置对应上。
此时窗口两端都是有效位置，长度为 right - left + 1，用它更新 max。

const charSet 固定的是变量绑定。整个循环一直使用同一个集合，add 和 delete 仍然可以更新它的内容。
跟着样例走一遍
s = &quot;pwwkew&quot;。



right
新字符
从左边移出的字符
加入后的窗口
当前最大长度




0
p
—
&quot;p&quot;
1


1
w
—
&quot;pw&quot;
2


2
w
p、旧的 w
&quot;w&quot;
2


3
k
—
&quot;wk&quot;
2


4
e
—
&quot;wke&quot;
3


5
w
旧的 w
&quot;kew&quot;
3



第 3 轮移出 p 后，集合里还有 w，所以左端必须再移动一次。最后一轮左端恰好指着旧 w，只移一次就够。两轮执行的是同一个 while 条件。
  最终实现 JavaScript复制/**
 * @param {string} s 输入字符串
 * @return {number} 无重复字符的最长连续子串的长度
 */
var lengthOfLongestSubstring = function (s) {
  let max = 0;
  const charSet = new Set();
  let left = 0;

  for (let right = 0; right < s.length; right++) {
    while (charSet.has(s[right])) {
      charSet.delete(s[left]);
      left++;
    }
    charSet.add(s[right]);
    max = Math.max(max, right - left + 1);
  }

  return max;
};

console.log(lengthOfLongestSubstring(&quot;baaabca&quot;)); //3

console.log(lengthOfLongestSubstring(&quot;cdcda&quot;)); //3

console.log(lengthOfLongestSubstring(&quot;ccbbcc&quot;)); //2
console.log(lengthOfLongestSubstring(&quot;bbba&quot;)); //2
console.log(lengthOfLongestSubstring(&quot;abcabcbb&quot;)); // 预期：3
console.log(lengthOfLongestSubstring(&quot;bbbbb&quot;)); // 预期：1
console.log(lengthOfLongestSubstring(&quot;pwwkew&quot;)); // 预期：3
console.log(lengthOfLongestSubstring(&quot;&quot;)); // 预期：0

设 n 为字符串长度，w 为最长无重复子串的长度。按集合查询、插入和删除平均为 O(1) 计，每个位置最多进窗和出窗各一次，总时间为 O(n)，额外空间为 O(w)。
 `,lc303:`解题过程 V1 在 sumRange(left, right) 里从 left 加到 right，两端都计入，结果正确。问题在于每次查询都要重新加一遍。例如查询 [0, 2] 后再查 [0, 5]，前三个数会被加两次。数组在多次查询之间保持不变，可以把这些常用的累加结果提前算好。
1. 在构造函数里算前缀和
让 prefix[i] 表示原数组前 i 个数的和，覆盖下标 0 到 i - 1。前 0 个数的和是 0，所以先写 prefix[0] = 0。每读到一个 nums[i]，就在前 i 个数的和上加它，得到前 i + 1 个数的和。



i（取了几个数）
0
1
2
3
4
5
6




本次加进来的数
—
-2
0
3
-5
2
-1


prefix[i]
0
-2
-2
1
-4
-2
-3



原题样例有 6 个数，前缀和从「取 0 个数」一直存到「取 6 个数」，所以需要 7 个位置。一般长度就是 nums.length + 1。
2. 在查询时用两个前缀作差
求 sumRange(2, 5) 时，先拿前 6 个数的和 prefix[6] = -3，它包含下标 0 到 5。再减去前 2 个数的和 prefix[2] = -2，也就是去掉下标 0 和 1。剩下的恰好是下标 2 到 5，结果为 -3 - (-2) = -1。



要保留的区间
先取到哪里
减去哪部分




[left, right]（两端都包含）
prefix[right + 1]，包含下标 right
prefix[left]，仅包含下标 left 之前的元素



当 left = 0 时，减去的就是 prefix[0] = 0，所以从数组开头查也能用同一条公式。若 left = right，两个前缀刚好相差该位置的一个数。
  从 V1 到 V2 


版本
做法
为什么继续改




V1
构造时保存原数组，每次查询遍历指定区间。
正确，但多次查询会重复累加。一次全区间查询需要 O(n) 时间。


V2
构造时预计算前缀和，查询时直接作差。
一次预计算之后，每次查询只需要读取两项并相减。



V2 初稿从 [0] 开始，用一个运行中的 sum 记录累计值，再逐项 push。定稿提前确定数组长度，直接用 prefix[i + 1] = prefix[i] + nums[i] 写出递推，省去了单独的 sum 变量。循环从 i = 0 开始，每轮只读已经计算好的前缀，写入下一项。两种构造方式的时间和空间复杂度相同。
  一维前缀和模板 采用「prefix[i] 是前 i 个数的和」这一定义时，可以直接记下三行。
示例复制prefix[0] = 0
prefix[i + 1] = prefix[i] + nums[i]
区间 [left, right] 的和 = prefix[right + 1] - prefix[left]

后面遇到连续区间求和，先写清左右端点是否包含在内，再看题目给了什么。303 给了两端，直接算差值。下一道 724 给了一个候选下标，需要把它左侧和右侧分别写成区间，同时跳过该下标自身。
  最终实现 JavaScript复制/**
 * @param {number[]} nums 用于初始化查询对象的整数数组
 */
var NumArray = function (nums) {
  this.prefix = Array(nums.length + 1);
  this.prefix[0] = 0;
  for (let i = 0; i < nums.length; i++) {
    this.prefix[i + 1] = this.prefix[i] + nums[i];
  }
};

/**
 * @param {number} left 区间左端下标
 * @param {number} right 区间右端下标
 * @return {number} 包含两端的区间元素和
 */
NumArray.prototype.sumRange = function (left, right) {
  return this.prefix[right + 1] - this.prefix[left];
};

const numArray = new NumArray([-2, 0, 3, -5, 2, -1]);
console.log(numArray.sumRange(0, 2)); // 预期 1
console.log(numArray.sumRange(2, 5)); // 预期 -1
console.log(numArray.sumRange(0, 5)); // 预期 -3

设 n 为数组长度，q 为查询次数。V1 最坏用时 O(nq)。V2 构造用时 O(n)，单次查询用时 O(1)，总时间为 O(n + q)，额外空间为 O(n)。
 `,lc724:`解题过程 中心下标把数组分成三部分。以 [1, 7, 3, 6, 5, 6] 的下标 3 为例，左边是 [1, 7, 3]，中间是 6，右边是 [5, 6]。左右两边的和都是 11。从左往右依次检查，遇到的第一个合法下标就是题目要求的最左答案。
最直接的做法是每检查一个下标就重新算左右两边的和。但相邻下标之间只隔一个位置，没必要把走过的元素反复加起来。这道题可以先用前缀和写出左右两边，再看哪些信息值得保留。
  V1 用前缀和数组算左右两边 沿用上一题的定义，prefix[i] 是前 i 个元素的和。对于候选下标 i：

左侧包含下标 0 到 i - 1，和为 prefix[i]。
prefix[i + 1] 已经加上了 nums[i]。用总和 prefix[n] 减去它，剩下的就是右侧，也就是 prefix[n] - prefix[i + 1]。

V1 初稿先用 prefix[i + 1] - nums[i] 算左侧。这个式子成立，定稿用等价的 prefix[i] 直接读取，含义更清楚。两端也能用同一套公式，i = 0 时左侧是 prefix[0] = 0，i = n - 1 时右侧是 prefix[n] - prefix[n] = 0。 V1 源码
  V2 只保留当前的左侧和 把 V1 的右侧公式展开。因为 prefix[i + 1] = prefix[i] + nums[i]，所以：
示例复制总和 = 左侧和 + 当前元素 + 右侧和
右侧和 = 总和 - 当前元素 - 左侧和

第二遍扫描时，每轮只用到当前下标的左侧和。它从 0 开始，向右移一格就加上刚检查过的元素，因此可以用一个变量 leftS 保存它。

第一遍遍历求总和 s。
第二遍遍历到 i 时，leftS 已经包括下标 0 到 i - 1 的元素。计算 s - nums[i] - leftS 得到右侧和。
两边相等就返回 i。否则执行 leftS += nums[i]，给检查下一个下标准备左侧和。
扫完整个数组还没找到就返回 -1。

先比较，再累加当前元素。 例如检查下标 3 时，左侧只有 1 + 7 + 3 = 11。如果先把当前的 6 加进去，就会用 17 参与比较，把中心元素也算进了左侧。V2 初稿在累加处将 leftS 写成了 lefts，触发了 ReferenceError。定稿已统一变量名。
跟着样例走一遍
nums = [1, 7, 3, 6, 5, 6]，总和 s = 28。



i
当前元素
比较时的 leftS
右侧和 28 - nums[i] - leftS
本轮结果




0
1
0
27
不相等，下一轮左侧和是 1


1
7
1
20
不相等，下一轮左侧和是 8


2
3
8
17
不相等，下一轮左侧和是 11


3
6
11
11
相等，返回下标 3



  两版的时间与额外空间 


版本
时间
额外空间
空间由什么决定




V1
O(n)
O(n)
prefix 留下了全部 n + 1 项前缀和。


V2
O(n)
O(1)
总和、左侧和、循环下标始终只需要固定几个位置。



判断额外空间时，看运行中最多同时保存多少额外数据，以及它是否随输入规模增长。leftS 更新 n 次仍然只存一个数。长度固定为 2 的辅助数组也只占 O(1) 空间。输入本身的 nums 不计入这两版的额外空间。
  最终实现 JavaScript复制/**
 * @param {number[]} nums 输入的整数数组
 * @return {number} 最左侧的中心下标，无解时返回 -1
 */
var pivotIndex = function (nums) {
  let s = 0;

  for (let i = 0; i < nums.length; i++) {
    s += nums[i];
  }

  // 假设元素和为 s，假设中心坐标为 i，左侧元素和为 leftS
  // leftS = nums[0] + nums[1] + nums[2] + ... + nums[i-1]
  // 那么右侧元素和就是 s - nums[i] - leftS
  // 因为题目要求 左侧元素和 = 右侧元素和
  // 所以：leftS = s - nums[i] - leftS
  // 在遍历寻找中心坐标时，随着目标坐标的移动 累加左侧元素和
  let leftS = 0;
  for (let i = 0; i < nums.length; i++) {
    if (leftS === s - nums[i] - leftS) {
      return i;
    }
    leftS += nums[i];
  }
  return -1;
};

console.log(pivotIndex([1, 7, 3, 6, 5, 6])); // 预期 3
console.log(pivotIndex([1, 2, 3])); // 预期 -1
console.log(pivotIndex([2, 1, -1])); // 预期 0

 `,lc304:`解题过程 直接查询时，可以从 row1 到 row2、从 col1 到 col2，用两层循环把矩形里的数加起来。一次查询最坏要加遍整张矩阵，多次查询重叠区域时还会重复加。题目保证矩阵保持不变，所以可以像 303 一样提前存下从左上角开始的区域和，再用这张表回答查询。
下面用同一个矩阵演示如何填表和查询。原矩阵的行、列下标都从 0 开始。



行下标
列 0
列 1
列 2




0
1
2
3


1
4
5
6


2
7
8
9



  先定义前缀和表 prefix[r][c] 表示从左上角取前 r 行、前 c 列的元素和。比如 prefix[2][1] 取前两行、第一列，只包含 1 和 4，所以等于 5。prefix[2][2] 取前两行、前两列，包含 1、2、4、5。
对一个 m × n 的矩阵，能取的行数有 0 到 m，能取的列数有 0 到 n，所以表的尺寸是 (m + 1) × (n + 1)。取零行或零列时没有任何元素，因此 prefix[0][c] 和 prefix[r][0] 都等于 0。
也可以用原矩阵的尺寸建表，此时下标表示「包含第几行、第几列」。构造遇到第一行或第一列、查询碰到上边界或左边界时，就要单独把缺失区域视为 0。用取行数和列数的定义，这些空区域已经在表里，构造和查询可以一直使用同一条公式。
  构造公式怎么来 遍历到原矩阵的 matrix[i][j] 时，要算包含这个格子的左上角矩形。原矩阵下标从 0 开始，包含第 i 行和第 j 列，就要取前 i + 1 行和前 j + 1 列，因此写进 prefix[i + 1][j + 1]。
示例复制prefix[i + 1][j + 1] = prefix[i + 1][j]
                     + prefix[i][j + 1]
                     - prefix[i][j]
                     + matrix[i][j]

例如 i = 1、j = 1，当前元素是 5，目标是算出包含 1、2、4、5 的 prefix[2][2]。



公式中的项
具体覆盖哪些数
为什么这样算




+ prefix[i + 1][j]
prefix[2][1] = 1 + 4 = 5
先取左侧，覆盖前两行、前一列。


+ prefix[i][j + 1]
prefix[1][2] = 1 + 2 = 3
再加上方，覆盖前一行、前两列。


- prefix[i][j]
prefix[1][1] = 1
左侧和上方都含 1，减掉重复的一次。


+ matrix[i][j]
matrix[1][1] = 5
左侧和上方都没覆盖当前格，把它补上。



代入得到 5 + 3 - 1 + 5 = 12。若刚开始填 prefix[1][1]，左侧、上方、重叠三项都来自补零边界，直接得到 0 + 0 - 0 + 1 = 1。
代码逐行从左到右填表，所以用到的左侧已经在本行填好，上方和左上方已经在上一行填好。完整表如下，行列标记表示取多少行、多少列。



r \\ c
0
1
2
3




0
0
0
0
0


1
0
1
3
6


2
0
5
12
21


3
0
12
27
45



  查询公式怎么来 查 sumRegion(1, 1, 2, 2) 时，目标是右下角的 5、6、8、9。先取一个从矩阵左上角一直覆盖到查询右下角的大矩形。再减掉目标矩形左侧和上方多出来的部分，最后加回被两次减去的重叠部分。
示例复制sumRegion(row1, col1, row2, col2)
  = prefix[row2 + 1][col2 + 1]
  - prefix[row2 + 1][col1]
  - prefix[row1][col2 + 1]
  + prefix[row1][col1]




公式中的项
具体覆盖哪些数
下标怎么来的




+ prefix[row2 + 1][col2 + 1]
prefix[3][3] = 45，整个矩阵
包含右下角的第 2 行和第 2 列，要取前 3 行和前 3 列。


- prefix[row2 + 1][col1]
prefix[3][1] = 1 + 4 + 7 = 12
左侧要减的是列下标小于 col1 的部分，因此只取前 col1 列。行仍取到右下角。


- prefix[row1][col2 + 1]
prefix[1][3] = 1 + 2 + 3 = 6
上方要减的是行下标小于 row1 的部分，因此只取前 row1 行。列仍取到右下角。


+ prefix[row1][col1]
prefix[1][1] = 1
左侧和上方都减掉了左上角的 1，所以加回来一次。



结果是 45 - 12 - 6 + 1 = 28，与直接加 5 + 6 + 8 + 9 一致。再查一个贴着上边界的矩形 sumRegion(0, 1, 1, 2)，目标是 2、3、5、6。代入同一公式得到 21 - 5 - 0 + 0 = 16。因为 row1 = 0，上方和重叠区域都是空的，补零边界自然处理了它们。
构造时把两块已有区域相加，重叠被加了两次，所以减一次。查询时从大矩形里减掉两块区域，重叠被减了两次，所以加一次。
  最终实现 JavaScript复制/**
 * @param {number[][]} matrix 用于初始化查询对象的整数矩阵
 */
var NumMatrix = function (matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  this.prefix = Array.from({ length: rows + 1 }, () => Array(cols + 1).fill(0));

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      this.prefix[i + 1][j + 1] =
        this.prefix[i + 1][j] +
        this.prefix[i][j + 1] -
        this.prefix[i][j] +
        matrix[i][j];
    }
  }
};

/**
 * @param {number} row1 左上角行下标
 * @param {number} col1 左上角列下标
 * @param {number} row2 右下角行下标
 * @param {number} col2 右下角列下标
 * @return {number} 包含边界的子矩形元素和
 */
NumMatrix.prototype.sumRegion = function (row1, col1, row2, col2) {
  return (
    this.prefix[row2 + 1][col2 + 1] -
    this.prefix[row2 + 1][col1] -
    this.prefix[row1][col2 + 1] +
    this.prefix[row1][col1]
  );
};

const numMatrix = new NumMatrix([
  [3, 0, 1, 4, 2],
  [5, 6, 3, 2, 1],
  [1, 2, 0, 1, 5],
  [4, 1, 0, 1, 7],
  [1, 0, 3, 0, 5],
]);
console.log(numMatrix.sumRegion(2, 1, 4, 3)); // 预期 8
console.log(numMatrix.sumRegion(1, 1, 2, 2)); // 预期 11
console.log(numMatrix.sumRegion(1, 2, 2, 4)); // 预期 12

构造用时为 O(mn)，额外空间为 O(mn)。每次查询读取四项，用时为 O(1)。
 `,lc560:`解题过程 沿用 303 的定义，prefix[i] 是原数组前 i 个数的和。prefix[j] - prefix[i] 对应原数组从下标 i 到 j - 1 的区间和。只要 i < j，这个区间就至少含有一个元素。
V1 先算前缀和，再用两层循环枚举所有 i < j。一次区间求和只需做减法，结果正确。瓶颈是子数组数量仍为 n(n + 1) / 2，在题目长度上限 20,000 时要检查约 2 亿个区间。
从两数之和想到查表
固定右端对应的前缀下标 j，把等式移一下项。
示例复制prefix[j] - prefix[i] = k
prefix[i] = prefix[j] - k

这和 LeetCode 1《两数之和》的思路相通。两数之和给定当前数，要找历史记录里的 target - 当前数。这题给定当前前缀和，要找历史记录里的 当前前缀和 - k。
V2 初稿用 map.has(要找的值)，找到了就给结果加 1，并用 map.set(前缀和, 下标) 记录位置。这样重复的前缀和值会覆盖之前的下标。可是每个历史位置都是一个独立的子数组起点。定稿把 Map 的值改成出现次数，查到几次就给答案加几。
  V2 每一步怎么做 
先建立前缀和数组，共 n + 1 项，prefix[0] = 0。第一次扫描用 prefix[i + 1] = prefix[i] + nums[i] 逐项计算。
从 prefix[0] 开始扫描，Map 初始为空。处理当前前缀前，表中只记录更早的前缀。
查 prefix[i] - k 的出现次数，找不到就按 0 计，再把查到的次数加进答案。
把当前前缀的出现次数加 1，给后续位置使用。先查再存，保证计入答案的区间至少有一个元素。若先存，k = 0 时会把当前前缀跟自己配成空区间。

跟着重复前缀的用例走一遍
nums = [0, 0]、k = 0，得到 prefix = [0, 0, 0]。



前缀下标
当前前缀和
查表前已经有几个 0
本轮数到的原数组区间（两端包含）
累计答案




0
0
0
无，随后把空前缀记入表
0


1
0
1
[0, 0]，只取第一个元素
1


2
0
2
[0, 1] 取两个元素，[1, 1] 只取第二个
3



最后一轮的两个历史 0 分别位于 prefix[0] 和 prefix[1]，对应原数组的两个不同起点。如果每轮只用 has 判断存在并加 1，这组用例就会得到 2。
为什么从 i = 1 开始时要先存空前缀
对于 nums = [2]、k = 2，前缀和是 [0, 2]。处理 prefix[1] 时会查 2 - 2 = 0。这个 0 对应左端下标 0，即把第一个元素也纳入子数组。若从 i = 1 开始且表为空，就会漏掉这个答案。
定稿从 i = 0 开始，由第一轮把空前缀录入表。如果想直接从 i = 1 开始，可以用 new Map([[0, 1]]) 初始化。两种写法都让空前缀在处理第一个元素时恰好出现一次。空前缀表示起点之前没有元素，计入答案的子数组仍须非空。
  最终实现 JavaScript复制/**
 * @param {number[]} nums 输入的整数数组
 * @param {number} k 目标区间和
 * @return {number} 和等于 k 的连续非空子数组数量
 */
var subarraySum = function (nums, k) {
  const prefix = Array(nums.length + 1);
  prefix[0] = 0;
  const map = new Map();
  let result = 0;

  for (let i = 0; i < nums.length; i++) {
    prefix[i + 1] = prefix[i] + nums[i];
  }

  for (let i = 0; i < prefix.length; i++) {
    result += map.get(prefix[i] - k) ?? 0;
    map.set(prefix[i], (map.get(prefix[i]) ?? 0) + 1);
  }
  return result;
};

console.log(subarraySum([1, 1, 1], 2)); // 预期 2
console.log(subarraySum([1, 2, 3], 3)); // 预期 2
console.log(subarraySum([0, 0], 0)); // 预期 3

V1 的时间为 O(n²)。按哈希表查询和更新平均 O(1) 估算，V2 的总时间为 O(n)。前缀和数组与出现次数表各最多存 n + 1 项，V2 的额外空间为 O(n)。
 `,lc704:`先确定右端点算不算候选 每轮开始时，如果目标存在，它一定在当前区间里。升序保证中间值偏小时，mid 及其左边都可以排除。中间值偏大时，mid 及其右边都可以排除。两版都用向下取整的中点。



判断
V1 左闭右闭
V2 左闭右开




初始区间
[0, n-1]
[0, n)


还有候选
left <= right
left < right


中间值偏小
left = mid + 1
left = mid + 1


中间值偏大
right = mid - 1
right = mid


未命中时的终态
left = right + 1
left = right



  V1 · 左闭右闭 最初想用 left = mid。在 [1,3] 中找 3，第一次 mid 为 0，这样更新后区间仍是 [0,1]，会无限重复。改为 left = mid + 1 后还剩 [1,1]，必须再查一次才能找到 3。
JavaScript复制/**
 * @param {number[]} nums 严格升序的整数数组
 * @param {number} target 目标值
 * @return {number} 目标值的下标，找不到时返回 -1
 */
var search = function (nums, target) {
  let left = 0,
    right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (nums[mid] > target) {
      right = mid - 1;
    } else if (nums[mid] < target) {
      left = mid + 1;
    } else {
      return mid;
    }
  }

  return -1;
};

  V2 · 左闭右开 进入循环时 left <= mid < right。即使 right 初始为数组长度，mid 仍是合法下标。中间值偏大时，区间缩为 [left, mid)，已经排除了 mid。中间值偏小时，mid 可能等于 left，必须向右再走一格。
JavaScript复制/**
 * @param {number[]} nums 严格升序的整数数组
 * @param {number} target 目标值
 * @return {number} 目标值的下标，找不到时返回 -1
 */
var search = function (nums, target) {
  let left = 0,
    right = nums.length;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);

    if (nums[mid] > target) {
      right = mid;
    } else if (nums[mid] < target) {
      left = mid + 1;
    } else {
      return mid;
    }
  }

  return -1;
};

查找失败后两个指针停在哪里？
在 [1,3,5,7,9] 中找 4。两版第一轮都检查下标 2，值为 5。



轮次
V1 当前区间
V1 检查值
V2 当前区间
V2 检查值




1
[0,4]
5
[0,5)
5


2
[0,1]
1
[0,2)
3


3
[1,1]
3
[2,2) 已空
—


结束
left=2，right=1
—
left=2，right=2
—



两版都返回 -1。此时 left 左边的数都小于 4，从 left 开始的数都大于 4，所以插入位置是 2。若改做 LC35，在元素互异的前提下，将循环后的返回值换成 left 即可。若数组允许重复，命中就返回无法保证找到第一次出现的位置。
 `,lc34:`从一次命中到两个边界 LC704 命中就能返回。本题中重复值连续出现，一次命中可能落在中间。用两次二分找到这段元素占据的左闭右开区间 [L, R)。

L 是第一个大于等于目标值的位置。相等时继续向左找。
R 是第一个严格大于目标值的位置。相等时继续向右找。
如果 L 和 R 相等，区间为空，返回 [-1, -1]。否则返回 [L, R - 1]。

手推 [5,7,7,8,8,10] 查 8



查找
当前区间
mid
中间值
更新




L
[0,6)
3
8
right = 3


L
[0,3)
1
7
left = 2


L
[2,3)
2
7
left = 3


R（V1 从 L 开始）
[3,6)
4
8
left = 5


R
[5,6)
5
10
right = 5



第一轮设置 right = 3 后，下标 3 不再参与比较，但仍可能是答案。因为要找的是分界点，未检查的元素在 [left,right) 内，分界点可以落在 right。第一次循环结束时保存 L = 3，第二次得到 R = 5，所以答案是 [3,4]。
  五种边界公式 设数组长度为 n。下表中的函数省略了共同参数 nums。查找第一个满足条件的位置时，若不存在则得到 n。查找最后一个满足条件的位置时，若不存在则得到 -1。访问数组前先检查下标。



目标
通用写法
LC34 整数范围内
[1,2,2,2,4,6,8] 查 2




第一个 ≥ x
lowerBound(x)
lowerBound(x)
1


第一个 > x
upperBound(x)
lowerBound(x + 1)
4


最后一个 < x
lowerBound(x) - 1
lowerBound(x) - 1
0


最后一个 ≤ x
upperBound(x) - 1
lowerBound(x + 1) - 1
3


等于 x 的数量
upperBound(x) - lowerBound(x)
lowerBound(x + 1) - lowerBound(x)
3



记忆时先画出 [L,R)。L 前一格是最后一个小于 x 的位置，R 前一格是最后一个小于等于 x 的位置，区间长度 R - L 就是次数。即使目标不存在，长度也正好为 0。
  通用模板 JavaScript复制function lowerBound(nums, x) {
  let left = 0, right = nums.length;
  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] < x) left = mid + 1;
    else right = mid;
  }
  return left;
}

function upperBound(nums, x) {
  let left = 0, right = nums.length;
  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] <= x) left = mid + 1;
    else right = mid;
  }
  return left;
}

为什么小数会影响 V3？
本题的 x 和数组元素都是整数，且 x + 1 在 JavaScript 中可以精确表示。此时大于 x 等价于大于等于 x + 1。小数仍能用 lowerBound，受限制的是用加一代替严格大于。
在 [1,2,2.5,2.5,2.6,2.9,3,4] 中查 2.5，L 为 2，R 为 4。V1、V2 直接比较，得到 [2,3]。V3 查找第一个 ≥ 3.5 的位置，得到 7，误返回 [2,6]。改加 0.1 也可能跳过 2.51。遇到此类输入，直接调用 upperBound(nums, x)。
  V1 · 两次独立循环 第一轮结束时 left 和 right 相等，先保存 start。确认命中后，start 之前的值都小于目标，第二轮只需恢复右端点。
JavaScript复制/**
 * @param {number[]} nums 非递减排列的整数数组
 * @param {number} target 目标值
 * @return {number[]} 首次和最后一次出现的下标，未找到时返回 [-1, -1]
 */
var searchRange = function (nums, target) {
  let left = 0,
    right = nums.length;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] >= target) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }

  if (nums[left] !== target) return [-1, -1];

  const start = left;
  right = nums.length;
  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] <= target) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return [start, left - 1];
};

  V2 · 用 isLeft 控制相等时的方向 函数的每次调用单独初始化左右端点。只有相等时才需要 isLeft 决定往哪边找。
JavaScript复制/**
 * @param {number[]} nums 非递减排列的整数数组
 * @param {number} target 目标值
 * @return {number[]} 首次和最后一次出现的下标，未找到时返回 [-1, -1]
 */
var searchRange = function (nums, target) {
  const binarySearch = function (isLeft) {
    let left = 0,
      right = nums.length;

    while (left < right) {
      const mid = left + Math.floor((right - left) / 2);

      if (nums[mid] > target || (nums[mid] === target && isLeft)) {
        right = mid;
      } else {
        left = mid + 1;
      }
    }

    return left;
  };

  const start = binarySearch(true);
  if (nums[start] !== target) return [-1, -1];
  const end = binarySearch(false) - 1;

  return [start, end];
};

  V3 · 两次调用 lowerBound 把查找值写成参数 x，分别传入 target 和 target + 1。目标不存在时先返回，避免得到反向区间。
JavaScript复制/**
 * @param {number[]} nums 非递减排列的整数数组
 * @param {number} target 目标值
 * @return {number[]} 首次和最后一次出现的下标，未找到时返回 [-1, -1]
 */
var searchRange = function (nums, target) {
  const lowerBound = function (x) {
    let left = 0,
      right = nums.length;

    while (left < right) {
      const mid = left + Math.floor((right - left) / 2);
      if (nums[mid] >= x) {
        right = mid;
      } else {
        left = mid + 1;
      }
    }
    return left;
  };

  const start = lowerBound(target);

  if (start === nums.length || nums[start] !== target) {
    return [-1, -1];
  }

  const end = lowerBound(target + 1) - 1;

  return [start, end];
};

 `,lc20:`从闭合顺序想到栈 先看 ({}) 和 ({)}。两串中每种括号的数量都相同，读完前两个字符时，也都还有 ( 和 { 等着闭合。区别出现在第三个字符。

遇到 }，正好闭合最近的 {。外层的 ( 可以继续等。
遇到 )，虽然前面有 (，但中间的 { 还没闭合。跳过它就会造成交叉，后面再补字符也无法挽回。

所以，每次遇到右括号，只能检查最近一个还没匹配的左括号。它正好位于栈顶。每一步开始前，栈从底到顶依次保存前面尚未闭合的左括号。
  一步步写出判断条件 
每对括号占两个字符。长度为奇数时可以直接返回 false。偶数仍要检查，例如 )(。
建立右括号到左括号的映射。例如 map.get(&quot;]&quot;) 得到 [。这样同一张表既能识别右括号，也能查出它期待的栈顶。
如果 !map.has(s[i])，根据题目限定的六种字符，可以确定它是左括号，直接入栈。
遇到右括号，先查空栈。空栈表示没有左括号可以匹配。否则弹出栈顶，检查实际弹出的左括号和期待的左括号是否相同。
遍历结束后检查栈是否为空。用 (( 测试，长度是偶数，循环中一次匹配也没触发，最后仍有两个左括号未闭合。

手推一次 ([]){}
下表右侧是栈顶。一个完整的括号组闭合后还可以开始下一组。



下标
当前字符
操作
操作后的栈




0
(
入栈
(


1
[
入栈
([


2
]
期待 [，弹出 [
(


3
)
期待 (，弹出 (
空


4
{
入栈
{


5
}
期待 {，弹出 {
空



如果把输入改成 ([)]，下标 2 的 ) 期待 (，实际弹出 [，当场返回 false。
  改写时为什么连最简单的用例都失败了 初稿已能正确匹配。后来加了奇数判断，将嵌套分支改成 if / else if，并显式判断空栈。改写时漏掉了一次查表。
JavaScript复制// 改写时的错误
stack.pop() !== s[i]

// 修正后
stack.pop() !== map.get(s[i])

用 &quot;()&quot; 就能定位问题。读到 ) 时，错误版本比较的是 &quot;(&quot; !== &quot;)&quot;，于是误判。修正后比较的是 &quot;(&quot; !== &quot;(&quot;，这一对成功抵消。两行是不同版本的条件片段，每次匹配只弹栈一次。
  最终实现 JavaScript复制/**
 * @param {string} s 仅包含三种括号的字符串
 * @return {boolean} 括号是否有效
 */
var isValid = function (s) {
  if (s.length % 2 !== 0) return false;

  const map = new Map([
    [&quot;)&quot;, &quot;(&quot;],
    [&quot;]&quot;, &quot;[&quot;],
    [&quot;}&quot;, &quot;{&quot;],
  ]);
  const stack = [];

  for (let i = 0; i < s.length; i++) {
    if (!map.has(s[i])) {
      stack.push(s[i]);
    } else if (stack.length === 0 || stack.pop() !== map.get(s[i])) {
      return false;
    }
  }

  return stack.length === 0;
};

原版省略空栈判断也能工作，因为空数组 pop 返回 undefined，与映射得到的左括号一定不同。最终版保留空栈判断，利用 || 短路，空栈时直接返回 false。

时间复杂度为 O(n)。每个字符只读一轮，每个左括号最多入栈、出栈各一次。奇数长度直接返回，耗时 O(1)。
辅助空间复杂度最坏为 O(n)。映射固定只有三项，栈的空间取决于同时等待匹配的左括号数量。全是左括号且长度为偶数时，会全部入栈。

  变式 · 只有圆括号时能省掉栈吗？ 最初想到从中间向两边配对。试试 ()(())，中间两个字符都是 (，但整个串合法。多个括号组可以并排出现，不需要围绕同一个中心对称。
回头看栈。只有圆括号时，栈里存的全是 (，只要知道栈的长度就能决定下一步。用 count 表示尚未闭合的左括号数，入栈对应加一，出栈对应减一。



输入
计数变化
判断




()(())
1 → 0 → 1 → 2 → 1 → 0
每一步都合法，最终归零


)(()
第一步就到 −1
右括号没有左括号可配，立即失败


((()
1 → 2 → 3 → 2
还欠两个右括号



JavaScript复制// 仅适用于输入只含圆括号的变式
var isValidRound = function (s) {
  if (s.length % 2 !== 0) return false;

  let count = 0;
  for (const char of s) {
    count += char === &quot;(&quot; ? 1 : -1;
    if (count < 0) return false;
  }

  return count === 0;
};

时间 O(n)，辅助空间 O(1)。回到原题，即使给每种括号一个计数器，({)} 也能让各计数始终非负、最终归零。计数丢掉了嵌套顺序，所以原题保留栈。
 `,lc155:`从普通栈想到最小栈 普通栈的栈顶随手可取，但每次 getMin 都遍历一遍要 O(n)。如果用一个变量记最小值，入栈只需比较一次。真正的难点在出栈。比如 [5, 8, 3] 弹出 3 后，露出来的是 8，要恢复的最小值却是 5。弹出元素相当于撤销最近一次入栈。入栈时要留下足够的信息，让出栈能撤销这次变化。
V1 为每一层保存最小值
设 minArr[i] 等于 stack[0…i] 的最小值。第一项直接存自己，以后只要取新值与上一层最小值中较小的那个。两个栈同步弹出，上一层的答案自动露出来。
示例复制主栈     [5, 8, 3]  →  [5, 8]
辅助栈   [5, 5, 3]  →  [5, 5]

初稿的漏洞　同时维护 minArr 和 this.min，pop 只更新了数组。下面这个序列能复现问题。



操作
主栈
初稿的 minArr
初稿的 this.min




push(5)
[5]
[5]
5


push(2)
[5,2]
[5,2]
2


pop()
[5]
[5]
2，已过期


push(4)
[5,4]
[5,2]
2，正确答案是 4



为什么只在 pop 后查一次还看不出错误？getMin 读的是辅助栈，返回 5。下一次 push 才读到过期的 2。修正后的 V1 删掉了 this.min，直接读取辅助栈顶。本题 32 位整数可以用 Number 精确表示。
V2 只记录会影响最小值的元素
看 [5, 3, 6]。6 入栈时最小值仍是 3，6 出栈时也无需恢复任何东西，所以可以省掉这一条记录。再压入一个 3 就不同了。如果只记一次 3，弹出第二个 3 后就会提前露出 5。



操作
主栈
辅助栈
当前最小值




push(5)
[5]
[5]
5


push(3)
[5,3]
[5,3]
3


push(6)
[5,3,6]
[5,3]
3


push(3)
[5,3,6,3]
[5,3,3]
3


pop() 弹出 3
[5,3,6]
[5,3]
3


pop() 弹出 6
[5,3]
[5,3]
3


pop() 弹出 3
[5]
[5]
5




push 总是写主栈。辅助栈为空或 val <= 辅助栈顶时，再写一份 val。
pop 先取出主栈顶。只有弹出的值等于辅助栈顶时，才同步弹出一条最小值记录。
top 读主栈顶，getMin 读辅助栈顶。后进先出保证轮到某个元素出栈时，在它之后压入的记录都已撤销。

最终实现 · V2
JavaScript复制/** 初始化最小栈 */
var MinStack = function () {
  this.stack = [];
  this.minStack = [];
};

/**
 * @param {number} val 入栈元素
 * @return {void}
 */
MinStack.prototype.push = function (val) {
  this.stack.push(val);

  if (
    this.minStack.length === 0 ||
    val <= this.minStack[this.minStack.length - 1]
  ) {
    this.minStack.push(val);
  }
};

/** @return {void} */
MinStack.prototype.pop = function () {
  const last = this.stack.pop();

  if (last === this.minStack[this.minStack.length - 1]) {
    this.minStack.pop();
  }
};

/** @return {number} 栈顶元素 */
MinStack.prototype.top = function () {
  return this.stack[this.stack.length - 1];
};

/** @return {number} 当前栈中的最小值 */
MinStack.prototype.getMin = function () {
  return this.minStack[this.minStack.length - 1];
};

版本取舍
三版的 push 均摊 O(1)，其余操作 O(1)，总空间均为 O(n)。下表单独统计主栈以外的空间。



版本
辅助空间
什么时候选




V1 同步双栈
O(n)
最容易推导，时间紧时直接写


V2 按需记录
O(1) 到 O(n)
面试首选，能解释重复值与空间取舍


V3 差值法
O(1)
明确要求只用一个栈和常数额外空间时



连续压入严格递增序列时，V2 只保存第一个值。连续压入单调非增序列时，每个值都要保存，包括全相等的情况。减少辅助栈读写并不保证运行更快。
 `,lc394:`从重复一个字母到处理嵌套 先问自己，读到右括号时，哪一段要重复，哪一段只保留一次？

3[a] 中要重复的是 a，结果为 aaa。
abc3[cd] 中只有 cd 重复三次。abc 是进入括号前已经得到的前缀，只拼一次，结果为 abccdcdcd。
3[a2[c]] 中，外层需要重复的内容还没算完。先暂停外层，把 a2[c] 算成 acc，再重复三次。最后暂停的那层最先恢复，这就是使用栈的原因。

  每读一个字符，手里要记住什么 decodeStr 始终表示当前层已经解码好的部分。num 暂存正在读取的次数。stack 帮我们记住暂停的外层。



读到
代码
原因




数字
num = num * 10 + Number(char)
读完 3 再读 2，原来的 3 移到十位，得到 32。0 也要参与计算


字母
decodeStr += char
当前层又多了一个普通字符


左括号
stack.push(num, decodeStr)，再将两者重置为 0 和空串
保存次数与前缀，内层从空串开始，避免把前缀一起重复


右括号
先弹出前缀，再弹出次数，执行 decodeStr = prefix + decodeStr.repeat(count)
把内层结果接回外层，后续字符还要接着用它



push(num, decodeStr) 一次压入两个独立元素。比如压入 2, &quot;a&quot;，栈顶就是 &quot;a&quot;，需要两次 pop() 才能取回这一层的两项信息。
  手推 3[a2[c]] 下表记录每个字符处理后的状态，栈顶在右边。



字符
num
decodeStr
stack




3
3
&quot;&quot;
[]


[
0
&quot;&quot;
[3,&quot;&quot;]


a
0
&quot;a&quot;
[3,&quot;&quot;]


2
2
&quot;a&quot;
[3,&quot;&quot;]


[
0
&quot;&quot;
[3,&quot;&quot;,2,&quot;a&quot;]


c
0
&quot;c&quot;
[3,&quot;&quot;,2,&quot;a&quot;]


]
0
&quot;acc&quot;
[3,&quot;&quot;]


]
0
&quot;accaccacc&quot;
[]



第一个 ] 算出 &quot;a&quot; + &quot;c&quot;.repeat(2)。这里的 a 对内层来说是前缀，对外层来说却属于需要重复的内容。第二个 ] 拿到完整的 acc，算出 &quot;&quot; + &quot;acc&quot;.repeat(3)。如果第一次合并后清空字符串，第二次就只能重复空串了。
  初稿为什么出错 


用例
初稿
正确结果
修正




3[a]
a
aaa
当时重复了空前缀，应重复当前层的 a


a2[c]
acaa
acc
入栈后清空当前串。出栈时用合并结果覆盖当前串，避免重复拼接


10[a]
0a0
aaaaaaaaaa
原判断漏掉 0，修正数字范围，同时修正重复对象



  最终实现 JavaScript复制/**
 * @param {string} s 经过编码的字符串
 * @return {string} 解码后的字符串
 */
var decodeString = function (s) {
  const stack = [];
  let num = 0;
  let decodeStr = &quot;&quot;;

  for (const char of s) {
    if (char >= &quot;0&quot; && char <= &quot;9&quot;) {
      num = num * 10 + Number(char);
    } else if (char === &quot;[&quot;) {
      stack.push(num, decodeStr);
      num = 0;
      decodeStr = &quot;&quot;;
    } else if (char === &quot;]&quot;) {
      const prefix = stack.pop();
      const count = stack.pop();
      decodeStr = prefix + decodeStr.repeat(count);
    } else {
      decodeStr += char;
    }
  }

  return decodeStr;
};

  复杂度 设输入长度为 n，输出长度为 L，最大嵌套深度为 d。扫描输入需要 O(n)，栈中最多有 2d 个元素。按每次真实复制字符串计算，时间还要加上历次拼接、重复产生的字符串长度之和。多层嵌套可能反复复制内层结果。连同中间字符串，峰值空间为 O(d + L)。
 `,stack:`怎么从暴力遍历想到栈 先看 [75, 71, 69, 72, 76]。站在 71 这天，向右看过 69，直到 72 才能确定要等 2 天。站在 69 这天，又要看一次 72。如果每天都从头往右找，遇到连续降温就要比较 (n-1) + (n-2) + ... + 1 次，最坏为 O(n²)。
换个问法。读到 72 的时候，能不能一次解决好几天的问题？可以，69 和 71 都等到了升温，75 还得继续等。先把没等到升温的日期存起来，下一天就能接着处理。
  V1 从左向右，给之前的日期填答案 
用 0 填满答案数组。栈存下标，既能查当天温度，又能计算相隔几天。
今天比栈顶那天暖，就弹出那个下标 index，写入 answer[index] = i - index。继续检查新的栈顶，所以用 while。
停下时，栈顶温度大于等于今天，栈里更早的温度只会更高或相等，也都可以继续等。把今天压入栈，栈底到栈顶的温度保持单调不增。
扫描结束后，栈里的日期都没等到升温，保留初始值 0。




下标与温度
本轮填入的答案
入栈后下标
对应温度，从栈底到栈顶




0 · 75
—
[0]
[75]


1 · 71
—
[0,1]
[75,71]


2 · 69
—
[0,1,2]
[75,71,69]


3 · 72
下标 2 等 1 天，下标 1 等 2 天
[0,3]
[75,72]


4 · 76
下标 3 等 1 天，下标 0 等 4 天
[4]
[76]



为什么能确定是第一次升温？ 如果 71 和 72 之间更早出现过高于 71 的温度，那天就会先弹出压在 71 上面、温度不超过 71 的日期，再弹出 71。它能留到今天，说明此前还没有更暖的一天。
写条件时先分清下标和值。下标 3 的 72 到来时，栈顶是 2。直接比较 2 < 72 没有意义，应该比较 temperatures[2] < temperatures[3]。
JavaScript复制/**
 * @param {number[]} temperatures 每天的温度
 * @return {number[]} 每天距离下一次更高温度的天数，若不存在则为 0
 */
var dailyTemperatures = function (temperatures) {
  const stack = [];
  const answer = new Array(temperatures.length).fill(0);

  for (let i = 0; i < temperatures.length; i++) {
    while (
      stack.length > 0 &&
      temperatures[stack[stack.length - 1]] < temperatures[i]
    ) {
      const index = stack.pop();
      answer[index] = i - index;
    }

    stack.push(i);
  }
  return answer;
};

  V2 从右向左，给今天找答案 V1 已经能在线性时间内解决问题。再练 V2 是为了理解另一种出栈理由。现在右侧都已看过，栈里存着未来可能用得上的日期。

从最后一天往左扫。只要栈顶温度小于等于今天，就弹出。对今天而言它不够暖。对更左边的日期而言，今天至少和它一样暖，距离还更近。
淘汰后，栈顶是剩下的候选中距离最近、温度严格更高的那天。若栈为空，保留 0。
先填今天的答案，再把今天压栈，供左侧的日期使用。




下标与温度
淘汰的下标
填答案前的栈
今天的答案
入栈后的栈




4 · 76
—
[]
0
[4]


3 · 72
—
[4]
4 − 3 = 1
[4,3]


2 · 69
—
[4,3]
3 − 2 = 1
[4,3,2]


1 · 71
2
[4,3]
3 − 1 = 2
[4,3,1]


0 · 75
1、3
[4]
4 − 0 = 4
[4,0]



两次扫描得到相同的 [4,2,1,1,0]。特别看下标 1，弹出的 69 已经被淘汰，留下的 72 才是答案。
初稿为什么全是 0
初稿漏写 return answer，直接运行得到 undefined。补上返回值后，用 [30,40] 可以单独定位顺序问题。
处理 30 时，栈里已有下标 1。若先执行 stack.push(0)，栈变成 [1,0]，读到的是今天自己，算出 0 - 0。任何一天先入栈都会得到 i - i。正确顺序是先算 1 - 0 = 1，再入栈。
修正时用过 (stack[stack.length - 1] ?? i) - i，空栈时回退到 i，结果也正确。最终版利用初始化的 0，只在栈非空时写答案。
JavaScript复制/**
 * @param {number[]} temperatures 每天的温度
 * @return {number[]} 每天距离下一次更高温度的天数，若不存在则为 0
 */
var dailyTemperatures = function (temperatures) {
  const len = temperatures.length;
  const stack = [];
  const answer = new Array(len).fill(0);

  for (let i = len - 1; i >= 0; i--) {
    while (
      stack.length > 0 &&
      temperatures[i] >= temperatures[stack[stack.length - 1]]
    ) {
      stack.pop();
    }

    if (stack.length > 0) {
      answer[i] = stack[stack.length - 1] - i;
    }
    stack.push(i);
  }

  return answer;
};

  相等时为什么一个留、一个弹 用 [70,73,73,76] 自测，答案应为 [1,2,1,0]。

V1 的两个 73 都还在等升温。第二个 73 如果把第一个弹掉，就会误报只等 1 天。等 76 到来，两天分别填 2 和 1。
V2 处理第一个 73 时，第二个 73 不够暖，必须先弹掉才能看到 76。对左边的 70，第一个 73 又更近，所以第二个 73 可以永久淘汰。




对比
V1 等待升温
V2 筛选候选




栈顶温度和今天比较
小于时弹出
小于或等于时弹出


谁获得答案
刚弹出的日期
今天


什么时候计算
每次弹出时
循环结束、今天入栈前


栈底到栈顶的温度
单调不增
严格递减



  自测 为什么最后还留在栈里的位置不需要处理？
 遍历完毕也没有更暖的一天，初始化时的 0 正是答案。
`,lc84:`用样例走一遍 示例复制下标   0  1  2  3  4  5
柱高   2  1  5  6  2  3
             ↑
         固定高度 5

以高度 5 为例，往左立刻遇到下标 1 的 1，它是左挡板。往右可以纳入高度为 6 的柱子，再往右遇到下标 4 的 2 就停。两块挡板之间是下标 2、3，宽度为 4 - 1 - 1 = 2，面积为 5 × 2 = 10。这个样例的最大面积就是 10。
左右两趟的完整结果如下。左边没有更矮的柱子时记 -1，右边没有时记 n，这里是 6。



下标
柱高
左挡板
右挡板
宽度
面积




0
2
-1
1
1
2


1
1
-1
6
6
6


2
5
1
4
2
10


3
6
2
4
1
6


4
2
1
6
4
8


5
3
4
6
1
3



  两趟扫描怎么写 从左往右扫时，栈里的候选都在当前位置左边，所以记录左挡板。从右往左扫时，候选都在右边，所以记录右挡板。两趟共用 scan(start, end, step)，每趟创建自己的栈。

栈存下标。只要栈顶的柱高 >= 当前柱高，就弹掉。它挡不住当前柱子，对后面的位置也可以由更近且不更高的当前柱子替代。
弹完后，栈顶若存在，就是这一侧最近的严格更矮柱子。记录它的下标，再把当前下标入栈。
左右两趟结束后，用 heights[i] * (right[i] - left[i] - 1) 算每根柱子撑起的最大面积，取其中最大值。

start - step 给出扫描起点外紧挨着的一格，所以正向是 -1，反向是 n。循环用 i !== end，因此反向调用的停止位置是 -1，下标 0 才会参与扫描。
每趟每个下标入栈一次，最多出栈一次。时间和额外空间都是 O(n)。
  从两趟优化到一趟 两趟写法已经是 O(n)，但还要保存 left、right 两个数组，再遍历一次算面积。这次优化的起点是观察原来左扫中的一次弹栈。
用 [1, 4, 2] 举例。处理完 1 和 4 后，栈里的下标是 [0, 1]。扫到下标 2 的柱高 2 时，它会弹掉柱高 4，栈里露出下标 0 的柱高 1。原来的左扫会用 1 回答「当前的 2 左边有什么挡板」。这一步也能用来给刚弹出的 4 算面积：

右边界是触发弹栈的当前下标 i = 2。
左边界是弹出后露出的栈顶下标 0。如果栈空，就记为 -1。
宽度是 2 - 0 - 1 = 1，面积是 4 × 1 = 4。

弹栈时两边的下标已经齐了，可以当场更新最大面积。这样能用一个栈完成计算，无需保存两份挡板数组。
一个 for 加一个 while
for 每轮向右走一格，while 在同一个位置反复弹出并计算面积。比如 [1, 4, 5, 2] 扫到最后的 2 时，先弹出 5，再弹出 4。两次计算使用同一个右边界，每次都在弹栈之后重新读取左边界。
这个版本用 >= 弹栈，所以等高的柱子也会触发计算。用 [2, 2] 举例，第二根 2 会先让第一根 2 算出宽度 1。第二根入栈后继承了继续向左扩展的机会，最后算出宽度 2、面积 4。
实际踩过的坑：循环结束时还有柱子待结算
初版只循环到 i < n。[4] 中，唯一的柱子入栈后就结束了，面积一直没更新，结果是 0。递增数组也会留下待结算的柱子。
改成 i <= n，在最后一轮令 currentHeight = 0。这个虚拟柱高会弹出所有剩余柱子，因为题目的真实柱高都非负，弹栈条件是 >=。此时右边界 n 就是真实数组末尾之后的一格。循环末尾可以继续统一执行 stack.push(i)。最后压进去的虚拟下标不会再被读取，因为下一步循环就结束了。
每个真实下标依然只入栈一次，最多出栈一次。总时间和额外空间仍是 O(n)。相比两趟版，一趟版少了右扫、单独的算面积循环和两份挡板数组。
  弹栈时计算面积 JavaScript复制var largestRectangleArea = function (heights) {
  const n = heights.length;
  const stack = [];
  let maxArea = 0;

  for (let i = 0; i <= n; i++) {
    const currentHeight = i === n ? 0 : heights[i];

    while (
      stack.length > 0 &&
      heights[stack[stack.length - 1]] >= currentHeight
    ) {
      const height = heights[stack.pop()];
      const left = stack.length > 0 ? stack[stack.length - 1] : -1;
      const width = i - left - 1;
      maxArea = Math.max(maxArea, height * width);
    }

    stack.push(i);
  }

  return maxArea;
};

 `,lc206:`从数组示例到链表 力扣把输入显示成 [1,2,3]。最初想用 head.length 倒着遍历，但传进来的 head 只指向第一个节点。用 current.val 读值，用 current.next 找下一个节点。空链表传入 null。
示例复制原来  head → 1 → 2 → 3 → null
目标         1 ← 2 ← 3 ← 返回的头节点引用

节点里的值不用动。要改的是每个节点的 next，原来的头节点 1 最后要指向 null。
  V1 迭代，先保住后半段 试着把第一个箭头反过来。直接写 current.next = null 后，从 1 就再也走不到 2 了。先把 2 存起来，就可以放心改 1 的指向。下一轮对 2 重复这个动作。
每轮开始时，prev 指向已经反转好的部分，current 指向尚未处理的第一个节点。以处理 2 的这一轮为例：



代码
执行结果




const next = current.next
保存 3，稍后从这里继续


current.next = prev
让 2 指向 1，此时 prev 仍指向 1


prev = current
已反转部分的头变成 2


current = next
从刚才保存的 3 继续



若先执行 prev = current 再写 current.next = prev，两个变量都指向 2，结果是 2 指向自己。



时刻
从 prev 出发
从 current 出发




初始
null
1 → 2 → 3 → null


处理 1 后
1 → null
2 → 3 → null


处理 2 后
2 → 1 → null
3 → null


处理 3 后
3 → 2 → 1 → null
null



循环判断 while (current)。若写成 while (current.next)，到 3 就停了，漏掉最后一个节点，空链表还会报错。退出时 current 已经是 null，所以返回 prev。
JavaScript复制var reverseList = function (head) {
  let prev = null;
  let current = head;

  while (current) {
    const next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }

  return prev;
};

  V2 递归，弄清每一层拿到了什么 迭代已经能满足题目要求。递归版用来练习如何在函数返回时接回当前节点。下文用数字代表节点，reverseList(2) 表示传入节点 2 的引用。
往下调用时，哪一行在等结果？
JavaScript复制const newHead = reverseList(head.next);

每层都有自己的 head。只有右侧函数返回后，这一层的 newHead 才能拿到值。
示例复制第 1 层 head = 1，等 reverseList(2)
  第 2 层 head = 2，等 reverseList(3)
    第 3 层 head = 3，等 reverseList(4)
      第 4 层 head = 4，等 reverseList(5)
        第 5 层 head = 5，next 为 null，直接返回节点 5

这时还没改动任何箭头。空链表也直接返回 head。先检查 head 是否为 null，利用逻辑或短路，避免读取 null.next。
往回返回时，每层改哪两条箭头？
回到第 4 层，head 是 4，head.next 和 newHead 恰好都指向 5。先让 5 指向 4，暂时形成 4 ⇄ 5，再让 4 指向 null。第 4 层返回 5。
回到第 3 层，这两个引用第一次指向了不同节点：
示例复制newHead → 5 → 4 → null
              ↑
       head → 3

第 4、5 层只处理了从 4 开始的部分，没人改过 3.next。因此 3 还指向 4。原先排在 3 后面的节点 4，反转后刚好成了尾节点。把两次属性访问拆开读：
JavaScript复制const tail = head.next; // 4
tail.next = head;       // 4 → 3
head.next = null;       // 3 → null，解除临时的环

现在从 5 能走到 4、3。返回 5，上一层就能拿到整段的入口。接下来的每一层都用同样的办法找到尾节点。



返回到哪一层
head
改动前的 head.next
第一步
第二步
从返回节点出发




第 5 层
5
null
直接返回
—
5


第 4 层
4
5
5 → 4
4 → null
5 → 4


第 3 层
3
4
4 → 3
3 → null
5 → 4 → 3


第 2 层
2
3
3 → 2
2 → null
5 → 4 → 3 → 2


第 1 层
1
2
2 → 1
1 → null
5 → 4 → 3 → 2 → 1



为什么不能直接写 newHead.next = head？
用 1 → 2 测不出来，因为头尾都是 2。换成 1 → 2 → 3，回到第一层时已经有 3 → 2 → null，同时 1 仍指向 2。

写 newHead.next = head 会把 3 → 2 覆盖为 3 → 1。断开 1 → 2 后，只能得到 [3,1]。
写 head.next.next = head 会让 2 → 1，保留 3 → 2。断开 1 → 2 后得到 [3,2,1]。

如果仅把最后的 return newHead 换成 return head，箭头依然全部反转，但最外层返回了尾节点 1，只能读到 [1]。写 next 决定节点怎么连，return 决定从哪里开始访问。
JavaScript复制var reverseList = function (head) {
  if (head === null || head.next === null) {
    return head;
  }

  const newHead = reverseList(head.next);
  head.next.next = head;
  head.next = null;

  return newHead;
};

  面试选哪版？ 


版本
时间
辅助空间
原因




V1 迭代
O(n)
O(1)
每次只保留常数个节点引用


V2 递归
O(n)
O(n)
最深时 n 层调用同时存在，每层保存常数个引用



面试优先写 V1。V2 在递归返回之后还要改指向，外层函数必须保留执行状态。链表很长时可能超出调用栈限制。两版都复用原节点。若要求保留原链表，可以从头遍历，每轮用 prev = new ListNode(current.val, prev) 把新节点插在最前面。新链表占 O(n)，除输出外只需 O(1) 空间。
 `,lc21:`从归并排序想到合并链表 归并排序合并两个有序数组时，每次只比较两个还没处理的部分的第一项。链表也一样。每条链的头节点都是这条链中最小的节点，因此两个头里较小的那个，一定可以排在所有剩余节点的最前面。
数组里选中一项后移动下标。链表里要把这个节点接到结果末尾，再沿它的 next 前进。值相同也要保留两个节点。
  V1 迭代 第一个节点还没选，怎么写 tail.next？
先创建一个虚拟节点 head，让 tail 指向它。head 始终留在原处，tail 负责记住已经排好位置的最后一个节点。这样第一轮和之后的每一轮都可以写 tail.next = 选中的节点。返回 head.next 就能跳过虚拟节点。
用 A、B 标明两个输入的来源。下表只列已经确定顺序的部分，tail.next 还可能连着原链的后续节点。



比较
接到 tail 后面
list1 剩余
list2 剩余
已确定的顺序




1A、1B
1A
2A → 4A
1B → 3B → 4B
1A


2A、1B
1B
2A → 4A
3B → 4B
1A → 1B


2A、3B
2A
4A
3B → 4B
1A → 1B → 2A


4A、3B
3B
4A
4B
1A → 1B → 2A → 3B


4A、4B
4A
空
4B
1A → 1B → 2A → 3B → 4A


退出循环
接上 4B


1A → 1B → 2A → 3B → 4A → 4B



第二轮最能看出为什么不会断链。原来 1A.next 指向 2A，改成指向 1B 后，仍然能通过第一轮已经前移的 list1 找到 2A。每轮只移动被选中的那条链，最后再让 tail 前进。
两条链一样长，为什么也会有剩余？
上例两条链各三个节点，最后仍剩下 4B。循环每轮只取一个节点，一条链耗尽就无法继续比较。剩余链本身有序，且它的头不小于最后选中的节点，所以可以整段接上。list1 ?? list2 在 list1 为 null 时取 list2，两个都为空时结果也是 null。
JavaScript复制var mergeTwoLists = function (list1, list2) {
  const head = new ListNode();
  let tail = head;

  while (list1 && list2) {
    if (list1.val > list2.val) {
      tail.next = list2;
      list2 = list2.next;
    } else {
      tail.next = list1;
      list1 = list1.next;
    }

    tail = tail.next;
  }

  tail.next = list1 ?? list2;

  return head.next;
};

  V2 递归 V1 已经能用常数辅助空间解决问题。V2 用来练习一个关键问题：这一层返回的头节点是谁？
约定 mergeTwoLists(a, b) 返回两条链合并后的第一个节点。若一条链为空，另一条链已经是答案。否则选出较小的头节点，把剩下的两条链交给下一层。
以 3 → 5 和 2 → 4 → 6 为例。选中 2 后，3 还没用过，第二条链从 4 开始。若仍传入原来的 list1 和 list2，问题不会变小。若两边一起前进，就会漏掉 3。
递下去，记录每层选了谁



层
list1
list2
这一层的任务




1
3 → 5
2 → 4 → 6
选 2，等待剩余结果接到 2.next


2
3 → 5
4 → 6
选 3，等待接到 3.next


3
5
4 → 6
选 4，等待接到 4.next


4
5
6
选 5，等待接到 5.next


5
空
6
直接返回 6



归回来，看看每层返回谁



层
接回下一层的结果
从本层返回的节点出发




4
5.next 指向 6
5 → 6


3
4.next 指向 5
4 → 5 → 6


2
3.next 指向 4
3 → 4 → 5 → 6


1
2.next 指向 3
2 → 3 → 4 → 5 → 6



第一层曾考虑返回 list2.next。此时 list2 指向 2，list2.next 指向 3。返回后者会跳过刚选出来的 2。谁被选为当前层的头，就修改谁的 next，最后返回谁。
JavaScript复制var mergeTwoLists = function (list1, list2) {
  if (list1 === null) return list2;
  if (list2 === null) return list1;

  if (list1.val <= list2.val) {
    list1.next = mergeTwoLists(list1.next, list2);
    return list1;
  }
  list2.next = mergeTwoLists(list1, list2.next);
  return list2;
};

  与 LC206 的递归对比 两题都用节点 1、2、3。假设当前处理 1，下一层已经完成了对 2 和 3 的处理。

LC206 反转链表 的原链为 1 → 2 → 3。把 1 接到 2 后面，得到 3 → 2 → 1。下一层返回的 3 仍是头，继续返回 newHead。
LC21 的输入为 1 → 3 和 2，下一层返回 2 → 3。当前选中的 1 要放在最前面，接好 1.next 后得到 1 → 2 → 3。头变成了 1，返回当前选中的节点。

遇到递归先说清函数返回什么，再确定终止条件。假设下一层已经返回正确结果，画出当前节点要接在哪里，最后从目标结果的第一个节点确定 return。
 `,lc2:`从合并链表想到竖式加法 LC21 每轮选一个较小的节点接到尾部。本题每轮要算出一位新数字，所以可以沿用哨兵和尾指针，但要同时读取两边同一位上的数字。
先看 342 + 465。平时写竖式从个位开始，而链表的头节点恰好就是个位。顺着 next 走，自然就能对齐个位、十位、百位，无需反转，也避开了把 100 位整数转成 Number 的精度问题。



位
l1
l2
上轮进位
sum
写入 sum % 10
下轮进位




个
2
5
0
7
7
0


十
4
6
0
10
0
1


百
3
4
1
8
8
0



十位得到 10，十位上写 0，把 1 留给百位。每轮结束时，结果链表已经保存了算完的所有低位，下一轮只需要知道 carry。
  一步一步写 
创建哨兵 head，让 tail 指向它。head 固定，tail 始终指向结果的末尾，第一位也能直接接到 tail.next。
每轮先用上次的进位初始化 sum。分别用两个独立的 if 读取两条链表，取完值就沿 next 前进一步。某一边已结束时，跳过它等于补 0。如果写成 else if，两边都有节点时就只加了一边。
每位最大为 9，初始进位为 0，此后每轮最多得到 9 + 9 + 1 = 19。所以用 Math.floor(sum / 10) 得到的进位只可能是 0 或 1。
把 sum % 10 存入新节点，接到 tail.next，再移动 tail。最后返回 head.next，跳过哨兵。

为什么两个指针都走完了还可能继续？
用 99 + 1 一次检验两个边界。表中横线表示这条链表已走完。



轮次
l1
l2
带入
sum
新的 carry
已生成的链表




1
9
1
0
10
1
0


2
9
—
1
10
1
0 → 0


3
—
—
1
1
0
0 → 0 → 1



第一轮后直接接上剩余的 9，会得到 0 → 9，代表 90。第二轮后只看两个指针就退出，会得到 0 → 0，漏掉百位。用 while (l1 || l2 || carry) 就能自然处理第三轮。
  V1 修改前后 初稿用 (count ? count-- : 0) 取出旧进位并清零，遇到 sum ≥ 10 时再执行 count++。这个写法能算对，但要跟踪两次修改，才能知道下一轮带入什么。
定稿把旧进位读入 sum，再从完整的和直接算出新进位。这样即使上一轮有进位、本轮没有，也会明确写回 0。两次写法的时间复杂度相同。
  最终实现 JavaScript复制function ListNode(val = 0, next = null) {
  this.val = val;
  this.next = next;
}

/**
 * @param {ListNode} l1 第一个数的链表头节点
 * @param {ListNode} l2 第二个数的链表头节点
 * @return {ListNode} 表示两数之和的链表头节点
 */
var addTwoNumbers = function (l1, l2) {
  // 哨兵节点
  const head = new ListNode();
  let tail = head;
  let carry = 0;

  while (l1 || l2 || carry) {
    let sum = carry;

    if (l1) {
      sum += l1.val;
      l1 = l1.next;
    }

    if (l2) {
      sum += l2.val;
      l2 = l2.next;
    }

    carry = Math.floor(sum / 10);
    tail.next = new ListNode(sum % 10);
    tail = tail.next;
  }

  return head.next;
};

  复杂度与节点复用 两条链表长度为 m、n。较长的链表走完后最多再处理一位，时间 O(max(m, n))。辅助空间 O(1)，计入结果链表则为 O(max(m, n))。
若允许修改输入，可以优先改写 l1，走完后复用 l2 剩余节点。没有进位时可以直接接上剩余链。这样会改变调用者持有的链表，后续业务可能读到被改过的值。保留 V1，复用方案只作口述讨论。
 `,lc141:`V1 · 怎样知道自己绕回来了？ 第一反应是把走过的节点记下来。以示例 1 为例，给每个节点起个名字，括号里是值。
示例复制A(3) → B(2) → C(0) → D(-4)
         ↑             │
         └─────────────┘

访问顺序是 A、B、C、D、B。第二次碰到 B 时，它的 next 仍然指向 C，继续走只会重复 B、C、D。此时已经能返回 true。
最初想到 Map。只需要回答“这个节点来过吗”，用 Set 保存节点引用就够了。

从 head 出发。只要 current 还有节点，就检查 set.has(current)。
查到就返回 true。先查再存，否则第一个节点就会命中自己。
没查到就保存 current，再前进到 current.next。
走到 null，说明链表有尽头，返回 false。空链表也走这条路径。

用 1 → 2ₐ → 3 → 2ᵦ → null 检验记录的内容。两个 2 的值相同，却是各自独立的节点。存 current.val 会误判，存 current 才能区分。
JavaScript复制var hasCycle = function (head) {
  const set = new Set();
  let current = head;

  while (current) {
    if (set.has(current)) {
      return true;
    }
    set.add(current);
    current = current.next;
  }

  return false;
};

按 Set 查询与插入平均 O(1) 计算，时间 O(n)，辅助空间 O(n)。这一版满足基本要求。进阶要求只用常量空间，所以接下来要想办法在不保存历史的情况下发现重复。
  V2 · 让两个指针在环里相遇 一个指针再经过 B 时，不存历史就很难认出它。换个角度，如果两个走了不同步数的指针同时指向 B，就能直接比较它们。无环链表中每个节点距头部只有一个步数，两者移动后不可能到达同一个节点。
两个指针各走各的
起初想用 current 和计数器控制速度。两个指针本身就能记住各自的位置。从 head 同时出发，每轮 slow 沿 next 走一次，fast 沿 next 走两次。仍用示例 1，快指针一栏列出完整路线。



轮次
slow 到达
fast 这一轮怎么走
比较结果




0
A
从 A 出发
起点相同，先不比较


1
B
A → B → C
B ≠ C


2
C
C → D → B
C ≠ B


3
D
B → C → D
D = D，返回 true



注意第 1 轮，fast 途中经过 B，但这一轮结束时它在 C。比较的是两者移动完成后的位置。第 3 轮相遇在 D，环入口却是 B。
循环条件保护了哪两次读取？

fast 为 null 时不能读 fast.next。空链表或偶数长度的无环链表会出现这种情况。
fast.next 为 null 时不能再读它的 next。单节点或奇数长度的无环链表会出现这种情况。
fast.next.next 可以等于 null。例如 1 → 2 → null，第一轮 slow 到 2，fast 到 null，下一轮条件不成立，返回 false。
两者从同一起点出发，快指针能走两步时，慢指针至少还能走一步。一定要先移动再比较，否则两个指针在起点就相等，连上面的两节点无环链表也会误判。

JavaScript复制var hasCycle = function (head) {
  let slow = head,
    fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) return true;
  }

  return false;
};

有环时为什么仍是 O(n)？
设进入环前有 a 个节点，环长 b，能到达的不同节点数 n = a + b。

slow 走 a 轮到达入口，此时 fast 也在环内。
从 fast 沿前进方向数到 slow，假设还差 2 步。下一轮 fast 走 2 步，slow 走 1 步，还差 1 步。再一轮就相遇。相对距离每轮恰好减 1，不会从正数直接跳过 0。
两者都在环内后，最多再走 b 轮。即使从同一个环内节点起步，移动后才判断，绕一圈也能追上。总轮数至多 a + b，每轮只做常数次操作。

无环时 fast 最多走完 n 个节点。有环和无环的最坏时间都是 O(n)，只用两个指针，辅助空间 O(1)。
追问：快指针每轮走三步，还能保证相遇吗？
从同一个 head 同时出发，可以。 此时每轮多走两步，不能直接套用上面的逐步追赶证明。
第 k 轮结束，slow 走了 k 步，fast 走了 3k 步。只要 k ≥ a，二者都已入环，距入口的步数分别为 k − a 和 3k − a。二者相差 2k 步。这个差是 b 的整数倍，就落在环上同一位置。
让 k 取 b 的正整数倍，且 k ≥ a，就一定满足条件。例如 a = 1、b = 4，第 2 轮两者走了 2 步和 6 步，相差 4，正好一圈。取 k = 4 也成立，所以这种取法能证明一定相遇，不一定给出第一次相遇的轮次。
如果改成从环上任意两个位置出发，结论就可能改变。长为 4 的环中，若一开始相差 1 步，每轮相对移动 2 步，间距只会在 1 和 3 之间切换。面试推荐一步和两步，证明简单，判空也更直接。
 `,lc144:`从示例推导 示例复制1
 ╲
  2
 ╱
3

输入 [1,null,2,3] 描述树的形状，null 表示 1 没有左孩子。函数拿到的是根节点。

在外层创建 res，让每次 dfs 调用都往同一个数组写。
遇到 null 就返回，不向结果写占位符。每棵子树都按 根 → 左 → 右 处理。
一进入节点就记录它。先写 1，左边为空，转向 2。写完 2 才进入它的左孩子 3。最终得到 [1, 2, 3]。
外层调用 dfs(root)，等整棵树处理完再返回 res。空树会直接得到 []。

  最终实现 JavaScript复制var preorderTraversal = function (root) {
  const res = [];
  const dfs = function (current) {
    if (current === null) return;

    res.push(current.val);
    dfs(current.left);
    dfs(current.right);
  };

  dfs(root);

  return res;
};

每个节点只记录一次，时间 O(n)。树高为 h 时，递归辅助空间 O(h)，计入结果数组为 O(n)。
 `,lc94:`从示例推导 示例复制1
 ╲
  2
 ╱
3

输入 [1,null,2,3] 描述树的形状，null 表示 1 没有左孩子。函数拿到的是根节点。

在外层创建 res，让每次 dfs 调用都往同一个数组写。
遇到 null 就返回，不向结果写占位符。每棵子树都按 左 → 根 → 右 处理。
1 的左边为空，先写 1。进入 2 时先暂停，等左孩子 3 写完并返回，才写 2。最终得到 [1, 3, 2]。
外层调用 dfs(root)，等整棵树处理完再返回 res。空树会直接得到 []。

  最终实现 JavaScript复制var inorderTraversal = function (root) {
  const res = [];

  const dfs = function (current) {
    if (current === null) return;

    dfs(current.left);
    res.push(current.val);
    dfs(current.right);
  };

  dfs(root);

  return res;
};

每个节点只记录一次，时间 O(n)。树高为 h 时，递归辅助空间 O(h)，计入结果数组为 O(n)。
 `,lc145:`从示例推导 示例复制1
 ╲
  2
 ╱
3

输入 [1,null,2,3] 描述树的形状，null 表示 1 没有左孩子。函数拿到的是根节点。

在外层创建 res，让每次 dfs 调用都往同一个数组写。
遇到 null 就返回，不向结果写占位符。每棵子树都按 左 → 右 → 根 处理。
1 等右子树，2 等左子树。3 的两个孩子都是空，最先写入。返回后依次写 2 和 1。最终得到 [3, 2, 1]。
外层调用 dfs(root)，等整棵树处理完再返回 res。空树会直接得到 []。

  最终实现 JavaScript复制var postorderTraversal = function (root) {
  const res = [];

  const dfs = function (current) {
    if (current === null) return;

    dfs(current.left);
    dfs(current.right);
    res.push(current.val);
  };

  dfs(root);

  return res;
};

每个节点只记录一次，时间 O(n)。树高为 h 时，递归辅助空间 O(h)，计入结果数组为 O(n)。
 `,lc104:`V1 从子树推导递归 示例 1 中，容易误把左右子树的深度算成 2 和 3。这两个数字是叶子在整棵树中的层数。把左子树单独拿出来，只剩节点 9，所以深度是 1。右子树从 20 开始，走到 15 或 7，一共 2 层。
先约定 maxDepth(node) 只回答一个问题：从这个节点出发，往下最长能经过几个节点？

空树没有节点，返回 0。检查的是 node 本身。值为 0 的节点仍然占一层。
左右孩子分别是两棵小树的根，直接把同一个问题交给它们。
一条向下的路径只能选一边，所以取较大值。再加上当前节点自己，得到 1 + max(左深度, 右深度)。

JavaScript复制var maxDepth = function (root) {
  if (root === null) return 0;

  const lDepth = maxDepth(root.left);
  const rDepth = maxDepth(root.right);

  return Math.max(lDepth, rDepth) + 1;
};

函数什么时候暂停，什么时候返回？
进入 3 后，执行到求 lDepth 的那一行，必须等 9 的结果回来，才能开始算 20。每次调用都有自己的 lDepth 和 rDepth。下表按函数返回顺序排列。



当前节点
左边返回
右边返回
返回给谁




9
0
0
交给 3 的 lDepth，值为 1


15
0
0
交给 20 的 lDepth，值为 1


7
0
0
交给 20 的 rDepth，值为 1


20
1
1
交给 3 的 rDepth，值为 2


3
1
2
最终返回 3



第一次进入节点的顺序是 3、9、20、15、7。真正算出深度的顺序却是 9、15、7、20、3。父节点要等左右子树交回结果，这就是后序计算。
  V2 为什么还要按层遍历？ V1 在本地遇到 10000 层的单链树时调用栈溢出。换个角度，每处理完一层就把深度加一。队列保证先发现的节点先处理，无需保留每一层的递归调用。

空树直接返回 0。否则把根入队，head 指向下一个要处理的节点。
每层开头固定 size = queue.length - head。此时所有待处理节点恰好属于同一层。
读取 queue[head++]，将当前节点存在的左右孩子追加到队尾。只取 size 次，让新孩子留到下一轮。
内层循环结束才执行 depth++。当 head 等于数组长度时，所有节点都已处理。




层
开始时数组（含已处理节点）
head
size
本轮处理
结束后 depth




1
[3]
0
1
3
1


2
[3,9,20]
1
2
9、20
2


3
[3,9,20,15,7]
3
2
15、7
3



第二层若取 size = queue.length，就会多处理一个 15。若循环条件只看 queue.length，结束时数组长度仍为 5，循环无法正常结束。
JavaScript复制var maxDepth = function (root) {
  if (root === null) return 0;
  const queue = [root];
  let head = 0;
  let depth = 0;

  while (head < queue.length) {
    const size = queue.length - head;

    for (let i = 0; i < size; i++) {
      const current = queue[head++];

      if (current.left) queue.push(current.left);
      if (current.right) queue.push(current.right);
    }

    depth++;
  }

  return depth;
};

  四种遍历对照 对示例 1，先左后右。DFS 的三种顺序取决于何时处理当前节点。



顺序
记录当前节点的时机
结果




前序
左右递归之前
3、9、20、15、7


中序
左右递归之间
9、3、15、20、7


后序
左右递归之后
9、15、7、20、3


层序
每层按出队顺序
3、9、20、15、7



这棵树的前序和层序碰巧相同。给 9 添加左孩子 4，前序前三个节点变成 3、9、4，层序前三个仍为 3、9、20。
 `,lc102:`从 LC104 到 LC102 在 LC104 里，每处理完一层就把深度加一。这里仍然需要知道一层什么时候结束，只要把那次加一换成保存这一层的节点值，就能得到二维数组。可以用一个关系自测：levelOrder(root).length 应当等于树的最大深度。
  V1 用队列逐层收集 
空树直接返回 []。否则先把根入队，head 指向下一个待处理节点。
每轮开始时，待处理部分从 head 到 queue.length - 1，一共 queue.length - head 个节点。保存为 size，并为本层新建 level。
恰好取出 size 个节点。每取一个就让 head 前进，把节点值放进 level，并依次把非空的左、右孩子追加到队尾。
将 level 放进 result。此时待处理部分恰好是下一层。只要 head < queue.length，就继续。

为什么一定要先固定 size
以层序表示为 [3,9,20,null,null,15,7] 的树为例。下表中队列只展示待处理部分，实际数组仍保留已读节点。



本轮开始
head
数组总长度
固定的 size
本轮收集
留给下一轮




[3]
0
1
1
[3]
[9,20]


[9,20]
1
3
2
[9,20]
[15,7]


[15,7]
3
5
2
[15,7]
[]



如果把循环条件写成 i < queue.length - head，处理完根节点后，i = 1，右边变成 3 - 1 = 2。因为 1 < 2，同一轮又取出了 9，第一层就变成了 [3,9]。固定 size = 1 才能在处理完 3 后停下。
最终实现
JavaScript复制/**
 * @param {TreeNode|null} root 二叉树的根节点
 * @return {number[][]} 每层从左到右的节点值
 */
var levelOrder = function (root) {
  if (root === null) return [];
  const queue = [root];
  let head = 0;
  const result = [];

  while (head < queue.length) {
    const size = queue.length - head;
    const level = [];

    for (let i = 0; i < size; i++) {
      const current = queue[head++];

      if (current.left) queue.push(current.left);
      if (current.right) queue.push(current.right);
      level.push(current.val);
    }

    result.push(level);
  }

  return result;
};

  V2 用 DFS 按深度分组 一开始觉得 DFS 会一路走到底，没法按层输出。关键是把访问顺序和写入位置分开考虑。例如先访问左子树中的 4 和 5，之后仍然可以把右子树中的 6 和 7 追加到同一个数组。
示例复制        1
      / \\
     2     3
    / \\   / \\
   4   5 6   7


在递归外创建共享的 result，用 dfs(root, 0) 从根开始。直接从左右孩子开始会漏掉根。
遇到 null 就返回。空树调用结束后，外层自然返回 []。
初次到达某个深度才创建 result[depth]，随后追加当前值。每次都重新赋空数组会覆盖同层已有的值。
先左后右，两个孩子都传 depth + 1。回到父节点时，它自己的 depth 没变，已经记录的值也要保留。




访问节点
depth
写入后的 result




1
0
[[1]]


2
1
[[1],[2]]


4
2
[[1],[2],[4]]


5
2
[[1],[2],[4,5]]


3
1
[[1],[2,3],[4,5]]


6
2
[[1],[2,3],[4,5,6]]


7
2
[[1],[2,3],[4,5,6,7]]



最关键的一步是从 5 回到上层后访问 3。虽然第 2 层已经有了 4 和 5，节点 3 仍然写进 result[1]，接在 2 后面。
为什么同层顺序正确
想象同层的 5 和 6。它们的路径在根节点 1 处分开，5 在左子树，6 在右子树。遍历完左子树才进入右子树，所以 5 一定先写入。任意两个不同的同层节点都可以这样找到路径分开的地方。
因此，前序、中序、后序只要都先左后右，并按深度下标创建和写入数组，就能得到相同结果。换成先右后左，结果会变成 [[1],[3,2],[7,6,5,4]]。
为什么两个孩子都传 depth + 1
假设父节点的 depth 从 0 开始，两次调用按顺序使用同一种表达式。



表达式
左孩子收到
右孩子收到
两次调用后父节点的 depth




depth++
0
1
2


++depth
1
2
2


depth + 1
1
1
0



每次递归都有自己的参数，但自增发生在父函数计算实参时。第一次自增改变了父函数的局部变量，第二次调用就会读到改过的值。
最终实现
JavaScript复制/**
 * @param {TreeNode|null} root 二叉树的根节点
 * @return {number[][]} 每层从左到右的节点值
 */
var levelOrder = function (root) {
  const result = [];

  const dfs = function (current, depth) {
    if (current === null) return;
    if (!result[depth]) result[depth] = [];

    result[depth].push(current.val);

    dfs(current.left, depth + 1);
    dfs(current.right, depth + 1);
  };

  dfs(root, 0);

  return result;
};

  面试时怎么选 


版本
时间
辅助空间（不计输出）
适用场景




V1 BFS
O(n)
O(n)
首选，按层处理直观，深树无需递归


V2 DFS
O(n)
O(h)
练习把遍历结果按深度归类，平衡树调用栈为 O(log n)



两个版本都只处理每个节点一次，结果占 O(n)。V1 的 head 只移动读取位置，数组保留了全部 n 个节点引用。V2 同时存在的调用与树高 h 成正比，单侧树最坏为 O(n)，深树还需考虑运行环境的调用栈限制。
 `,lc226:`从示例看每个节点要做什么 先看只有左孩子的 [1,2]。翻转后应该得到 [1,null,2]。如果只把每层的值倒过来，第二层仍然只有一个 2，看不出它换到了右边。真正需要改变的是父节点的 left 和 right，其中一边为 null 也要交换。
再看层序表示为 [4,2,7,1,3,6,9] 的树。把大树拆成三个局部操作，就能看出递归规律。



处理的节点
交换前的左右孩子
交换后
此时整棵树的层序表示




4
2、7
7、2
[4,7,2,6,9,1,3]


7
6、9
9、6
[4,7,2,9,6,1,3]


2
1、3
3、1
[4,7,2,9,6,3,1]



节点 4 交换时，7 会带着 6、9 一起移动，但 6、9 的左右顺序还没变。因此还要进入子树做同样的事。叶子的两个孩子都是 null，交换后不变。
  V1 从复制节点到原地递归 第一次为什么创建新节点
最初担心写入 root.left 会丢掉原左子树，于是用 new TreeNode(left.val, left.left, left.right) 临时保存它，右边也做同样处理。这个写法能得到正确的树形，但一棵非空树最终会额外创建 n−1 个节点，外部保存的旧孩子引用也不会指向翻转后的新孩子。
保存引用就够了
JavaScript复制const tmp = root.right;  // tmp 指向 7
root.right = root.left;  // 两个属性暂时都指向 2，tmp 仍指向 7
root.left = tmp;         // 左边是 7，右边是 2

解构赋值会先求出右侧两个引用，再写入左侧两个属性。与之前交换数组元素的方法相同，整个过程没有复制树节点。
为什么递归调用不用接收返回值
JavaScript 传入的是对象引用的副本。root.left = null 会修改调用者也能看到的节点属性。root = null 只会让局部参数改指向，原树的两条边都还在。
本题中，父节点 4 的左边已经指向 7。递归调用修改 7 自己的两个属性，4 仍然指向同一个 7，所以不用再把返回值写回。最外层按题目要求返回根节点。
最终实现
先处理根，再递归两侧，属于前序写法。空树直接返回，其他节点各交换一次。两棵子树互不共享节点，所以先递归哪一边都可以。
JavaScript复制/**
 * @param {TreeNode|null} root 二叉树的根节点
 * @return {TreeNode|null} 翻转后的根节点
 */
var invertTree = function (root) {
  if (root === null) return root;

  [root.left, root.right] = [root.right, root.left];
  // const tmp = root.right;
  // root.right = root.left;
  // root.left = tmp;

  invertTree(root.left);
  invertTree(root.right);

  return root;
};

中序遍历容易把同一棵子树翻两次
后序可以先处理两棵子树，最后交换。中序需要跟踪交换前后的引用。以节点 4 为例，假如按“递归左边 → 交换 → 递归右边”执行：

先处理 2，它的孩子从 1、3 变成 3、1。
交换 4 的两条边，左边变成 7，右边变成 2。
再访问 root.right 就会回到 2，把它的孩子改回 1、3，7 却一直没被处理。

若要按原树的中序操作，第三步应访问交换后的 root.left。两次都写 root.left，第一次指向 2，第二次指向 7。也可以在交换前保存原右子树的引用。
  V2 用队列遍历 LC102 要把每一层装进单独的数组，因此每轮先固定 size。这道题只要让每个节点执行一次交换，就可以省去分层循环。

空树直接返回，否则把根放进队列。
用 i 指向下一个待处理节点。每次交换它的左右孩子，再把非空孩子追加到队尾。
循环每次都读取最新的 queue.length。示例 1 中，处理 4 后队列为 [4,7,2]，处理 7 后变成 [4,7,2,9,6]。如果一开始把长度固定为 1，就只处理了根。
树中每个非根节点只有一个父节点，所以每个孩子只会入队一次。最终 i 追上队列长度，返回原根。

最终实现
JavaScript复制/**
 * @param {TreeNode|null} root 二叉树的根节点
 * @return {TreeNode|null} 翻转后的根节点
 */
var invertTree = function (root) {
  if (root === null) return root;
  const queue = [root];

  for (let i = 0; i < queue.length; i++) {
    const current = queue[i];
    [current.left, current.right] = [current.right, current.left];

    if (current.left) queue.push(current.left);
    if (current.right) queue.push(current.right);
  }

  return root;
};

  复杂度与面试选择 


版本
时间
辅助空间
原因




V1 递归
O(n)
O(h)
调用栈深度取决于树高 h。平衡时为 O(log n)，单侧链最坏为 O(n)


V2 队列
O(n)
O(n)
i 只移动读取位置，数组保留全部 n 个节点引用



 `,lc200:`一座岛只数一次 两层 for 逐格寻找起点，搜索负责把起点能到达的全部陆地改成 '0'。搜索结束后，这座岛不会再产生新起点。其他岛之间有水隔开，仍能被后续扫描发现。
假设陆地位于左上角的 2 × 2 方块、(2,2)、(3,3) 和 (3,4)，其余格子为水。从左上角开始，一次搜索清掉左上四格。接下来发现 (2,2)，它和右下两格只在对角线上相邻。最后从 (3,3) 访问 (3,4)，共启动三次搜索。
  V1 · 递归 DFS 推导时写过 grid[i][j] !== i，其中 i 是行号。先排除越界，再判断格子是否为字符 '1'。递归前立即标记，否则左右两格会互相调用。递归只负责标记，不需要返回数量。
JavaScript复制/**
 * @param {character[][]} grid 二维网格，&#x27;1&#x27; 表示陆地，&#x27;0&#x27; 表示水
 * @return {number} 岛屿数量
 */
var numIslands = function (grid) {
  const m = grid.length,
    n = grid[0].length;

  const dfs = function (i, j) {
    if (i < 0 || i >= m || j < 0 || j >= n || grid[i][j] !== &quot;1&quot;) {
      return;
    }

    grid[i][j] = &quot;0&quot;;
    dfs(i - 1, j);
    dfs(i + 1, j);
    dfs(i, j - 1);
    dfs(i, j + 1);
  };

  let res = 0;
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] === &quot;1&quot;) {
        dfs(i, j);
        res += 1;
      }
    }
  }

  return res;
};

  V2 · 队列 BFS 为避开深递归，把要继续探索的坐标放进队列。起点和邻格都在入队时标记。每轮取出一对坐标，检查新坐标的边界。这里只关心能否到达，不需要记录层数。
JavaScript复制/**
 * @param {character[][]} grid 二维网格，&#x27;1&#x27; 表示陆地，&#x27;0&#x27; 表示水
 * @return {number} 岛屿数量
 */
var numIslands = function (grid) {
  const m = grid.length,
    n = grid[0].length;

  const directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];

  let res = 0;
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] !== &quot;1&quot;) {
        continue;
      }

      res += 1;
      const queue = [[i, j]];
      grid[i][j] = &quot;0&quot;;
      let head = 0;

      while (head < queue.length) {
        const [row, col] = queue[head];

        for (const [dx, dy] of directions) {
          const nextRow = row + dx;
          const nextCol = col + dy;

          if (
            nextRow >= 0 &&
            nextRow < m &&
            nextCol >= 0 &&
            nextCol < n &&
            grid[nextRow][nextCol] === &quot;1&quot;
          ) {
            queue.push([nextRow, nextCol]);
            grid[nextRow][nextCol] = &quot;0&quot;;
          }
        }

        head++;
      }
    }
  }

  return res;
};

用三格陆地推演队列
输入为 [[&quot;1&quot;,&quot;1&quot;],[&quot;1&quot;,&quot;0&quot;]]。按上、下、左、右的顺序检查。



操作结束后
数组中保留的坐标
head
待处理数




起点入队
(0,0)
0
1


处理左上
(0,0)、(1,0)、(0,1)
1
2


处理左下
同上
2
1


处理右上
同上
3
0



迁移到 LC695 最大面积。待处理数是 queue.length - head，本岛累计发现的陆地数是 queue.length。每岛使用新数组，每格只入队一次，移动 head 保留历史坐标，因此 while 结束后可用 maxArea = Math.max(maxArea, queue.length)。若使用 shift()，需要另行计数。LC695 使用数字 0 和 1。这里只做口头推导。
 `,lc994:`从岛屿数量到同时扩散 LC200 岛屿数量 每发现一座岛就单独搜索，只需知道能走到哪里。这题要知道每个橘子最早哪一分钟被感染。所有初始腐烂橘子都从第 0 分钟开始，因此第一次扫描就把它们全部入队，顺便统计新鲜橘子数 fresh。
手推两个起点
用一行 [[2,1,1,1,2]]，表中只写列下标。head 指向下一个待处理位置。



时刻
网格
队列数组
head
fresh




初始
2 1 1 1 2
[0,4]
0
3


第 1 分钟结束
2 2 1 2 2
[0,4,1,3]
2
1


第 2 分钟结束
2 2 2 2 2
[0,4,1,3,2]
4
0



每轮开始时固定 size = queue.length - head。第一轮新增的 1、3 要等到第二轮才能扩散。第二轮中，列 1 先感染列 2 并立即将其改为数字 2，列 3 再检查时就不会重复扣减 fresh。此时列 2 还在等待处理，但已经没有新鲜橘子，答案是 2 分钟。
为什么第一次感染就是最早时间？
每走一条相邻橘子之间的边需要一分钟。第 0 层包含全部起点。假设第 t 层包含最早在第 t 分钟腐烂的橘子，它们发现的新鲜邻居能在第 t+1 分钟被感染。若有更短路径，前面某层就已经将其标记。因此每个橘子第一次入队的层数就是它到最近起点的最短距离。全部可达时，最后一个新鲜橘子的感染时间就是答案。
  V1 实现 JavaScript复制/**
 * @param {number[][]} grid 0 为空格，1 为新鲜橘子，2 为腐烂的橘子
 * @return {number} 所需的最少分钟数，无法全部腐烂时返回 -1
 */
var orangesRotting = function (grid) {
  const m = grid.length,
    n = grid[0].length;
  const queue = [];
  let fresh = 0;
  let minutes = 0;
  const directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      const current = grid[i][j];
      if (current === 1) {
        fresh++;
      } else if (current === 2) {
        queue.push([i, j]);
      }
    }
  }

  let head = 0;
  while (head < queue.length && fresh > 0) {
    const size = queue.length - head;

    for (let i = 0; i < size; i++) {
      const [row, col] = queue[head++];

      for (const [dx, dy] of directions) {
        const nextRow = row + dx;
        const nextCol = col + dy;

        if (
          nextRow >= 0 &&
          nextRow < m &&
          nextCol >= 0 &&
          nextCol < n &&
          grid[nextRow][nextCol] === 1
        ) {
          queue.push([nextRow, nextCol]);
          grid[nextRow][nextCol] = 2;
          fresh--;
        }
      }
    }
    minutes++;
  }

  return fresh > 0 ? -1 : minutes;
};

  循环什么时候结束？ 
[[2,1]] 只需 1 分钟。若只检查队列，最后一个橘子还会多处理一轮。用 fresh > 0 避免多计，也自然覆盖初始没有新鲜橘子的情况。
[[2,1,1]] 起初只有一个待处理坐标，仍能传播两轮。推导时提出的 head !== queue.length - 1 会直接跳过第一轮。
[[2,1,0,1]] 第二轮没有新感染，minutes 仍增至 2。此时队列已耗尽且 fresh 为 1，所以返回 -1。失败分支不会使用 minutes。

 `,lc46:`回溯时，哪一层负责撤销？ 每次调用 dfs 决定下一个位置放谁。所有调用共用一条路径，每层的循环变量 i 独立。进入子调用时，父层的循环停在 dfs() 这一行。子调用结束后，父层先撤销自己选的数字，再尝试下一个候选。
从第一个排列走到第二个排列
输入 [1,2,3]，把空路径时的调用记作第 1 层。



执行位置
当前层的 i
操作
操作后的路径




第 1 层
0
选 1
[1]


第 2 层
1
跳过 1，选 2
[1,2]


第 3 层
2
选 3
[1,2,3]


第 4 层
—
保存副本并返回
[1,2,3]


第 3 层
2
撤销 3，随后循环结束
[1,2]


第 2 层
1
撤销 2
[1]


第 2 层
2
选 3
[1,3]


新的第 3 层
0 → 1
从头扫描，跳过 1，选 2
[1,3,2]


第 4 层
—
保存第二个排列
[1,3,2]



最容易看错的是第 2 层恢复执行时的状态。它只撤销自己加入的 2，数字 1 要等所有以 1 开头的排列都找完，才由第 1 层撤销。
  V1 · 数组记录路径 includes 判断当前路径是否已有这个数。每次选择后递归，返回时 pop() 恢复原来的路径。每个分支都从相同的前缀出发，候选数字互不重复，因此每个排列恰好生成一次。叶子处用 [...path] 保存快照，元素都是数字，浅拷贝足够。
JavaScript复制/**
 * @param {number[]} nums 元素互不相同的整数数组
 * @return {number[][]} 所有排列，顺序不限
 */
var permute = function (nums) {
  const res = [];
  const path = [];

  const dfs = function () {
    if (path.length === nums.length) {
      res.push([...path]);
      return;
    }

    for (let i = 0; i < nums.length; i++) {
      if (path.includes(nums[i])) continue;
      path.push(nums[i]);
      dfs();
      path.pop();
    }
  };
  dfs()

  return res;
};

  V2 · Set 同时记录顺序和使用状态 JavaScript 的 Set 按插入顺序遍历。题目保证值互异，因此可以用 has 判断是否选过，按 add → dfs → delete 探索每个分支。重新添加已删除的数字时，它会排在末尾，正好对应新路径。面试时更倾向这版。
JavaScript复制/**
 * @param {number[]} nums 元素互不相同的整数数组
 * @return {number[][]} 所有排列，顺序不限
 */
var permute = function (nums) {
  const res = [];
  const used = new Set();

  const dfs = () => {
    if (used.size === nums.length) {
      res.push([...used]);
      return;
    }

    for (let i = 0; i < nums.length; i++) {
      const current = nums[i];
      if (used.has(current)) {
        continue;
      }

      used.add(current);
      dfs();
      used.delete(current);
    }
  };
  dfs();

  return res;
};

  复杂度 


版本
时间
辅助空间
返回结果空间




V1
O(n² × n!)
O(n)
O(n × n!)


V2
O(n × n!)，按集合操作平均常数时间计算
O(n)
O(n × n!)



还剩 k 个位置时有 n! / k! 个不同前缀。对 k 从 1 到 n 求和，非叶节点总数为 O(n!)。每个非叶节点扫描 n 个候选，V1 每次查找最多比较 n 次，V2 平均常数时间。两版还要复制 n! 个长度为 n 的排列。以 n = 4 为例，24 个排列一共存放 96 个数字。
 `,lc17:`每一层从哪里选字母？ 每选一个字母，就处理完一位数字。因此当路径长度为 k 时，前 k 位已经选好，下一层只遍历 map[digits[k]]。例如输入 &quot;22&quot;，两个位置都能选择 a，得到 &quot;aa&quot;。不需要沿用 LC46 全排列 的 used 集合。
手推输入 &quot;23&quot;



当前前缀
候选字母
下一步




空串
a、b、c
先选择 a


a
d、e、f
先选择 d


ad
已选完两位
保存 ad，返回上一层


a
继续遍历 e、f
依次得到 ae、af


空串
继续遍历 b、c
再得到 bd、be、bf、cd、ce、cf



每个合法组合在每层都对应唯一的选择。遍历完所有候选就覆盖了全部组合，且不会重复。
  V1 · 共享数组，手动撤销 每层将字母加入 path，递归结束后弹出本层选择。到达叶子时，join(&quot;&quot;) 生成字符串，之后修改数组不会影响已保存的结果。数组下标可以直接用数字字符，初稿里的 Number 转换已省略。
JavaScript复制/**
 * @param {string} digits 由 2 到 9 组成的数字字符串
 * @return {string[]} 所有可能的字母组合，顺序不限
 */
var letterCombinations = function (digits) {
  if (digits.length === 0) return [];

  const map = [
    &quot;&quot;,
    &quot;&quot;,
    &quot;abc&quot;,
    &quot;def&quot;,
    &quot;ghi&quot;,
    &quot;jkl&quot;,
    &quot;mno&quot;,
    &quot;pqrs&quot;,
    &quot;tuv&quot;,
    &quot;wxyz&quot;,
  ];
  const path = [];
  const res = [];

  const dfs = function () {
    if (path.length === digits.length) {
      res.push(path.join(&quot;&quot;));
      return;
    }

    for (const char of map[digits[path.length]]) {
      path.push(char);
      dfs();
      path.pop();
    }
  };
  dfs();

  return res;
};

  V2 · 把字符串传给下一层 dfs(path + char) 把拼接结果交给子调用。父层的 path 仍是原前缀，所以不需要 pop。若写成 dfs(path += char)，父层的变量会被重新赋值。仅输入 &quot;2&quot; 时，第一轮选 a 之后，第二轮就会错误地拼出 ab，长度超过终点，继续查表会报错。
JavaScript复制/**
 * @param {string} digits 由 2 到 9 组成的数字字符串
 * @return {string[]} 所有可能的字母组合，顺序不限
 */
var letterCombinations = function (digits) {
  if (digits.length === 0) {
    return [];
  }
  const map = [
    &quot;&quot;,
    &quot;&quot;,
    &quot;abc&quot;,
    &quot;def&quot;,
    &quot;ghi&quot;,
    &quot;jkl&quot;,
    &quot;mno&quot;,
    &quot;pqrs&quot;,
    &quot;tuv&quot;,
    &quot;wxyz&quot;,
  ];
  const res = [];

  const dfs = function (path) {
    if (path.length === digits.length) {
      res.push(path);
      return;
    }
    for (const char of map[digits[path.length]]) {
      dfs(path + char);
    }
  };
  dfs(&quot;&quot;);

  return res;
};

  终止条件 
空字符串是额外练习。若不在入口单独处理，初始长度就满足终止条件，会得到 [&quot;&quot;]，练习约定返回 []。
保存结果后要立即 return。此时路径长度等于输入长度，再读数字就会越界。LC46 的候选仍然存在且全部会被跳过，LC17 则会尝试遍历 undefined。

  复杂度 设 n 为输入长度，k 为 7 和 9 出现的总次数。非空输入共有 M = 4ᵏ × 3⁽ⁿ⁻ᵏ⁾ 个结果，每个结果长 n。输入 &quot;279&quot; 有 48 种组合，&quot;7777&quot; 有 256 种，共 1024 个字符。



版本
最坏时间
辅助空间（不含结果）




V1 数组
O(n × 4ⁿ)
O(n)，递归栈和一条共享路径


V2 字符串
O(n × 4ⁿ)
若每次拼接都完整复制，活跃前缀共需 O(n²) 空间



两版按完整输出计算均需 O(n × M) 的结果空间。V2 的递归栈本身为 O(n)，前缀的实际存储开销取决于引擎是否共享字符串内容。
 `,lc70:`为什么是相加？ 设 dp[i] 为从底部恰好走到第 i 阶的走法数。拿第 5 阶举例，先把每条路线的最后一步擦掉，看看停在哪里。



最后一步
擦掉后停在
恢复完整走法
数量




跨 1 阶
第 4 阶
每种到 4 的走法末尾加一个 1
5


跨 2 阶
第 3 阶
每种到 3 的走法末尾加一个 2
3



一条路线可能经过第 3 阶和第 4 阶，但最后一步只有一个出发点。例如 0 → 1 → 2 → 3 → 4 → 5 只归入第一组。两组不重复，也没有遗漏，所以共有 5 + 3 = 8 种。最初算成 5 × 3，等于给每条到 4 的路线再配一条到 3 的路线，这样的配对无法表示一次爬楼梯。
在 LC17 电话号码的字母组合 中，每个首字母都能搭配每个次字母，才需要相乘。
  V1 · 先存下每一阶的结果 dp[1] = 1，dp[2] = 2。从第 3 阶开始，按最后一步分类得到 dp[i] = dp[i - 1] + dp[i - 2]。从小到大计算，算到 n 后直接返回 dp[n]。数组下标 0 留空，循环不会读取它。
JavaScript复制/**
 * @param {number} n 楼梯的总阶数
 * @return {number} 恰好到达第 n 阶的不同走法总数
 */
var climbStairs = function (n) {
  if (n === 1 || n === 2) {
    return n;
  }

  const dp = [, 1, 2];

  for (let i = 3; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }

  return dp[n];
};

  V2 · 只保留最近两阶 每轮开始时 prev 存 dp[i-2]，curr 存 dp[i-1]。解构赋值先用旧值算出右侧两项，再更新左侧变量。更新后 curr 就是 dp[i]。



i
更新前 prev
更新前 curr
更新后 prev
更新后 curr




3
1
2
2
3


4
2
3
3
5


5
3
5
5
8


6
5
8
8
13


7
8
13
13
21



JavaScript复制/**
 * @param {number} n 楼梯的总阶数
 * @return {number} 恰好到达第 n 阶的不同走法总数
 */
var climbStairs = function (n) {
  if (n === 1 || n === 2) return n;

  let prev = 1,
    curr = 2;

  for (let i = 3; i <= n; i++) {
    [prev, curr] = [curr, prev + curr];
  }

  return curr;
};

  复杂度与边界 


版本
时间
辅助空间
删除入口判断后




V1
O(n)
O(n)
n 为 1、2 时直接读已初始化的数组项，仍正确


V2
O(n)
O(1)
n 为 1、2 时循环均不执行，都会返回 2，n 为 1 时出错



另一种初始化是把走到第 0 阶的空走法计为 1，令 prev 和 curr 都为 1，从 i = 2 开始更新。这样 n = 1 时可直接返回初始 curr。
空间能否压缩取决于后续还需要哪些状态。 本题只需保留两项。若允许走 1 到 k 阶，用长度为 k 的滚动数组，k 固定为 100 时是 O(1)，k 由输入决定时是 O(k)。
 `,rob:`定义状态 设 dp[i] 表示前 i 间房能取得的最大总额。放弃当前房间就沿用前一项，选择它就只能加上前 i − 2 间的最优值。
  V1 一维数组 JavaScript复制/**
 * @param {number[]} nums 每间房屋的金额
 * @return {number} 不选相邻房屋时的最大金额总和
 */
var rob = function (nums) {
  const dp = [0, nums[0]];

  for (let i = 2; i <= nums.length; i++) {
    dp[i] = Math.max(dp[i - 1], dp[i - 2] + nums[i - 1]);
  }

  return dp[nums.length];
};

  V2 滚动变量 JavaScript复制/**
 * @param {number[]} nums 每间房屋的金额
 * @return {number} 不选相邻房屋时的最大金额总和
 */
var rob = function (nums) {
  let prev = 0,
    current = nums[0];

  for (let i = 2; i <= nums.length; i++) {
    [prev, current] = [current, Math.max(current, prev + nums[i - 1])];
  }

  return current;
};

进入第 i 轮时，prev 保存 dp[i-2]，current 保存 dp[i-1]。解构赋值先计算右侧的两个值，因此计算新收益时还能读到旧 prev。只有一间时，两版都直接返回初始金额。
两版时间均为 O(n)。面试首选 V1，辅助空间 O(n)，方便解释和还原方案。只求金额时可以改用 V2，辅助空间 O(1)。
  如何还原一种最优方案？ 从 i = n 开始。若 dp[i] 等于 dp[i-1]，可以跳过第 i 间，向前退一间。若严格大于，则记录第 i 间，向前退两间。到 i ≤ 0 时结束。
示例中 dp 为 [0, 2, 7, 11, 11, 12]。依次选第 5、3、1 间，逆序得到 [1, 3, 5]。金额相等时也可能有多个最优方案。
  自测 如果只关心最大总额，必须保留整张表吗？
 只用维护前两个状态即可。需要回溯选了哪些房间时，保留表会更直观。
`,path:`从最后一步推导 用网格 [[1,3,1],[1,5,1],[4,2,1]] 推导。起点和终点都计入路径和。
令 dp[i][j] 表示从起点走到 (i,j) 的最小路径和，包含当前格。到达同一个格子后，剩余路线的选择相同，因此只需保留到达这里代价最小的前缀。
起点取 grid[0][0]。首行只能从左侧过来，首列只能从上方过来。其余格子取上方和左方累计和的较小值，再加当前格。示例中心格的两个来源已分别累计到 4 和 2，进入中心格只需加 5。



示例一
第 1 列
第 2 列
第 3 列




第 1 行
1
4
5


第 2 行
2
7
6


第 3 行
6
8
7



为什么不能只挑下一格中较小的数？
在 [[1,2,1],[1,9,1],[9,9,1]] 中，第一步往下选 1，下一步必经 9，最终至少花 13。先向右选 2，沿首行和末列走只需 6。
  逐格演算 换一个网格，试试首页的例子。每次只更新一格。蓝底显示当前格，已经算过的格子显示累计代价，其余格子仍是原始数字。
  三版对比 


版本
时间
辅助空间
修改输入




V1 二维 DP
O(mn)
O(mn)
否


V2 原地修改
O(mn)
O(1)
是


V3 按行滚动
O(mn)
O(n)
否



保留输入时面试首选 V1，允许修改时选 V2。V3 适合在保留输入的前提下压缩空间。若按较短的一边分配数组，可进一步做到 O(min(m,n))。
  V1 二维 DP JavaScript复制/**
 * @param {number[][]} grid 非负整数网格
 * @return {number} 从左上角到右下角的最小路径和
 */
var minPathSum = function (grid) {
  const m = grid.length,
    n = grid[0].length;
  const dp = Array.from({ length: m }, () => Array(n).fill(0));
  dp[0][0] = grid[0][0];

  for (let i = 1; i < m; i++) {
    dp[i][0] = dp[i - 1][0] + grid[i][0];
  }

  for (let j = 1; j < n; j++) {
    dp[0][j] = dp[0][j - 1] + grid[0][j];
  }

  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      dp[i][j] = Math.min(dp[i - 1][j], dp[i][j - 1]) + grid[i][j];
    }
  }

  return dp[m - 1][n - 1];
};

  V2 原地修改 JavaScript复制/**
 * @param {number[][]} grid 非负整数网格
 * @return {number} 从左上角到右下角的最小路径和
 */
var minPathSum = function (grid) {
  const m = grid.length,
    n = grid[0].length;

  for (let i = 1; i < m; i++) {
    grid[i][0] += grid[i - 1][0];
  }

  for (let j = 1; j < n; j++) {
    grid[0][j] += grid[0][j - 1];
  }

  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      grid[i][j] += Math.min(grid[i - 1][j], grid[i][j - 1]);
    }
  }

  return grid[m - 1][n - 1];
};

  V3 一维滚动数组 示例一算完首行后，数组是 [1,4,5]。进入第二行，依次变成 [2,4,5] → [2,7,5] → [2,7,6]。更新第 j 列之前，左边已经是本行结果，当前槽位仍是上一行的结果。先更新第一列，再从左向右覆盖。
JavaScript复制/**
 * @param {number[][]} grid 非负整数网格
 * @return {number} 从左上角到右下角的最小路径和
 */
var minPathSum = function (grid) {
  const m = grid.length,
    n = grid[0].length;

  const dp = Array(n).fill(0);
  dp[0] = grid[0][0];

  for (let j = 1; j < n; j++) {
    dp[j] = dp[j - 1] + grid[0][j];
  }

  for (let i = 1; i < m; i++) {
    dp[0] += grid[i][0];

    for (let j = 1; j < n; j++) {
      dp[j] = Math.min(dp[j - 1], dp[j]) + grid[i][j];
    }
  }

  return dp[n - 1];
};

  自测 为什么不能直接从右往左更新？
 左边的值必须已更新到当前行，逆序会读到上一行的值。
`,lc122:`为什么累加正差价就是最大利润？ 以 [2, 6, 3, 8, 5, 9] 为例，逐日差价为 [+4, −3, +5, −3, +4]。从头持有到尾赚 9 − 2 = 7。把全部差价加起来也是 7，因为中间各天的价格都出现一次正号、一次负号，恰好抵消。

上限。任意一笔交易都能这样拆开。最多持有一股，每段相邻两天的涨幅最多赚一次。去掉负差价，任何交易方案的总利润都不会超过 4 + 5 + 4 = 13。
能达到。按 2 买 6 卖、3 买 8 卖、5 买 9 卖，恰好赚 13。一般情况下，每段连续上涨都能合并为一笔交易，跌价期间空仓。题目没有手续费、冷冻期和交易次数限制，因此这些收益能同时拿到。

  V1 贪心 JavaScript复制/**
 * @param {number[]} prices 每天的股价
 * @return {number} 多次交易可获得的最大总利润
 */
var maxProfit = function (prices) {
  let sum = 0;

  for (let i = 1; i < prices.length; i++) {
    sum += Math.max(0, prices[i] - prices[i - 1]);
  }

  return sum;
};

从下标 1 开始比较相邻价格。Math.max 的另一个参数固定为 0，所以下跌不会扣减利润。只有一天时循环不执行。时间 O(n)，辅助空间 O(1)，不修改输入。
 `,lc56:`从相邻比较到合并区间 第一次写时已经想到了按起点升序排序。卡住的地方是，合并两个区间以后，下一轮该拿谁去比较？
先看草稿为什么会错
草稿每次比较 intervals[i] 和 intervals[i + 1]，把这一对的结果放入答案。试着手算 [[1,3],[2,5],[4,6]]。

第一轮得到 [1,5]。
第二轮拿原来的 [2,5] 和 [4,6] 比，得到 [2,6]。
两段答案仍然重叠。第二轮如果接着用 [1,5]，就能得到完整的 [1,6]。

再看 [[1,10],[2,3],[4,5]]。后两段互不重叠，却都被第一段覆盖。上一条输入的终点是 3，已经合并出的覆盖范围却一直到 10。 所以需要把合并后的范围保存下来。
草稿还要求每次都有下一项才能进入循环。只有 [[1,2]] 时循环一次也不执行，最后一段独立时也可能漏掉。改成逐段处理，读到新的一段就先把它放进结果，后面再扩展它。
为什么只需要看结果的最后一段
假设已经得到 [[1,6],[8,10]]，当前读到 [9,12]。由于按起点排过序，当前和后续区间的起点都至少是 9，谁也碰不到终点为 6 的第一段。
一般地，结果里各段有序且互不重叠，最后一段之前的每一段都满足
示例复制更早段的终点 < 最后一段的起点 <= 当前段的起点

所以更早的区间已经确定。每轮只需维护 result[result.length - 1]，它代表目前最靠右的完整区间。
把思路写成代码

按起点升序排序。([a], [b]) => a - b 分别取出两个区间的第一个数。
结果为空时直接加入 [start, end]，再用 continue 结束这一轮。
如果 start <= last[1]，两段有交集。左端已经最小，右端取 Math.max(end, last[1])，防止包含关系让区间缩短。
如果 start > last[1]，中间有空隙，加入新的区间。结束后直接返回，无须再补最后一段。

以乱序输入 [[8,10],[2,3],[10,12],[1,5],[4,6]] 为例，排序后逐行读取。



当前段
判断
处理后的 result




[1,5]
第一段直接加入
[[1,5]]


[2,3]
2 ≤ 5，右端保留 5
[[1,5]]


[4,6]
4 ≤ 5，右端扩展到 6
[[1,6]]


[8,10]
8 > 6，另起一段
[[1,6],[8,10]]


[10,12]
10 = 10，共用端点
[[1,6],[8,12]]



注意力扣 56 按闭区间的交集合并。[1,4] 和 [4,5] 共用 4，可以合并。[1,4] 和 [5,6] 没有交集，不能套用设备 ID 题的相邻整数合并规则。
  最终实现 JavaScript复制/**
 * @param {number[][]} intervals 每个区间由起点和终点组成，包含两个端点
 * @return {number[][]} 合并后互不重叠且恰好覆盖原范围的区间数组
 */
var merge = function (intervals) {
  intervals.sort(([a], [b]) => a - b);
  const result = [];

  for (const [start, end] of intervals) {
    if (result.length === 0) {
      result.push([start, end]);
      continue;
    }

    const last = result[result.length - 1];
    if (start <= last[1]) {
      last[1] = Math.max(end, last[1]);
    } else {
      result.push([start, end]);
    }
  }

  return result;
};

last 和结果数组的最后一项指向同一个数组，修改 last[1] 后结果已经更新，再 push(last) 会多出一项。
V1 的 sort 会改变输入顺序。两处 push([start, end]) 都创建了新数组，更新终点不会改到原区间。如果要求保留输入顺序，把排序和遍历改成下面两行，循环体保持不变。
JavaScript复制const sorted = intervals.toSorted(([a], [b]) => a - b);
for (const [start, end] of sorted) {
  // 沿用 V1 的循环体
}

 `,lc657:`v1 逐步更新坐标 这一题每个字符已经给出了移动方向，可以用同样的办法表示横纵坐标的变化。取 x 向右为正、y 向上为正，这样 U 对应 [0, 1]，L 对应 [-1, 0]。
先用 &quot;URDL&quot; 手算一遍：



步骤
指令
移动后的坐标




起点
—
(0, 0)


第 1 步
U
(0, 1)


第 2 步
R
(1, 1)


第 3 步
D
(1, 0)


第 4 步
L
(0, 0)



实现时先建立方向表，把两个坐标都设为零。遍历每个字符，用 directions[move] 取这一条指令对应的变化量，分别加到两个坐标上。循环结束后，再检查两个坐标是否都为零。例如 &quot;UDR&quot; 中途回到原点，最后向右走一步，仍然要返回 false。
JavaScript复制var judgeCircle = function (moves) {
  const directions = {
    U: [0, 1],
    D: [0, -1],
    R: [1, 0],
    L: [-1, 0],
  };

  let positionX = 0;
  let positionY = 0;

  for (const move of moves) {
    positionX += directions[move][0];
    positionY += directions[move][1];
  }

  return positionX === 0 && positionY === 0;
};

  v2 统计相反方向的次数 v1 能算出每一步的位置。这题只问终点，所以可以只保留每个方向走了几次。步幅都相同，横向净位移就是 R - L，纵向净位移就是 U - D。例如 &quot;URDL&quot; 四个方向各走一次，两个方向的净位移都为零。
实现时先把四个计数初始化为 0。每读到一个字符，就把对应的 count[move] 加一。遍历结束后比较左右和上下两组次数。比如 &quot;UD&quot; 里左右都没走，直接比较两个零即可。
JavaScript复制var judgeCircle = function (moves) {
  const count = { U: 0, D: 0, R: 0, L: 0 };

  for (const move of moves) {
    count[move]++;
  }

  return count.R === count.L && count.U === count.D;
};

  v3 用 switch 直接更新一个坐标 v1 和 v2 都只需遍历一遍。它们每步都要用字符访问对象属性，v1 还会读取两个变化量。观察方向表可知，每条指令其实只会改变一个坐标。这就可以写成直接分支。

先把 x、y 初始化为 0。
用下标读取 moves[i]。遇到 R 或 L 就更新 x，遇到 U 或 D 就更新 y。每个分支用 break 结束当前的 switch，外层循环继续处理下一条指令。
走完全部指令后，用 x === 0 && y === 0 判断是否回到原点。

JavaScript复制var judgeCircle = function (moves) {
  let x = 0;
  let y = 0;

  for (let i = 0; i < moves.length; i++) {
    switch (moves[i]) {
      case &quot;R&quot;:
        x++;
        break;
      case &quot;L&quot;:
        x--;
        break;
      case &quot;U&quot;:
        y++;
        break;
      case &quot;D&quot;:
        y--;
        break;
    }
  }

  return x === 0 && y === 0;
};

 `,lc54:`从逐格移动到逐边收缩 先把数字 1 到 9 按行排成三行三列。走到 3，要转弯，因为再向右就出界了。走到 4，也要转弯，因为上面的 1 已经读过。能判断这两次转弯，就能写出 V1。 再想一想，外圈走完后只剩中心的 5，能否直接描述剩余区域？这就引出了 V2。
  V1 每次走一格 先确定要检查哪个位置
草稿检查当前位置的行列，几个合法条件之间用了 ||。在 [0,2] 时，当前行满足 0 < 3，仍然会向右走到 [0,3]。即使当前坐标完全合法，也无法保证下一步合法。

每轮先读 matrix[row][col]，标记当前格子。矩阵有 m × n 个格子，最后一轮已经收齐答案，直接 break。
用 [行变化量, 列变化量] 表示移动。向右是 [0,1]，向下是 [1,0]，向左是 [0,-1]，向上是 [-1,0]。
先算 nextRow、nextCol，保留原地坐标。四种越界情况与已访问条件用 || 连接，任一成立就顺时针转向。取模让方向下标从 3 回到 0。
从原地按最终方向走一步。转向前试探的坐标已经失效，不能再赋给当前位置。




当前值
当前位置
试探
处理
实际到达




2
[0,1]
[0,2]
继续向右
3


3
[0,2]
[0,3]
列越界，向下
6


4
[1,0]
[0,0]
1 已访问，向右
5


5
[1,1]
无
第 9 个元素，结束
—



访问标记为什么改了三次
最初用 Set 保存坐标字符串。两个单独创建的 [0,1] 引用不同，转成 &quot;0,1&quot; 后才能按内容匹配。改成一维数组后，每格直接对应一个下标，省去拼坐标字符串的步骤。
以 3 行 4 列为例，每行占 4 个位置。坐标 [2,1] 前面有两整行，再加本行偏移 1，编号就是 2 * 4 + 1 = 9。
示例复制 0  1  2  3
 4  5  6  7
 8  9 10 11


二维布尔数组要用 visited[row][col]。当时用二维初始化却读 visited[1]，拿到整行数组。即使里面全是 false，数组本身仍为真，第一步就错误转向。
Array({ length: 9 }).fill(false) 只得到 [false]。对象参数被当成单个元素。读空位得到 undefined，写下标又能自动扩容，恰好让样例通过。可直接检查 visited.length === m * n。
最终用 Array(m * n).fill(false)，读写统一用 row * n + col。先判越界再查标记，因为非法坐标 [0,4] 和合法坐标 [1,0] 在 4 列时都会算出 4。

最终实现
JavaScript复制/**
 * @param {number[][]} matrix m 行 n 列的整数矩阵
 * @return {number[]} 按顺时针螺旋顺序排列的所有元素
 */
var spiralOrder = function (matrix) {
  const m = matrix.length;
  const n = matrix[0].length;
  const directions = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];
  let direction = 0;
  const result = [];
  const visited = Array(m * n).fill(false);
  let row = 0;
  let col = 0;

  for (let i = 0; i < m * n; i++) {
    result.push(matrix[row][col]);
    visited[row * n + col] = true;

    // 当最后一个元素访问完成后，直接退出循环，避免继续计算下一个位置
    if (i === m * n - 1) break;

    const nextRow = row + directions[direction][0];
    const nextCol = col + directions[direction][1];

    if (
      nextRow >= m ||
      nextCol >= n ||
      nextRow < 0 ||
      nextCol < 0 ||
      visited[nextRow * n + nextCol]
    ) {
      direction = (direction + 1) % directions.length;
    }

    row += directions[direction][0];
    col += directions[direction][1];
  }

  return result;
};

  V2 每次走完一条边 V1 需要为每格保存一个标记。观察每次走完一整条边的时刻，剩余区域仍是矩形。只需记住尚未读取的最上行、最下行、最左列和最右列，四条边界都包含在内。
示例复制 1  2  3  4
 5  6  7  8
 9 10 11 12
13 14 15 16

开始时 top = left = 0，bottom = right = 3。每读完一条边立刻收缩，下一条边就不会再读刚才的角。



固定哪条边
变化的下标
读到的值
收缩后




上行 top
列 0 → 3
1、2、3、4
top = 1


右列 right
行 1 → 3
8、12、16
right = 2


下行 bottom
列 2 → 0
15、14、13
bottom = 2


左列 left
行 2 → 1
9、5
left = 1



现在行、列范围都是 1 到 2。第二圈读出 6、7、11、10。左列读完后要 left++，剩余区域的左端向右移动。每圈读的数量不同，用 top <= bottom && left <= right 判断还有没有行和列，等号保留最后一行或一列。
为什么后两条边要再判断
外层 while 只在进入一圈时检查。走到半圈时，边界可能已经交叉。

只剩一行 [[1,2,3,4]]。向右读完后 top = 1，bottom = 0。向下的循环不会进入，right 减到 2。若此时直接向左，列 2 到 0 仍合法，会重复读 3、2、1。因此先检查 top <= bottom。
只剩一列 [[1],[2],[3],[4]]。向右读 1，向下读 2、3、4，right 减到 -1。向左的循环自然跳过，bottom 减到 2。若继续向上，行 2 到 1 仍合法，会重复读 3、2。因此先检查 left <= right。

记忆方法是看循环缺了哪个维度。横着走时 for 只检查列，还要确认那一行存在。竖着走时反过来。第一条边由 while 保证，第二条边的列仍有效，行由 for 自己检查。
最终实现
JavaScript复制/**
 * @param {number[][]} matrix m 行 n 列的整数矩阵
 * @return {number[]} 按顺时针螺旋顺序排列的所有元素
 */
var spiralOrder = function (matrix) {
  const m = matrix.length;
  const n = matrix[0].length;
  let top = 0;
  let bottom = m - 1;
  let left = 0;
  let right = n - 1;
  const result = [];

  while (top <= bottom && left <= right) {
    // 左到右
    for (let i = left; i <= right; i++) {
      const current = matrix[top][i];
      result.push(current);
    }
    top++;

    // 上到下
    for (let i = top; i <= bottom; i++) {
      const current = matrix[i][right];
      result.push(current);
    }
    right--;

    // 右到左
    if (top <= bottom) {
      for (let i = right; i >= left; i--) {
        const current = matrix[bottom][i];
        result.push(current);
      }
      bottom--;
    }

    // 下到上
    if (left <= right) {
      for (let i = bottom; i >= top; i--) {
        const current = matrix[i][left];
        result.push(current);
      }
      left++;
    }
  }

  return result;
};

 `,greedy:`先走一遍 从左上角出发，只能向右或向下。第一步，右边是 1，下边是 2。
示例复制1   1   9
2   9   1

  检查反例 这张表其实没能推翻贪心。右、下、右的代价是 12，下、右、右是 13。两条路都要经过 9。要让第一步真正产生差异，需要给第二行一条绕开的路。
  再加一行 现在先向右至少要经过一个 9。先向下再沿底边走，只要 6。
示例复制1   1   9
2   9   1
1   1   1

  回到问题 只比较相邻两格，无法看到后续代价。换个方向想，记录走到每格时已经付出的最小代价，就能比较完整路径。
 `,form:`先约定更新语义 假设一个编辑器允许局部更新昵称。未传 nickname 表示保留旧值，传空字符串表示清空。下面这种写法会让清空操作失效。
JavaScript复制const name = patch.nickname || oldName

  改一个判断 先检查字段是否存在，再按约定校验类型。这里约定只接受字符串。空字符串可以通过校验，undefined 会被拒绝。
JavaScript复制if (Object.hasOwn(patch, &quot;nickname&quot;)) {
  if (typeof patch.nickname !== &quot;string&quot;) {
    throw new TypeError(&quot;昵称应为字符串&quot;)
  }
  user.nickname = patch.nickname
}

  把约定写成测试 至少覆盖空对象、空字符串、新昵称和 null 四种输入。若数据还需要经过 JSON 序列化，记得对象上值为 undefined 的字段会被略去。
 `};export{e as default};