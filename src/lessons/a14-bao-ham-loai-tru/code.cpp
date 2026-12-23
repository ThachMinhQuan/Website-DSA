// A14. Bao hàm loại trừ: đếm số trong [1, N] chia hết cho ít nhất một số a_i
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("BAOHAM.INP", "r")) {
        freopen("BAOHAM.INP", "r", stdin);
        freopen("BAOHAM.OUT", "w", stdout);
    }
    // @file-io-end
    long long N;
    int k;
    cin >> N >> k;
    vector<long long> a(k);
    for (auto& x : a) cin >> x;
    long long ans = 0;
    // Mỗi mặt nạ khác 0 là một tập con S của {a_0, ..., a_{k-1}} (bit i bật: có a_i)
    for (int mask = 1; mask < (1 << k); mask++) {               // @vong-mask
        long long l = 1;  // BCNN các số trong S
        bool over = false;
        for (int i = 0; i < k && !over; i++) {
            if (!(mask >> i & 1)) continue;                      // @chon
            long long g = __gcd(l, a[i]);
            if (l / g > N / a[i]) over = true;                   // @tran
            else l = l / g * a[i];                               // @bcnn
        }
        if (over) continue;  // BCNN > N: không có bội nào trong [1, N]
        long long cnt = N / l;                                   // @dem
        if (__builtin_popcount(mask) % 2 == 1) ans += cnt;       // @cong
        else ans -= cnt;                                         // @tru
    }
    cout << ans << '\n';                                         // @in-kq
    return 0;
}
