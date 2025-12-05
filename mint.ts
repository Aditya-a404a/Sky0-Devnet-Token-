
import { percentAmount, generateSigner, signerIdentity, createSignerFromKeypair } from '@metaplex-foundation/umi'
import { TokenStandard, createAndMint, mplTokenMetadata } from '@metaplex-foundation/mpl-token-metadata'
import { createUmi } from '@metaplex-foundation/umi-bundle-defaults';


const umi = createUmi('https://api.devnet.solana.com'); //Replace with your Quicknode RPC Endpoint

const userWallet = umi.eddsa.createKeypairFromSecretKey(new Uint8Array([70,34,150,138,58,254,129,183,169,180,212,217,207,107,66,194,42,250,161,244,150,14,42,31,26,64,87,173,236,200,3,181,82,67,20,209,168,225,133,129,240,49,65,196,213,84,20,124,196,179,219,41,219,204,130,138,72,92,30,189,134,238,231,100]));
const userWalletSigner = createSignerFromKeypair(umi, userWallet);

const metadata = {
    name: "SKY0 Pre-Launch Token",
    symbol: "SKY0",
    uri: "https://file.dexlab.space/file/6fb0fc0b8e464ea1a61d42fb19b750d4",
};

const mint = generateSigner(umi);
umi.use(signerIdentity(userWalletSigner));
umi.use(mplTokenMetadata())

createAndMint(umi, {
    mint,
    authority: umi.identity,
    name: metadata.name,
    symbol: metadata.symbol,
    uri: metadata.uri,
    sellerFeeBasisPoints: percentAmount(0),
    decimals:9,
    amount: 999999997534882122n,
    tokenOwner: userWallet.publicKey,
    tokenStandard: TokenStandard.Fungible,
}).sendAndConfirm(umi)
    .then(() => {
        console.log("Successfully minted supply million tokens (", mint.publicKey, ")");
    })
    .catch((err) => {
        console.error("Error minting tokens:", err);
    });

