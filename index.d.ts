export interface PerfResult<T> {
  /**
	The execution time in milliseconds.
	*/
  duration: number;
  /**
	The return value of the measured function.
	*/
  result: T;
}

/**
Measure the execution time of a synchronous or async function using the Performance API.

@param function_ - The function to measure.
@returns The result and duration in milliseconds.

@example
```
import perfFn from 'perf-fn';

const {result, duration} = await perfFn(async () => {
	const response = await fetch('https://example.com');
	return response.status;
});

console.log(`Took ${duration}ms`);
```
*/
// biome-ignore lint/style/useUnifiedTypeSignatures: Separate inference preserves heterogeneous callback return unions and explicit result type arguments.
export default function perfFn<T>(
  function_: () => T
): Promise<PerfResult<Awaited<T>>>;

export default function perfFn<T>(
  function_: () => T | PromiseLike<T>
): Promise<PerfResult<Awaited<T>>>;

/**
Measure the execution time of a synchronous function using the Performance API.

If the function returns a promise, the promise is returned unchanged; use
perfFn to measure the time until it settles.

@param function_ - The sync function to measure.
@returns The result and duration in milliseconds.

@example
```
import {perfFnSync} from 'perf-fn';

const {result, duration} = perfFnSync(() => JSON.parse('{"key": "value"}'));

console.log(`Took ${duration}ms`);
```
*/
export function perfFnSync<T>(function_: () => T): PerfResult<T>;
