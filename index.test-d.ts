import { expectError, expectType } from "tsd";
import type { PerfResult } from "./index.js";
import perfFn, { perfFnSync } from "./index.js";

const asyncResult = await perfFn(async () => 42);
expectType<PerfResult<number>>(asyncResult);
expectType<number>(asyncResult.result);
expectType<number>(asyncResult.duration);

const syncResult = perfFnSync(() => "hello");
expectType<PerfResult<string>>(syncResult);
expectType<string>(syncResult.result);
expectType<number>(syncResult.duration);
expectType<PerfResult<Promise<number>>>(perfFnSync(() => Promise.resolve(42)));

declare const mixedCallback: () => number | Promise<string>;
expectType<PerfResult<number | string>>(await perfFn(mixedCallback));
declare const thenableCallback: () => PromiseLike<boolean>;
expectType<PerfResult<boolean>>(await perfFn(thenableCallback));
expectType<PerfResult<boolean>>(await perfFn<boolean>(thenableCallback));
expectType<PerfResult<number>>(await perfFn<number>(() => Promise.resolve(42)));

expectError(perfFn());
expectError(perfFnSync());
