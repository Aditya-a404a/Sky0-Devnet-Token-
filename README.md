Scripts to **generate a wallet**, **mint a token**, **airdrop tokens**, and **create a liquidity pool** on Solana (Devnet).

---

### Installation

### 1. Clone the repository  
```bash
git clone <your-repo-url>
cd <repo-folder>
```

### 2. Install dependencies  
```bash
npm install
```

---

##  Running the Scripts

All commands use **ts-node** and run on **Solana Devnet** by default.

---

###  1. Generate Wallet  
Creates a new keypair and saves it locally.

```bash
npx ts-node wallet.ts
```

**Outputs:**  
- Public key  
- Secret key  
- Saves keypair to a file (if implemented)

---

###  2. Mint Tokens  
Mints your custom SPL token.

```bash
npx ts-node mint.ts
```

**This script will:**  
- Create the mint (if not created already)  
- Mint the initial supply  
- Print the mint address  

---

###  3. Airdrop Tokens  
Airdrops your custom token to any Solana wallet.

```bash
npx ts-node airdrop.ts
```

Example inside `airdrop.ts`:

```ts
airdrop("<recipient-wallet>", 100);
```

---

### 4. Create Liquidity Pool  
Creates a Raydium liquidity pool using your minted token.

```bash
npx ts-node create.ts
```

**This will:**  
- Create token accounts  
- Initialize AMM pool  
- Add initial liquidity  
- Print pool ID + LP token address

---

## Notes  
- Make sure your wallet has **enough SOL**:  
```bash
solana airdrop 2 <public-key> --url devnet
```

- If Phantom doesn’t show your token:  
  - Add your mint manually  
  - Ensure metadata exists and is correct  
  - Check mint authority & freeze authority

---

```
 ├─ wallet.ts
 ├─ mint.ts
 ├─ airdrop.ts
 └─ create.ts
```

---
