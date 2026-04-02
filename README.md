# FundMyPitch: A Blockchain Powered Platform

**Repository:** [github.com/deeptiagrawal19/FundMyPitch-A-Blockchain-Powered-Platform](https://github.com/deeptiagrawal19/FundMyPitch-A-Blockchain-Powered-Platform)

A Web3 crowdfunding application inspired by Kickstarter. Campaign creators publish projects on chain, backers contribute native coin during a fixed window, and the contract enforces either creator payouts or contributor refunds depending on each campaign’s rules.

## Purpose

This project demonstrates how to run a transparent crowdfunding flow without a central escrow: commitments, balances, deadlines, and claims are enforced by a Solidity contract on **Avalanche Fuji** (testnet), while the interface helps users create campaigns, discover them, fund them, and manage refunds or withdrawals. Project imagery is stored on **IPFS** so metadata stays decentralized and the chain only needs a content identifier.

**What you can do with it**

* Connect a wallet, switch to Fuji, and interact with a deployed `crowdfunding` contract.
* Create a campaign with title, story, category, funding goal, duration, refund policy, and an image uploaded to IPFS.
* Browse campaigns, open a project, and send a contribution.
* After the funding window ends: creators may claim raised funds when rules allow; refundable campaigns that miss the goal let each backer reclaim their share.

## Architecture

The system has three main layers that work together.

### Diagram

```mermaid
flowchart TB
    subgraph Browser["Browser"]
        UI["React application\nCreate React App, Ethers v5"]
        Pages["Routes: home, create, discover,\nproject, profile"]
        UI --> Pages
    end

    MM["MetaMask\nwallet + signer"]

    subgraph Fuji["Avalanche Fuji testnet"]
        SC["crowdfunding.sol\nprojects, funding, claims, refunds"]
    end

    subgraph IPFS["Decentralized storage"]
        LH["Lighthouse SDK\nimage upload"]
        GW["IPFS gateway\nimage display"]
        LH --> GW
    end

    Pages -->|"JSON RPC, chain 0xa869"| MM
    MM -->|"signed transactions\nand contract calls"| SC
    Pages -->|"upload project image"| LH
    Pages -->|"fetch CID as HTTPS"| GW
```

### 1. Client application (React)

* **Stack:** Create React App, React Router, Ethers v5, React Bootstrap and related UI libraries.
* **Role:** Renders pages (home, create project, discover, project detail, profile), collects form data, talks to MetaMask, encodes contract calls, and builds IPFS URLs for images (Lighthouse gateway).
* **Entry:** `src/App.js` holds the wallet flow, network switch to Fuji, contract instance, and routes. Child components under `src/components/` call the contract through the shared instance.

### 2. Wallet and network (MetaMask + Avalanche Fuji)

* **Role:** Signs transactions and provides the user address. The app requests chain id `0xa869` (Fuji) and can add the network if it is missing.
* **Data flow:** Every `fundProject`, `claimFund`, `claimRefund`, or `createNewProject` action is a transaction initiated from the browser and confirmed on Fuji.

### 3. Smart contract and storage

* **On chain:** `contract/crowdfunding.sol` stores projects, contributors, amounts, deadlines, refund policy, and claim flags. The ABI used by the front end lives in `src/abi.js` and must match your deployment. The deployed address is configured in `src/App.js` as `CONTRACT_ADDRESS`.
* **Off chain media:** Images are uploaded with Lighthouse; the UI stores the returned IPFS hash in the project record and loads images via a public IPFS gateway URL.

**Contract logic (summary)**

* **Categories:** design and tech, film, arts, games.
* **Refund policy:** *Refundable* means contributors can reclaim their deposits if the goal is not met after the deadline. *Non refundable* lets the creator claim what was raised after the deadline even if the goal was not reached (as in the original tutorial semantics).
* **Funding:** `fundProject` rejects the creator as funder and rejects contributions after the campaign end time.
* **Payouts:** `claimFund` for the creator when conditions and timing are met. `claimRefund` for eligible backers on failed refundable campaigns.

## Repository layout

* `contract/crowdfunding.sol`: Solidity source.
* `src/`: React app, components, styles, `abi.js`.
* `public/`: static assets for CRA.

## Prerequisites

* Node.js (v10.18 or newer per original tutorial; a current LTS version is recommended).
* A browser with the MetaMask extension.
* Test AVAX on Fuji for gas (from a public faucet).
* A Lighthouse API token for image uploads, exposed to the build as `REACT_APP_WEB3_STORAGE_API_TOKEN` (create a `.env` file in the project root; do not commit real secrets).

## Setup and run

1. Install dependencies: `npm install`
2. Create a `.env` file in the project root with your Lighthouse token: `REACT_APP_WEB3_STORAGE_API_TOKEN=your_token_here`
3. Deploy or reuse a Fuji deployment of `crowdfunding.sol`, then update `CONTRACT_ADDRESS` and `src/abi.js` to match.
4. Start locally: `npm start`
5. Production build: `npm run build`. Optional: deploy static files with `npm run deploy` (GitHub Pages) after setting `homepage` in `package.json` if you need it.

## Security notes before you push to GitHub

* Keep API keys and tokens only in local `.env` files and confirm `.env` is listed in `.gitignore`.
* Treat the hardcoded `CONTRACT_ADDRESS` as environment specific; replace it for your own deployment or read it from env in a fork if you prefer.

## License

This project originated from tutorial material (Figment learn path for a decentralized Kickstarter style dApp). Verify license and attribution requirements if you redistribute the tutorial text; the code you ship should follow the license you choose for your repository.
