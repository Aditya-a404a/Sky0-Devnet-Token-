
import { Keypair, LAMPORTS_PER_SOL, Connection } from "@solana/web3.js";
import fs from 'fs';
import bs58 from 'bs58';

const endpoint = 'https://api.devnet.solana.com'; 
const solanaConnection = new Connection(endpoint);

// Solana Wallet generation if you have not generated a wallet yet 
const keypair = Keypair.generate();
console.log(`Generated new KeyPair. Wallet PublicKey: `, keypair.publicKey.toString());

// Private key in Base58 to copy in Phantom/metamask wallet 
const privateKey = bs58.encode(keypair.secretKey);
console.log(`Wallet PrivateKey:`, privateKey);

//  uncomment to use it

// Secret Key Array  to be used again by importing or directly storing 
// const secret_array = keypair.secretKey    
//     .toString() 
//     .split(',') 
//     .map(value=>Number(value)); 

// to a .JSON 
// const secret = JSON.stringify(secret_array); 

// fs.writeFile('guideSecret.json', secret, 'utf8', function(err: any) {
//     if (err) throw err;
//     console.log('Wrote secret key to guideSecret.json.');
// });

// Airdrop sol to complete transactions  
// (async()=>{
//     const airdropSignature = solanaConnection.requestAirdrop(
//         keypair.publicKey,
//         LAMPORTS_PER_SOL,
//     );
//     try{
//         const txId = await airdropSignature;     
//         console.log(`Airdrop Transaction Id: ${txId}`);        
//         console.log(`https://explorer.solana.com/tx/${txId}?cluster=devnet`)
//     }
//     catch(err){
//         console.log(err);
//     }    
// })()