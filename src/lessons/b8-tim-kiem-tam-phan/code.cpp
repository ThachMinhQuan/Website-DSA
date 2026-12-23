// B8. Tìm kiếm tam phân trên hàm lồi: đặt trạm ở vị trí nguyên x để tổng w_i·|x − p_i| nhỏ nhất
#include <bits/stdc++.h>
using namespace std;

int n;
vector<long long> p, w;

// Chi phí khi đặt trạm ở x: tới 2·10^4 · 10^4 · 10^9 = 2·10^17, vừa long long
long long cost(long long x) {
    long long s = 0;
    for (int i = 0; i < n; i++) s += w[i] * llabs(x - p[i]);   // @ham
    return s;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("TAMPHAN.INP", "r")) {
        freopen("TAMPHAN.INP", "r", stdin);
        freopen("TAMPHAN.OUT", "w", stdout);
    }
    // @file-io-end
    cin >> n;
    p.resize(n);
    w.resize(n);
    for (int i = 0; i < n; i++) cin >> p[i] >> w[i];
    long long lo = *min_element(p.begin(), p.end()), hi = *max_element(p.begin(), p.end());
    while (hi - lo >= 3) {                                     // @vong
        long long m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;  // @chia-ba
        if (cost(m1) <= cost(m2)) hi = m2 - 1;                 // @bo-phai
        else lo = m1 + 1;                                      // @bo-trai
    }
    long long best = LLONG_MAX;
    for (long long x = lo; x <= hi; x++) best = min(best, cost(x));  // @duyet-cuoi
    cout << best << '\n';                                      // @in-kq
    return 0;
}
