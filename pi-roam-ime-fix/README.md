# IME Fix

Prevents accidental message submission when Enter commits Chinese Pinyin input in the Pi Roam composer.

## Compatibility

The issue was reproduced in the macOS app and Safari, but not Chrome. The fix has been confirmed in the macOS app. Safari still needs a post-install check. Other input methods and platforms may emit different events.

## How it works

Pi Roam already skips its send shortcut while `isComposing` is true. WebKit can report `false` on the Enter that ends composition while still marking it as IME-processed (`keyCode === 229`).

The plugin registers a capture listener through `pageHold`. It stops propagation only for that unmodified Enter inside the message field, without calling `preventDefault()`. It does not read message text, store keystrokes or make network requests. It adds no timer or delay.

The workaround depends on the composer's `data-composer-field` and `data-message` attributes and the legacy `keyCode` signal. Recheck after Pi Roam or WebKit updates.

## Manual check

1. Select Chinese Pinyin and type `roam` in a new draft. Leave the candidate list open.
2. Press Enter once. The draft should contain `roam`, with nothing sent.
3. Press Enter again. The message should send once.
4. Check normal Chinese candidate selection, Shift+Enter for a newline, and plain Enter with English input.
