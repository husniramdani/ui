<script lang="ts">
  import { OTPInput } from "../../src/otp-input"

  let { readOnly }: { readOnly: boolean } = $props()
</script>

<OTPInput maxLength={4} aria-label="Code" {readOnly} />
