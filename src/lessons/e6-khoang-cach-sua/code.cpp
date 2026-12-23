// E6. Khoảng cách chỉnh sửa (Levenshtein): số phép chèn, xóa, thay ít nhất để biến s thành t
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("SUAXAU.INP", "r")) {
        freopen("SUAXAU.INP", "r", stdin);
        freopen("SUAXAU.OUT", "w", stdout);
    }
    // @file-io-end
    string s, t;
    cin >> s >> t;
    int n = s.size(), m = t.size();
    // dp[i][j] = số phép ít nhất biến i ký tự đầu của s thành j ký tự đầu của t
    vector<vector<int>> dp(n + 1, vector<int>(m + 1));
    // biên: biến i ký tự thành xâu rỗng cần i phép xóa, xâu rỗng thành j ký tự cần j phép chèn
    for (int i = 0; i <= n; i++) dp[i][0] = i;
    for (int j = 0; j <= m; j++) dp[0][j] = j;                         // @co-so
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++) {
            // ký tự cuối giống nhau: giữ nguyên, không tốn phép nào
            if (s[i - 1] == t[j - 1]) dp[i][j] = dp[i - 1][j - 1];       // @giong
            // khác nhau: xóa s[i] (ô trên), chèn t[j] (ô trái) hoặc thay (ô chéo)
            else dp[i][j] = 1 + min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]});  // @sua
        }
    cout << dp[n][m] << '\n';                                          // @in-kq
    return 0;
}
