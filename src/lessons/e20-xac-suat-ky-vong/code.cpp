// E20. Tung một xúc xắc k mặt (1..k, đồng khả năng) cộng dồn tới khi tổng >= n. Kỳ vọng số lần tung?
// E[s] = số lần tung trung bình còn phải tung khi tổng đang là s. E[s] = 0 khi s >= n,
// E[s] = 1 + (E[s+1] + ... + E[s+k]) / k. Đáp án E[0] là phân số P/Q, in P * Q^(-1) mod 1e9 + 7.
#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long power(long long a, long long e) {
    long long r = 1;
    a %= MOD;
    for (; e > 0; e >>= 1, a = a * a % MOD)
        if (e & 1) r = r * a % MOD;
    return r;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("KYVONG.INP", "r")) {
        freopen("KYVONG.INP", "r", stdin);
        freopen("KYVONG.OUT", "w", stdout);
    }
    // @file-io-end
    int n, k;
    cin >> n >> k;
    // chia cho k = nhân với nghịch đảo của k (MOD nguyên tố, định lý Fermat nhỏ)
    long long invk = power(k, MOD - 2);                                   // @nghich-dao
    vector<long long> E(n + k + 2, 0);  // E[s] = 0 với mọi s >= n
    long long win = 0;                  // win = E[s+1] + ... + E[s+k]
    for (int s = n - 1; s >= 0; s--) {
        // dời cửa sổ sang trái một ô: thêm E[s+1], bỏ E[s+k+1]
        win = (win + E[s + 1] - E[s + k + 1] + MOD) % MOD;                // @cua-so
        E[s] = (1 + invk * win) % MOD;                                    // @ky-vong
    }
    cout << E[0] << '\n';                                                 // @in-kq
    return 0;
}
