// A5. Sàng trên đoạn [L, R]: dùng các số nguyên tố <= căn R để gạch hợp số trong đoạn
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("SANGDOAN.INP", "r")) {
        freopen("SANGDOAN.INP", "r", stdin);
        freopen("SANGDOAN.OUT", "w", stdout);
    }
    // @file-io-end
    long long L, R;                                  // R <= 10^12 vượt int
    cin >> L >> R;
    // Bước 1: sàng thường đến căn R để có các số nguyên tố nhỏ
    long long lim = sqrtl((long double)R);
    while (lim * lim > R) lim--;
    while ((lim + 1) * (lim + 1) <= R) lim++;
    vector<char> small(lim + 1, 1);
    vector<long long> primes;                        // @nt-nho
    for (long long i = 2; i <= lim; i++)
        if (small[i]) {
            primes.push_back(i);
            for (long long j = i * i; j <= lim; j += i) small[j] = 0;
        }
    // Bước 2: seg[x - L] = 1 nếu x chưa bị gạch
    vector<char> seg(R - L + 1, 1);                  // @khoi-tao
    for (long long p : primes) {                     // @vong-p
        long long start = max(p * p, (L + p - 1) / p * p);  // @boi-dau
        for (long long x = start; x <= R; x += p)    // @vong-x
            seg[x - L] = 0;                          // @gach
    }
    if (L == 1) seg[0] = 0;                          // @so-1
    int cnt = 0;
    for (char c : seg) cnt += c;                     // @dem
    cout << cnt << '\n';
    return 0;
}
