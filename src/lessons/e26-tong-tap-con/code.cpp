// E26. Đếm cặp i < j có a_i AND a_j = 0. a_j rời a_i  <=>  a_j là tập con của phần bù ~a_i.
// F[mask] = số phần tử là tập con của mask (QHĐ tổng trên tập con, SOS): lan theo từng bit,
// sau bước bit b, F[mask] đã cộng mọi tập con khác mask ở các bit 0..b. Tổng O(B * 2^B).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("ROINHAU.INP", "r")) {
        freopen("ROINHAU.INP", "r", stdin);
        freopen("ROINHAU.OUT", "w", stdout);
    }
    // @file-io-end
    int n, B;
    cin >> n >> B;
    int full = (1 << B) - 1;
    vector<int> a(n);
    vector<long long> F(1 << B, 0);
    for (auto &x : a) {
        cin >> x;
        F[x]++;                                                   // @dem
    }
    for (int b = 0; b < B; b++)
        for (int mask = 0; mask <= full; mask++)
            if (mask >> b & 1) F[mask] += F[mask ^ (1 << b)];     // @cong
    long long total = 0, zero = 0;  // long long: số cặp tới n^2 / 2 = 2*10^10
    for (int x : a) {
        total += F[full ^ x];                                     // @ghep
        if (x == 0) zero++;
    }
    // total đếm cặp có thứ tự (i, j), kể cả i = j khi a_i = 0
    cout << (total - zero) / 2 << '\n';                           // @in-kq
    return 0;
}
