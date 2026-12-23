// E2. Đường đi trên lưới: chỉ đi sang phải (R) hoặc xuống (D), tổng lớn nhất và truy vết đường đi
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("LUOI.INP", "r")) {
        freopen("LUOI.INP", "r", stdin);
        freopen("LUOI.OUT", "w", stdout);
    }
    // @file-io-end
    int m, n;
    cin >> m >> n;
    vector<vector<long long>> a(m, vector<long long>(n)), dp(m, vector<long long>(n));
    for (auto& row : a)
        for (auto& x : row) cin >> x;

    const long long NEG = LLONG_MIN / 2;  // "không có ô này"
    dp[0][0] = a[0][0];                                              // @co-so
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++) {
            if (i == 0 && j == 0) continue;
            long long top = i > 0 ? dp[i - 1][j] : NEG;
            long long left = j > 0 ? dp[i][j - 1] : NEG;
            // tới ô (i, j) từ ô trên hoặc ô trái, chọn ô có tổng lớn hơn
            dp[i][j] = a[i][j] + max(top, left);                     // @tinh
        }

    // Truy vết từ ô cuối về ô đầu: đi ngược về phía ô đã cho giá trị lớn hơn
    string path;
    int i = m - 1, j = n - 1;
    while (i > 0 || j > 0) {                                         // @truy-vet
        if (j == 0 || (i > 0 && dp[i - 1][j] >= dp[i][j - 1])) path += 'D', i--;
        else path += 'R', j--;
    }
    reverse(path.begin(), path.end());
    cout << dp[m - 1][n - 1] << '\n' << path << '\n';                // @in-kq
    return 0;
}
