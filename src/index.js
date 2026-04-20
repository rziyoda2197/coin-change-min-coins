function coinChange(coins, amount) {
    let dp = new Array(amount + 1).fill(Infinity);
    dp[0] = 0;

    for (let coin of coins) {
        for (let i = coin; i <= amount; i++) {
            dp[i] = Math.min(dp[i], dp[i - coin] + 1);
        }
    }

    return dp[amount] === Infinity ? -1 : dp[amount];
}

// Test
let coins = [1, 2, 5];
let amount = 11;
console.log(coinChange(coins, amount)); // 3 (5 + 5 + 1)
```

Kodda quyidagilar qo'llangan:

- Dinamik prognozlash (DP) algoritmi
- Infinity qiymatidan foydalanish
- Math.min() funksiyasi
- Array.fill() metodi
- For tsikli
- For of tsikli
- Conditional operator (?:)
