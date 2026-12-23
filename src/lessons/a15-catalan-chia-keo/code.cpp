// A15. Số Catalan và bài chia kẹo, modulo 10^9 + 7
#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long power(long long a, long long b) {  // lũy thừa nhanh (bài A9)
    long long res = 1;
    a %= MOD;
    for (; b > 0; b >>= 1, a = a * a % MOD)
        if (b & 1) res = res * a % MOD;
    return res;
}

vector<long long> fact, inv;  // giai thừa và nghịch đảo giai thừa (bài A13)
void prepare(int N) {
    fact.assign(N + 1, 1);
    inv.assign(N + 1, 1);
    for (int i = 1; i <= N; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[N] = power(fact[N], MOD - 2);
    for (int i = N; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
}
long long C(int n, int k) {
    if (k < 0 || k > n) return 0;
    return fact[n] * inv[k] % MOD * inv[n - k] % MOD;
}

// Cách 1 (đối chiếu): quy hoạch động O(N^2).
// Dãy ngoặc đúng gồm m cặp có dạng ( A ) B, A có i cặp, B có m - 1 - i cặp.
vector<long long> catalanDP(int N) {
    vector<long long> cat(N + 1, 0);
    cat[0] = 1;                                                  // @c-goc
    for (int m = 1; m <= N; m++)                                 // @c-vong-m
        for (int i = 0; i < m; i++)                              // @c-vong-i
            cat[m] = (cat[m] + cat[i] * cat[m - 1 - i]) % MOD;   // @c-cong
    return cat;
}

// f[j][s]: số cách chia s viên kẹo cho j em (mỗi em được 0 viên trở lên).
// Em thứ j nhận 0 viên: f[j-1][s]; nhận ít nhất 1 viên: bớt một viên của em j, còn f[j][s-1].
long long keoDP(int n, int k) {
    vector<vector<long long>> f(k + 1, vector<long long>(n + 1, 0));
    for (int s = 0; s <= n; s++) f[1][s] = 1;                    // @k-mot-em
    for (int j = 2; j <= k; j++) {                               // @k-vong-j
        f[j][0] = 1;                                             // @k-khong-keo
        for (int s = 1; s <= n; s++)
            f[j][s] = (f[j - 1][s] + f[j][s - 1]) % MOD;         // @k-cong
    }
    return f[k][n];
}

// Cách 2: công thức. 1/(n+1) = n! / (n+1)! nên nghịch đảo của n + 1 là fact[n] * inv[n+1].
long long catalan(int n) { return C(2 * n, n) * (fact[n] * inv[n + 1] % MOD) % MOD; }  // @catalan
long long keo(int n, int k) { return C(n + k - 1, k - 1); }                             // @keo

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CATALAN.INP", "r")) {
        freopen("CATALAN.INP", "r", stdin);
        freopen("CATALAN.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    vector<array<int, 3>> qs(q);  // {loại, n, k}: loại 0 là cat, 1 là keo
    int N = 1;
    for (auto& [t, n, k] : qs) {
        string op;
        cin >> op >> n;
        t = op == "keo";
        k = 0;
        if (t) cin >> k;
        N = max(N, t ? n + k - 1 : 2 * n + 1);
    }
    prepare(N);                                                  // @main
    for (auto [t, n, k] : qs) cout << (t ? keo(n, k) : catalan(n)) << '\n';
    return 0;
}
