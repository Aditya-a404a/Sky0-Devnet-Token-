import { createMint, getOrCreateAssociatedTokenAccount, mintTo } from "@solana/spl-token";
import { Connection, Keypair, clusterApiUrl } from "@solana/web3.js";

const connection = new Connection(clusterApiUrl("devnet"), "confirmed");

const wallet = Keypair.fromSecretKey(
  Uint8Array.from(
[70,34,150,138,58,254,129,183,169,180,212,217,207,107,66,194,42,250,161,244,150,14,42,31,26,64,87,173,236,200,3,181,82,67,20,209,168,225,133,129,240,49,65,196,213,84,20,124,196,179,219,41,219,204,130,138,72,92,30,189,134,238,231,100]
    
  )
);

(async () => {
  // Create mint (6 decimals)
  const mint = await createMint(
    connection,
    wallet,
    wallet.publicKey,
    null,
    6
  );

  console.log("Your USDC-like mint:", mint.toString());

  // Create your USDC account
  const ata = await getOrCreateAssociatedTokenAccount(
    connection,
    wallet,
    mint,
    wallet.publicKey
  );

  // Mint test USDC
  await mintTo(
    connection,
    wallet,
    mint,
    ata.address,
    wallet,
    10_000_000 // 10 USDC
  );

  console.log("Minted 10 USDC!");
})();
