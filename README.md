# Link to the first assignment

https://hackmd.io/@tHaNsCezTZSQiEIAn1CtjA/HJ1vInABZg

# Merkle Root Implementation

A simple and clean JavaScript implementation for calculating Merkle roots of transactions using SHA-256 and Keccak-256 hashing algorithms.

## What is a Merkle Root?

A Merkle root is a cryptographic hash that represents all transactions in a block. It's created by:
1. Hashing each transaction individually
2. Pairing and hashing the results together
3. Repeating until only one hash remains (the root)

This allows efficient verification of transaction integrity in blockchain systems.

## Features

- ✅ Support for **SHA-256** and **Keccak-256** hashing algorithms
- ✅ Simple and clean code (only ~35 lines)
- ✅ Works with any array of transaction strings
- ✅ Handles odd numbers of transactions automatically

## Installation

No dependencies required! Uses Node.js built-in `crypto` module.

```bash
# Just clone or download the files
```

## Usage

### Basic Example

```javascript
const { calculateMerkleRoot } = require('./merkleRoot');

const transactions = [
  'Alice sends 10 ETH to Bob',
  'Bob sends 5 ETH to Charlie',
  'Charlie sends 2 ETH to Alice'
];

// Calculate Merkle root with SHA-256
const root = calculateMerkleRoot(transactions, 'sha256');
console.log('Merkle Root:', root);
```

### Using Keccak-256

```javascript
const { calculateMerkleRoot } = require('./merkleRoot');

const transactions = ['TX1', 'TX2', 'TX3'];
const root = calculateMerkleRoot(transactions, 'keccak256');
```

### Individual Hash Functions

```javascript
const { sha256, keccak256 } = require('./merkleRoot');

const hash1 = sha256('Transaction data');
const hash2 = keccak256('Transaction data');
```

## API Reference

### `calculateMerkleRoot(transactions, algorithm)`

Calculates the Merkle root for an array of transactions.

**Parameters:**
- `transactions` (Array): Array of transaction strings
- `algorithm` (String): `'sha256'` (default) or `'keccak256'`

**Returns:** String - Hexadecimal Merkle root hash

**Example:**
```javascript
const root = calculateMerkleRoot(['TX1', 'TX2', 'TX3'], 'sha256');
```

### `sha256(data)`

Hashes data using SHA-256 algorithm.

**Parameters:**
- `data` (String): Data to hash

**Returns:** String - Hexadecimal hash

### `keccak256(data)`

Hashes data using Keccak-256 algorithm.

**Parameters:**
- `data` (String): Data to hash

**Returns:** String - Hexadecimal hash

## How It Works

1. **Hash Transactions**: Each transaction is hashed individually to create leaf nodes
2. **Pair and Combine**: Pairs of hashes are combined and hashed together
3. **Repeat**: Process continues until only one hash remains
4. **Result**: The final hash is the Merkle root

### Visual Example

```
Transactions: [TX1, TX2, TX3, TX4]
                ↓
        [H1, H2, H3, H4]  (hashed transactions)
         ↓    ↓    ↓    ↓
        [H12]    [H34]   (combined pairs)
           ↓      ↓
          [H1234]        (Merkle Root)
```

## Running the Example

```bash
node example.js
```

## Use Cases

- Blockchain transaction verification
- Data integrity checking
- Efficient proof of inclusion
- Cryptographic data structures

## Notes

- The implementation handles odd numbers of transactions by duplicating the last hash
- Different hashing algorithms produce different roots for the same transactions
- The Merkle root changes if any transaction changes

## License

MIT

