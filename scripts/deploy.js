async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with the account:", deployer.address);

  // CHANGE 1: In v6, use provider.getBalance(address) 
  // or use the helper: await ethers.provider.getBalance(deployer.address)
  const weiAmount = await ethers.provider.getBalance(deployer.address);
  
  // CHANGE 2: In v6, "utils" is removed. Use ethers.formatEther() directly.
  // Also, weiAmount is already a BigInt in v6, so no .toString() is needed.
  console.log("Account balance:", ethers.formatEther(weiAmount));

  const Token = await ethers.getContractFactory("JPCoin");
  const token = await Token.deploy();

  // CHANGE 3: In v6, the address is accessed via .target (though .address often still works via wrappers)
  // To be safe and modern:
  console.log("Token address:", await token.getAddress());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
});