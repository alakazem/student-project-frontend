export const topNavLinks = [
  { label: "Cryptocurrencies", to: "/explore" },
  { label: "Dashboard", to: "/dashboard" },
  { 
    label: "Individuals", 
    to: "/individuals",
    dropdown: [
      { label: "Buy & Sell", description: "Buy, sell, and trade cryptocurrencies", to: "/buy-sell" },
      { label: "Earn Staking", description: "Earn rewards by staking your crypto", to: "/earn" },
      { label: "Coinbase Card", description: "Spend crypto instantly", to: "/card" },
      { label: "Wallet", description: "Self-custody crypto wallet", to: "/wallet" },
      { label: "NFTs", description: "Buy and sell NFTs", to: "/nfts" },
    ]
  },
  { 
    label: "Businesses", 
    to: "/businesses",
    dropdown: [
      { label: "Commerce", description: "Accept crypto payments", to: "/commerce" },
      { label: "Prime", description: "Institutional trading platform", to: "/prime" },
      { label: "Custody", description: "Secure storage for institutions", to: "/custody" },
      { label: "Exchange", description: "Build your own exchange", to: "/exchange" },
    ]
  },
  { 
    label: "Institutions", 
    to: "/institutions",
    dropdown: [
      { label: "Prime", description: "Trading and custody solutions", to: "/institutions-prime" },
      { label: "Custody", description: "Enterprise-grade storage", to: "/institutions-custody" },
      { label: "Asset Hub", description: "List your token", to: "/asset-hub" },
      { label: "Grants", description: "Fund crypto research", to: "/grants" },
    ]
  },
  { 
    label: "Developers", 
    to: "/developers",
    dropdown: [
      { label: "Developers", description: "Build on Coinbase", to: "/developers" },
      { label: "Documentation", description: "API and SDK docs", to: "/dev-docs" },
      { label: "Coinbase Wallet", description: "Integrate Wallet SDK", to: "/wallet-sdk" },
      { label: "Node", description: "Connect to blockchain", to: "/node" },
    ]
  },
  { 
    label: "Company", 
    to: "/company",
    dropdown: [
      { label: "About", description: "Learn about Coinbase", to: "/company" },
      { label: "Careers", description: "Join our team", to: "/careers" },
      { label: "Press", description: "Latest news", to: "/press" },
      { label: "Blog", description: "Insights and updates", to: "/blog" },
      { label: "Security", description: "How we keep you safe", to: "/security" },
    ]
  },
];

export const marketRows = [
  {
    icon: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png?1696501400',
    name: "Bitcoin",
    price: "$68,245",
    change: "+2.1%",
  },
  {
    icon: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png?1696501628',
    name: "Ethereum",
    price: "$3,545",
    change: "+1.4%",
  },
  {
    icon: 'https://assets.coingecko.com/coins/images/325/large/Tether.png?1696501661',
    name: "Tether",
    price: "$1.00",
    change: "+0.0%",
  },
  {
    icon: 'https://assets.coingecko.com/coins/images/4128/large/solana.png?1696504756',
    name: "Solana",
    price: "$169.70",
    change: "+5.7%",
  },
  {
    icon: 'https://assets.coingecko.com/coins/images/6319/large/usdc.png?1696506694',
    name: "USDC",
    price: "$1.00",
    change: "+0.0%",
  },
];
