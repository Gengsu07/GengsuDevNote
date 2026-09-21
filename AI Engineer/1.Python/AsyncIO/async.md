- Asyn does not mean faster, python keep running single  threaded
- Efficient for IO bound, not CPU bound
- Program non blocking, it wait result  then handled to next then in the end gather it
- Event loop = engine that manage async like start, resume, untul, complete and aclosed the event loop
- 

### Awaitable

- Coroutines: when Created when async function (async def). Function that can be paused.
- Task: Wrapper of coroutine
- future
