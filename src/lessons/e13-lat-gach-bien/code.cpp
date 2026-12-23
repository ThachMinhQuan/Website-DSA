// E13. Đếm số cách lát kín các ô trống của bảng m x n bằng gạch 1 x 2 (ô '#' bị cấm), modulo 1e9 + 7.
// Duyệt từng ô theo cột (trên xuống, trái sang). mask có m bit là đường biên:
//   bit của hàng < r nói về ô ở cột c + 1, bit của hàng >= r nói về ô ở cột c; bit = 1 nghĩa là ô đó đã bị gạch phủ.
#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("LATGACH.INP", "r")) {
        freopen("LATGACH.INP", "r", stdin);
        freopen("LATGACH.OUT", "w", stdout);
    }
    // @file-io-end
    int m, n;
    cin >> m >> n;
    vector<string> g(m);
    for (auto &row : g) cin >> row;
    int S = 1 << m;
    vector<long long> dp(S, 0), nd(S);
    dp[0] = 1;
    for (int c = 0; c < n; c++)
        for (int r = 0; r < m; r++) {
            fill(nd.begin(), nd.end(), 0);
            int bit = 1 << r;
            for (int mask = 0; mask < S; mask++) {
                long long v = dp[mask];
                if (!v) continue;
                if (g[r][c] == '#') {
                    // ô cấm: không được bị phủ; ô bên phải của nó (bit mới) cũng chưa bị phủ
                    if (!(mask & bit)) nd[mask] = (nd[mask] + v) % MOD;                // @chan
                } else if (mask & bit) {
                    // ô đã bị gạch ngang từ cột trước phủ: bỏ qua, ô bên phải chưa bị phủ
                    nd[mask ^ bit] = (nd[mask ^ bit] + v) % MOD;                      // @da-phu
                } else {
                    // đặt gạch ngang: phủ ô này và ô (r, c + 1)
                    if (c + 1 < n && g[r][c + 1] == '.') nd[mask | bit] = (nd[mask | bit] + v) % MOD;  // @ngang
                    // đặt gạch dọc: phủ ô này và ô (r + 1, c) nếu ô đó còn trống
                    if (r + 1 < m && g[r + 1][c] == '.' && !(mask & bit << 1))
                        nd[mask | bit << 1] = (nd[mask | bit << 1] + v) % MOD;        // @doc
                }
            }
            swap(dp, nd);
        }
    cout << dp[0] << '\n';                                                    // @in-kq
    return 0;
}
