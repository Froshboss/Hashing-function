const crypto = require('crypto');

// Hash functions
const sha256 = (data) => crypto.createHash('sha256').update(data).digest('hex');
const keccak256 = (data) => crypto.createHash('sha3-256').update(data).digest('hex');

// Combine two hashes
const combineHashes = (h1, h2, hashFn) => {
  const sorted = h1 < h2 ? h1 + h2 : h2 + h1;
  return hashFn(Buffer.from(sorted, 'hex'));
};

// Calculate Merkle root
function calculateMerkleRoot(transactions, algorithm = 'sha256') {
  if (!transactions || transactions.length === 0) {
    throw new Error('Transactions array must be non-empty');
  }

  const hashFn = algorithm.toLowerCase() === 'keccak256' ? keccak256 : sha256;
  let level = transactions.map(tx => hashFn(tx));

  while (level.length > 1) {
    const nextLevel = [];
    for (let i = 0; i < level.length; i += 2) {
      const h1 = level[i];
      const h2 = i + 1 < level.length ? level[i + 1] : h1;
      nextLevel.push(combineHashes(h1, h2, hashFn));
    }
    level = nextLevel;
  }

  return level[0];
}

module.exports = { calculateMerkleRoot, sha256, keccak256 };
