// A13. Chỉnh hợp A(n, k) và tổ hợp C(n, k) modulo 10^9 + 7
#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long power(long long a, long long b) {  // lũy thừa nhanh (bài A9)
    long long res = 1;
    a %= MOD;
    while (b > 0) {
        if (b & 1) res = res * a % MOD;
        a = a * a % MOD;
        b >>= 1;
    }
    return res;
}

// Cách 1: tam giác Pascal C[i][j] = C[i-1][j-1] + C[i-1][j].
// O(N^2) thời gian và bộ nhớ: chỉ dùng khi N cỡ vài nghìn. Giữ lại để đối chiếu.
vector<vector<long long>> pascal(int N) {
    vector<vector<long long>> C(N + 1);
    for (int i = 0; i <= N; i++) {                              // @p-hang
        C[i].assign(i + 1, 1);                                  // @p-bien
        for (int j = 1; j < i; j++)                             // @p-cot
            C[i][j] = (C[i - 1][j - 1] + C[i - 1][j]) % MOD;    // @p-cong
    }
    return C;
}

// Cách 2: C(n, k) = n! / (k! (n-k)!). Phép chia modulo thay bằng nhân với nghịch đảo.
vector<long long> fact, inv;  // inv[i] = nghịch đảo của i! theo modulo

void prepare(int N) {
    fact.assign(N + 1, 1);
    inv.assign(N + 1, 1);
    for (int i = 1; i <= N; i++) fact[i] = fact[i - 1] * i % MOD;      // @f-gt
    inv[N] = power(fact[N], MOD - 2);                                   // @f-nd
    for (int i = N; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;         // @f-lui
}

long long nAk(int n, int k) { return fact[n] * inv[n - k] % MOD; }                    // @f-a
long long nCk(int n, int k) { return fact[n] * inv[k] % MOD * inv[n - k] % MOD; }     // @f-c

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("TOHOP.INP", "r")) {
        freopen("TOHOP.INP", "r", stdin);
        freopen("TOHOP.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    vector<pair<int, int>> qs(q);
    int N = 0;
    for (auto& [n, k] : qs) {
        cin >> n >> k;
        N = max(N, n);
    }
    prepare(N);                                                         // @main
    for (auto [n, k] : qs) cout << nAk(n, k) << ' ' << nCk(n, k) << '\n';
    return 0;
}
