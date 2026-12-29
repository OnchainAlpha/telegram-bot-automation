# Telegram bot automation sandbox by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/telegram-bot-automation/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

“Could I get an intro to the community lead?” Two teams could handle this request. **Test which rule wins** by editing the bot’s keywords and trying the same message again.

[Explore the Wirebrain campaign builder ↗](https://wirebrain.onchainbureau.com/make.html) · [Read the router](model.js) · [See the tests](model.test.cjs)

![The sandbox matches “introduce” and routes a fictional request to the introductions team for a permission check.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20telegram-bot-automation) to request access. Mention `telegram-bot-automation` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/telegram-bot-automation/archive/refs/heads/main.zip), unzip it and open `index.html`. No bot token, account, webhook or installation is required.

1. Pick **Both**. The words “intro” and “community” match separate lists, so a person reviews the request.
2. Remove “community” from **Community keywords**. The same text now routes to **Introductions**.
3. Add `/stop` to the message. The opt-out rule wins even when other words match.
4. Choose **Reset rules** to restore the keyword lists.

## How routing works

The router checks for stop requests first. It then handles commands and looks for whole words or phrases in two comma-separated lists.

| Example input | Preview |
| --- | --- |
| `/start` | Show a welcome menu without assuming marketing consent |
| `/help` | Explain available requests |
| `/stop` | Flag an opt-out |
| “Can I join the group?” | Ask a moderator to check referral requirements |
| “Please introduce us” | Ask both people for permission |
| Unknown command, no match or two matching lists | Ask a person to review |

```js
const { routeMessage, sampleRules } = require("./model.js");
const rules = { ...sampleRules(), group: "workshop, meet up" };
console.log(routeMessage("Can I join the meet-up?", rules).title); // Community desk
```

Run `node --test model.test.cjs` with Node.js 22 from this folder. Each input is independent. A keyword rule can miss context or misread a phrase such as “bus stop”. Use fictional text only. This offline demo saves no messages, records no opt-outs and contacts nobody.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Wirebrain](https://wirebrain.onchainbureau.com/)

Explore [Wirebrain campaign playbooks](https://wirebrain.onchainbureau.com/campaigns.html) or visit [Onchain Bureau](https://onchainbureau.com/).
