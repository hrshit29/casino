const walletBtn = document.getElementById("walletBtn");

async function connectWallet() {
	try {
		// ---------- EVM (MetaMask, etc.) ----------
		if (window.ethereum) {
			const accounts = await window.ethereum.request({
				method: "eth_requestAccounts",
			});

			const provider = new ethers.BrowserProvider(window.ethereum);
			const balanceWei = await provider.getBalance(accounts[0]);
			const balance = ethers.formatEther(balanceWei);

			walletBtn.innerText =
				`${accounts[0].slice(0, 6)}...${accounts[0].slice(-4)} | ` +
				`${parseFloat(balance).toFixed(4)} ETH`;
			return;
		}

		// ---------- SOLANA (Phantom) ----------
		if (window.solana && window.solana.isPhantom) {
			const resp = await window.solana.connect();

			const connection = new solanaWeb3.Connection(
				solanaWeb3.clusterApiUrl("mainnet-beta"),
				"confirmed"
			);

			const bal = await connection.getBalance(resp.publicKey);

			walletBtn.innerText =
				`${resp.publicKey.toString().slice(0, 6)}...${resp.publicKey
					.toString()
					.slice(-4)} | ` +
				`${(bal / solanaWeb3.LAMPORTS_PER_SOL).toFixed(4)} SOL`;
			return;
		}

		alert("No supported wallet found");
	} catch (err) {
		console.error(err);
		alert("Wallet connection failed");
	}
}

walletBtn.addEventListener("click", connectWallet);
