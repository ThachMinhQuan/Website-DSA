// E25. Xẻ gỗ: thanh dài L, phải cắt tại m vị trí; mỗi lần cắt một khúc tốn đúng chiều dài khúc đó.
// Điểm x[0] = 0 < x[1] < ... < x[m] < x[m+1] = L. dp[i][j] = chi phí cắt hết các điểm nằm giữa x[i] và x[j]:
//   dp[i][j] = x[j] - x[i] + min_{i<k<j} dp[i][k] + dp[k][j].
// Tối ưu Knuth: opt[i][j-1] <= opt[i][j] <= opt[i+1][j], nên chỉ thử k trong khoảng đó. Tổng O(m^2).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("XEGO.INP", "r")) {
        freopen("XEGO.INP", "r", stdin);
        freopen("XEGO.OUT", "w", stdout);
    }
    // @file-io-end
    long long L;
    int m;
    cin >> L >> m;
    vector<long long> x(m + 2);
    x[0] = 0;
    for (int i = 1; i <= m; i++) cin >> x[i];
    x[m + 1] = L;
    sort(x.begin() + 1, x.begin() + m + 1);
    int n = m + 2;
    vector<vector<long long>> dp(n, vector<long long>(n, 0));  // long long: tới 1000 * 10^9
    vector<vector<int>> opt(n, vector<int>(n, 0));
    for (int i = 0; i + 1 < n; i++) opt[i][i + 1] = i + 1;   // @co-so
    for (int len = 2; len < n; len++) {
        for (int i = 0; i + len < n; i++) {
            int j = i + len;
            int lo = max(opt[i][j - 1], i + 1), hi = min(opt[i + 1][j], j - 1);
            long long best = LLONG_MAX;
            for (int k = lo; k <= hi; k++) {
                long long val = dp[i][k] + dp[k][j];          // @thu
                if (val < best) best = val, opt[i][j] = k;
            }
            dp[i][j] = best + (x[j] - x[i]);                  // @ghi
        }
    }
    cout << dp[0][n - 1] << '\n';                             // @in-kq
    return 0;
}
