// OTPInput splits its props between its root and its input, and passes
// Svelte's attachments, which come under symbol keys, to the root.
import { flushSync, mount, unmount } from "svelte"
import { expect, test } from "vitest"
import App from "./apps/otp-input-attach-app.svelte"
import ReadOnlyApp from "./apps/otp-input-read-only-app.svelte"

test("an attachment on OTPInput attaches to its root", () => {
  const attached: Element[] = []
  const app = mount(App, {
    target: document.body,
    props: { attach: (el: HTMLElement) => void attached.push(el) },
  })
  flushSync()
  expect(attached).toEqual([document.querySelector('[data-slot="otp-input"]')])
  expect(document.querySelector("input")?.getAttribute("aria-label")).toBe(
    "Code"
  )
  unmount(app)
  document.body.replaceChildren()
})

// Svelte remembers a `readonly` it set under `readOnly`, and forgets it under
// `readonly` when it goes, so the same string set again was skipped.
test("OTPInput is read-only each time readOnly turns on", () => {
  const props = $state({ readOnly: true })
  const app = mount(ReadOnlyApp, { target: document.body, props })
  flushSync()
  const input = document.querySelector("input")!
  const seen = [input.readOnly]
  for (const readOnly of [false, true, false, true]) {
    props.readOnly = readOnly
    flushSync()
    seen.push(input.readOnly)
  }
  expect(seen).toEqual([true, false, true, false, true])
  unmount(app)
  document.body.replaceChildren()
})
