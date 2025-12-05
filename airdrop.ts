import {
  Connection,
  Keypair,
  PublicKey,
  clusterApiUrl
} from "@solana/web3.js";
import {
  getOrCreateAssociatedTokenAccount,
  transfer
} from "@solana/spl-token";

const connection = new Connection(clusterApiUrl("devnet"), "confirmed");
const wallet = Keypair.fromSecretKey(
  Uint8Array.from( 
[70,34,150,138,58,254,129,183,169,180,212,217,207,107,66,194,42,250,161,244,150,14,42,31,26,64,87,173,236,200,3,181,82,67,20,209,168,225,133,129,240,49,65,196,213,84,20,124,196,179,219,41,219,204,130,138,72,92,30,189,134,238,231,100]
)
);
const MINT_ADDRESS = new PublicKey("DAZUcRfzX433tJxihaPGy97V2yokBPMF3FVZaK1PRg5p");


const RECIPIENT = new PublicKey("62pCz8YAAYhzKJqnUqESCETLFsKc9TRMVvypPEvsPaWd");


const AMOUNT = 1_000_00000; 

(async () => {

  const senderTokenAccount = await getOrCreateAssociatedTokenAccount(
    connection,
    wallet,
    MINT_ADDRESS,
    wallet.publicKey
  );

  console.log("Sender Token Account:", senderTokenAccount.address.toString());


  const recipientTokenAccount = await getOrCreateAssociatedTokenAccount(
    connection,
    wallet,
    MINT_ADDRESS,
    RECIPIENT
  );

  console.log("Recipient Token Account:", recipientTokenAccount.address.toString());

  const sig = await transfer(
    connection,
    wallet,                        // payer
    senderTokenAccount.address,    // from
    recipientTokenAccount.address, // to
    wallet.publicKey,              // owner of sender
    AMOUNT
  );

  console.log("Airdrop successful!");
  console.log("Signature:", sig);
})();
