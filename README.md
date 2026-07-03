# Shelby SDK Examples

A collection of practical Node.js examples demonstrating how to use the official Shelby SDK.


## Features

- Upload blobs
- Download blobs
- Batch upload multiple blobs
- Fund an account with ShelbyUSD
- Fund an account with APT
- Environment variable configuration
<<<<<<< HEAD
- Secure .env.example setup

=======

- Secure .env.example setup
- Shelby Testnet
- Aptos TypeScript SDK

## Examples

>>>>>>> 3fd38fc (Add funding examples and update README)
- ✅ Upload Blob
- ✅ Download Blob
- ✅ Batch Upload
- ✅ Fund ShelbyUSD
- ✅ Fund APT

## Installation

```bash
npm install
cp .env.example .env
```

Edit your `.env` file:

```env
PRIVATE_KEY=ed25519-priv-your_private_key_here
SHELBY_API_KEY=your_api_key_here
```

## Run Examples

### Upload

```bash
node examples/upload.mjs
```

### Download

```bash
node examples/download.mjs
```

### Batch Upload

```bash
node examples/batch-upload.mjs
```


### Fund ShelbyUSD

```bash
node examples/fund-shelbyusd.mjs
```

### Fund APT

```bash
node examples/fund-apt.mjs
```

## Requirements

- Node.js 22+
- Shelby API Key
- ShelbyUSD balance
