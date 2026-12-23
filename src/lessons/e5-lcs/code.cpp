// E5. Dãy con chung dài nhất (LCS) của hai xâu, in độ dài và một dãy con chung dài nhất
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("LCS.INP", "r")) {
        freopen("LCS.INP", "r", stdin);
        freopen("LCS.OUT", "w", stdout);
    }
    // @file-io-end
    string s, t;
    cin >> s >> t;
    int n = s.size(), m = t.size();
    // dp[i][j] = LCS của s[0..i) và t[0..j); hàng 0 và cột 0 bằng 0 (một xâu rỗng)
    vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++) {
            if (s[i - 1] == t[j - 1])
                dp[i][j] = dp[i - 1][j - 1] + 1;                     // @khop
            else
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);          // @khong-khop
        }

    // Truy vết từ ô (n, m): ký tự khớp thì lấy và đi chéo, không thì đi về ô lớn hơn
    string res;
    int i = n, j = m;
    while (i > 0 && j > 0) {                                         // @truy-vet
        if (s[i - 1] == t[j - 1]) res += s[i - 1], i--, j--;
        else if (dp[i - 1][j] >= dp[i][j - 1]) i--;
        else j--;
    }
    reverse(res.begin(), res.end());
    cout << dp[n][m] << '\n' << res << '\n';                         // @in-kq
    return 0;
}
