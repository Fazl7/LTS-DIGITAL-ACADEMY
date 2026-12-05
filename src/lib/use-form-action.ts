"use client";
/**
 * React 19 resets a <form action={fn}> after every action, reverting fields
 * to their first-render defaults: a form returned with an error would lose
 * what the person typed (found by an e2e test). Submitting through
 * onSubmit skips that reset. Without JS the browser still posts the form to
 * the same Server Action (progressive enhancement is unchanged).
 */
import { startTransition, useActionState, type FormEvent } from "react";

export function useFormAction<S extends object>(action: (state: S, fd: FormData) => Promise<S>, initial: S) {
  // Awaited<S> is S for plain objects; TypeScript can't prove it for a generic.
  const [state, dispatch, pending] = useActionState<S, FormData>(action as (s: Awaited<S>, fd: FormData) => Promise<S>, initial as Awaited<S>);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLElement | null;
    const fd = new FormData(e.currentTarget, submitter);
    startTransition(() => dispatch(fd));
  };
  return { state, action: dispatch, onSubmit, pending };
}
