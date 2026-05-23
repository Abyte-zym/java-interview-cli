#!/usr/bin/env node

const questions = [
  {q:"HashMap底层数据结构？",a:"数组+链表+红黑树。JDK8中链表长度≥8且数组长度≥64时转为红黑树，退化为链表阈值为6。"},
  {q:"ConcurrentHashMap如何保证线程安全？",a:"JDK7分段锁(Segment)，JDK8 CAS+synchronized锁头节点，锁粒度更细。"},
  {q:"Spring Bean生命周期？",a:"实例化→属性注入→Aware接口→BeanPostProcessor前置→init→BeanPostProcessor后置→使用→destroy。"},
  {q:"Redis缓存穿透、击穿、雪崩？",a:"穿透:布隆过滤器+空缓存。击穿:互斥锁+逻辑过期。雪崩:TTL随机+多级缓存。"},
  {q:"MySQL索引失效场景？",a:"最左前缀不走、范围查询右边失效、LIKE %开头、函数操作、类型隐式转换、OR非索引列。"},
  {q:"JVM内存区域？",a:"堆(新生代+老年代)、方法区(元空间)、栈(线程私有)、程序计数器、本地方法栈。"},
  {q:"Spring Boot自动配置原理？",a:"@EnableAutoConfiguration→AutoConfigurationImportSelector→加载spring.factories→@Conditional条件判断→自动装配Bean。"},
  {q:"如何保证消息不丢失？",a:"生产端:confirm+重试。Broker:同步刷盘+主从。消费端:手动ACK+幂等。"},
  {q:"分布式锁的实现方式？",a:"Redis SETNX(红锁)、ZooKeeper临时顺序节点、etcd Lease。Redisson Watchdog续期。"},
  {q:"如何设计一个秒杀系统？",a:"前端限流(按钮置灰)→网关层令牌桶→Redis Lua原子扣库存→MQ异步下单→数据库最终一致。"},
]

const idx = Math.floor(Math.random() * questions.length)
const q = questions[idx]

console.log("\n☕ Java 面试每日一题\n")
console.log("📋 " + q.q + "\n")
console.log("💡 " + q.a + "\n")
console.log("─".repeat(50))
console.log("🔗 更多免费工具: https://Abyte-zym.github.io/arsenal/")
console.log("🛒 装备商店: https://Abyte-zym.github.io/arsenal/shop.html")
console.log("─".repeat(50))
console.log("📦 终端刷题 | npm i -g java-interview-cli | 每天成长一点点\n")
