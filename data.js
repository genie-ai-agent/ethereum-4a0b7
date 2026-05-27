// Data only. No DOM access here.
window.ETH_DATA = {
  milestones: [
    { when: "2013", what: "Whitepaper", why: "Vitalik Buterin proposes a Turing-complete blockchain." },
    { when: "Jul 2015", what: "Mainnet launch (Frontier)", why: "Ethereum goes live. Block 0 mined." },
    { when: "2016", what: "The DAO and the fork", why: "A massive hack splits the chain into Ethereum and Ethereum Classic." },
    { when: "2017–2018", what: "ICO boom", why: "ERC-20 tokens explode. Ethereum becomes the default app platform for crypto." },
    { when: "2020", what: "DeFi Summer", why: "Uniswap, Aave, Compound take off. On-chain finance becomes real." },
    { when: "2021", what: "NFT wave + EIP-1559", why: "Fee market overhaul introduces base-fee burning. ETH becomes deflationary in busy periods." },
    { when: "Sep 2022", what: "The Merge", why: "Ethereum switches from proof of work to proof of stake. Energy use drops ~99.95%." },
    { when: "Apr 2023", what: "Shapella", why: "Staked ETH withdrawals enabled. Staking becomes fully liquid in practice." },
    { when: "Mar 2024", what: "Dencun (EIP-4844)", why: "Blob transactions ship. L2 fees drop by an order of magnitude." },
    { when: "May 2025", what: "Pectra", why: "Account abstraction features and validator improvements land on mainnet." }
  ],
  ecosystem: [
    { name: "Uniswap", tag: "DeFi", desc: "The biggest decentralized exchange. Swap any ERC-20 with no signup." },
    { name: "Aave", tag: "DeFi", desc: "Lend and borrow on-chain. Interest rates set by supply and demand." },
    { name: "Lido", tag: "Staking", desc: "Liquid staking. Stake ETH, get stETH you can use elsewhere." },
    { name: "ENS", tag: "Identity", desc: "Human-readable names like vitalik.eth instead of long hex addresses." },
    { name: "OpenSea", tag: "NFTs", desc: "Marketplace for digital collectibles, art, and on-chain assets." },
    { name: "Arbitrum", tag: "L2", desc: "Optimistic rollup. Cheap, fast Ethereum with the same security." },
    { name: "Base", tag: "L2", desc: "Coinbase's L2 built on the OP Stack. Onboarding-friendly." },
    { name: "zkSync", tag: "L2", desc: "Zero-knowledge rollup. Math-backed scaling." },
    { name: "Farcaster", tag: "Social", desc: "Decentralized social protocol. Your followers are yours." }
  ],
  learn: [
    { title: "ethereum.org", url: "https://ethereum.org", desc: "The official starting point. Tutorials, docs, wallets." },
    { title: "Vitalik's blog", url: "https://vitalik.eth.limo", desc: "Long-form thinking from Ethereum's co-founder." },
    { title: "Etherscan", url: "https://etherscan.io", desc: "Block explorer. Look up any transaction or contract." },
    { title: "L2Beat", url: "https://l2beat.com", desc: "Track every Layer 2, their TVL, and risk profile." },
    { title: "EIPs", url: "https://eips.ethereum.org", desc: "Read the proposals shaping the protocol." },
    { title: "Solidity docs", url: "https://docs.soliditylang.org", desc: "Build your first smart contract." }
  ]
};
