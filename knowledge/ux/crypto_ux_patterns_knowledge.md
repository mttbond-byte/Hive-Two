# Crypto/Web3 UX Patterns Knowledge

## Purpose
This file provides UX patterns specific to cryptocurrency, blockchain, and Web3 interfaces. Use when designing wallet connections, transaction flows, DeFi interactions, NFT experiences, or any blockchain-related interface.

**Cross-reference**: For general interaction patterns, see `ux_interaction_patterns_knowledge.md`. For audience intelligence, see `knowledge/design/crypto_audience_intelligence_knowledge.md`.

---

## 1. Wallet Connection Flows

### 1.1 Connection Pattern (Standard)

**Flow**:
```
1. User clicks "Connect Wallet" button
2. Modal appears with wallet options
3. User selects wallet provider
4. Wallet extension/app prompts for approval
5. Connection established → button shows truncated address
6. User can disconnect from account menu
```

**UI Requirements**:
- Show the "Connect Wallet" button prominently in the header.
- Display wallet icons users recognize (MetaMask fox, WalletConnect logo, Coinbase logo).
- Group wallets by type: Browser Extension, Mobile, Hardware.
- Show "Installed" badge for detected browser extensions.
- Provide a "What is a wallet?" help link for newcomers.
- After connection: display truncated address (0x1234...5678) with copy button.
- Show network name and indicator (green dot for connected).

### 1.2 Wallet Provider Priority

Display in this order (adjustable by detection):

| Priority | Wallet | Why |
|----------|--------|-----|
| 1 | Detected installed wallet | User already has it |
| 2 | MetaMask | Most popular browser extension |
| 3 | WalletConnect | Covers most mobile wallets |
| 4 | Coinbase Wallet | Large user base, good onboarding |
| 5 | Others | Based on your audience |

### 1.3 Connection Error Handling

| Error | User Message | Recovery |
|-------|-------------|---------|
| Wallet not installed | "[Wallet] not detected. Install it to continue." | Link to install page |
| User rejected connection | "Connection was cancelled. Try again when ready." | Show connect button again |
| Wrong network | "Please switch to [Network Name] to continue." | Auto-prompt network switch |
| Wallet locked | "Your wallet is locked. Please unlock it and try again." | Retry button |
| Multiple wallets conflict | "Multiple wallets detected. Choose which to use." | Show wallet picker |
| Session expired | "Your wallet session expired. Please reconnect." | Reconnect button |

### 1.4 Disconnection

- Available from account dropdown or settings.
- Confirm disconnection if in the middle of a transaction flow.
- Clear local session data on disconnect.
- Return to unauthenticated state gracefully.

---

## 2. Transaction Signing UX

### 2.1 Pre-Transaction Display

Before the user signs, always show:

```
┌─────────────────────────────────────────┐
│ Review Transaction                       │
│                                          │
│ Action: Swap 1.5 ETH → 3,420 USDC      │
│ Network: Ethereum Mainnet                │
│                                          │
│ Estimated Gas: 0.004 ETH (~$8.20)       │
│ Max Total Cost: 1.504 ETH               │
│                                          │
│ Minimum Received: 3,386 USDC            │
│ Slippage Tolerance: 1.0%                │
│ Route: ETH → WETH → USDC (Uniswap V3)  │
│                                          │
│ [Cancel]              [Confirm & Sign]   │
└─────────────────────────────────────────┘
```

**Rules**:
- Display all costs in both token amounts AND fiat equivalents.
- Show the maximum possible cost (including gas), not just the minimum.
- Explain what the transaction does in plain language.
- Show the network to prevent cross-chain mistakes.
- Use human-readable transaction descriptions, not raw contract data.
- Highlight any unusual or risky aspects (high slippage, first interaction with a contract).

### 2.2 Transaction States

| State | UI Treatment | Duration |
|-------|-------------|----------|
| Pending signature | "Waiting for wallet approval..." + wallet icon animation | Until user acts in wallet |
| Submitted | "Transaction submitted. Waiting for confirmation..." + spinner | Until first confirmation |
| Confirming | "Confirming... (1/12 confirmations)" + progress | Until sufficient confirmations |
| Confirmed | "Transaction confirmed!" + success animation + link to explorer | Show for 5s, then persist in history |
| Failed | "Transaction failed. [Reason]. [Retry/Learn more]" | Persist until dismissed |
| Dropped | "Transaction was dropped from the network. [Retry with higher gas]" | Persist until acted on |

### 2.3 Transaction History

- Show all transactions with status, timestamp, and amounts.
- Link each transaction to a block explorer.
- Allow filtering by status (pending, confirmed, failed).
- Group transactions by date.
- Show both sent and received transactions.

---

## 3. Gas Fee Display and Estimation

### 3.1 Gas Fee UI Pattern

```
Gas Fee
├── Speed Options
│   ├── 🐢 Slow    ~$3.20  (~5 min)
│   ├── 🚗 Standard ~$5.40  (~2 min)   ← Recommended
│   └── ⚡ Fast     ~$8.80  (~30 sec)
├── Custom (advanced, expandable)
│   ├── Max base fee: [___] Gwei
│   ├── Priority fee: [___] Gwei
│   └── Gas limit: [___]
└── Current network: Base fee 24 Gwei | ~$2,640/ETH
```

**Rules**:
- Always show fiat equivalent, not just Gwei/gas units.
- Show estimated confirmation time for each speed option.
- Default to "Standard" speed.
- Hide advanced gas settings behind an expandable section.
- Show a warning if gas fee exceeds 5% of transaction value.
- Update gas estimates in real-time (every 12-15 seconds for Ethereum).
- For L2 networks, show L1 + L2 cost breakdown.

### 3.2 Gas Fee Warnings

| Condition | Warning |
|-----------|---------|
| Gas > 5% of tx value | "Gas fee is high relative to your transaction. Consider waiting." |
| Network congestion | "Network is congested. Fees are higher than usual." |
| Insufficient gas token | "You need at least [amount] ETH for gas. Current balance: [balance]." |
| Unusual gas limit | "This transaction requires more gas than typical. Verify with the contract." |

---

## 4. Token Swap Interfaces

### 4.1 Swap UI Structure

```
┌─────────────────────────────┐
│ Swap                         │
│                              │
│ You Pay                      │
│ ┌──────────────────────────┐│
│ │ [1.5  ] [ETH ▾]          ││
│ │ Balance: 3.24 ETH  [MAX] ││
│ └──────────────────────────┘│
│                              │
│         [↕ Switch]           │
│                              │
│ You Receive                  │
│ ┌──────────────────────────┐│
│ │ [3,420] [USDC ▾]         ││
│ │ ~$3,420.00               ││
│ └──────────────────────────┘│
│                              │
│ Rate: 1 ETH = 2,280 USDC   │
│ Price Impact: 0.04%          │
│ Min Received: 3,386 USDC    │
│ Route: ETH → WETH → USDC   │
│                              │
│ [Swap]                       │
└─────────────────────────────┘
```

**Rules**:
- "You Pay" and "You Receive" are the clearest labels (avoid "From/To" which is ambiguous).
- Show token balance and a "MAX" button for the pay token.
- Show fiat equivalent for both tokens.
- Allow switching token direction with a prominent button.
- Show exchange rate, price impact, minimum received, and route.
- Warn if price impact exceeds 1%.
- Disable the swap button if input exceeds balance.
- Token selector should have search and show recent/popular tokens.

### 4.2 Slippage Settings

- Default: 0.5% for stablecoins, 1.0% for volatile pairs.
- Show preset options: 0.1%, 0.5%, 1.0%, Custom.
- Warn if slippage is too low (transaction may fail) or too high (front-running risk).
- Explain slippage in a tooltip: "Maximum price difference you're willing to accept."

---

## 5. Portfolio and Balance Display

### 5.1 Portfolio Overview

```
Total Balance: $12,847.32 (+$234.56 / +1.86% today)

Assets
┌────────┬──────────┬──────────┬─────────┬──────────┐
│ Token  │ Balance  │ Value    │ 24h     │ % Port   │
├────────┼──────────┼──────────┼─────────┼──────────┤
│ ETH    │ 3.24     │ $7,387   │ +2.1%   │ 57.5%    │
│ USDC   │ 3,420    │ $3,420   │ 0.0%    │ 26.6%    │
│ UNI    │ 142.5    │ $1,140   │ -1.3%   │ 8.9%     │
│ Others │ 5 tokens │ $900     │ +0.8%   │ 7.0%     │
└────────┴──────────┴──────────┴─────────┴──────────┘
```

**Rules**:
- Show total portfolio value prominently with daily change.
- Display both token amount and fiat value for each asset.
- Sort by value (largest first) by default.
- Group small balances into "Others" or "Dust".
- Allow hiding specific tokens (spam tokens are common).
- Show multi-chain balances with network indicators.
- Provide a "Hide small balances" toggle.
- Privacy mode: Allow hiding all balances (show dots or asterisks).

### 5.2 Number Formatting

| Range | Format | Example |
|-------|--------|---------|
| < 0.001 | Scientific or "< 0.001" | < 0.001 ETH |
| 0.001 - 0.99 | 3-4 decimals | 0.0042 ETH |
| 1 - 999 | 2 decimals | 3.24 ETH |
| 1,000 - 999,999 | Comma-separated, 2 decimals | 3,420.00 USDC |
| 1M+ | Abbreviated | $1.2M, $4.7B |
| Fiat | 2 decimals, currency symbol | $12,847.32 |
| Percentage | 1-2 decimals, + or - sign | +2.1%, -0.04% |

---

## 6. DeFi-Specific Patterns

### 6.1 Liquidity Pools

**Display Requirements**:
- Show both tokens in the pair with their ratio.
- Display TVL (Total Value Locked) in the pool.
- Show APR/APY with clear label (and how it's calculated on hover).
- Indicate impermanent loss risk for volatile pairs.
- Show your share of the pool as a percentage.
- Show earned fees/rewards separately from deposited amount.

**Add Liquidity Flow**:
1. Select token pair.
2. Enter amount for one token; auto-calculate the other (for balanced pools).
3. Show price range (for concentrated liquidity like Uniswap V3).
4. Review summary: tokens deposited, estimated APY, pool share.
5. Approve tokens (if first time).
6. Confirm deposit transaction.

### 6.2 Staking

**Display**:
- Show staked amount, rewards earned, APY.
- Show lock period (if applicable) and unlock date.
- Show validator/pool information.
- Display rewards in both token and fiat value.

**Staking Flow**:
1. Enter amount to stake (show available balance, MAX button).
2. Select validator/pool (if applicable).
3. Show lock terms, expected rewards, unstaking period.
4. Confirm and sign transaction.

### 6.3 Yield Farming

- Show all active positions in a dashboard view.
- Display: farm name, deposited value, rewards earned, APY, status.
- Provide quick-action buttons: Harvest, Add More, Withdraw.
- Warn about impermanent loss, smart contract risks, and token emissions reduction.

---

## 7. NFT Display and Interaction Patterns

### 7.1 NFT Card Display

```
┌─────────────────────┐
│ [NFT Image/Media]   │
│                      │
│ Collection Name      │
│ Token Name #1234     │
│ Owner: 0x12...5678   │
│ ─────────────────── │
│ Price: 0.5 ETH      │
│ Last Sale: 0.3 ETH  │
│                      │
│ [Buy Now]  [Offer]   │
└─────────────────────┘
```

**Rules**:
- Lazy-load NFT media (images, video, 3D).
- Show placeholder/skeleton while media loads.
- Support multiple media types: image, video, audio, 3D (with fallback image).
- Display verified collection badge.
- Show rarity rank if available.
- Handle "image not available" gracefully (show collection icon + token ID).

### 7.2 NFT Detail Page

Include:
- Full-size media with zoom/fullscreen.
- Token metadata (properties/traits with rarity percentages).
- Price history chart.
- Activity/transaction history.
- Owner and creator information.
- Collection info and stats.
- Related/similar NFTs.

### 7.3 NFT Purchase Flow

1. Click "Buy Now" or "Place Offer."
2. Review: NFT details, price, gas estimate, total cost.
3. If offer: enter offer amount and expiration.
4. Approve payment token (if ERC-20, first time only).
5. Confirm and sign transaction.
6. Show pending state, then success with link to NFT in user's collection.

---

## 8. Multi-Chain / Network Switching

### 8.1 Network Indicator

Always display the current network prominently:

```
[🟢 Ethereum Mainnet ▾]
```

**Rules**:
- Show in the header, near the wallet address.
- Use the chain's official color for the indicator dot.
- Allow switching from the indicator (dropdown of supported networks).
- Show a warning banner when on a testnet.
- Auto-prompt network switch if the user is on the wrong network for an action.

### 8.2 Network Switch Flow

```
1. User selects new network from dropdown
2. Wallet prompts to approve network switch
3. If network not added to wallet, prompt to add it
4. On success: update all balances and data for new network
5. On rejection: remain on current network, no error
```

### 8.3 Cross-Chain Considerations

- Show which networks each token exists on.
- If a user tries an action on the wrong chain, explain and offer to switch.
- For bridge interfaces, clearly distinguish source and destination chains.
- Show bridge fees, estimated time, and security model.
- Warn about finality differences between chains.

---

## 9. Error Handling (Crypto-Specific)

### 9.1 Transaction Errors

| Error | User Message | Action |
|-------|-------------|--------|
| Insufficient balance | "Not enough [TOKEN] to complete this transaction. You need [amount] more." | Show balance, link to buy/swap |
| Insufficient gas | "Not enough [GAS_TOKEN] for gas fees. You need at least [amount]." | Link to bridge or buy gas token |
| Transaction reverted | "Transaction failed. The contract reverted. This may happen when conditions change." | Retry or adjust parameters |
| Nonce too low | "Transaction conflict detected. Please try again." | Auto-retry with correct nonce |
| Slippage exceeded | "Price moved beyond your slippage tolerance. Increase slippage or try again." | Offer to increase slippage |
| User rejected | "Transaction cancelled." | Return to review state |
| Gas estimation failed | "Unable to estimate gas. The transaction may fail." | Suggest checking parameters |
| Network error | "Unable to connect to [Network]. Check your connection." | Retry button |

### 9.2 Wallet Errors

| Error | User Message | Action |
|-------|-------------|--------|
| Wallet disconnected | "Wallet disconnected. Reconnect to continue." | Reconnect button |
| Account changed | "Account changed to [address]. Update your session?" | Confirm or switch back |
| Chain changed | "Network changed to [network]. Some features may not be available." | Prompt to switch back if needed |

---

## 10. Security UX

### 10.1 Phishing Warnings

- Warn users when interacting with unverified contracts.
- Show contract address and verification status.
- Display "First time interacting with this contract" alert for new contracts.
- Link to contract source code on block explorer when verified.
- Show community trust signals (TVL, audit status, time deployed).

### 10.2 Token Approval Management

- Show current token approvals in settings/security section.
- Display approved amount (unlimited vs. exact).
- Provide one-click revocation for each approval.
- Warn when granting unlimited approval: "This allows [contract] to spend all your [TOKEN]. Consider approving only the needed amount."
- After transaction, suggest revoking unnecessary approvals.

### 10.3 Contract Verification Display

```
Contract: 0x1234...5678
├── ✅ Source verified on Etherscan
├── ✅ Audited by [Firm] (Date)
├── ⚠️ Proxy contract (upgradeable)
├── 📊 TVL: $45M
└── 🕐 Deployed: 847 days ago
```

### 10.4 Security Best Practices for UI

- Never display full private keys or seed phrases in the interface.
- Use password-style masking for sensitive data with reveal toggle.
- Auto-clear clipboard after copying sensitive data (30 seconds).
- Show session timeout warnings.
- Require re-authentication for high-value transactions.
- Display simulated transaction results before signing (transaction preview).

---

## 11. Onboarding for Crypto Newcomers

### 11.1 Progressive Education Pattern

Don't explain everything upfront. Teach at the moment of need:

| Moment | Education |
|--------|-----------|
| First visit | "What is a wallet?" link near connect button |
| First connection | Brief explanation of what connecting means (read-only access) |
| First transaction | Explain gas fees, signing, and confirmation time |
| First approval | Explain what token approvals are and why they're needed |
| First failed tx | Explain why transactions can fail and that gas is still spent |
| First network switch | Explain what networks are and why some assets are on different networks |

### 11.2 Jargon Translation

Always provide plain-language alternatives:

| Jargon | Plain Language |
|--------|---------------|
| Gas fee | Network fee (cost to process your transaction) |
| Wallet address | Your account address (like an email, but for crypto) |
| Signing | Approving (confirming you want to proceed) |
| Smart contract | A program on the blockchain that runs automatically |
| Slippage | Price change tolerance (max price movement you'll accept) |
| TVL | Total value locked (how much money is deposited in this pool) |
| APY | Annual percentage yield (estimated yearly return) |
| Impermanent loss | Potential reduction in value from providing liquidity |
| Minting | Creating (generating a new token or NFT) |
| Bridging | Transferring assets between different networks |

### 11.3 Newcomer Mode vs. Expert Mode

Consider offering a toggle or progressive reveal:

**Newcomer Mode**:
- Simplified interface with fewer options.
- Inline explanations for all actions.
- Default safe settings (standard gas, default slippage).
- Step-by-step guidance for complex operations.

**Expert Mode**:
- Full control over gas, slippage, routing.
- Compact UI with less explanation.
- Advanced features visible (contract interaction, custom RPC).
- Keyboard shortcuts and batch operations.

---

## 12. Crypto UX Validation Checklist

Before shipping a crypto interface, verify:

- [ ] Wallet connection works with at least MetaMask, WalletConnect, and Coinbase Wallet.
- [ ] All token amounts show fiat equivalents.
- [ ] Gas fees are displayed clearly with fiat values.
- [ ] Transaction states (pending, confirmed, failed) are all handled with clear UI.
- [ ] Network indicator is always visible when wallet is connected.
- [ ] Wrong-network state is handled with a prompt to switch.
- [ ] Error messages are specific and include recovery actions.
- [ ] Token approvals are explained and limited when possible.
- [ ] Addresses are displayed with checksummed format and copy button.
- [ ] All numbers follow the formatting rules in Section 5.2.
- [ ] Mobile wallet (WalletConnect) flow works correctly.
- [ ] Security warnings are present for unverified contracts.
- [ ] Newcomer-friendly help is available at critical interaction points.
- [ ] Transaction simulation/preview is shown before signing.

---

## Version
Last updated: 2026-03-20
Schema version: 2.0
