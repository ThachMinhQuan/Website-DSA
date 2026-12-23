// B11. Cửa sổ trượt: đoạn dài nhất có tổng ≤ S và số đoạn có tổng ≤ S (mọi a_i ≥ 0)
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CUASO.INP", "r")) {
        freopen("CUASO.INP", "r", stdin);
        freopen("CUASO.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    long long S;
    cin >> n >> S;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    // tổng cửa sổ tới 2·10^5 · 10^9, số đoạn tới 2·10^10: cần long long
    long long sum = 0, count = 0;
    int best = 0, l = 0;
    for (int r = 0; r < n; r++) {
        sum += a[r];                                      // @them-phai
        while (sum > S) sum -= a[l++];                    // @co-trai
        best = max(best, r - l + 1);                      // @cap-nhat
        count += r - l + 1;  // mọi đoạn [x, r] với l ≤ x ≤ r đều có tổng ≤ S
    }
    cout << best << '\n' << count << '\n';                // @in-kq
    return 0;
}
