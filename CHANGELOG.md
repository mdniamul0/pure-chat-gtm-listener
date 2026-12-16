# Changelog

## v1.0.0 (2026-11-23)

- First release of the free Pure Chat GTM listener (checked against the Pure Chat widget 13.8.51 code).
- Fires `purechat_chat` with `chat_action` = chat_opened, chat_started, chat_ended, chat_rated, chat_closed, chat_popped_out, chat_restarted or offline_email_sent.
- Waits for Pure Chat's code, so it works when GTM loads first. Never creates `purechatApi` itself.
- One chat_started per chat (Pure Chat fires chat:start again on every page during an open chat). One copy when the tag fires twice.
- Never sends the visitor's name, email, phone or question.
