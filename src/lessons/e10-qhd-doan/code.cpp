// E10. Gộp đá: n đống xếp hàng, mỗi lần gộp hai đống kề nhau, chi phí bằng tổng số đá hai đống.
// dp[l][r] = chi phí nhỏ nhất gộp đoạn l..r thành một đống. Điền theo độ dài đoạn tăng dần.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("GOPDA.INP", "r")) {
        freopen("GOPDA.INP", "r", stdin);
        freopen("GOPDA.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<long long> pre(n + 1, 0);  // pre[i] = a_1 + ... + a_i
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        pre[i] = pre[i - 1] + x;
    }
    // dp[i][i] = 0: một đống không cần gộp. long long vì chi phí tới 300 * 300 * 10^6
    vector<vector<long long>> dp(n + 2, vector<long long>(n + 2, 0));
    for (int len = 2; len <= n; len++)
        for (int l = 1; l + len - 1 <= n; l++) {
            int r = l + len - 1;
            dp[l][r] = LLONG_MAX;
            // lần gộp cuối cùng ghép đống (l..k) với đống (k+1..r)
            for (int k = l; k < r; k++) dp[l][r] = min(dp[l][r], dp[l][k] + dp[k + 1][r]);  // @cat
            // lần gộp cuối tốn đúng tổng đá của cả đoạn, dù cắt ở đâu
            dp[l][r] += pre[r] - pre[l - 1];                              // @cong
        }
    cout << dp[1][n] << '\n';                                             // @in-kq
    return 0;
}
