// C10. Đoạn con có tổng lớn nhất bằng chia để trị, O(n log n)
// Đáp án của [l, r] là max của: đáp án nửa trái, đáp án nửa phải, đoạn tốt nhất vắt qua giữa
#include <bits/stdc++.h>
using namespace std;

int n;
vector<long long> a;  // tổng có thể tới 2·10^5 · 10^9: cần long long

long long best(int l, int r) {
    if (l == r) return a[l];                                    // @co-so
    int m = (l + r) / 2;
    long long left = best(l, m), right = best(m + 1, r);        // @chia
    // đoạn vắt qua giữa = (hậu tố tốt nhất của [l, m]) + (tiền tố tốt nhất của [m + 1, r])
    long long s = 0, sufL = LLONG_MIN;
    for (int i = m; i >= l; i--) {
        s += a[i];
        sufL = max(sufL, s);                                    // @trai-giua
    }
    s = 0;
    long long preR = LLONG_MIN;
    for (int j = m + 1; j <= r; j++) {
        s += a[j];
        preR = max(preR, s);                                    // @phai-giua
    }
    return max({left, right, sufL + preR});                     // @gop
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("DOANCON.INP", "r")) {
        freopen("DOANCON.INP", "r", stdin);
        freopen("DOANCON.OUT", "w", stdout);
    }
    // @file-io-end
    cin >> n;
    a.resize(n);
    for (auto& x : a) cin >> x;
    cout << best(0, n - 1) << '\n';                             // @in-kq
    return 0;
}
