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
import * as fs from "fs";
import csv from "csv-parser";

const connection = new Connection(clusterApiUrl("devnet"), "confirmed");

const wallet = Keypair.fromSecretKey(
  Uint8Array.from([70,34,150,138,58,254,129,183,169,180,212,217,207,107,66,194,42,250,161,244,150,14,42,31,26,64,87,173,236,200,3,181,82,67,20,209,168,225,133,129,240,49,65,196,213,84,20,124,196,179,219,41,219,204,130,138,72,92,30,189,134,238,231,100])
);

const MINT_ADDRESS = new PublicKey("DAZUcRfzX433tJxihaPGy97V2yokBPMF3FVZaK1PRg5p");

function readCSV(file: string) {
  return new Promise<any[]>((resolve) => {
    const rows: any[] = [];
    fs.createReadStream(file)
      .pipe(csv())
      .on("data", (data) => rows.push(data))
      .on("end", () => resolve(rows));
  });
}

const rows = await readCSV("./accounts.csv");

const senderTokenAccount = await getOrCreateAssociatedTokenAccount(
  connection,
  wallet,
  MINT_ADDRESS,
  wallet.publicKey
);

console.log("Sender Token Account:", senderTokenAccount.address.toBase58());

const drop = async (RECIPIENT: PublicKey, AMOUNT: number) => {
  const recipientTokenAccount = await getOrCreateAssociatedTokenAccount(
    connection,
    wallet,
    MINT_ADDRESS,
    RECIPIENT,
    true // IMPORTANT: support wallets with no SOL or off-curve
  );

  console.log("Recipient Token Account:", recipientTokenAccount.address.toBase58());

  const sig = await transfer(
    connection,
    wallet,
    senderTokenAccount.address,
    recipientTokenAccount.address,
    wallet.publicKey,
    AMOUNT
  );

  console.log(`Airdropped ${AMOUNT} → ${RECIPIENT.toBase58()}`);
  console.log("Signature:", sig);
};

for (const row of rows) {
  const receiver = new PublicKey(row.wallet.trim());
  const amount = Number(row.amount);

  try {
    await drop(receiver, amount);  // FIXED
  } catch (err: any) {
    console.log("Failed for", receiver.toBase58(), amount, err.message);
  }
}

