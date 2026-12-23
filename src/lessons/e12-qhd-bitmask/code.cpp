// E12. Người du lịch: xuất phát từ thành phố 1, đi qua mọi thành phố đúng một lần rồi về 1, tổng đường ngắn nhất.
// dp[mask][j] = đường ngắn nhất xuất phát từ 0, đi đúng các thành phố trong mask, đang đứng ở j.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("DULICH.INP", "r")) {
        freopen("DULICH.INP", "r", stdin);
        freopen("DULICH.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<vector<long long>> c(n, vector<long long>(n));
    for (auto &row : c)
        for (auto &x : row) cin >> x;
    const long long INF = LLONG_MAX / 4;
    int full = (1 << n) - 1;
    vector<vector<long long>> dp(1 << n, vector<long long>(n, INF));
    dp[1][0] = 0;                                                         // @co-so
    // chỉ xét các tập chứa thành phố 0 (bit 0 bật): mask lẻ, tăng dần nên tập con đã tính trước
    for (int mask = 3; mask <= full; mask += 2)
        for (int j = 1; j < n; j++) {
            if (!(mask >> j & 1)) continue;
            int prev = mask ^ (1 << j);  // trước khi tới j, đã đi đúng tập prev và đứng ở i nào đó
            for (int i = 0; i < n; i++)
                if (prev >> i & 1) dp[mask][j] = min(dp[mask][j], dp[prev][i] + c[i][j]);  // @chuyen
        }
    long long best = INF;
    int last = 0;
    for (int j = 1; j < n; j++)
        if (dp[full][j] + c[j][0] < best) best = dp[full][j] + c[j][0], last = j;  // @ve
    // truy vết ngược: ở (mask, j) tìm i nhỏ nhất cho ra đúng dp[mask][j]
    vector<int> path;
    int mask = full, j = last;
    while (j != 0) {                                                      // @truy-vet
        path.push_back(j);
        int prev = mask ^ (1 << j);
        for (int i = 0; i < n; i++)
            if ((prev >> i & 1) && dp[prev][i] + c[i][j] == dp[mask][j]) {
                mask = prev;
                j = i;
                break;
            }
    }
    cout << best << '\n' << 1;
    for (int k = (int)path.size() - 1; k >= 0; k--) cout << ' ' << path[k] + 1;
    cout << " 1\n";                                                       // @in-kq
    return 0;
}
