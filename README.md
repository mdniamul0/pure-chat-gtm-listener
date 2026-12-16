# Pure Chat GTM Event Listener

**Free Google Tag Manager listener for Pure Chat tracking.** It fires a `purechat_chat` event when the chat opens, a chat starts, ends or is rated, and when a visitor sends an offline email, so you can track Pure Chat leads in GA4, Google Ads and Meta.

![Pure Chat GTM Event Listener](docs/banner.png)

**Full guide, install video and copy button:** https://mdniamul.com/gtm-event-listeners/pure-chat-gtm-listener/

---

## What it does

Pure Chat's code gives your page the `purechatApi`. This listener binds to its events with `purechatApi.on(...)` and pushes one clean event.

```js
{
  event: 'purechat_chat',
  chat_action: 'chat_started', // chat_opened, chat_started, chat_ended, chat_rated, chat_closed, offline_email_sent ...
  chatbox_id: '11111111-2222-3333-4444-555555555555',
  page_path: '/contact/'
}
```

Built-in safety:

- Works when GTM loads before Pure Chat (a script that calls `purechatApi` right away fails with "purechatApi is not defined")
- Never creates `purechatApi` itself, so Pure Chat's install code still works
- One chat_started per chat: Pure Chat fires chat:start again on every page while a chat is open
- One copy only when the tag fires twice (Pure Chat adds every listener to a list)
- Never sends the visitor's name, email, phone or question (the old script sent them in plain text)

## Install in 6 steps

1. Keep the Pure Chat code or plugin on your site.
2. **GTM → Tags → New → Custom HTML.** Paste [`pure-chat-gtm-listener.html`](pure-chat-gtm-listener.html). Trigger: **All Pages**.
3. **Triggers → New → Custom Event**, event name `purechat_chat`. For leads add `chat_action` matches RegEx `^(chat_started|offline_email_sent)$`.
4. **Variables → New → Data Layer Variable**: `chat_action`, `chatbox_id`.
5. Fire your **GA4 event** (for example `generate_lead`), **Google Ads conversion** or **Meta Pixel** `Contact` event on the lead trigger.
6. **Preview**, open the chat, start, end and rate a test chat, check Tag Assistant, then **Publish**.

## Files

| File | What it is |
|---|---|
| `pure-chat-gtm-listener.html` | Ready to paste into a GTM Custom HTML tag |
| `pure-chat-gtm-listener.js` | Same code without the `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/pure-chat-gtm-listener/#install-video
- What the advanced version collects: https://mdniamul.com/gtm-event-listeners/pure-chat-gtm-listener/#advanced

## Need more data? Advanced version

The free code tells you when a chat starts. The **advanced version** also sends the name, email, phone and company from the Pure Chat form (SHA-256 hashed), operator joined, transcript ID, rating, chat length, whether operators were online, UTM values, 17 ad click IDs, first-party cookies (`_ga`, `_fbp`, `_fbc`, `_gcl_au` and more), visitor location and a unique `event_id`. Ready for Google Ads Enhanced Conversions, Meta CAPI, TikTok Events API and server-side GTM.

It comes with a setup video, a PDF guide and a GTM import file in your client portal. The code starts from $89, and setup packages are available:

- Prices: https://mdniamul.com/gtm-event-listeners/pure-chat-gtm-listener/#pricing
- WhatsApp: https://api.whatsapp.com/send?phone=8801776485758
- Book a call: https://calendly.com/mdniamul
- All listeners: https://mdniamul.com/gtm-event-listeners/

Using another chat tool? See the [Crisp listener](https://mdniamul.com/gtm-event-listeners/crisp-chat-gtm-listener/) and the [Smartsupp listener](https://mdniamul.com/gtm-event-listeners/smartsupp-gtm-listener/). Want it done for you? See my [Google Ads tracking specialist](https://mdniamul.com/google-ads-tracking-specialist/) and [server-side tracking service](https://mdniamul.com/server-side-tracking-service/) pages.

## Troubleshooting

- **No event:** GTM or Pure Chat does not load on the page, the Pure Chat service is down, or the chat loads more than a minute after GTM.
- **See what Pure Chat sends:** run `purechatApi.on('chat:start',a=>console.log(a))` in the console, then start a chat.
- **Two events:** an older "pure chat interaction" script is still live. Keep one.

Note: Pure Chat's own website showed a maintenance page in November 2026. Check that your widget still works.

## About

Built by **[MD Niamul](https://mdniamul.com)**, GoHighLevel & AI Agent Automation, Marketing Attribution and Server-Side Tracking Specialist. Founder of Digital Soldier Agency and official Stape partner.

[Website](https://mdniamul.com) · [Free GTM listeners](https://mdniamul.com/gtm-event-listeners/) · [Book a call](https://calendly.com/mdniamul) · [LinkedIn](https://linkedin.com/in/mdniamul)

## License

MIT. Free to use on your own and your clients' sites. See [LICENSE](LICENSE). Pure Chat is a trademark of its owner. This project is not made by Pure Chat.
