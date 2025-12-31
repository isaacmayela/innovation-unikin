import type { FetchBaseQueryError, TagDescription } from "@reduxjs/toolkit/query";
import type { ApiTag } from "./slices/main";

type Tags<TTag extends string> = ReadonlyArray<TagDescription<TTag>>;


export const safeInvalidates =
  <TTag extends string>(tags: Tags<TTag>) =>
  <TResult>(result: TResult | undefined, error: unknown): Tags<TTag> =>
    result && !error ? tags : [];


export const safeMutationInvalidates = (tag: ApiTag) => (_result: unknown, error?: FetchBaseQueryError) => {
  return error ? [] : [tag];
}